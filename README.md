# MyPad Standalone｜新北教育帳號專用版

## v1.0.19：線上更新，保留原課程

本版另修正大型安裝包在較慢連線下載時的逾時問題。桌面管理視窗新增「軟體更新」。檢查、下載後由老師確認結束授課，先備份再更新；沒有強制重啟。v1.0.17 第一次需直接執行新版安裝器，不要先移除、不勾選重設。[操作指南](docs/ONLINE-UPDATE.md)。

Windows 本機共學牆。資訊組安裝或統一派送，教師點桌面捷徑、完成新北官方驗證即可開始教學。學生從同一校園網路用電腦或手機瀏覽器登入自己的新北帳號。

**[v1.0.19｜Windows 11 正式版](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.19)**（2026-12-10）。新增線上更新與更新前備份；沿用課程簡報 PPTX／PDF、下載 QR 碼、Google Drive 課後教材 ZIP 與停止分享。[操作與限制](docs/COURSE-PRESENTATIONS.md)。原有多教師、協同教學與課程 ZIP 轉移保留。

**學生裝置首次使用需信任教師電腦的公開憑證。** 詳見 [HTTPS 操作說明](docs/HTTPS.md)。正式發布不代表所有現場環境均已驗收：Windows 原生信任、手機憑證與家中真人 HTTPS 仍待確認，學生真人跨裝置依先前要求略過；校內請先試點。

**v1.0.18 起，一般安裝、同版重裝及更新保留課程、附件、登入設定與 HTTPS 憑證；更新前自動備份。只有明確選擇「重設」或解除安裝才清除本機資料及內部備份。外部 ZIP 與 Drive 備份不刪除。** 詳見[線上更新](docs/ONLINE-UPDATE.md)與[安裝資料政策](docs/INSTALL-LIFECYCLE.md)。

Google 原生文件轉 PDF、一般 PDF 匯入與 Drive ZIP 備份沿用 v1.0.11 功能。一般重啟會沿用有效授權；一般更新保留有效授權。備份保存到實際授權教師的 **Drive／MyPad** 資料夾。參閱[教師操作](docs/TEACHER-GOOGLE-DRIVE.md)、[驗收結果](docs/VALIDATION.md)與[版本說明](docs/releases/v1.0.19.md)。

## 下載與教學

[**v1.0.19 最終交付清單（含文件修訂 2）**](docs/FINAL-DELIVERY-v1.0.19.md)：集中整理安裝程式、資訊組派送包、安裝說明、雙配色簡報、離線包與 AI 接手文件，方便保存及分享。

| 項目                    | 連結                                                                                                                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Windows 11 x64 安裝程式 | [下載 EXE](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Setup-1.0.19-x64.exe)                                                           |
| 資訊組派送包            | [下載 ZIP：EXE、派送腳本、文件與校驗碼](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-NTPC-IT-Deployment-1.0.19.zip)                                |
| 雙配色 HTML 簡報        | [霧藍・光白](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) · [墨綠・米金](https://coollinyoung.github.io/mypad-standalone/installation/forest.html)                        |
| 完整離線說明包          | [下載 ZIP，解壓縮後開啟 index.html](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Guide-1.0.19.docs.2.zip)                                      |
| 發行內容與 SHA-256      | [Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.19) · [校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/SHA256SUMS.txt) |

2026-12-10：Windows 安裝程式、資訊組派送包、雙配色 39 頁 HTML 簡報、三份離線包與 AI 文件同步 v1.0.19。第 30 頁保留透明背景，第 31–33 頁介紹多教師與課程轉移，第 34–36 頁介紹簡報及課後分享，第 37–38 頁介紹更新與備份，第 39 頁為下載；先前刪除的簡報內容與派送包下載按鈕未加回。

本版測試、封裝與瀏覽器檢查分別記錄於[驗證紀錄](docs/VALIDATION.md)，不將歷史真人驗收當成本次結果。發布建置不執行產品安裝器、不修改系統信任或原課程。

## 開始使用

1. 有舊課程先另存完整 ZIP，再安裝並點「MyPad 一鍵開啟看板」。
2. 在桌面「HTTPS 連線」核對公開憑證指紋，由本人確認信任目前 Windows 使用者。
3. 按「使用新北帳號建立教學空間」，完成新北官方驗證後選擇或新建課程。
4. 匯出公開 `.cer`，由資訊組協助學生裝置信任，再分享 HTTPS 班級 QR 與代碼；授課期間保持程式開啟。

一般教師不需建立 Google Cloud、填 OAuth JSON 或設定網域。登入仍需網際網路；本機程式提供課堂網站，各裝置首次憑證信任不能省略。

## 教學功能與資料管理

正常使用時，看板、貼文、留言、表情、附件、背景、名單及作者 ID 持續保存；安裝／移除時依上方清理規則處理。我的看板、多課程、欄位、分組、相片集、PDF、YouTube、投票、抽籤、文字雲、白板、活動時間、同儕互評、課程分享及 ZIP 備份保留。協同教師改由已加入課程的「新北已驗證教師」名單選取。

**Google/Firebase 登入及 Classroom 匯入不提供。** v1.0.11 提供教師選用的 Drive 教材與備份，仍以新北帳號登入 MyPad。已匯入本機的教材與名單仍可用；新北登入不會自動提供全班名單。未綁定新北的舊帳號，由本機「舊帳號轉換」核對並轉換，確認前自動備份，不依同名或 Email 自動合併。

資料路徑維持 `%APPDATA%\MyPad Standalone\data`。更新保留原課程；換機時可主動匯入外部 ZIP。完整 ZIP 包含新北身分對應，不含登入狀態或舊服務密鑰。

## 課程簡報與課後分享

看板擁有者按頁首「匯出課程簡報」，選取欄位與配色，產生 PPTX、PDF 及附件下載 QR 碼。預設排除學員作品、姓名與留言。現場連結七天有效；選用 Drive 分享後，老師關機仍可下載，需主動停止公開連結。這是教材快照，不能還原為看板。詳見[課程簡報指南](docs/COURSE-PRESENTATIONS.md)。

## 教師獨立使用與課程轉移

每位經新北官方驗證的教師都可建立自己的看板。加入另一位教師的課程後，須由該課程管理者明確授予協同權限；教師身分不代表可管理所有看板。

看板擁有者可從「班級與資料」匯出完整課程 ZIP；接手教師在「我的看板」匯入，建立自己的新看板與班級代碼，保留原作者、學生互動與附件，不覆寫其他課程。完整操作與三種 ZIP 的差異見[課程轉移指南](docs/TEACHER-COURSE-TRANSFER.md)。

## 既有介面功能

- 貼文內文與「加入連結」自動產生網頁預覽卡；公開網站有提供封面時顯示縮圖。
- 本機 PDF 附件顯示第一頁；Word、Excel、PowerPoint 與其他附件顯示類型封面、檔名與開啟入口，不把教材送往第三方。
- 右下角 50%～150% 縮放滑桿，點百分比恢復 100%；本分頁／看板重新整理保留比例。
- 齒輪主功能表第一項為「班級 QR 碼」，直接開啟課程 QR 與教師班級代碼。

詳見[縮圖、縮放與 QR 碼說明](docs/POST-PREVIEWS-ZOOM-QR.md)。

## 文件

**AI 接手請先讀：[完整接手提示詞](docs/AI-HANDOFF-PROMPT.md) → [工作交接手冊](docs/AI-HANDOFF.md)。** 正式發布 v1.0.19；文件保留 H03 診斷、Cookie 綁定、HTTPS 信任與安裝移除規則。兩色線上／離線簡報均為 39 頁，11 項刪除內容不得加回。學生真人跨裝置測試已略過；雲端版不可改動，ilovecoollin 雲端測試維持停止。

- [安裝說明](docs/INSTALL.md)與 [HTTPS 憑證操作](docs/HTTPS.md)
- [資訊組派送](docs/SCHOOL-DEPLOYMENT.md)及 [派送腳本](tools/Deploy-MyPad.ps1)
- [新北登入說明](docs/NTPC-LOGIN.md)
- [教師 Drive 教材與備份](docs/TEACHER-GOOGLE-DRIVE.md)、[維護者發布設定](docs/DRIVE-PUBLISHER.md)及[隱私權政策](https://coollinyoung.github.io/mypad-standalone/privacy.html)
- [本次驗證](docs/NTPC-ONLY-VALIDATION.md)
- [AI 交接](docs/AI-HANDOFF.md)及 [接手提示詞](docs/AI-HANDOFF-PROMPT.md)

Windows 11 x64，預設 TCP 43110。Wi-Fi 須允許互連，防火牆由資訊組限制於授課網段。課堂網站使用 HTTPS；各裝置需信任本機公開憑證，勿將授課服務直接轉送至公網。安裝檔尚未簽章，請依校方軟體信任政策部署。

## 開發

v1.0.19 的回歸與獨立安裝驗收見[驗證紀錄](docs/VALIDATION.md)：v1.0.17 升級後兩個課程、貼文、附件、有效工作階段、加密設定與 HTTPS 根憑證保留。上課中拒絕安裝、備份失敗停止、明確重設及移除亦各別驗證。未重跑官方真人登入；v1.0.17 手機 Drive 下載結果仍屬歷史證據。

執行 `npm ci`、`npm run build`、`npm test`、`npm run pack`。完整安裝包用 `npm run dist`；依操作環境規定排除瀏覽器自動化測試時，另以 CUA 檢查 UI 並記錄實際測試集合。EXE 建置後依序執行 `node tools/sign-update.mjs`、`node tools/package-it.mjs`、`node tools/package-guide.mjs`、`node tools/verify-release-content.mjs`。打包實測使用獨立 `--user-data-dir`。模擬登入不算真人驗收，250 人規則測試不算 250 台實際同時上線。
