# MyPad Standalone｜新北教育帳號專用版

Windows 本機共學牆。資訊組安裝或統一派送，教師點桌面捷徑、完成新北官方驗證即可開始教學。學生從同一校園網路用電腦或手機瀏覽器登入自己的新北帳號。

**HTTPS 與版面候選版（2026-12-10）：[v1.0.14-rc.4](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.14-rc.4)。** 修正首頁三個帳號按鈕重疊；Windows 預設 HTTPS，每台電腦獨立憑證，提供本人確認信任與公開憑證匯出。**學生裝置需另外信任，不能免設定且無警告。** 120 項非瀏覽器測試、HTTPS 合成登入／重啟保存及桌機／手機寬度版面通過；原生信任與真人 HTTPS 尚待驗收。請讀 [HTTPS 操作說明](docs/HTTPS.md) 及[驗收紀錄](docs/VALIDATION.md)。一般正式下載／簡報與派送包仍為 v1.0.13；新版安裝前務必先做外部 ZIP 備份。

**[v1.0.13｜Windows 11 正式版](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.13)**（2026-12-10）。修正多分頁首次登入互相覆寫驗證資料；登入資料改按分頁隔離，儲存失敗會在跳轉前提示，逾時／遺失提供桌面重試步驟。

**v1.0.12 起，每次安裝（含重裝與覆蓋更新）都會重設 MyPad；解除安裝會刪除本機資料庫、課程、附件、背景、登入／Drive 授權及內部備份。** 一般關閉後重開仍保留資料。要保留課程，請事先匯出到外部 ZIP 或 Google Drive，安裝後再主動匯入；不會自動還原。 詳見[安裝與移除政策](docs/INSTALL-LIFECYCLE.md)。

Google 原生文件轉 PDF、一般 PDF 匯入與 Drive ZIP 備份沿用 v1.0.11 功能。一般重啟會沿用有效授權；重新安裝後需重新授權。備份保存到實際授權教師的 **Drive／MyPad** 資料夾。參閱[教師操作](docs/TEACHER-GOOGLE-DRIVE.md)、[驗收結果](docs/VALIDATION.md)與[版本說明](docs/releases/v1.0.13.md)。

## 下載與教學

[**v1.0.13 最終交付清單**](docs/FINAL-DELIVERY-v1.0.13.md)：集中整理安裝程式、資訊組派送包、安裝說明、雙配色簡報、離線包與 AI 接手文件，方便保存及分享。

| 項目                    | 連結                                                                                                                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Windows 11 x64 安裝程式 | [下載 EXE](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.13/MyPad-Standalone-Setup-1.0.13-x64.exe)                                                           |
| 資訊組派送包            | [下載 ZIP：EXE、派送腳本、文件與校驗碼](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.13/MyPad-NTPC-IT-Deployment-1.0.13.zip)                                |
| 雙配色 HTML 簡報        | [霧藍・光白](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) · [墨綠・米金](https://coollinyoung.github.io/mypad-standalone/installation/forest.html)                        |
| 完整離線說明包          | [下載 ZIP，解壓縮後開啟 index.html](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.13/MyPad-Standalone-Guide-1.0.13.zip)                                      |
| 發行內容與 SHA-256      | [Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.13) · [校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.13/SHA256SUMS.txt) |

2026-12-10：兩色簡報與三份離線包同步首次登入與逾時重試步驟，保留全新安裝、外部備份及移除資料規則，維持 28 頁。先前要求刪除的簡報內容與派送包下載按鈕未加回。

**本次驗證：** 102 項非瀏覽器自動測試通過（新增 5 項登入回歸）。獨立 Chromium 實測兩個分頁開始建立、第一分頁合成驗證返回、教師首頁、投稿及重新整理保存。官方提供者使用測試替身；後續家中第二台 Windows 真人重試已回報失敗，詳見最新診斷紀錄。 詳見[驗證紀錄](docs/VALIDATION.md)。

## 教師的 3 個步驟

1. 安裝後點「MyPad 一鍵開啟看板」。
2. 按「使用新北帳號建立教學空間」，本人完成新北教師登入與資料授權。
3. 選擇或新建課程，從「班級 QR 碼」分享網址與代碼；授課期間保持程式開啟。

不需要 Google Cloud、OAuth JSON、Firebase、GitHub 帳號、DNS 或另架網站。登入仍需網際網路，本機程式提供課堂網站，並非完全離線服務。

## 教學功能與資料管理

正常使用時，看板、貼文、留言、表情、附件、背景、名單及作者 ID 持續保存；安裝／移除時依上方清理規則處理。我的看板、多課程、欄位、分組、相片集、PDF、YouTube、投票、抽籤、文字雲、白板、活動時間、同儕互評、課程分享及 ZIP 備份保留。協同教師改由已加入課程的「新北已驗證教師」名單選取。

**Google/Firebase 登入及 Classroom 匯入不提供。** v1.0.11 提供教師選用的 Drive 教材與備份，仍以新北帳號登入 MyPad。已匯入本機的教材與名單仍可用；新北登入不會自動提供全班名單。未綁定新北的舊帳號，由本機「舊帳號轉換」核對並轉換，確認前自動備份，不依同名或 Email 自動合併。

資料路徑維持 `%APPDATA%\MyPad Standalone\data`。重新安裝後是全新環境，需要舊課程時請主動匯入外部 ZIP。完整 ZIP 包含新北身分對應，不含登入狀態或舊服務密鑰。

## 本次介面更新

- 貼文內文與「加入連結」自動產生網頁預覽卡；公開網站有提供封面時顯示縮圖。
- 本機 PDF 附件顯示第一頁；Word、Excel、PowerPoint 與其他附件顯示類型封面、檔名與開啟入口，不把教材送往第三方。
- 右下角 50%～150% 縮放滑桿，點百分比恢復 100%；本分頁／看板重新整理保留比例。
- 齒輪主功能表第一項為「班級 QR 碼」，直接開啟課程 QR 與教師班級代碼。

詳見[縮圖、縮放與 QR 碼說明](docs/POST-PREVIEWS-ZOOM-QR.md)。

## 文件

**AI 接手請先讀：[完整接手提示詞](docs/AI-HANDOFF-PROMPT.md) → [工作交接手冊](docs/AI-HANDOFF.md)。** 2026-12-10 已同步 rc.2 的 H03 實際診斷、v1.0.14-rc.3 Cookie 修正候選版、安裝移除規則、驗收限制與 11 項簡報刪除要求。兩色線上／離線簡報維持 28 頁及 v1.0.13，已刪除內容及派送包下載入口不要再加回；學生真人跨裝置測試已略過，雲端版不可改動，ilovecoollin 雲端測試維持停止。技術驗收紀錄與既有資訊組派送包仍保留。

- [安裝說明](docs/INSTALL.md)
- [資訊組派送](docs/SCHOOL-DEPLOYMENT.md)及 [派送腳本](tools/Deploy-MyPad.ps1)
- [新北登入說明](docs/NTPC-LOGIN.md)
- [教師 Drive 教材與備份](docs/TEACHER-GOOGLE-DRIVE.md)、[維護者發布設定](docs/DRIVE-PUBLISHER.md)及[隱私權政策](https://coollinyoung.github.io/mypad-standalone/privacy.html)
- [本次驗證](docs/NTPC-ONLY-VALIDATION.md)
- [AI 交接](docs/AI-HANDOFF.md)及 [接手提示詞](docs/AI-HANDOFF-PROMPT.md)

Windows 11 x64，預設 TCP 43110。Wi-Fi 須允許互連，防火牆由資訊組限制於授課網段。HTTP 不加密課堂內容，不要轉送至公網。安裝檔尚未簽章，請依校方軟體信任政策部署。

## 開發

執行 `npm ci`、`npm run build`、`npm test`、`npm run pack`。完整安裝包用 `npm run dist`。打包實測使用獨立 `--user-data-dir`。模擬登入不算真人驗收，250 人規則測試不算 250 台實際同時上線。
