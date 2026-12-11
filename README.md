# MyPad Windows 本機版

## v1.0.24 正式版：看板底列透明

底部「MyPad · 老師的資料，保存在老師的 Windows 電腦。」整列改為透明，移除自訂背景上的米白色底色。文字沿用看板深淺配色，照片背景保留文字陰影；不更動底部操作按鈕的預留空間。

已使用 1.0.23 的教師可從「軟體更新」下載本版，下課後再按「結束授課並更新」。更早版本若遇到更新停住或安裝未啟動，請先完全關閉程式，再下載同產品新版 EXE 覆蓋安裝一次；不要先解除安裝，也不要勾選重設。

**[最終交付清單](docs/FINAL-DELIVERY-v1.0.24.md)**　[下載 Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Setup-1.0.24-x64.exe)　[正式 Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.24)

**文件修訂 1（2026-12-11）**：本台正式安裝已由 v1.0.23 線上更新至 v1.0.24，3 個看板、登入設定與 HTTPS 憑證保留。先前誤開的 Footer Lab 測試入口已停用；請從正式桌面捷徑啟動。[正式更新與測試殘留處理](docs/releases/v1.0.24-formal-update.md)。程式版號及安裝檔不變。

## 安裝、教學與維護

- [安裝說明](docs/INSTALL.md)／[線上更新與復原](docs/ONLINE-UPDATE.md)
- [安裝教學與雙配色簡報](https://coollinyoung.github.io/mypad-standalone/installation/)／[完整離線包（文件修訂 1）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Guide-1.0.24.docs.1.zip)
- [學生首頁與加入課程](docs/STUDENT-HOME.md)／[HTTPS 信任](docs/HTTPS.md)
- [資訊組派送](docs/SCHOOL-DEPLOYMENT.md)／[課程 ZIP 轉移](docs/TEACHER-COURSE-TRANSFER.md)
- [教師 Drive](docs/TEACHER-GOOGLE-DRIVE.md)／[課程簡報與課後下載](docs/COURSE-PRESENTATIONS.md)
- [本版驗證](docs/releases/v1.0.24-validation.json)／[歷史驗收與限制](docs/VALIDATION.md)
- [AI 工作交接](docs/AI-HANDOFF.md)／[完整 AI 接手提示詞](docs/AI-HANDOFF-PROMPT.md)

一般安裝、同版重裝與更新保留課程、附件、登入設定及 HTTPS 憑證；更新前自動備份，備份失敗停止更新，不在上課中強制重啟。只有明確重設或解除安裝才清除本產品內部資料；外部 ZIP／Drive 備份不刪除。

appId `tw.mypad.standalone`；產品 `MyPad Standalone`；資料 `%APPDATA%/MyPad Standalone/data`；HTTPS 43110。兩個 Windows 版本各自保存 Google Drive 用戶端與更新公鑰，不混用。

新北教育帳號負責登入，Google Drive 只供教師自選教材、備份與課後分享。學生登入先到「我的看板」，可加入或選擇自己的課程。

真人首次設定、教師登入、Windows HTTPS 信任與首頁重整來源為板橋國小版 v1.0.2；只能作參考，不得改寫成原本機版此次真人驗收。學生真人跨裝置登入測試仍維持略過。本次未重做新北／Google 真人授權、手機信任、第二台實體 Windows、全校派送或 250 人負載；本次新增本台正式安裝線上更新及既有資料核對；沒有重設或解除安裝，未另驗證一般權限起始的 UAC 同意流程。雲端版不要改動，ilovecoollin 測試維持停止。舊版 Release 與文件修訂保留歷史快照，不覆寫。

開發：Node.js／Electron、JavaScript、HTML／CSS、SQLite；`npm run build` 建置，`npm test` 驗證，發布程序見交接文件。

MyPad由板橋國小 楊凱文製作<br>
[Email:coollinyoung@gmail.com](mailto:coollinyoung@gmail.com)
