# MyPad 本機版 v1.0.19｜最終交付清單

整理日期：2026-12-10。適用 **線上更新與資料保留正式版**。本清單只涵蓋 Windows 本機版；雲端版未改動。

可將[這份交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.19.md)加入書籤，或直接分享給教師與資訊組。下載檔固定為 v1.0.19；下列 `main` 文件及公開教學網站會隨後續維護更新，本版歷史文件可從 Release 的原始碼標籤查看。

## 安裝、派送與說明

| 項目 | 網址 |
| --- | --- |
| GitHub 專案 | [mypad-standalone](https://github.com/coollinyoung/mypad-standalone) |
| 版本更新說明與全部下載 | [v1.0.19 Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.19) |
| Windows 11 x64 安裝程式 | [下載 EXE](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Setup-1.0.19-x64.exe) |
| 資訊組派送包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-NTPC-IT-Deployment-1.0.19.zip) |
| 安裝與升級說明 | [閱讀安裝指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md) |
| 資訊組派送說明 | [閱讀派送指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SCHOOL-DEPLOYMENT.md) |
| 檔案校驗碼 | [SHA256SUMS.txt](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/SHA256SUMS.txt) |

資訊組派送 ZIP 包含同版安裝程式、PowerShell 派送腳本、文件及內部校驗碼。安裝程式尚未簽章，請依校方軟體信任政策部署。

## 雙配色簡報與離線包

| 項目 | 網址 |
| --- | --- |
| 安裝教學首頁 | [公開觀看與下載入口](https://coollinyoung.github.io/mypad-standalone/installation/) |
| 霧藍・光白 HTML 簡報 | [線上觀看](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) |
| 墨綠・米金 HTML 簡報 | [線上觀看](https://coollinyoung.github.io/mypad-standalone/installation/forest.html) |
| 完整離線說明包 | [下載 ZIP，含雙配色簡報與文件](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Guide-1.0.19.docs.2.zip) |
| 霧藍版簡報離線包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Install-Slides-Blue-1.0.19.zip) |
| 墨綠版簡報離線包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Install-Slides-Forest-1.0.19.zip) |

完整離線包請先解壓縮，再開啟 `index.html`；個別簡報包解壓縮後開啟「開始簡報.html」。兩套簡報內容相同，共 39 頁；方向鍵換頁、F 全螢幕、Esc 返回。下載、官方帳號登入與外部網站仍需網路。

**完整離線包目前為文件修訂 2（2026-12-10）**：延續修訂 1 的完整 AI 接手提示詞、工作交接手冊與發布後公開下載結果，補正手冊殘留的舊頁數、提示詞章節編號及歷史驗收標示，現行簡報為 39 頁。兩份交接文件與 GitHub 同次提交一致，另有 [SHA-256 校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Guide-1.0.19.docs.2.sha256.txt)。修訂 1 保留歷史快照；原安裝程式、更新清單、派送包與個別簡報 ZIP 不變。最新文件及雙色簡報請下載修訂 2。

**v1.0.18 起，一般安裝、同版重裝及更新保留課程、附件、登入設定與 HTTPS 憑證；更新前自動備份。只有明確重設或解除安裝才清除本機資料及內部備份，外部 ZIP／Drive 備份不刪除。** v1.0.17 第一次直接覆蓋安裝新版，不先解除安裝、不勾重設；之後可從桌面「軟體更新」操作。

兩色簡報與離線包已同步此規則，原先刪除的簡報內容及派送包下載按鈕未加回。

## AI 接手與驗證文件

| 項目 | 網址 |
| --- | --- |
| AI 工作交接手冊 | [閱讀交接手冊](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md) |
| AI 接手提示詞 | [整段複製至新對話](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF-PROMPT.md) |
| 驗證總覽 | [測試結果與限制](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md) |
| 新北登入隔離驗收 | [完整驗收紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/NTPC-ONLY-VALIDATION.md) |
| 本次新增功能 | [線上更新與原機復原](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/ONLINE-UPDATE.md) |

**驗收註記：** 獨立環境由 v1.0.17 升級，課程、貼文、附件、有效工作階段、加密設定及 HTTPS 根憑證保留。程序占用／備份失敗保護、重設與移除另測；精確結果見 [VALIDATION.md](VALIDATION.md)。真人 Drive 分享與手機下載為 v1.0.17 歷史紀錄。

新版本需先依 [HTTPS 操作指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/HTTPS.md) 完成師生裝置信任；一般更新保留憑證，重設或換機才需重新分發。

**學生真人跨裝置測試依使用者要求略過**；合成師生 UI 與舊 Firebase 手機結果不能替代。全校派送、第二台實體 Windows 靜默安裝、全校多使用者更新及 250 人負載未驗收，請先試點。安裝包未簽章。

後續 AI 僅接手 `mypad-standalone`；**雲端版不要改動，ilovecoollin 的雲端測試已停止。**
