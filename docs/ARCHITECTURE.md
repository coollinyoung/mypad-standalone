# 程式架構與中文導讀

## Firebase Google 登入（v1.0.9）

`src/web/firebase-client.js` 封裝 Firebase Auth popup，使用記憶體 persistence 並在完成後清除 Firebase session。`src/server/firebase-auth.mjs` 以 Google JWK 驗證 RS256、aud／iss／exp／auth_time 與 Google 提供者，取簽章內的 `firebase.identities["google.com"]` 作原 Google subject。`auth.mjs` 以一次性請求、origin、verifier、目前專案與原 session 綁定流程，不以 Email 自動合併。Firebase 不儲存課程。

`googleLoginMode` 選擇 Firebase 或保留的舊 OAuth。選配 Google grant 綁定專案，不能跨模式混用；Picker appId 取 Firebase Web appId 的 project number。備份移除 Firebase 設定、模式與 session，還原保留目的電腦登入設定。build metafile 禁止將 Firestore／Storage／Analytics 意外納入登入 bundle。以下舊 OAuth 章節仍適用回復模式。


## 先看這個資料流

```text
教師桌面程式（Electron；只提供設定、啟動、備份）
  └─ Node HTTP / HTTPS 服務 :43110
       ├─ 教師／學生瀏覽器 → 同源 JSON RPC → 權限驗證 → 教學規則
       ├─ SQLite：看板、身分索引、工作階段、重試收據
       └─ files/*.bin：附件與背景實體
Firebase Google → 本機 ID token 驗簽／原 Google subject → 單次登入交接
舊 OAuth 相容模式 → 公開 HTTPS 中繼頁 → 本機 /auth/callback → 驗證 → 單次登入交接
新北 OpenID 2.0 → 本機 /auth/ntpc/callback → 官方驗簽 → 單次登入交接
```

桌面畫面不執行遠端網頁、不直接顯示 OAuth secret；一般瀏覽器才進行 Google 登入。Node integration 關閉、context isolation 與 sandbox 開啟，preload 僅允許列出的本機操作。

## 閱讀順序

| 檔案 | 責任 |
| --- | --- |
| `src/desktop/main.cjs` | 啟動伺服器、Windows DPAPI、設定與備份還原；所有 IPC 檢查呼叫來源 |
| `src/desktop/preload.cjs` | 提供最小、明確的桌面 API，不開放任意檔案或命令 |
| `src/server/server.mjs` | 檢查網卡 Host、同源請求及 session，依 RPC 白名單派送 |
| `src/server/auth.mjs` | Google code 交換、PKCE、nonce、JWT、Email、單次交接碼與額外授權 |
| `src/server/ntpc-openid.mjs` | 新北 OpenID 2.0，限定官方 HTTPS、簽署欄位與 nonce、discovery 與簽章核對 |
| `src/server/identity-links.mjs` | Google／新北的穩定身分與明確綁定，不改寫原貼文作者 |
| `src/web/account-links-client.js` | 首頁與看板內的登入方式管理、核對身分與確認／取消 |
| `src/server/database.mjs` | SQLite schema、交易、檔案分塊、校驗、備份 |
| `src/server/boards.mjs` | 業務操作、教師／學生權限、複製看板、匯入課程、附件授權 |
| `src/server/google.mjs` | Drive 選檔匯入與 Classroom 班級／名單讀取 |
| `src/server/backup.mjs` | 還原前的唯讀檔案清單、schema 及 SHA-256 驗證 |
| `src/server/backup-archive.mjs` | ZIP64 串流匯出、受限解壓、目的端設定保留與目錄切換回復 |
| `src/desktop/backup-worker.mjs` | 背景執行緒處理快照、壓縮與校驗，不阻塞桌面及學生 HTTP |
| `src/web/client.js` | 看板 UI、登入與 JSON RPC；沿用原教學體驗 |
| `src/web/core.js`、各功能 `.js` | 原 MyPad 純函式教學規則，前後端共同驗證 |
| `docs/oauth.js` | 只轉送 code/state 至受限的區網 callback，不持有憑證 |
| `test/` | 使用隔離 SQLite、假 Google 回應與真實 headless Chrome 測試 |

## 保存語意

SQLite 採 WAL 與 FULL synchronous。一次修改在同步交易內完成，commit 後才回覆成功。重試以操作 ID 與原請求摘要辨識，不能藉相同 ID 覆蓋不同內容。權限在每次伺服器操作重新驗證，不能只依賴前端隱藏按鈕。

大檔每塊有 offset、可重試；檔案寫入 `.part` 後 fsync，完整檔校驗 MD5，再改名為隨機 ID `.bin`，SQLite 另記錄 SHA-256。若檔案改名完成但資料庫交易失敗，下一次重試會驗證已完成檔案、重建索引；不把半個檔案回報為成功。

看板複製使用新識別碼及新附件實體。刪除看板為可還原狀態，不刪原始附件。課程匯入先處於 preparing，附件全部驗證成功才轉 ready，學生看不到匯入中的半成品。

完整備份使用 SQLite VACUUM INTO 一致快照；附件索引取自同一快照。刪除憑證後 secure_delete + VACUUM 移除空閒頁殘留。固定大小緩衝區雜湊，yazl/yauzl 串流 ZIP64。匯入先檢查可用空間，僅接受固定檔名及 64 位十六進位附件名，拒絕重複項目、路徑穿越、連結、加密項目與非預期資料庫 schema。全部 SHA-256 驗證通過才顯示確認。

取消只移除本次暫存目錄；確認後加入目的電腦原 Google 設定，關閉服務，再於同磁碟更名切換資料目錄。原目錄保留，切換失敗回復；完成後重啟。匯入不合併資料、不變更教師擁有權、不帶入來源 session。備份校驗可偵測損壞，不是來源簽章或內容可信度證明。不要在程式運作中只複製 `mypad.sqlite`，忽略 WAL 或附件。

## 認證與授權邊界

Google JWT 檢查 issuer、audience、RS256、到期、nonce、email_verified，Google sub 為身分主鍵。初始擁有者必須符合本機預先設定的教師 Email。班級代碼只准入指定看板，不提供管理權。協同教師權限限定於被邀請看板。

OAuth state 綁定伺服器待處理請求；Google PKCE 保護授權碼交換，前端 verifier 綁定最後單次 handoff。額外 Drive／Classroom 授權必須與原 session 同一人，不能切換另一個 Google 帳號偷換身分。公開回跳頁只允許固定 `/auth/callback` 與 IPv4／localhost；非私人 IPv4 另外限定埠 43110。伺服器再核對實際網卡與待處理請求的來源，不能只信任中繼頁傳回的 state。

本版 HTTP 傳輸與本機未加密資料庫的限制見安裝說明；這些驗證不等於整個網路已加密。Windows DPAPI 也不保護同一 Windows 帳號下的惡意程式。

## 後續維護

新北登入的完整資料流與測試邊界見 [NTPC-LOGIN.md](NTPC-LOGIN.md)。綁定對應與顯示身分存於 settings，因此完整備份保留；短期請求、nonce、session 存於 records，備份會清除。新北 Email 不視為 Google 已驗證 Email，不能直接用於舊有協同教師的 Email 授權。

Electron 固定 45.6.1；DPAPI 的同步 safeStorage API 在此版已驗證，升級 Electron 46 前需依官方 API 遷移並重跑加解密測試。Node SQLite API 在目前 Node 仍可能顯示 experimental 警告，因此發布時固定執行環境並實測。

前端仍保留少量舊版傳輸的相容函式與註解，實際 Windows 入口一律走同源 `/api/rpc`。沒有 `.gs`、Apps Script 密鑰或開發登入入口隨安裝包交付。測試用身分只在測試程序內建立，不是 HTTP 功能。
