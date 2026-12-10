/** 僅合成新北身分；官方簽章明確以測試替身驗證，不宣稱真人登入。 */
import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { Window } from "happy-dom";
import { createPendingLoginStore } from "../src/web/login-storage.js";
import { setupLogin } from "../src/web/login-client.js";
import { Store, randomId } from "../src/server/database.mjs";
import { BoardService } from "../src/server/boards.mjs";
import { Authentication } from "../src/server/auth.mjs";
import { temporary, vault, post } from "./helpers.mjs";
import { OPENID_NS, NTPC_ENDPOINT } from "../src/server/ntpc-openid.mjs";

const origin = "http://192.168.1.110:43110";
const digest = (value) =>
  createHash("sha256").update(value).digest("base64url");
function memoryStorage() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
}
function browser(sharedLocal, session = memoryStorage()) {
  return { localStorage: sharedLocal, sessionStorage: session };
}
function fixture(t) {
  const directory = temporary(),
    store = new Store(directory),
    boards = new BoardService(store);
  const auth = new Authentication(store, boards, vault, {
    verifyNtpc: async () => true,
  });
  t.after(() => store.close());
  return { store, boards, auth };
}
function controller(t, f, url, storage) {
  const win = new Window({ url });
  win.document.body.innerHTML =
    '<div id="loginLoading"></div><div id="loginPanel"></div><button id="ntpcLoginButton"></button><button id="finishButton"></button><input id="handoffCode"><details id="loginFallback"></details>';
  const previous = globalThis.window;
  globalThis.window = win;
  const state = { errors: [], navigated: null, result: null };
  try {
    state.ui = setupLogin({
      document: win.document,
      pending: storage,
      id: randomId,
      digest,
      home: () => true,
      hasSession: () => !!state.result,
      api: async (name, ...args) =>
        name === "beginNtpcLogin"
          ? f.auth.beginNtpc(
              "",
              args[0],
              origin,
              args[1],
              null,
              "login",
              args[2],
            )
          : f.auth.finish("", ...args),
      launch: () => ({
        navigate: (url) => {
          state.navigated = url;
        },
        cancel() {},
      }),
      accept: (value) => {
        state.result = value;
      },
      afterLogin: async () => {},
      tell() {},
      handle: (error) => state.errors.push(error.message),
    });
  } finally {
    globalThis.window = previous;
  }
  t.after(() => win.happyDOM.abort());
  state.ui.showLogin();
  state.win = win;
  return state;
}
async function callback(f, url) {
  const returnTo = new URL(url).searchParams.get("openid.return_to");
  const params = {
    state: new URL(returnTo).searchParams.get("state"),
    "openid.ns": OPENID_NS,
    "openid.mode": "id_res",
    "openid.op_endpoint": NTPC_ENDPOINT,
    "openid.claimed_id": "https://openid.ntpc.edu.tw/synthetic-home-teacher",
    "openid.identity": "https://openid.ntpc.edu.tw/synthetic-home-teacher",
    "openid.return_to": returnTo,
    "openid.response_nonce": new Date().toISOString() + randomId(),
    "openid.assoc_handle": "synthetic",
    "openid.sig": "fake-not-official",
    "openid.ns.sreg": "http://openid.net/extensions/sreg/1.1",
    "openid.sreg.fullname": "合成家中教師",
    "openid.sreg.email": "home@example.test",
    "openid.sreg.country": "測試學校",
    "openid.sreg.language": "040501",
    "openid.sreg.timezone": JSON.stringify([
      { id: "test", name: "測試學校", role: "教師" },
    ]),
  };
  params["openid.signed"] = Object.keys(params)
    .filter(
      (k) =>
        k.startsWith("openid.") &&
        !["openid.ns", "openid.mode", "openid.sig"].includes(k),
    )
    .map((k) => k.slice(7))
    .join(",");
  return f.auth.ntpcCallback(params, origin);
}

test("two desktop setup tabs at a home LAN address cannot overwrite the first login; reload keeps owner and course", async (t) => {
  const f = fixture(t),
    sharedLocal = memoryStorage(),
    tabA = browser(sharedLocal),
    tabB = browser(sharedLocal);
  const pendingA = createPendingLoginStore(tabA),
    pendingB = createPendingLoginStore(tabB);
  const a = controller(t, f, f.auth.prepareNtpcOwner(origin), pendingA);
  await a.ui.begin();
  assert.ok(a.navigated);
  const firstVerifier = pendingA.get().verifier;
  const b = controller(t, f, f.auth.prepareNtpcOwner(origin), pendingB);
  await b.ui.begin();
  assert.ok(b.navigated);
  // 模擬原分頁離開 MyPad、官方驗證完成後返回；只保留瀏覽器儲存區。
  const reply = await callback(f, a.navigated);
  const returnedA = controller(t, f, reply.url, createPendingLoginStore(tabA));
  const code = new URL(reply.url).hash.slice(1).split("=")[1];
  await returnedA.ui.finish(code);
  assert.deepEqual(returnedA.errors, []);
  assert.ok(returnedA.result?.token);
  assert.equal(f.store.setting("owner").sub, returnedA.result.identity.sub);
  assert.equal(pendingA.get(), null);
  assert.notEqual(pendingB.get().verifier, firstVerifier);
  // 成功後另一分頁的舊建立要求不得重設擁有者。
  const owner = f.store.setting("owner");
  const identity = f.auth.session(returnedA.result.token).identity;
  const call = (name, args = []) =>
    f.boards.call("", name, args, identity, origin);
  post(call, identity, { title: "家中登入保存測試" });
  assert.equal(call("getBoard").role, "teacher");
  assert.equal(call("getBoard").posts[0].title, "家中登入保存測試");
  assert.deepEqual(f.store.setting("owner"), owner);
  assert.throws(() => f.auth.finish("", code, firstVerifier));
});

test("pending login survives same-tab reload, isolates course and tab, ignores stale shared local data", () => {
  const shared = memoryStorage(),
    a = browser(shared),
    b = browser(shared);
  shared.setItem(
    "mypad:pending-login",
    JSON.stringify({ verifier: "old-shared" }),
  );
  assert.equal(createPendingLoginStore(a).get(), null);
  const home = createPendingLoginStore(a),
    course = createPendingLoginStore(a, "course");
  home.set({ verifier: "first", at: Date.now() });
  course.set({ verifier: "course", at: Date.now() });
  createPendingLoginStore(b).set({ verifier: "other-tab", at: Date.now() });
  assert.equal(createPendingLoginStore(a).get().verifier, "first");
  assert.equal(course.get().verifier, "course");
  home.clear();
  assert.equal(course.get().verifier, "course");
  assert.equal(createPendingLoginStore(b).get().verifier, "other-tab");
});

test("blocked or silently discarded browser storage stops before leaving MyPad and preserves desktop capability", async (t) => {
  for (const silentlyDiscard of [false, true]) {
    const f = fixture(t),
      url = f.auth.prepareNtpcOwner(origin);
    const denied = {
      getItem: () => null,
      setItem() {
        if (!silentlyDiscard) throw Error("blocked");
      },
      removeItem() {},
    };
    const attempt = controller(
      t,
      f,
      url,
      createPendingLoginStore(browser(memoryStorage(), denied)),
    );
    await attempt.ui.begin();
    assert.equal(attempt.navigated, null);
    assert.match(attempt.errors[0], /無法保存登入資料/);
    assert.match(attempt.errors[0], /回到桌面 MyPad/);
    // 尚未發起官方授權，不得提前消耗初始教師能力碼。
    const retry = controller(
      t,
      f,
      url,
      createPendingLoginStore(browser(memoryStorage())),
    );
    await retry.ui.begin();
    assert.ok(retry.navigated);
  }
});

test("missing or expired first-setup verifier gives desktop retry instructions without creating owner", async (t) => {
  for (const mode of ["missing", "expired"]) {
    const f = fixture(t),
      tab = browser(memoryStorage()),
      pending = createPendingLoginStore(tab);
    const first = controller(t, f, f.auth.prepareNtpcOwner(origin), pending);
    await first.ui.begin();
    const reply = await callback(f, first.navigated);
    if (mode === "missing") pending.clear();
    else pending.set({ ...pending.get(), at: Date.now() - 600001 });
    const returned = controller(t, f, reply.url, pending);
    await returned.ui.finish(
      new URLSearchParams(new URL(reply.url).hash.slice(1)).get("login"),
    );
    assert.match(returned.errors[0], /回到桌面 MyPad/);
    assert.equal(f.store.setting("owner"), null);
  }
});

test("wrong tab verifier and wrong board remain rejected; original handoff still succeeds only once", async (t) => {
  const f = fixture(t),
    pending = createPendingLoginStore(browser(memoryStorage()));
  const a = controller(t, f, f.auth.prepareNtpcOwner(origin), pending);
  await a.ui.begin();
  const reply = await callback(f, a.navigated);
  const code = new URLSearchParams(new URL(reply.url).hash.slice(1)).get(
    "login",
  );
  assert.throws(() => f.auth.finish("", code, randomId()), /登入交接/);
  assert.throws(
    () => f.auth.finish("different-board", code, pending.get().verifier),
    /登入交接/,
  );
  assert.equal(f.store.setting("owner"), null);
  const result = f.auth.finish("", code, pending.get().verifier);
  assert.ok(result.token);
  assert.throws(
    () => f.auth.finish("", code, pending.get().verifier),
    /登入交接/,
  );
});
