/**
 * Firebase 僅處理 Google 身分驗證；教材、權限、附件與 MyPad session 仍在本機。
 * 不需要 service-account 私鑰。以 Google 公開金鑰驗證 Firebase ID token，
 * 並取受簽章保護的 google.com subject，而不是 Firebase UID 或瀏覽器傳來的 Email。
 * 如此才能保留既有 Google sub、貼文作者與新北綁定，不以同 Email 偷偷合併帳號。
 */
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { fail } from '../web/core.js';

const keys = createRemoteJWKSet(new URL(
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com',
), { timeoutDuration: 15000 });

/** 只接受 Firebase 的公開 Web 設定；拒收服務帳戶與私鑰。 */
export function firebaseConfiguration(input) {
  const v = input?.firebaseConfig || input;
  if (!v || v.private_key || v.client_secret || v.type === 'service_account' ||
      !/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(v.projectId || '') ||
      !/^AIza[A-Za-z0-9_-]{35}$/.test(v.apiKey || '') ||
      !/^1:\d+:web:[a-zA-Z0-9]+$/.test(v.appId || '') ||
      !/^[a-z0-9][a-z0-9-]*\.firebaseapp\.com$/.test(v.authDomain || ''))
    fail('CONFIG', '請貼上 Firebase 網頁應用程式的 JSON 設定（apiKey、authDomain、projectId、appId），不要使用服務帳戶私鑰。');
  // 預設 authDomain 不一定等於 projectId；以 Firebase Console 實際提供的值為準。
  return Object.fromEntries(['apiKey', 'authDomain', 'projectId', 'appId'].map(k => [k, v[k]]));
}

export async function verifyFirebaseToken(token, projectId, verificationKeys = keys) {
  return (await jwtVerify(token, verificationKeys, {
    issuer: 'https://securetoken.google.com/' + projectId,
    audience: projectId,
    algorithms: ['RS256'],
    requiredClaims: ['exp', 'iat', 'sub', 'auth_time'],
    clockTolerance: 10,
  })).payload;
}

/** 防止使用別的專案、匿名／密碼登入或舊的 Firebase session 冒充本次 Google 驗證。 */
export function firebaseGoogleIdentity(claims, projectId, startedAt, now = Date.now()) {
  const seconds = Math.floor(now / 1000), identities = claims?.firebase?.identities?.['google.com'];
  if (!claims || claims.aud !== projectId || claims.iss !== 'https://securetoken.google.com/' + projectId ||
      typeof claims.sub !== 'string' || !claims.sub || claims.sub.length > 128 ||
      !Number.isFinite(claims.exp) || claims.exp <= seconds ||
      !Number.isFinite(claims.iat) || claims.iat > seconds + 10 ||
      !Number.isFinite(claims.auth_time) || claims.auth_time > seconds + 10 ||
      claims.auth_time < Math.floor(startedAt / 1000) - 30 ||
      claims.firebase?.sign_in_provider !== 'google.com' || claims.firebase?.tenant ||
      !Array.isArray(identities) || identities.length !== 1 || !/^\d{1,128}$/.test(identities[0]) ||
      claims.email_verified !== true || typeof claims.email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(claims.email))
    fail('OAUTH', 'Google 身分驗證未通過，請重新選擇 Google 帳號登入。');
  return { subject: identities[0], profile: {
    email: claims.email.toLowerCase(), name: String(claims.name || claims.email).slice(0, 100),
  } };
}
