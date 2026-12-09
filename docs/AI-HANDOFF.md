# MyPad Windows 本機版｜AI 工作交接手冊

更新日期：2026-12-09。發布版本 **[v1.0.10-beta.2](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.10-beta.2)**，GitHub main 為本版來源；這是新北教育帳號專用試用版，不是完成全校驗收的正式版。

## 專案與必讀文件

- 倉庫：[mypad-standalone](https://github.com/coollinyoung/mypad-standalone)；本機目錄 C:/Users/user/Desktop/Mypad/mypad-standalone。先核對 git status、目前分支、遠端 main 與 package.json。發布整理於 ntpc-only-school-deploy，推送至 main。
- [架構](ARCHITECTURE.md)、[安裝](INSTALL.md)、[派送](SCHOOL-DEPLOYMENT.md)、[新北登入](NTPC-LOGIN.md)、[驗證總覽](VALIDATION.md)、[新增介面](POST-PREVIEWS-ZOOM-QR.md)。
- [公開教學](https://coollinyoung.github.io/mypad-standalone/installation/)與[接手提示詞](AI-HANDOFF-PROMPT.md)。
- **只改本機版。雲端 mypad 與兄弟目錄 github-workshop-publish 不在範圍內。ilovecoollin 雲端測試已停止，不要重啟。**

## 最新產品決策

新北教育帳號為唯一登入。移除 Google/Firebase、Drive 選檔及 Classroom API；本機教材、名單與歷史作者 ID 保留。登入不依賴作者 GitHub 中繼，不需要教師填 OAuth JSON、Firebase 或 DNS。GitHub Pages 只提供公開教學。

新安裝由桌面原生程式發起短期首次認領，再由本人完成新北官方教師驗證。不能讓區網訪客搶先取得擁有權。協同教師從已加入課程的新北已驗證教師主體中選取，不能用 Email 推斷權限。

舊 Google sub 是穩定作者主體，禁止重編。已有 NTPC 綁定直接沿用；未綁定身分經原生管理員選取、10 分鐘單次連結、本人官方驗證、原生確認，確認前自動 ZIP 備份。不重新驗證舊 Google 帳號，管理員需核實本人；不得同名／Email 自動合併。已有另一套課程身分不能直接合併，核准 IPC 不可暴露為 HTTP。

## beta.2 功能與程式位置

- src/server/link-preview.mjs：公開網頁／封面擷取。保留 DNS 公開位址檢查、自己的網卡網段排除、IP 釘選、逐次轉址檢查、限量快取與總逾時。boards.mjs/server.mjs 先驗證成員及貼文，交易外讀網路，回覆前重驗。
- src/web/link-preview*.js：內文與 links[] 預覽；每篇最多 8 張。PDF <=20 MB 在瀏覽器畫第一頁，其他文件為類型封面，不是 Office 實際頁面。不得送第三方轉檔。
- src/web/board-zoom.js：50%～150%、5% 步進、分頁內各看板偏好；僅欄位縮放。
- Index.html/styles.css/client.js/share-client.js：齒輪第一項班級 QR 碼；學生不取得教師代碼。
- src/server/ntpc-migration.mjs 與 desktop 原生 IPC：認領／轉換與備份；保留其拒絕案例測試。

## 證據與未完成驗收

78／78 自動測試通過。候選打包啟動、第二次開啟、離線說明、ZIP 匯出／取消／還原／重啟已通過。新功能以獨立 Chromium、SQLite 和合成師生驗證；公開 Padlet Arcade 連結另以真實網路取得封面。

beta.1 隔離環境的真人新北教師沿用既有綁定，重整、3 個原看板、3 篇貼文、4 個附件／背景及互動資料已核對；beta.2 未重新進行官方真人登入。**學生真人跨裝置依使用者要求略過**。首次認領、未綁定轉換為自動／打包模擬；沒有學校派送系統、第二台實體 Windows 靜默安裝、覆寫原安裝或 250 人負載驗收。不能引用舊 Firebase 手機測試作 NTPC 證據。

私有紀錄：artifacts/ntpc-only-current.json 指向真人隔離目錄；artifacts/ntpc-preview-tests.log、preview-live-result.json 為 beta.2 證據。artifacts 可能包含帳號／教材，禁止整包發布。公開圖片僅使用合成身分、範例 IP／路徑的隔離畫面。

## 打包、派送與維護

程式是 Electron + Node.js/Express + SQLite；前端 HTML/CSS/JavaScript。npm ci、npm run build、npm test；npm run dist 產生 x64 NSIS 安裝檔。原安裝與 %APPDATA%/MyPad Standalone/data 未被本次驗收覆蓋，日後先備份再升級。

Windows 安裝檔、資訊組派送 ZIP、完整指南及兩套簡報 ZIP 在同版 Release。tools/package-it.mjs 產生派送包；tools/build-guides.mjs 更新簡報入口；tools/package-guide.mjs 打包文件與外層 SHA256SUMS；tools/publish.mjs 以 Git credential helper 記憶體憑證發布，要求遠端 main 與 HEAD 相同，逐一下載核對。不要印出憑證。

派送參數 /S /allusers；tools/Deploy-MyPad.ps1 核對 SHA-256 並在使用中拒絕派送。安裝結束不自動啟動，避免 SYSTEM 建立資料；防火牆由資訊組限定授課網段。安裝檔未簽章。docs/installation/content.js 共用 27 頁雙配色內容；用 slides-smoke、docs-smoke、verify-offline-guides 檢查桌機、手機及離線。

舊實驗服務可能仍開啟；不可任意停止或清理未知資料。後續發布或替換原安裝須依當次使用者授權執行。官方登入及權限同意由本人完成，並分開記錄真人、自動、回報及未驗證結果。
