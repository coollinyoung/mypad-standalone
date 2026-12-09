/**
 * Google 官方 SDK 僅在登入期間使用，Firebase session 採記憶體儲存。
 * 成功後交給本機伺服器驗證簽章及原 Google sub，再取得 MyPad session。
 * 不把 Firebase refresh token 存在 localStorage，不連接 Firestore 或上傳教材。
 */
import { initializeApp, deleteApp } from 'firebase/app';
import { initializeAuth, inMemoryPersistence, browserPopupRedirectResolver,
  GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { CLASSROOM_SCOPES } from './classroom.js';

export function createFirebaseClient() {
  let app = null, auth = null, configKey = '', busy = false, generation = 0;
  return {
    configure(providers) {
      const config = providers?.googleMode === 'firebase' ? providers.firebase : null;
      const key = JSON.stringify(config);
      if (key === configKey) return;
      if (app) void deleteApp(app);
      app = null; auth = null; configKey = key;
      if (config) {
        app = initializeApp(config, 'mypad-login-' + ++generation);
        auth = initializeAuth(app, { persistence: inMemoryPersistence, popupRedirectResolver: browserPopupRedirectResolver });
        auth.languageCode = 'zh-TW';
      }
    },
    get enabled() { return !!auth; },
    /** 必須在使用者點擊事件內、第一個 await 之前呼叫，供手機／電腦開啟選帳號視窗。 */
    start(kind = 'login') {
      if (!auth || busy) throw Error('Google 登入尚未就緒，請稍後再試。');
      const current = auth, provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      if (kind === 'drive') provider.addScope('https://www.googleapis.com/auth/drive.file');
      if (kind === 'classroom') CLASSROOM_SCOPES.forEach(scope => provider.addScope(scope));
      busy = true;
      // 立即開始；不可在抓取本機請求後才開 popup，否則手機可能視為非使用者操作。
      const operation = signInWithPopup(current, provider).then(async result => ({
        idToken: await result.user.getIdToken(),
        accessToken: ['drive', 'classroom'].includes(kind) ? GoogleAuthProvider.credentialFromResult(result)?.accessToken : null,
      })).catch(error => {
        const messages = {
          'auth/unauthorized-domain': '此電腦網址尚未加入 Firebase 授權清單，請老師在桌面 Google 設定查看需加入的位址。',
          'auth/popup-blocked': '瀏覽器未開啟 Google 登入視窗，請確認允許這次登入彈出視窗後再按登入。',
          'auth/popup-closed-by-user': 'Google 登入已取消，可再按一次登入。',
          'auth/cancelled-popup-request': 'Google 登入已取消，請重試。',
          'auth/network-request-failed': '無法連線至 Google 登入服務，請確認網路後再試。',
          'auth/operation-not-allowed': '請先在 Firebase Authentication 啟用 Google 登入。',
        };
        throw Error(messages[error.code] || 'Google 登入未完成，請重新選擇帳號。');
      }).finally(async () => { try { await signOut(current); } finally { busy = false; } });
      // 本機請求若比 popup 先失敗，仍處理 Promise 拒絕，避免未捕捉錯誤；呼叫端保留原 Promise。
      operation.catch(() => {});
      return operation;
    },
  };
}
