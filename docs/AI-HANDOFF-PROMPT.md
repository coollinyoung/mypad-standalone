# MyPad Windows 桌面版｜AI 接手提示詞

> 最新基準：**v1.0.9-beta.1**，Firebase Google 登入版，仍為 prerelease。必讀 [本版發布與驗收](releases/v1.0.9-beta.1.md) 及 [新版安裝說明](INSTALL.md)。下方 v1.0.8 紀錄屬歷史快照。

Firebase 模式不依賴作者 GitHub 回跳；只儲存 Authentication 身分，教材仍在本機。原 Google subject、課程資格與新北綁定不得改成 Firebase UID。正式程式設定保留舊 OAuth 作回復用。90 項自動測試及隔離師生登入／電腦重整通過，手機成功由使用者回報且新貼文已核對，手機平台未回報。未重測新北學生真人或 250 人。禁止把 `artifacts/` 的 Firebase 設定、登入 session、資料庫、學生個資與截圖公開。雲端版未修改。


更新日期：2026-12-09。

開啟新的 AI 對話，複製下方整段文字，再將最後的「這次要做的工作」換成您的需求。GitHub 程式碼區塊右上角有複製按鈕。

完整背景請見 [Windows 桌面版 AI 工作交接手冊](AI-HANDOFF.md)；另一版本請使用 [雲端版提示詞](https://github.com/coollinyoung/mypad/blob/main/docs/AI-HANDOFF-PROMPT.md)。版本與實測數據是交接快照，接手時仍須核對最新文件。

```text
請接手維護 MyPad Windows 桌面版。先閱讀交接文件及目前程式，再依本次需求繼續工作。

【GitHub】
https://github.com/coollinyoung/mypad-standalone

【必讀文件】
1. README.md
   https://github.com/coollinyoung/mypad-standalone/blob/main/README.md
2. docs/AI-HANDOFF.md
   https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md
3. docs/ARCHITECTURE.md：程式架構。
4. docs/INSTALL.md：安裝、連線、升級與備份還原。
5. docs/NTPC-LOGIN.md：新北登入與 Google 帳號綁定。
6. docs/VALIDATION.md，以及 docs/releases/ 中最新發布說明。

【專案定位】
這是 Windows 11 x64 獨立安裝版：
- Electron 桌面管理與一鍵啟動。
- Node.js 服務與 SQLite 資料庫。
- 附件與背景保存在教師電腦。
- 師生以一般瀏覽器使用，學生主要從同一校園網路／Wi-Fi 連入。
- Google 預設可使用教師自己的 Firebase Authentication，不需 GitHub 中繼；舊 OAuth 保留回復。支援新北 OpenID 登入，經本人驗證及確認後可綁定。

安裝與雙配色 HTML 教學：
https://coollinyoung.github.io/mypad-standalone/

交接基準為 v1.0.9-beta.1，仍是 prerelease；開始前請核對最新版本。

【工作目錄】
若在原維護電腦，正確目錄是：
C:\Users\user\Desktop\Mypad\mypad-standalone

若在新環境，請 clone 上述倉庫，以實際 checkout 目錄為準。
預設正式資料位於：
%APPDATA%\MyPad Standalone\data\

【注意事項】
- 先查看 Git 狀態，保留未提交工作；不要混用雲端 Apps Script 的保存與部署方式。
- 原正式資料不可拿來直接覆寫測試。使用新的 --user-data-dir、隔離資料庫及獨立建置目錄。
- 不要在原教學電腦直接執行 tools/install-smoke.mjs，避免影響既有安裝；安裝／移除驗收應使用可丟棄環境。
- 預設連線埠為 43110；未配置 TLS 時使用 HTTP。localhost 只供同機，不能分享給學生。
- 師生主入口應顯示各自「我的看板」；加入資格與原課程需跨重新整理、重登及程式重啟保留。
- 完整備份 ZIP 與課程分享包不同。備份還原須遵循既有一致快照、校驗及回復流程，不可只複製運行中的 SQLite 主檔。
- 新北使用 OpenID 2.0，不是 Google OpenID Connect。不可略過官方驗證、nonce 或回跳網址檢查。
- 不可依同名、同 Email 自動合併帳號，也不可直接改資料庫跳過確認綁定。
- Google／新北教師綁定已在隔離環境驗收；新北學生真人帳號、第二台 Windows 完整移機及桌面版 250 人負載仍有驗收缺口。
- 不把雲端版的負載結果、模擬角色或教師學生檢視當成桌面版真人驗收。
- Firebase Google 登入不依賴作者 GitHub；沿用原 Google subject，不能改成 Firebase UID 或用 Email 自動合併。GitHub Pages 只供新模式下載／教學，docs/oauth.html 和 docs/oauth.js 為舊 OAuth 相容保留。
- 不索取密碼或驗證碼，不公開密鑰、token、session、資料庫或私有 artifacts。必要官方授權由本人完成。
- 已授權且必要的工作直接完成，不必逐項重新詢問；需要本人操作時清楚說明原因。

【完成後】
說明修改內容、測試環境、測試結果、限制與版本。
若本次包含發布，更新 Windows 安裝包、安裝說明、雙配色 HTML 簡報及離線包，核對下載與 SHA-256。
分別交代「已建置」「已安裝」「已發布」的實際狀態，並更新交接手冊。

【這次要做的工作】
〔請在這裡填入需求〕
```
