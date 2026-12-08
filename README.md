# MyPad Standalone｜Windows 11 共學牆

接手維護請先讀 [Windows 桌面版 AI 工作交接手冊](docs/AI-HANDOFF.md)：架構、隔離測試、帳號綁定、備份與發布程序。

開啟新對話時，可直接複製 [Windows 桌面版 AI 接手提示詞](docs/AI-HANDOFF-PROMPT.md)，填入這次需求後交給 AI。

把教師電腦變成課堂共學牆。**老師安裝 Windows 程式，學生在同一校園網路用瀏覽器加入；支援新北市教育帳號，或選配 Google 帳號登入。**

這是 [MyPad](https://github.com/coollinyoung/mypad) 的獨立 Windows 版本。看板資料改存 **SQLite**，附件與背景存放在教師電腦；不需要部署 Apps Script，也不會修改原本的 Google 線上看板。

> **v1.0.8-beta.2 帳號綁定驗收版**：71 項自動測試通過。真人教師以 Google 與新北 OpenID 綁定、重新登入及重整，均看到相同 3 個看板；貼文、互動、附件、背景與教師權限保留。實測在獨立資料目錄完成，未更動原課程。新北學生官方登入、加入、投稿與重整仍待真人驗收，因此維持試用版。詳見[完整驗收紀錄](docs/VALIDATION.md#ntpc-binding-20261208)。

## 安裝教學簡報

新增[新北登入與 Google 帳號綁定](docs/NTPC-LOGIN.md)：新安裝可從桌面直接建立教學空間，既有 Google 使用者可驗證兩個帳號後綁定。

[公開教學首頁](https://coollinyoung.github.io/mypad-standalone/installation/) · [霧藍光白](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) · [墨綠米金](https://coollinyoung.github.io/mypad-standalone/installation/forest.html)

每套 27 頁，包含新北登入、帳號綁定、Google 選配設定、編號步驟、操作截圖、學生連線與完整 ZIP 換機還原。支援方向鍵、全螢幕、圖片放大、目錄及 QR 碼分享。

- [完整離線說明包（含兩套簡報）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.8-beta.2/MyPad-Standalone-Guide-1.0.8-beta.2.zip)
- [霧藍光白離線簡報](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.8-beta.2/MyPad-Install-Slides-Blue-1.0.8-beta.2.zip)
- [墨綠米金離線簡報](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.8-beta.2/MyPad-Install-Slides-Forest-1.0.8-beta.2.zip)

解壓縮後開啟「開始簡報.html」；完整說明包先開啟 index.html。教學圖片都在包內，下載安裝程式與身分驗證仍需網路。

## 下載與開始

**v1.0.8-beta.3 抽籤名單修正**：[修正說明](docs/releases/v1.0.8-beta.3.md) · [抽籤操作](docs/LOTTERY-ROSTER.md)。原 v1.0.8-beta.2 帳號綁定驗收與教學包仍適用。

- [Windows 11 x64 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.8-beta.3/MyPad-Standalone-Setup-1.0.8-beta.3-x64.exe)
- [公開安裝教學](https://coollinyoung.github.io/mypad-standalone/)
- [完整安裝說明](docs/INSTALL.md) · [最新版與 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.8-beta.3)

1. 下載並安裝 `.exe`，開啟 **MyPad Standalone**。不用自行安裝 Node.js 或資料庫。
2. 新北教師可直接選「新北市教育帳號」→「使用新北帳號建立教學空間」，親自完成官方登入及授權。基本教學不需 Google Cloud；若選 Google 登入，請先依指南建立自己的 OAuth 設定並匯入。
3. 按「開啟教師看板」，在一般瀏覽器以自己的新北或 Google 帳號登入，建立或選擇課程。
4. 選擇正確 Wi-Fi／乙太網路，分享看板中的網址、QR 碼與六位班級代碼。學生只需在首次加入課程時輸入代碼；老師與學生再次開啟主入口時，一律先顯示「我的看板」卡片清單，點選後才進入課程。
5. 授課期間保持程式開啟、電腦喚醒，並讓學生連接同一網路。

設定完成後，桌面的 **「MyPad 一鍵開啟看板」** 捷徑會自動啟動服務並開啟網站。再次點擊不會重啟服務，學生可以繼續上課。

師生都可用上方「我的看板」返回首頁，搜尋或選擇已參加的課程；「加入看板」可輸入新課程代碼。教師與協同教師只會在有管理權的卡片看到管理按鈕。加入資格保存在教師電腦，登入到期後重新登入同一帳號，仍不需重填已加入課程的代碼。

![Windows 管理介面](docs/assets/desktop-classroom.png)

## 保留的教學功能

| 類別 | 功能 |
| --- | --- |
| 課程管理 | 我的看板、多課程、新建空白牆、複製、刪除與還原、協同教師 |
| 看板與貼文 | 欄位、排序、分組投稿權限、文字、檔案、20 張相片集、YouTube、PDF 放大閱讀 |
| 課堂互動 | 留言、回覆、四種反應、投票、抽籤、文字雲、六色便利貼白板 |
| 教師控制 | 審核、功能開關、活動開始／截止時間、學生檢視、同儕互評 |
| 分享保存 | 班級代碼、QR 碼、課程匯出匯入、一鍵 ZIP 整機備份與還原 |
| 選配 Google 服務 | 從自己的 Drive 選檔匯入、選擇 Classroom 班級匯入名單 |

附件上限：單檔 **100 MiB**、每篇合計 **1 GiB**；實際容量取決於教師電腦磁碟。複製看板會建立獨立附件副本。可用舊版「課程分享」匯出包匯入新看板；課程包不含留言、按讚及其他學生互動紀錄。

## 運作條件

- Windows 11 x64；學生使用近期 Chrome／Edge 等瀏覽器。
- 新北與 Google 登入都需要網際網路；這不是完全離線登入的版本。
- 預設在校園區網提供 HTTP `43110` 連接埠。HTTP 不加密課堂傳輸，適用受信任網路；不要直接轉送至公網。校方可配置受信任 TLS 憑證，詳見安裝說明。
- 網路須允許裝置互通；訪客 Wi-Fi、校園 VLAN 或防火牆可能阻擋。IP 改變後請重新分享 QR 碼。
- Windows 安裝檔尚未購買程式碼簽章，可能顯示未知發行者。從本倉庫下載並核對 SHA-256；不需關閉 Windows 防護。

## 資料與安全

資料預設位於 `%APPDATA%\MyPad Standalone\data`。在桌面管理程式 → **資料與備份** → **匯出完整備份 ZIP**，即可帶走全部看板、SQLite、貼文、留言、按讚、名單、活動結果、附件及背景。新電腦安裝 MyPad 後按 **匯入備份 ZIP**，不必手動解壓縮；校驗與確認通過後還原並重新啟動。

還原會取代目的電腦全部看板，並將原資料另存為 `data-before-restore-時間戳-識別碼`。沿用目的電腦的 Google 設定；師生須重新登入原帳號。只有新北登入的備份不需要 Google 設定；要使用 Google 的新電腦須先完成設定。綁定對應會隨備份保存。ZIP 不含密鑰、登入 session、網卡位址或未完成上傳，請用同一授課教師帳號搬移。換電腦後請重新分享新網址及 QR 碼。詳見[搬家步驟](docs/INSTALL.md#6-一鍵-zip-備份與換電腦還原)。

Google OAuth 設定使用 Windows DPAPI 加密。這能保護不同 Windows 使用者間的資料，**不能防止同一 Windows 帳號下的惡意程式**。課堂資料及附件本身不是加密資料庫，請搭配校方電腦管理與磁碟保護。詳見[資料說明](docs/PRIVACY.md)。

## 開發與維護

需 Node.js 24.13+、Windows x64 與 Chrome。版本已鎖定於 `package-lock.json`。

```powershell
npm ci
npm run build
npm test
npm start
npm run dist
node tools/desktop-smoke.mjs
```

`npm run dist` 會先建置、測試，再產生 `release/MyPad-Standalone-Setup-1.0.8-beta.2-x64.exe`。一般教師直接下載安裝檔即可。

[程式架構與中文導讀](docs/ARCHITECTURE.md) · [安裝說明](docs/INSTALL.md) · [測試與限制](docs/VALIDATION.md) · [版本紀錄](docs/releases/v1.0.8-beta.2.md)

原作與維護：coollinyoung。程式由原 MyPad 前端及教學規則延伸，後端與儲存重新實作。本倉庫未另授予開源授權；第三方套件依各自授權使用，見 `licenses/` 及套件內 LICENSE。

桌面捷徑與管理頁現在使用相同的校園入口，固定進入「我的看板」。同一瀏覽器設定檔在原登入有效期間另開分頁會恢復登入；首次升級可重新整理原已登入分頁。詳見[捷徑說明](docs/INSTALL.md#桌面捷徑與初始畫面)。
