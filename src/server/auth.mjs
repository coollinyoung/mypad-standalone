/**
 * Firebase 模式由本機伺服器驗證簽章與 Google 身分，網站不需要 GitHub 回跳。
 * 保留的舊版 OAuth 模式會交換授權碼；其 HTTPS 回跳頁只轉送一次性 code/state，
 * 不接觸 client secret 或 MyPad session。
 * state、Google PKCE、nonce、前端 verifier、單次交接碼各有不同用途，不能省略。
 */
import { createHash } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { randomId, hash } from "./database.mjs";
import {
  fail,
  requireTeacher,
  requireMember,
  requireInteraction,
} from "../web/core.js";
import { CLASSROOM_SCOPES } from "../web/classroom.js";
import { IdentityLinks } from "./identity-links.mjs";
import { ntpcLoginURL, inspectNtpcAssertion, verifyNtpcAssertion } from "./ntpc-openid.mjs";
import { firebaseConfiguration, verifyFirebaseToken, firebaseGoogleIdentity } from './firebase-auth.mjs';

export const CALLBACK =
  "https://coollinyoung.github.io/mypad-standalone/oauth.html";
const digest = (v) => createHash("sha256").update(v).digest("base64url");
const googleKeys = createRemoteJWKSet(
  new URL("https://www.googleapis.com/oauth2/v3/certs"),
);
export class Authentication {
  constructor(
    store,
    boards,
    vault,
    {
      fetcher = fetch,
      verifyFirebase = verifyFirebaseToken,
      verifyNtpc = verifyNtpcAssertion,
      verify = async (token, audience) =>
        (
          await jwtVerify(token, googleKeys, {
            issuer: ["https://accounts.google.com", "accounts.google.com"],
            audience,
            algorithms: ["RS256"],
            clockTolerance: 10,
          })
        ).payload,
    } = {},
  ) {
    this.store = store;
    this.boards = boards;
    this.vault = vault;
    this.fetch = fetcher;
    this.verify = verify;
    this.verifyFirebase = verifyFirebase;
    this.verifyNtpc = verifyNtpc;
    this.links = new IdentityLinks(store);
  }
  /** 新北登入預設提供；Google 憑證仍是選用且由 Windows 保護。 */
  providers() {
    const firebase = this.firebaseConfig();
    if (firebase) return { ntpc: true, google: true, googleMode: 'firebase', firebase: firebase.web };
    let google = false;
    try { google = !!this.config(); } catch { /* Google 本機密鑰失效不應阻擋已有的新北帳號。 */ }
    return { ntpc: true, google };
  }
  ready() { return !!this.store.setting("owner") || !!this.firebaseConfig() || !!this.config(); }
  /** 只有 Electron 主程序可呼叫，未提供網路 RPC；避免 LAN 使用者搶先取得本機擁有權。 */
  prepareNtpcOwner(origin) {
    if (this.store.setting("owner") || this.firebaseConfig() || this.config())
      fail("OWNER_SETUP", "已有授課教師，請以原帳號登入後在帳號設定綁定新北帳號。");
    const capability = randomId();
    this.store.put("ntpc-owner", hash(capability), { origin }, 600000);
    const url = new URL("/?view=home", origin);
    url.hash = new URLSearchParams({ ntpcSetup: capability }).toString();
    return url.href;
  }
  beginNtpc(boardId, verifierHash, origin, view = "home", token = null, kind = "login", setup = null) {
    if (!/^[A-Za-z0-9_-]{43}$/.test(verifierHash || "") || !["login", "link"].includes(kind))
      fail("OPENID", "新北登入請求不正確。");
    const identity = kind === "link" ? this.session(token).identity : null;
    let ownerSetup = false;
    if (!this.store.setting("owner")) {
      const pending = typeof setup === "string" && this.store.record("ntpc-owner", hash(setup));
      if (!pending || pending.origin !== origin || this.firebaseConfig() || this.config())
        fail("OWNER_SETUP", "請先由老師在桌面程式按「使用新北帳號建立教學空間」。");
      this.store.remove("ntpc-owner", hash(setup));
      ownerSetup = true;
    }
    const state = randomId(), returnTo = new URL("/auth/ntpc/callback", origin);
    returnTo.searchParams.set("state", state);
    this.store.put("ntpc-request", hash(state), { boardId, verifierHash, origin, view,
      kind, ownerSetup, sub: identity?.sub, sessionHash: token ? hash(token) : null,
      returnTo: returnTo.href }, 600000);
    return { url: ntpcLoginURL(returnTo.href, origin) };
  }
  async ntpcCallback(params, origin) {
    const state = params?.state;
    if (!/^[a-f0-9]{64}$/.test(state || "")) fail("OPENID", "新北登入請求不正確。");
    const pending = this.store.record("ntpc-request", hash(state));
    if (!pending || pending.origin !== origin) fail("OPENID", "登入請求已過期，請回到原看板重新登入。");
    this.store.remove("ntpc-request", hash(state));
    const { subject, nonce, profile } = inspectNtpcAssertion(params, pending.returnTo);
    const nonceKey = hash(nonce);
    if (this.store.record("ntpc-nonce", nonceKey)) fail("OPENID", "新北登入回應已使用。");
    try { await this.verifyNtpc(params, pending.returnTo); }
    catch { fail("OPENID", "新北身分驗證未通過，請回到原看板重新登入。"); }
    // 驗證等待期間可能有另一個 callback；成功後再次檢查並立即占用 nonce。
    if (this.store.record("ntpc-nonce", nonceKey)) fail("OPENID", "新北登入回應已使用。");
    this.store.put("ntpc-nonce", nonceKey, true, 600000);
    if (!pending.ownerSetup && !this.store.setting("owner")) fail("OWNER_SETUP", "請先完成本機教師設定。");
    const identity = this.links.resolve("ntpc", subject, profile);
    if (pending.ownerSetup && !profile.affiliations.some(x => x.role === "教師"))
      fail("OWNER_SETUP", "新北帳號未提供教師身分，不能建立本機教學空間。請確認登入帳號及資料授權。");
    return this.handoff(pending, identity, { provider: "ntpc", subject, profile });
  }
  handoff(pending, identity, external = null) {
    if (pending.kind === "link") {
      const current = this.store.record("session", pending.sessionHash);
      if (!current || current.identity.sub !== pending.sub) fail("LOGIN_REQUIRED", "原登入已過期，請重新登入後綁定。");
      this.links.assertAvailable(external.provider, external.subject, current.identity);
    }
    const code = randomId();
    this.store.put("handoff", hash(code), { identity, external, ownerSetup: pending.ownerSetup,
      verifierHash: pending.verifierHash, boardId: pending.boardId, kind: pending.kind,
      sessionHash: pending.sessionHash, sub: pending.sub }, 600000);
    const target = new URL(this.boards.url(pending.origin, pending.boardId, pending.view));
    target.hash = new URLSearchParams({ login: code }).toString();
    return { url: target.href, kind: pending.kind };
  }
  account(token) {
    const identity = this.session(token).identity;
    return { identity, linked: this.links.providers(identity), available: this.providers() };
  }
  confirmLink(token, ticket) {
    return this.store.transaction(() => {
      const current = this.session(token), key = hash(String(ticket)), pending = this.store.record("identity-confirm", key);
      if (!pending || pending.sessionHash !== hash(token) || pending.sub !== current.identity.sub)
        fail("OPENID", "帳號綁定確認已過期，請重試。");
      const { provider, subject, profile } = pending.external;
      const identity = this.links.bind(provider, subject, profile, current.identity);
      this.store.remove("identity-confirm", key);
      // 綁定後讓目前分頁更新顯示；不延長登入期限（原 records expires 保留）。
      this.store.db.prepare("UPDATE records SET value=? WHERE kind='session' AND id=?")
        .run(JSON.stringify({ ...current, identity }), hash(token));
      return { token, identity };
    });
  }
  cancelLink(token, ticket) {
    this.session(token);
    const key = hash(String(ticket)), pending = this.store.record("identity-confirm", key);
    if (pending?.sessionHash === hash(token)) this.store.remove("identity-confirm", key);
    return true;
  }
  config() {
    const encrypted = this.store.setting("google");
    return encrypted ? JSON.parse(this.vault.decrypt(encrypted)) : null;
  }
  /** Firebase 設定由本機 IPC 寫入；公開 API 沒有設定／更換專案的能力。 */
  firebaseConfig() {
    if (this.store.setting('googleLoginMode') !== 'firebase') return null;
    const encrypted = this.store.setting('firebase');
    return encrypted ? JSON.parse(this.vault.decrypt(encrypted)) : null;
  }
  configureFirebase(input) {
    const web = firebaseConfiguration(input), teacherEmail = String(input.teacherEmail || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(teacherEmail)) fail('CONFIG', '請填寫授課教師 Google Email。');
    const owner = this.store.setting('owner');
    const ownerProfile = owner && this.store.setting('identityProfile:' + hash(owner.sub), owner);
    if (ownerProfile && !owner.sub.startsWith('ntpc:') && ownerProfile.email?.toLowerCase() !== teacherEmail)
      fail('CONFIG', '請使用原授課教師 Google Email；更換登入方式不能改變課程擁有者。');
    this.store.transaction(() => {
      this.store.setSetting('firebase', this.vault.encrypt(JSON.stringify({ web, teacherEmail })));
      this.store.setSetting('googleLoginMode', 'firebase');
    });
    return { projectId: web.projectId, teacherEmail };
  }
  useLegacyGoogle() {
    if (!this.config()) fail('CONFIG', '尚未設定舊版 Google 登入。');
    this.store.setSetting('googleLoginMode', 'legacy');
  }
  beginFirebase(boardId, verifierHash, origin, view, token, kind) {
    const cfg = this.firebaseConfig();
    if (!cfg || !/^[A-Za-z0-9_-]{43}$/.test(verifierHash || '') || !['login', 'link', 'drive', 'classroom'].includes(kind))
      fail('OAUTH', 'Firebase 登入請求不正確。');
    const identity = kind === 'login' ? null : this.session(token).identity;
    if (['drive', 'classroom'].includes(kind)) {
      const b = this.boards.entry(boardId).data;
      requireMember(b, identity);
      if (kind === 'classroom') requireTeacher(b, identity); else requireInteraction(b, 'drive');
    }
    const requestId = randomId();
    this.store.put('firebase-request', hash(requestId), { boardId, verifierHash, origin, view, kind,
      sessionHash: token ? hash(token) : null, sub: identity?.sub,
      projectId: cfg.web.projectId, createdAt: Date.now() }, 600000);
    return { firebase: true, requestId, kind };
  }
  async completeFirebase(boardId, requestId, idToken, verifier, origin, accessToken = null) {
    if (!/^[a-f0-9]{64}$/.test(requestId || '') || typeof idToken !== 'string' || idToken.length > 16384 ||
        typeof verifier !== 'string' || verifier.length > 256) fail('OAUTH', '登入資料格式不正確。');
    const key = hash(requestId), pending = this.store.record('firebase-request', key), cfg = this.firebaseConfig();
    if (!cfg || !pending || pending.boardId !== boardId || pending.origin !== origin ||
        pending.projectId !== cfg.web.projectId || digest(verifier) !== pending.verifierHash)
      fail('OAUTH', '登入請求已過期或不屬於這個瀏覽器，請重試。');
    // 先占用請求，避免並行回應在 await 驗證期間取得兩份 session。
    this.store.remove('firebase-request', key);
    let claims;
    try { claims = await this.verifyFirebase(idToken, pending.projectId); }
    catch { fail('OAUTH', 'Firebase 登入憑證驗證失敗，請重新登入。'); }
    const external = firebaseGoogleIdentity(claims, pending.projectId, pending.createdAt);
    const identity = this.links.resolve('google', external.subject, external.profile);
    // 驗證期間若桌面切換了專案，不接受舊請求。
    if (this.firebaseConfig()?.web.projectId !== pending.projectId) fail('OAUTH', '登入設定已變更，請重試。');
    if (!this.store.setting('owner')) {
      if (external.profile.email !== cfg.teacherEmail) fail('OWNER_SETUP', '請先由指定的授課教師登入。');
      this.boards.initialize(identity);
    }
    if (['drive', 'classroom'].includes(pending.kind)) {
      const current = this.store.record('session', pending.sessionHash);
      if (!current || current.identity.sub !== identity.sub || pending.sub !== identity.sub)
        fail('OAUTH', '請選擇與目前 MyPad 相同的 Google 帳號。');
      await this.saveFirebaseGrant(pending, external.subject, accessToken);
      return { connected: true, kind: pending.kind };
    }
    const result = this.handoff(pending, identity, { provider: 'google', ...external });
    const code = new URLSearchParams(new URL(result.url).hash.slice(1)).get('login');
    return this.finish(boardId, code, verifier);
  }
  /** 選配 Drive／Classroom 的 Google token 另驗證帳號與 scope，不直接信任瀏覽器。 */
  async saveFirebaseGrant(pending, subject, accessToken) {
    if (typeof accessToken !== 'string' || accessToken.length < 10 || accessToken.length > 8192)
      fail('OAUTH', '未取得 Google 服務授權，請重試。');
    const response = await this.fetch('https://oauth2.googleapis.com/tokeninfo?' + new URLSearchParams({ access_token: accessToken }),
      { signal: AbortSignal.timeout(15000) });
    if (!response.ok) fail('OAUTH', 'Google 服務授權無效。');
    const info = await response.json(), scope = new Set(String(info.scope || '').split(' '));
    const required = pending.kind === 'classroom' ? CLASSROOM_SCOPES : ['https://www.googleapis.com/auth/drive.file'];
    if (info.sub !== subject || required.some(s => !scope.has(s)) || !(Number(info.expires_in) > 0))
      fail('OAUTH', 'Google 帳號或服務授權範圍不符。');
    const current = this.store.record('session', pending.sessionHash);
    if (!current || current.identity.sub !== pending.sub) fail('LOGIN_REQUIRED', '原登入已過期。');
    if (this.firebaseConfig()?.web.projectId !== pending.projectId) fail('OAUTH', '登入設定已變更，請重試。');
    this.store.put('grant-' + pending.kind, pending.sessionHash, {
      sub: pending.sub, encrypted: this.vault.encrypt(accessToken),
      googleMode: 'firebase', projectId: pending.projectId,
    },
      Math.min(Number(info.expires_in), 3600) * 1000);
  }
  configure(input) {
    const value = input?.web || input;
    if (
      !value ||
      !/^\d+-[a-z0-9]+\.apps\.googleusercontent\.com$/i.test(
        value.client_id || "",
      ) ||
      typeof value.client_secret !== "string" ||
      value.client_secret.length < 10 ||
      value.client_secret.length > 512
    )
      fail("CONFIG", "請匯入 Google 網頁應用程式的 OAuth JSON。");
    const email = String(input.teacherEmail || "")
      .trim()
      .toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      fail("CONFIG", "請填寫此電腦的授課教師 Google Email。");
    const owner = this.store.setting("owner");
    if (owner && String(owner.email).toLowerCase() !== email && !owner.sub.startsWith("ntpc:"))
      fail("CONFIG", "現有資料屬於另一個教師帳號，不能透過設定改變擁有者。");
    const config = {
      clientId: value.client_id,
      clientSecret: value.client_secret,
      teacherEmail: email,
      redirectUri: CALLBACK,
      pickerApiKey: String(input.pickerApiKey || "").trim(),
      projectNumber: String(input.projectNumber || "").trim(),
    };
    this.store.setSetting("google", this.vault.encrypt(JSON.stringify(config)));
    return { configured: true, teacherEmail: email, redirectUri: CALLBACK };
  }
  session(token) {
    if (!/^[a-f0-9]{64}$/.test(token || ""))
      fail("LOGIN_REQUIRED", "請先登入 MyPad。");
    const session = this.store.record("session", hash(token));
    if (!session)
      fail("LOGIN_REQUIRED", "登入已過期，請重新登入；資料仍保存在老師電腦。");
    return session;
  }
  begin(
    boardId,
    verifierHash,
    origin,
    view = "board",
    token = null,
    kind = "login",
  ) {
    if (this.firebaseConfig()) return this.beginFirebase(boardId, verifierHash, origin, view, token, kind);
    const cfg = this.config();
    if (!cfg) fail("CONFIG", "請老師先在桌面程式完成 Google 登入設定。");
    if (!/^[A-Za-z0-9_-]{43}$/.test(verifierHash || ""))
      fail("INVALID_INPUT", "登入驗證資料不正確");
    let identity = null;
    if (kind !== "login") {
      identity = this.session(token).identity;
      if (kind !== "link") {
        const b = this.boards.entry(boardId).data;
        requireMember(b, identity);
        if (kind === "classroom") requireTeacher(b, identity);
        else requireInteraction(b, "drive");
      }
    }
    const nonce = randomId(),
      pkce = randomId(),
      state = Buffer.from(
        JSON.stringify({
          v: 1,
          returnTo: new URL("/auth/callback", origin).href,
          nonce: randomId(),
        }),
      ).toString("base64url");
    const request = {
      boardId,
      origin,
      view,
      verifierHash,
      nonce,
      pkce,
      kind,
      sessionHash: token ? hash(token) : null,
      sub: identity?.sub,
      createdAt: Date.now(),
    };
    this.store.put("oauth", hash(state), request, 600000);
    const scopes = [
      "openid",
      "email",
      "profile",
      ...(kind === "classroom"
        ? CLASSROOM_SCOPES
        : kind === "drive"
          ? ["https://www.googleapis.com/auth/drive.file"]
          : []),
    ];
    const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    url.search = new URLSearchParams({
      client_id: cfg.clientId,
      redirect_uri: cfg.redirectUri,
      response_type: "code",
      scope: scopes.join(" "),
      state,
      nonce,
      prompt: "select_account",
      code_challenge: digest(pkce),
      code_challenge_method: "S256",
    }).toString();
    return { url: url.href };
  }
  async callback(query, origin) {
    if (typeof query.state !== "string" || query.state.length > 4096)
      fail("OAUTH", "登入請求不正確");
    const key = hash(query.state),
      pending = this.store.record("oauth", key);
    if (!pending || pending.origin !== origin)
      fail("OAUTH", "登入請求已過期或不是這台 MyPad。請回到原看板重新登入。");
    this.store.remove("oauth", key); // 先消耗 state；重複回跳不能交換第二份 session。
    if (query.error) fail("OAUTH", "Google 授權未完成，請回到原看板重試。");
    if (typeof query.code !== "string" || query.code.length > 4096)
      fail("OAUTH", "缺少 Google 授權碼");
    const cfg = this.config();
    const response = await this.fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: query.code,
        client_id: cfg.clientId,
        client_secret: cfg.clientSecret,
        redirect_uri: cfg.redirectUri,
        code_verifier: pending.pkce,
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) fail("OAUTH", "Google 登入交換未完成，請重新登入。");
    const tokens = await response.json(),
      claims = await this.verify(tokens.id_token, cfg.clientId);
    if (
      claims.nonce !== pending.nonce ||
      claims.email_verified !== true ||
      typeof claims.sub !== "string" ||
      !claims.email ||
      (claims.azp && claims.azp !== cfg.clientId)
    )
      fail("OAUTH", "Google 身分驗證未通過");
    const profile = {
      email: String(claims.email).toLowerCase(),
      name: String(claims.name || claims.email).slice(0, 100),
    };
    const identity = this.links.resolve("google", claims.sub, profile);
    if (!this.store.setting("owner")) {
      if (identity.email !== cfg.teacherEmail)
        fail("OWNER_SETUP", "請先由授課教師登入，完成第一個看板的建立。");
      this.boards.initialize(identity);
    }
    this.store.profile(identity);
    if (pending.kind !== "login" && pending.kind !== "link") {
      const current = this.store.record("session", pending.sessionHash);
      if (
        !current ||
        current.identity.sub !== identity.sub ||
        pending.sub !== identity.sub
      )
        fail("OAUTH", "請選擇與目前 MyPad 相同的 Google 帳號。");
      const scope = new Set(String(tokens.scope || "").split(" ")),
        required =
          pending.kind === "drive"
            ? ["https://www.googleapis.com/auth/drive.file"]
            : CLASSROOM_SCOPES;
      if (required.some((s) => !scope.has(s)))
        fail("OAUTH", "尚未取得此功能需要的 Google 授權。");
      this.store.put(
        "grant-" + pending.kind,
        pending.sessionHash,
        {
          sub: identity.sub,
          encrypted: this.vault.encrypt(tokens.access_token),
        },
        Math.min(Number(tokens.expires_in) || 3600, 3600) * 1000,
      );
    }
    return this.handoff(pending, identity, { provider: "google", subject: claims.sub, profile });
  }
  finish(boardId, code, verifier) {
    if (typeof code !== "string" || typeof verifier !== "string")
      fail("OAUTH", "登入交接資料不正確");
    const key = hash(code),
      r = this.store.record("handoff", key);
    if (!r || r.boardId !== boardId || digest(verifier) !== r.verifierHash)
      fail("OAUTH", "登入交接已過期或不屬於這個瀏覽器。");
    this.store.remove("handoff", key);
    if (r.kind === "link") {
      const current = this.store.record("session", r.sessionHash);
      if (!current || current.identity.sub !== r.sub) fail("LOGIN_REQUIRED", "原登入已過期。");
      this.links.assertAvailable(r.external.provider, r.external.subject, current.identity);
      const ticket = randomId();
      this.store.put("identity-confirm", hash(ticket), r, 300000);
      return { confirmLink: true, ticket, current: current.identity, provider: r.external.provider,
        profile: r.external.profile };
    }
    if (r.kind !== "login") return { connected: true, kind: r.kind };
    if (r.ownerSetup) {
      if (this.store.setting("owner") || this.firebaseConfig() || this.config()) fail("OWNER_SETUP", "本機擁有者已設定，不能重複指定。");
      this.boards.initialize(r.identity);
    }
    if (!this.store.setting("owner")) fail("OWNER_SETUP", "請先由老師完成本機設定。");
    this.store.profile(r.identity);
    const token = randomId();
    this.store.put(
      "session",
      hash(token),
      { identity: r.identity },
      12 * 60 * 60 * 1000,
    );
    return { token, identity: r.identity };
  }
  grant(token, kind) {
    const session = this.session(token),
      g = this.store.record("grant-" + kind, hash(token)),
      firebase = this.firebaseConfig();
    // 課程登入可保留；選配服務的短期授權不能跨 Firebase／舊 OAuth 專案混用。
    const sameProject = firebase
      ? g?.googleMode === 'firebase' && g.projectId === firebase.web.projectId
      : g?.googleMode !== 'firebase';
    if (!g || g.sub !== session.identity.sub || !sameProject)
      fail(
        kind === "classroom" ? "CLASSROOM_CONNECT" : "DRIVE_CONNECT",
        "請先重新連接目前 Google 帳號。",
      );
    return this.vault.decrypt(g.encrypted);
  }
  logout(token) {
    this.session(token);
    for (const kind of ["session", "grant-drive", "grant-classroom"])
      this.store.remove(kind, hash(token));
    return true;
  }
}
