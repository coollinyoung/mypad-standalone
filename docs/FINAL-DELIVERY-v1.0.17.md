# MyPad 本機版 v1.0.17｜最終交付清單

整理日期：2026-12-10。適用 **課程簡報與 Google Drive 課後分享正式版**。本清單只涵蓋 Windows 本機版；雲端版未改動。

可將[這份交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.17.md)加入書籤，或直接分享給教師與資訊組。下載檔固定為 v1.0.17；下列 `main` 文件及公開教學網站會隨後續維護更新，本版歷史文件可從 Release 的原始碼標籤查看。

## 安裝、派送與說明

| 項目 | 網址 |
| --- | --- |
| GitHub 專案 | [mypad-standalone](https://github.com/coollinyoung/mypad-standalone) |
| 版本更新說明與全部下載 | [v1.0.17 Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.17) |
| Windows 11 x64 安裝程式 | [下載 EXE](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.17/MyPad-Standalone-Setup-1.0.17-x64.exe) |
| 資訊組派送包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.17/MyPad-NTPC-IT-Deployment-1.0.17.zip) |
| 安裝與升級說明 | [閱讀安裝指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md) |
| 資訊組派送說明 | [閱讀派送指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SCHOOL-DEPLOYMENT.md) |
| 檔案校驗碼 | [SHA256SUMS.txt](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.17/SHA256SUMS.txt) |

資訊組派送 ZIP 包含同版安裝程式、PowerShell 派送腳本、文件及內部校驗碼。安裝程式尚未簽章，請依校方軟體信任政策部署。

## 雙配色簡報與離線包

| 項目 | 網址 |
| --- | --- |
| 安裝教學首頁 | [公開觀看與下載入口](https://coollinyoung.github.io/mypad-standalone/installation/) |
| 霧藍・光白 HTML 簡報 | [線上觀看](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) |
| 墨綠・米金 HTML 簡報 | [線上觀看](https://coollinyoung.github.io/mypad-standalone/installation/forest.html) |
| 完整離線說明包 | [下載 ZIP，含雙配色簡報與文件](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.17/MyPad-Standalone-Guide-1.0.17.zip) |
| 霧藍版簡報離線包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.17/MyPad-Install-Slides-Blue-1.0.17.zip) |
| 墨綠版簡報離線包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.17/MyPad-Install-Slides-Forest-1.0.17.zip) |

完整離線包請先解壓縮，再開啟 `index.html`；個別簡報包解壓縮後開啟「開始簡報.html」。兩套簡報內容相同，共 37 頁；方向鍵換頁、F 全螢幕、Esc 返回。下載、官方帳號登入與外部網站仍需網路。

**v1.0.12 起，每次安裝（含重裝與覆蓋更新）都會重設 MyPad；解除安裝會刪除本機資料庫、課程、附件、背景、登入／Drive 授權及內部備份。** 一般關閉後重開仍保留資料。要保留課程，請事先匯出到外部 ZIP 或 Google Drive，安裝後再主動匯入；不會自動還原。

兩色簡報與離線包已同步此規則，原先刪除的簡報內容及派送包下載按鈕未加回。

## AI 接手與驗證文件

| 項目 | 網址 |
| --- | --- |
| AI 工作交接手冊 | [閱讀交接手冊](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md) |
| AI 接手提示詞 | [整段複製至新對話](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF-PROMPT.md) |
| 驗證總覽 | [測試結果與限制](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md) |
| 新北登入隔離驗收 | [完整驗收紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/NTPC-ONLY-VALIDATION.md) |
| 本次新增功能 | [課程簡報與課後分享](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/COURSE-PRESENTATIONS.md) |

**驗收註記：** 137 項非瀏覽器測試通過。2026-12-10，在獨立資料副本以真人新北教師登入，沿用正式桌面用戶端完成 Google Drive 授權。新建範例教材產生 4 頁 PPTX／PDF 與 2 份附件，實際上傳至 Drive；瀏覽器與不帶登入憑證下載的 ZIP 均與本機 SHA-256 相符。使用者確認手機掃碼、ZIP 下載、解壓縮、PDF 與文字附件成功；未提供手機系統／瀏覽器。停止分享後，Drive 顯示「僅限我使用」，匿名下載轉到 Google 登入頁，不能取得 ZIP。來源及隔離副本的原有 8 看板、11 附件雜湊皆不變。 封裝與文件校驗詳見 [VALIDATION.md](VALIDATION.md)。

新版本需先依 [HTTPS 操作指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/HTTPS.md) 完成師生裝置信任；重裝或換機需重新分發公開憑證。

**學生真人跨裝置測試依使用者要求略過**；合成師生 UI 與舊 Firebase 手機結果不能替代。全校派送、第二台實體 Windows 靜默安裝、原機覆蓋升級及 250 人負載未驗收，請先試點。安裝包未簽章。

後續 AI 僅接手 `mypad-standalone`；**雲端版不要改動，ilovecoollin 的雲端測試已停止。**
