/** Windows 版在一般瀏覽器直接導向 Google；選用服務另開分頁保留正在編輯的內容。 */
import { googleLoginURL } from '../hosted-entry/core.js';
/** 選用 Drive／Classroom 的授權；先核對 Google 網址白名單。 */
export function openGoogleAuthorization(win, url) {
  win.open(googleLoginURL(url), '_blank', 'noopener,noreferrer');
}
/** 沒有 Apps Script iframe，主登入使用原分頁，不需要第二個繼續按鈕。 */
export function createLoginDestination(win) {
  return { navigate(url) { win.location.assign(googleLoginURL(url)); }, cancel() {} };
}
