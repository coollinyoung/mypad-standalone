# 教師 Google Drive 教材與 ZIP 備份

2026-12-10；適用 **v1.0.11 正式版**。專用 Production 桌面用戶端已完成非測試名單教師的真人授權；教材匯入、原生文件轉 PDF、ZIP 備份與獨立還原通過。雲端版未改動。

## 教師免填設定的使用方式

MyPad 仍以新北教育帳號登入，課程與教材保存在教師電腦。Google Drive 是教師可以另外連接的教材與備份功能，不代替 MyPad 登入。老師不用建立 Google Cloud 專案、下載 JSON、設定 Firebase、GitHub 或 DNS；維護者事先完成桌面 OAuth 用戶端與對外發布設定，隨 Windows 安裝包提供。

1. 先在親師生平台登入並開通／進入 Google 服務，確認瀏覽器已登入自己的教育 Google 帳號。
2. 在**安裝 MyPad 的教師電腦**，用新北帳號登入「我的看板」，首次按首頁的「授權我的 Google Drive」。
3. Google 官方頁面由本人確認帳號及允許；完成後關閉該分頁，回到 MyPad。程式以已驗證的 Email 提示 Google 使用既有帳號，不強制再選帳號；實際顯示仍由 Google 決定。
4. 面板與頁首會顯示 Google 回傳的姓名、完整 Email，請確認是要存放教材與備份的帳號。

有效授權會加密保存在教師電腦，重整、關閉或重新啟動 MyPad 後繼續使用；首頁不再顯示首次授權提示，ZIP 備份沿用有效授權。選取新教材時，Google 桌面 Picker 仍要求檔案授權確認，不代表原授權遺失。更換帳號、授權失效／被撤銷、學校政策要求或換機時，也可能需要再次允許。登入時不自動上傳課程，也不強制老師開啟 Drive 功能。

瀏覽器已登入 Google，只能減少重新輸入帳密的步驟，仍須授權。新北 OpenID 不會提供 Google Drive 權杖；MyPad 不讀取 Google 瀏覽器 cookie，也不把新北帳號自行補成 `@apps.ntpc.edu.tw`。

## 匯入教材

1. 選擇課程，開啟新增或編輯貼文。
2. 按「Drive 教材」→「在 Google 選取教材」，在 Google 官方選檔頁授權並選擇檔案。
3. 回到 MyPad，對教材按「加入這篇貼文」。
4. 看到「已加入」後按「返回」，確認貼文與附件，再按「發布」。

每次最多選 10 個檔案。一般檔案每份上限 100 MB；Google 文件、簡報、試算表與繪圖匯出為 PDF，受 Google 匯出 10 MB 上限限制。資料夾、捷徑或禁止下載的文件不能直接匯入。保留既有貼文對附件數量、總量與格式的限制。

匯入的是本機副本。之後 Drive 原檔更改不會自動更新教材；需要更新時重新選取並匯入。學生憑課程權限閱讀本機附件，不必連接 Google。移除 Drive 連接不會刪除已匯入附件。

## 完整 ZIP 備份到 Google Drive

1. 本機教學空間擁有者開啟「Google Drive 教材與備份」。
2. 確認上方 Google 帳號，按「匯出完整 ZIP 到 Google Drive／MyPad」。
3. MyPad 自動在這個 Google 帳號的「我的雲端硬碟」建立 **MyPad** 資料夾，後續重用；保持程式開啟，等待快照、壓縮、上傳及校驗完成。
4. 顯示「雲端大小及 SHA-256 核對一致」後，可按「開啟已驗證的 ZIP 備份」或「開啟 MyPad 資料夾」。

目的地依實際授權的 Google 帳號決定，不是發布者的 Drive。程式只重用自己標記、屬於該教師且可寫入的資料夾；不誤用別人分享的同名資料夾。若已有手動建立、尚未授權給 MyPad 的同名資料夾，可能另建一個，避免要求整個 Drive 的廣泛權限。先前保存在根目錄的備份不自動搬移或刪除。此處是完整空間 ZIP 備份；原有「課程分享包」下載與原生管理程式的本機 ZIP 匯出仍可照常使用。

每次建立新的 ZIP，不覆寫舊備份。備份包含本機全部看板、貼文、留言、表情、名單、附件、背景及穩定身分對應，不是只有目前課程。協同教師不能備份整個教學空間。若只想分享教材，使用原有課程分享包。

ZIP 不含 MyPad session、Google 存取或更新權杖。換機時從 Drive 下載 ZIP，再從 MyPad 原生管理程式「資料與備份」匯入。原資料另存後才還原；在新電腦以新北帳號登入，需要 Drive 時再授權一次。

中斷、空間不足、授權失效或校驗不符均不顯示成功。關閉程式中斷的工作，重開後可重試。Google 端若已產生檔案但回覆失敗，該檔案可能仍存在，不能把它當成已驗證備份。

Google 未提供 SHA-256 時，程式會讀回雲端 ZIP 串流核對，因此可能多花一次下載的流量與時間；不把「上傳請求完成」當成完整性驗證。

## 帳號顯示與權限

頁首顯示官方新北姓名／Email，以及已授權的 `Google Drive：完整信箱`。Google 教材帳號可以不同於新北 Email，兩者會清楚標示。移除本機連接後不再顯示該 Google 帳號。

授課與協同權限仍依原本 MyPad 主體 ID 判定。連接、更換或移除 Google 帳號，不改寫 owner、作者、學生、組別或協同教師識別；不依同名或 Email 合併身分。

## 資訊組與維護者

- 一般教師不填設定。維護者使用 **Desktop / installed application** OAuth 用戶端，啟用所需 Google 服務並處理應用程式對外發布與學校存取政策。
- 發布者只需統一完成一次正式用戶端、OAuth 對外發布及適用的驗證；資訊組派送同一安裝包。一般教師不需要進 Google Cloud、不需要新增測試帳號、不需要提供用戶端 JSON。發布者若仍停在 Testing，就尚未完成這項分送條件，不能轉嫁成每位老師的設定工作。
- 設定放於被 Git 忽略的 `resources/drive-desktop.json`，只允許 `installed` 桌面設定。`npm run pack/dist` 先檢查，再隨安裝包複製到 resources。不可放網頁用戶端密鑰、教師 JSON、access token、refresh token 或資料庫。
- 原生桌面用戶端是公開用戶端，分送中的識別設定不構成保密邊界。使用系統瀏覽器、PKCE S256、單次 state、127.0.0.1 短期隨機連接埠；不經作者 GitHub。
- 授權只要求 `drive.file`，只處理教師選取或 MyPad 建立的檔案。Google 桌面 Picker 必須同時帶 `trigger_onepick=true` 及 `prompt=consent`，回傳選取 ID；不能把其他 OAuth scopes 混入選檔請求。明確更換帳號才加上 `select_account`。
- Windows safeStorage 加密教師權杖，瀏覽器不接收 Google 權杖。完整 ZIP 會清除 records。解除本機連接只清除本機記錄，不更改 Google 的其他應用程式授權，也不刪除 Drive 檔案。
- 學校管理員的第三方應用程式政策仍有效。若 Google 顯示僅限測試使用者或學校封鎖，不能要求一般教師自行建專案來宣稱「免設定」完成；應先由維護者／學校管理員處理，再驗收。

官方依據：[Google 桌面 OAuth](https://developers.google.com/identity/protocols/oauth2/native-app)、[桌面與行動 Picker](https://developers.google.com/workspace/drive/picker/guides/desktop-mobile-picker)、[Drive 權限範圍](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)、[Google 文件匯出](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export)。

登入與授權是兩件事：親師生平台協助取得 Google 工作階段，MyPad 仍需自己的 Drive 授權。不得把新北 OpenID 當成 Google 存取權杖，也不能省略首次本人同意。參閱 [Google 登入與授權說明](https://developers.google.com/identity/oauth2/web/guides/migration-to-gis)及[正式發布資格](https://developers.google.com/identity/protocols/oauth2/production-readiness/overview)。

## 驗收狀態

2026-12-10，使用正式專用 Google 用戶端、真人新北教師登入及實際教育 Google 帳號：

- 不在測試名單的教師完成授權，介面正確顯示官方新北身分與實際 Drive 帳號，穩定作者／owner ID 不變。
- 官方 Picker 選取新的 Google 原生文件，匯出成 27,558 bytes、1 頁 PDF；文字內容與本機閱讀驗證通過。一般 8,378,467 bytes、32 頁 PDF 另行匯入，與原檔 SHA-256 相同。
- 發布測試貼文並重整後附件仍在。有效 MyPad 登入與 Drive 授權在打包程式重啟後保留，不需重做設定。
- 連續兩份 16,957,885 bytes ZIP 存入同一個教師 Drive／MyPad 資料夾、檔案 ID 不同；讀回下載核對大小及 SHA-256。新專案不會誤用舊 Testing 專案的資料夾。
- 第二份 ZIP 在全新隔離目錄還原，**8 看板、7 貼文、11 檔案**逐筆及雜湊一致；records 為空，不含登入／Google 權杖。重開資料庫通過。
- 原基準 8 看板、9 檔案皆保留：7 個非測試課程完全相同；測試看板只增加驗收貼文與兩份附件，原貼文、欄位及設定未改。
- 還原副本以合成師生做瀏覽器 UI 驗收：PDF 預覽、翻頁、下載、重整及教師／學生功能權限通過，學生不需 Google 授權。**這不等於真人學生登入測試**。
- 全部 **106／106 自動測試**通過，含 PKCE／state、取消與拒絕、權杖刷新、帳號切換、分段上傳、完整性及備份權限；Windows 打包啟動／還原與雙配色 29 頁桌機、手機尺寸及離線檢查另行驗證。

**學生真人跨裝置依使用者要求略過**。全校派送、第二台實體 Windows 靜默安裝、原機覆蓋升級與 250 人負載未驗收。安裝包未簽章；請依校方政策先做小規模試點。私有驗收資料不會上傳 GitHub。

### 修正紀錄

大於 4 MB 的 Google 續傳會回 HTTP 308；僅續傳 PUT 使用 manual 讀取並核對 Range，絕不追蹤任意轉址或轉送權杖。新版同時修正更換發布者用戶端後顯示舊連接帳號的問題：只有與目前 clientId 相符的有效連接記錄才顯示 Google 帳號，保留原課程與舊記錄等待重新授權。

先前 `403 access_denied` 屬舊 Testing 用戶端的名單限制。正式版改用獨立 Production 專案，已驗證教育帳號不必加入測試名單；學校自己的第三方應用程式政策仍有效。Production 不代表品牌驗證通過，Google 驗證中心目前顯示非敏感範圍不需資料存取權驗證、品牌尚未驗證。

## v1.0.17 課程簡報分享

教師明確確認後，可將所選教材的 PPTX、PDF 與附件上傳至 Google Drive 的獨立資料夾，只有該 ZIP 開放連結下載；資料庫、帳號授權與整機備份不公開。Drive 分享須主動停止，不隨本機七天期限或關機結束。停止後保留教師私人檔案，已下載的副本無法收回。詳細[課程簡報操作](COURSE-PRESENTATIONS.md)。
