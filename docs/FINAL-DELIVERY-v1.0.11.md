# MyPad 本機版 v1.0.11｜最終交付清單

整理日期：2026-12-10。適用 **新北登入、教師 Drive 教材與備份正式版**。本清單只涵蓋 Windows 本機版；雲端版未改動。

可將[這份交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.11.md)加入書籤，或直接分享給教師與資訊組。下載檔固定為 v1.0.11；下列 `main` 文件及公開教學網站會隨後續維護更新，本版歷史文件可從 Release 的原始碼標籤查看。

## 安裝、派送與說明

| 項目 | 網址 |
| --- | --- |
| GitHub 專案 | [mypad-standalone](https://github.com/coollinyoung/mypad-standalone) |
| 版本更新說明與全部下載 | [v1.0.11 Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.11) |
| Windows 11 x64 安裝程式 | [下載 EXE](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.11/MyPad-Standalone-Setup-1.0.11-x64.exe) |
| 資訊組派送包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.11/MyPad-NTPC-IT-Deployment-1.0.11.zip) |
| 安裝與升級說明 | [閱讀安裝指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md) |
| 資訊組派送說明 | [閱讀派送指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SCHOOL-DEPLOYMENT.md) |
| 檔案校驗碼 | [SHA256SUMS.txt](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.11/SHA256SUMS.txt) |

資訊組派送 ZIP 包含同版安裝程式、PowerShell 派送腳本、文件及內部校驗碼。安裝程式尚未簽章，請依校方軟體信任政策部署。

## 雙配色簡報與離線包

| 項目 | 網址 |
| --- | --- |
| 安裝教學首頁 | [公開觀看與下載入口](https://coollinyoung.github.io/mypad-standalone/installation/) |
| 霧藍・光白 HTML 簡報 | [線上觀看](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) |
| 墨綠・米金 HTML 簡報 | [線上觀看](https://coollinyoung.github.io/mypad-standalone/installation/forest.html) |
| 完整離線說明包 | [下載 ZIP，含雙配色簡報與文件](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.11/MyPad-Standalone-Guide-1.0.11.zip) |
| 霧藍版簡報離線包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.11/MyPad-Install-Slides-Blue-1.0.11.zip) |
| 墨綠版簡報離線包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.11/MyPad-Install-Slides-Forest-1.0.11.zip) |

完整離線包請先解壓縮，再開啟 `index.html`；個別簡報包解壓縮後開啟「開始簡報.html」。兩套簡報內容相同，共 28 頁；方向鍵換頁、F 全螢幕、Esc 返回。下載、官方帳號登入與外部網站仍需網路。

2026-12-10 教學修訂：刪除指定說明段落與驗收頁，三份離線包同步更新，下載網址不變。安裝程式與資訊組派送包維持原 v1.0.11。

同日追加修訂：兩色簡報移除派送包下載項目，末頁改為 Windows 安裝程式直接下載；三份離線包同步。簡報維持 28 頁，本清單中的資訊組下載連結仍保留。

## AI 接手與驗證文件

| 項目 | 網址 |
| --- | --- |
| AI 工作交接手冊 | [閱讀交接手冊](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md) |
| AI 接手提示詞 | [整段複製至新對話](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF-PROMPT.md) |
| 驗證總覽 | [測試結果與限制](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md) |
| 新北登入隔離驗收 | [完整驗收紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/NTPC-ONLY-VALIDATION.md) |
| 本次介面功能 | [縮圖、縮放與班級 QR 碼](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/POST-PREVIEWS-ZOOM-QR.md) |

**驗收註記：**106／106 自動測試通過。正式用戶端真人授權、原生文件轉 PDF、普通 PDF 匯入、兩次 Drive ZIP 備份下載與獨立還原通過；8 看板、7 貼文、11 檔案一致。Windows 打包啟動與重啟、雙配色 29 頁／離線包檢查通過。各 Release 發布檔下載核對 SHA-256。

**學生真人跨裝置測試依使用者要求略過**；合成師生 UI 與舊 Firebase 手機結果不能替代。全校派送、第二台實體 Windows 靜默安裝、原機覆蓋升級及 250 人負載未驗收，請先試點。安裝包未簽章。

後續 AI 僅接手 `mypad-standalone`；**雲端版不要改動，ilovecoollin 的雲端測試已停止。**
