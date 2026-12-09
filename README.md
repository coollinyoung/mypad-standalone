# MyPad Standalone｜新北教育帳號專用版

Windows 本機共學牆。資訊組安裝或統一派送，教師點桌面捷徑、完成新北官方驗證即可開始教學。學生從同一校園網路用電腦或手機瀏覽器登入自己的新北帳號。

> **v1.0.11 正式發布準備中（2026-12-10）**：來源候選版 v1.0.11-beta.1 已加入教師 Drive 教材匯入、ZIP 備份與帳號辨識。有效授權保留，完整 ZIP 自動存到該教師 Drive 的 **MyPad** 資料夾；一般教師不填 Google Cloud 或 JSON。真人普通檔案匯入、32 頁 PDF 閱讀、ZIP 上傳下載及隔離還原已通過。正式發布仍待專用 Google 用戶端對外開放、非測試名單帳號及原生 Google 文件轉 PDF 驗收；下方下載暫維持 v1.0.10-beta.2。參閱[教師操作](docs/TEACHER-GOOGLE-DRIVE.md)、[發布者一次性設定](docs/DRIVE-PUBLISHER.md)及[正式版發布說明草稿](docs/releases/v1.0.11.md)。

**[v1.0.10-beta.2｜新北教育帳號專用試用版](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.10-beta.2)**。本次僅更新本機版，雲端版不變。舊版 Firebase／Google 安裝步驟不適用本版。

## 下載與教學

[**v1.0.10-beta.2 最終交付清單**](docs/FINAL-DELIVERY-v1.0.10-beta.2.md)：集中整理安裝程式、資訊組派送包、安裝說明、雙配色簡報、離線包與 AI 接手文件，方便保存及分享。

| 項目                    | 連結                                                                                                                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Windows 11 x64 安裝程式 | [下載 EXE](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-Standalone-Setup-1.0.10-beta.2-x64.exe)                                                           |
| 資訊組派送包            | [下載 ZIP：EXE、派送腳本、文件與校驗碼](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-NTPC-IT-Deployment-1.0.10-beta.2.zip)                                |
| 雙配色 HTML 簡報        | [霧藍・光白](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) · [墨綠・米金](https://coollinyoung.github.io/mypad-standalone/installation/forest.html)                        |
| 完整離線說明包          | [下載 ZIP，解壓縮後開啟 index.html](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-Standalone-Guide-1.0.10-beta.2.zip)                                      |
| 發行內容與 SHA-256      | [Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.10-beta.2) · [校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/SHA256SUMS.txt) |

**驗證範圍：** 78／78 自動測試及 Windows 打包啟動、ZIP 還原／重啟通過。新北教師真人沿用既有綁定登入及資料保存已驗證；學生真人跨裝置測試依使用者要求略過，尚未完成學校派送系統、第二台實體 Windows 靜默安裝或 250 人負載驗收。請先校內試點。詳見[驗證紀錄](docs/VALIDATION.md)。

## 教師的 3 個步驟

1. 安裝後點「MyPad 一鍵開啟看板」。
2. 按「使用新北帳號建立教學空間」，本人完成新北教師登入與資料授權。
3. 選擇或新建課程，從「班級 QR 碼」分享網址與代碼；授課期間保持程式開啟。

不需要 Google Cloud、OAuth JSON、Firebase、GitHub 帳號、DNS 或另架網站。登入仍需網際網路，本機程式提供課堂網站，並非完全離線服務。

## 保留資料與教學功能

原看板、貼文、留言、表情、附件、背景、名單及作者 ID 保留。我的看板、多課程、欄位、分組、相片集、PDF、YouTube、投票、抽籤、文字雲、白板、活動時間、同儕互評、課程分享及 ZIP 備份保留。協同教師改由已加入課程的「新北已驗證教師」名單選取。

**Google/Firebase 登入及 Classroom 匯入不提供。** 目前公開 beta.2 沒有 Drive 選檔；正式版候選新增教師選用的 Drive 教材與備份，仍以新北帳號登入 MyPad。已匯入本機的教材與名單仍可用；新北登入不會自動提供全班名單。未綁定新北的舊帳號，由本機「舊帳號轉換」核對並轉換，確認前自動備份，不依同名或 Email 自動合併。

資料路徑維持 `%APPDATA%\MyPad Standalone\data`，更新不清空資料。完整 ZIP 包含新北身分對應，不含登入狀態或舊服務密鑰。

## 本次介面更新

- 貼文內文與「加入連結」自動產生網頁預覽卡；公開網站有提供封面時顯示縮圖。
- 本機 PDF 附件顯示第一頁；Word、Excel、PowerPoint 與其他附件顯示類型封面、檔名與開啟入口，不把教材送往第三方。
- 右下角 50%～150% 縮放滑桿，點百分比恢復 100%；本分頁／看板重新整理保留比例。
- 齒輪主功能表第一項為「班級 QR 碼」，直接開啟課程 QR 與教師班級代碼。

詳見[縮圖、縮放與 QR 碼說明](docs/POST-PREVIEWS-ZOOM-QR.md)。

## 文件

- [安裝說明](docs/INSTALL.md)
- [資訊組派送](docs/SCHOOL-DEPLOYMENT.md)及 [派送腳本](tools/Deploy-MyPad.ps1)
- [新北登入說明](docs/NTPC-LOGIN.md)
- [教師 Drive 教材與備份](docs/TEACHER-GOOGLE-DRIVE.md)、[維護者發布設定](docs/DRIVE-PUBLISHER.md)及[隱私權政策](https://coollinyoung.github.io/mypad-standalone/privacy.html)
- [本次驗證](docs/NTPC-ONLY-VALIDATION.md)
- [AI 交接](docs/AI-HANDOFF.md)及 [接手提示詞](docs/AI-HANDOFF-PROMPT.md)

Windows 11 x64，預設 TCP 43110。Wi-Fi 須允許互連，防火牆由資訊組限制於授課網段。HTTP 不加密課堂內容，不要轉送至公網。安裝檔尚未簽章，請依校方軟體信任政策部署。

## 開發

執行 `npm ci`、`npm run build`、`npm test`、`npm run pack`。完整安裝包用 `npm run dist`。打包實測使用獨立 `--user-data-dir`。模擬登入不算真人驗收，250 人規則測試不算 250 台實際同時上線。
