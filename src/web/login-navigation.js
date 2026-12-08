/** Windows 版直接導向 Google／新北官方頁；選用服務另開分頁保留正在編輯的內容。 */
import { googleLoginURL } from '../hosted-entry/core.js';
/** 選用 Drive／Classroom 的授權；先核對 Google 網址白名單。 */
export function openGoogleAuthorization(win, url) {
  win.open(googleLoginURL(url), '_blank', 'noopener,noreferrer');
}
/** 沒有 Apps Script iframe，主登入使用原分頁，不需要第二個繼續按鈕。 */
export function createLoginDestination(win) {
  return { navigate(value) {
    const url = new URL(value);
    if (url.origin === 'https://openid.ntpc.edu.tw' && url.pathname === '/OpenId/Provider' && !url.username && !url.password)
      win.location.assign(url.href);
    else win.location.assign(googleLoginURL(value));
  }, cancel() {} };
}
