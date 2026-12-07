/**
 * Google OAuth 由本機伺服器交換授權碼與驗證 ID token。公開的 HTTPS 回跳頁
 * 只轉送一次性 code/state，不接觸 client secret 或 MyPad session。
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
  }
  config() {
    const encrypted = this.store.setting("google");
    return encrypted ? JSON.parse(this.vault.decrypt(encrypted)) : null;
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
    if (owner && owner.email.toLowerCase() !== email)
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
      fail("LOGIN_REQUIRED", "請先使用 Google 登入。");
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
    const cfg = this.config();
    if (!cfg) fail("CONFIG", "請老師先在桌面程式完成 Google 登入設定。");
    if (!/^[A-Za-z0-9_-]{43}$/.test(verifierHash || ""))
      fail("INVALID_INPUT", "登入驗證資料不正確");
    let identity = null;
    if (kind !== "login") {
      identity = this.session(token).identity;
      const b = this.boards.entry(boardId).data;
      requireMember(b, identity);
      if (kind === "classroom") requireTeacher(b, identity);
      else requireInteraction(b, "drive");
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
    const identity = {
      sub: claims.sub,
      email: String(claims.email).toLowerCase(),
      name: String(claims.name || claims.email).slice(0, 100),
    };
    if (!this.store.board("")) {
      if (identity.email !== cfg.teacherEmail)
        fail("OWNER_SETUP", "請先由授課教師登入，完成第一個看板的建立。");
      this.boards.initialize(identity);
    }
    this.store.profile(identity);
    if (pending.kind !== "login") {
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
    const handoff = randomId();
    this.store.put(
      "handoff",
      hash(handoff),
      {
        identity,
        verifierHash: pending.verifierHash,
        boardId: pending.boardId,
        kind: pending.kind,
        sessionHash: pending.sessionHash,
      },
      600000,
    );
    const target = new URL(
      this.boards.url(origin, pending.boardId, pending.view),
    );
    target.hash = new URLSearchParams({ login: handoff }).toString();
    return { url: target.href, kind: pending.kind };
  }
  finish(boardId, code, verifier) {
    if (typeof code !== "string" || typeof verifier !== "string")
      fail("OAUTH", "登入交接資料不正確");
    const key = hash(code),
      r = this.store.record("handoff", key);
    if (!r || r.boardId !== boardId || digest(verifier) !== r.verifierHash)
      fail("OAUTH", "登入交接已過期或不屬於這個瀏覽器。");
    this.store.remove("handoff", key);
    if (r.kind !== "login") return { connected: true, kind: r.kind };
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
      g = this.store.record("grant-" + kind, hash(token));
    if (!g || g.sub !== session.identity.sub)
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
