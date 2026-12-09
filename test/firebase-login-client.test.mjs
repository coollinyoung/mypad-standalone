/** 模擬 Firebase SDK 回應驗證登入狀態機；不計為真人 Google／手機登入實測。 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { setupLogin } from '../src/web/login-client.js';

function fixture(t, { apiError = false, popupError = false, deferred = false } = {}) {
  const win = new Window({ url: 'http://127.0.0.1:43110/?view=home' });
  globalThis.window = win;
  win.document.body.innerHTML = '<div id="loginLoading"></div><div id="loginPanel"><button id="loginButton"></button><button id="ntpcLoginButton"></button><button id="finishButton"></button><input id="handoffCode"><details id="loginFallback"></details></div>';
  t.after(() => win.happyDOM.abort());
  let saved = null, session = null, completePopup;
  const calls = [], errors = [];
  const credential = { idToken: 'test-sdk-token' };
  const popup = deferred ? new Promise(resolve => { completePopup = resolve; }) : Promise.resolve(credential);
  const ui = setupLogin({ document: win.document,
    api: async (name, ...args) => {
      calls.push([name, ...args]);
      if (apiError) throw Error('伺服器未連線');
      if (name === 'beginLogin') return { firebase: true, requestId: 'request-id' };
      if (name === 'completeFirebaseLogin') return { token: 'local-session', identity: { sub: 'original-google-sub' } };
      throw Error('Unexpected API ' + name);
    },
    firebase: { enabled: true, configure() {}, start() {
      calls.push(['popup']);
      if (popupError) throw Error('登入視窗未開啟');
      return popup;
    } },
    launch() { throw Error('Firebase 不應走舊版 GitHub 中繼'); },
    pending: { get: () => saved, set: v => { saved = v; }, clear: () => { saved = null; } },
    id: () => 'browser-verifier', digest: async v => 'digest:' + v, home: () => true,
    accept: v => { session = v; }, hasSession: () => !!session,
    afterLogin: async () => { calls.push(['loaded']); }, tell() {}, handle: e => errors.push(e.message),
  });
  ui.configure({ google: true, ntpc: true, googleMode: 'firebase' }); ui.showLogin();
  return { ui, calls, errors, win, get session() { return session; }, get saved() { return saved; },
    complete: () => completePopup?.(credential) };
}

test('Firebase login opens popup in click stack, finishes once and hides login actions', async t => {
  const f = fixture(t), pending = f.ui.begin('google');
  assert.deepEqual(f.calls, [['popup']]); // 第一個 await 前已開窗。
  await f.ui.begin('google'); // 忙碌時連點不能啟動第二個登入。
  await pending;
  assert.equal(f.calls.filter(x => x[0] === 'popup').length, 1);
  assert.deepEqual(f.calls.find(x => x[0] === 'completeFirebaseLogin'), ['completeFirebaseLogin', 'request-id', 'test-sdk-token', 'browser-verifier']);
  assert.equal(f.session.identity.sub, 'original-google-sub');
  assert.equal(f.saved, null);
  assert.equal(f.win.document.getElementById('loginPanel').hidden, true);
  assert.equal(f.win.document.getElementById('loginButton').hidden, true);
  assert.deepEqual(f.errors, []);
});

test('Firebase logout/reset while popup is pending cannot restore a stale session', async t => {
  const f = fixture(t, { deferred: true });
  const pending = f.ui.begin('google');
  await new Promise(resolve => setImmediate(resolve));
  f.ui.reset(); f.complete(); await pending;
  assert.equal(f.session, null);
  assert.equal(f.calls.some(x => x[0] === 'completeFirebaseLogin'), false);
  assert.equal(f.win.document.getElementById('loginButton').disabled, false);
});

test('Firebase failed popup or local request leaves login retryable without legacy redirect', async t => {
  for (const mode of [{ popupError: true }, { apiError: true }]) {
    const f = fixture(t, mode); await f.ui.begin('google');
    assert.equal(f.session, null);
    assert.equal(f.errors.length, 1);
    assert.equal(f.win.document.getElementById('loginButton').disabled, false);
    assert.equal(f.calls.some(x => x[0] === 'completeFirebaseLogin'), false);
  }
});
