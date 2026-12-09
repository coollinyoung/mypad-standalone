# MyPad Windows 安裝說明簡報

v1.0.9-beta.1 · 2026-12-08 · 27 頁 · 繁體中文。

- `blue.html`：霧藍光白；`forest.html`：墨綠米金。兩套內容相同，可在工具列互相切換。
- 開啟 `index.html` 選擇樣式；離線包解壓縮後也可直接開啟 `開始簡報.html`。
- 方向鍵／Page Up／Page Down 換頁，Home／End 跳首尾，F 全螢幕；Esc 離開圖片、QR 視窗或瀏覽器全螢幕。
- 目錄可跳頁，頁碼保留在網址雜湊，重新整理仍停在同一頁。
- 所有圖片、樣式與程式均在包內，不需要 CDN、第三方字型、登入或本機伺服器。
- Google 登入、下載安裝程式與外部參考連結仍需網路。離線包不包含 Windows 安裝檔。

第 26 頁新增教師 Google／新北帳號綁定實測摘要：相同看板、重整、附件及教師權限；官方驗證與確認綁定由使用者親自完成。驗收使用隔離資料目錄，新北學生真人帳號仍待驗收。詳見 [驗證紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md#ntpc-binding-20261208)。

## 圖片與流程來源

MyPad 桌面圖來自本專案隔離測試程式；IP、路徑改為教學範例，沒有匯入教師密鑰或學生資料。Google Cloud 圖沿用原 MyPad 研習的實際操作截圖，展示範例專案與欄位位置；不是新部署帳號的即時畫面，也不要複製圖中的示範專案／URI 值。

Google 設定流程於 2026-12-09 改為教師自己的 Firebase Authentication，參照 [Firebase Google 登入](https://firebase.google.com/docs/auth/web/google-signin) 與 [網頁應用程式設定](https://firebase.google.com/docs/web/setup)。新模式不需作者 GitHub 回跳、自有網域或 Hosting；Google 介面或政策變動時，以教師實際帳號畫面為準。

## 維護

`content.js` 管理內容；`deck.css` 管理雙配色；`deck.js` 處理互動。`node tools/build-guides.mjs` 產生入口及 QR 圖，`node tools/slides-smoke.mjs` 檢查兩套 27 頁、桌面／手機、離線資源與互動。`node tools/package-guide.mjs` 在安裝檔建置完成後產生各離線 ZIP 與 SHA-256 校驗碼。
