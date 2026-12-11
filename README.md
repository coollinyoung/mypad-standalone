# MyPad Windows 本機版

## v1.0.20 正式版・文件修訂 1：學生登入後先選課

學生完成新北登入後先進入「我的看板」，從一般課程網址或班級 QR 開始登入也相同。首頁可輸入班級代碼加入課程，或選擇已加入的課程。返回首頁會切換到 /?view=home，重新整理不會回到舊課程。已登入的課程瀏覽、教師指定課程、文字雲與嵌入活動保留原目的地。

**[最終交付清單](docs/FINAL-DELIVERY-v1.0.20.md)**　[下載 Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.20/MyPad-Standalone-Setup-1.0.20-x64.exe)　[正式 Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.20)

appId tw.mypad.standalone；產品 MyPad Standalone；資料 %APPDATA%/MyPad Standalone/data；HTTPS 43110。保持原本機版的 Google Drive 用戶端與更新公鑰，不混入板橋國小版設定。

這次為原本機版 v1.0.20「文件修訂 1」，同步首次設定、教師登入、HTTPS 與重新整理的操作說明。真人驗收實際在板橋國小版 v1.0.2 完成，原本機版這次沒有重新執行真人驗收；不得將跨版本參考改寫成本版通過。[查看說明與驗收來源](docs/releases/v1.0.20-first-setup-guide.md)。本次僅增加完整離線說明包與校驗檔，原安裝程式及更新清單不變。

## 安裝與操作

- [安裝說明](docs/INSTALL.md)
- [安裝教學與雙配色 HTML 簡報](https://coollinyoung.github.io/mypad-standalone/installation/)
- [完整離線包（文件修訂 1）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.20/MyPad-Standalone-Guide-1.0.20.docs.1.zip)
- [文件修訂 1 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.20/MyPad-Standalone-Guide-1.0.20.docs.1.sha256.txt)
- [學生登入與加入課程](docs/STUDENT-HOME.md)
- [資訊組派送](docs/SCHOOL-DEPLOYMENT.md)
- [HTTPS 信任與連線](docs/HTTPS.md)
- [線上更新與復原](docs/ONLINE-UPDATE.md)
- [多教師與課程 ZIP 轉移](docs/TEACHER-COURSE-TRANSFER.md)
- [Drive 教材及備份](docs/TEACHER-GOOGLE-DRIVE.md)
- [課程簡報與課後下載](docs/COURSE-PRESENTATIONS.md)

一般安裝、同版重裝與更新保留課程、附件、登入設定及 HTTPS 憑證；更新前自動備份，備份失敗停止更新，不在上課中強制重啟。只有明確重設及解除安裝才清除該產品內部資料，外部 ZIP／Drive 備份不刪除。不可恢復歷史版本「每次安裝清除資料」規則。

新北帳號負責登入；Google Drive 為教師選用功能。教師電腦需保持開啟，學生裝置依 HTTPS 指南完成信任，再從同一可互連網路登入。

## 驗證與維護

[本版驗證紀錄](docs/releases/v1.0.20-validation.json) · [驗收與限制](docs/VALIDATION.md) · [AI 工作交接](docs/AI-HANDOFF.md) · [完整 AI 接手提示詞](docs/AI-HANDOFF-PROMPT.md) · [架構](docs/ARCHITECTURE.md)

學生真人跨裝置測試仍依要求略過；模擬登入不能替代官方真人登入。雲端版不要改動，ilovecoollin 測試維持停止。前版 Release 保留，不覆寫已公開資產。

開發：Node.js／Electron、JavaScript、HTML／CSS、SQLite。執行 npm install、npm run build；npm test 進行自動化測試。發布程序與私密設定保護見交接文件。
