# MyPad 本機版 v1.0.10-beta.2｜最終交付清單

整理日期：2026-12-09。適用 **新北教育帳號專用試用版（Prerelease）**。本清單只涵蓋 Windows 本機版；雲端版未改動。

可將[這份交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.10-beta.2.md)加入書籤，或直接分享給教師與資訊組。下載檔固定為 v1.0.10-beta.2；下列 `main` 文件及公開教學網站會隨後續維護更新，本版歷史文件可從 Release 的原始碼標籤查看。

## 安裝、派送與說明

| 項目 | 網址 |
| --- | --- |
| GitHub 專案 | [mypad-standalone](https://github.com/coollinyoung/mypad-standalone) |
| 版本更新說明與全部下載 | [v1.0.10-beta.2 Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.10-beta.2) |
| Windows 11 x64 安裝程式 | [下載 EXE](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-Standalone-Setup-1.0.10-beta.2-x64.exe) |
| 資訊組派送包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-NTPC-IT-Deployment-1.0.10-beta.2.zip) |
| 安裝與升級說明 | [閱讀安裝指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md) |
| 資訊組派送說明 | [閱讀派送指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SCHOOL-DEPLOYMENT.md) |
| 檔案校驗碼 | [SHA256SUMS.txt](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/SHA256SUMS.txt) |

資訊組派送 ZIP 包含同版安裝程式、PowerShell 派送腳本、文件及內部校驗碼。安裝程式尚未簽章，請依校方軟體信任政策部署。

## 雙配色簡報與離線包

| 項目 | 網址 |
| --- | --- |
| 安裝教學首頁 | [公開觀看與下載入口](https://coollinyoung.github.io/mypad-standalone/installation/) |
| 霧藍・光白 HTML 簡報 | [線上觀看](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) |
| 墨綠・米金 HTML 簡報 | [線上觀看](https://coollinyoung.github.io/mypad-standalone/installation/forest.html) |
| 完整離線說明包 | [下載 ZIP，含雙配色簡報與文件](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-Standalone-Guide-1.0.10-beta.2.zip) |
| 霧藍版簡報離線包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-Install-Slides-Blue-1.0.10-beta.2.zip) |
| 墨綠版簡報離線包 | [下載 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-Install-Slides-Forest-1.0.10-beta.2.zip) |

完整離線包請先解壓縮，再開啟 `index.html`；個別簡報包解壓縮後開啟「開始簡報.html」。兩套簡報內容相同，共 27 頁；方向鍵換頁、F 全螢幕、Esc 返回。下載、官方帳號登入與外部網站仍需網路。

本清單是在 v1.0.10-beta.2 發布後新增的 GitHub 文件，未替換已發布的安裝檔或離線 ZIP。

## AI 接手與驗證文件

| 項目 | 網址 |
| --- | --- |
| AI 工作交接手冊 | [閱讀交接手冊](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md) |
| AI 接手提示詞 | [整段複製至新對話](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF-PROMPT.md) |
| 驗證總覽 | [測試結果與限制](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md) |
| 新北登入隔離驗收 | [完整驗收紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/NTPC-ONLY-VALIDATION.md) |
| 本次介面功能 | [縮圖、縮放與班級 QR 碼](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/POST-PREVIEWS-ZOOM-QR.md) |

**驗收註記：**78／78 自動測試，以及 Windows 打包啟動、ZIP 還原／重啟、雙配色簡報桌機／手機／離線檢查通過。發布時，6 個 Release 附件已下載核對 SHA-256。

新北教師真人既有綁定登入與資料保存的證據屬 beta.1 隔離驗收；beta.2 新介面使用合成師生測試，未重新進行官方真人登入。**學生真人跨裝置測試依使用者要求略過**，不能以自動測試或舊 Firebase 手機結果視為通過。校內大量派送、第二台實體 Windows 靜默安裝、原機覆蓋升級與 250 人負載尚未驗收，請先做小規模試點。

後續 AI 僅接手 `mypad-standalone`；**雲端版不要改動，ilovecoollin 的雲端測試已停止。**
