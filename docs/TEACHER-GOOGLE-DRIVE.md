# 教師 Google Drive 教材與 ZIP 備份

2026-12-10；適用工作樹候選版 **v1.0.11-beta.1**，尚未發布。現行公開下載仍是 v1.0.10-beta.2，沒有本頁新增功能。一般檔案的真人授權、選檔匯入及 ZIP 上傳還原已通過；Google 文件轉 PDF 與對外授權資格仍待完成。雲端版不在此次範圍。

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

自動測試使用獨立 SQLite、合成師生、假 Google API 與真實 Chrome；測試包含授權 state／PKCE、取消／權限不足、不完整下載、帳號切換、權杖刷新、整機備份權限、備份校驗與還原、瀏覽器匯入發布／重整與學生讀取。這些不代表已通過 Google 真人服務。

本輪完整自動測試 **105／105 通過**，無失敗或跳過。新增首頁首次授權／重整不再提示、資料夾建立與重用／分頁搜尋、忽略分享或無權資料夾、完整性與目的地核對，以及壓縮期間切換帳號拒絕案例。來源資料的 5 個看板、4 篇貼文及 7 個附件／背景逐筆與 SHA-256 核對一致；真人驗收另建新測試看板，不修改原課程。雲端工作樹維持乾淨。紀錄只保存於私有 artifacts，不對外發布使用者資料。

2026-12-10 真人隔離驗收：

- 本人以新北教師帳號登入，另完成 Google Drive 授權；頁首與面板分別顯示官方新北身分及實際 Drive 帳號，原作者與權限識別不變。
- 真實 Drive ZIP 上傳後由瀏覽器下載，364,709 bytes、SHA-256 與上傳前一致；在另一個全新資料目錄實際還原，5 看板、4 貼文、7 附件／背景一致，重開 SQLite 通過，備份不含 records 憑證。
- 關閉並重新啟動隔離程式後，MyPad 登入、Drive 連接資訊、課程及已完成備份紀錄仍保留。
- 本人經 Google 官方選檔頁選取 ZIP；匯入獨立測試貼文、發布、重整通過，本機附件內容與 Google 下載檔 SHA-256 相同。這驗證一般檔案匯入，**不是 Google 文件轉 PDF 的真人證據**。
- 本人另外選取一份 8,378,467 bytes 的 PDF 教材，已發布到隔離測試貼文；重整後可閱讀全部 32 頁並翻頁，本機副本與直接從 Drive 下載的原檔 SHA-256 一致。原檔本來就是 PDF，不能將此結果寫成 Google 原生文件匯出 PDF 通過。
- 換成實際 Windows 打包程式、沿用同一隔離資料目錄及連接埠後，原登入與 Drive 授權仍可用；再次備份並下載還原，包含新增測試課程的 6 看板、5 貼文、8 檔案全部一致（729,835 bytes）。另一份還原副本用合成學生測試 Chrome 下載按鈕，內容 SHA-256 一致且重整保留；這不代表新北學生真人跨裝置已驗收。
- Windows 候選 NSIS、資訊組派送包、說明與雙配色離線包已在私有候選目錄建置。打包程式啟動、桌面入口、ZIP 匯出／取消／還原／重啟與 safeStorage 檢查通過；29 頁雙配色簡報的桌機、手機寬度、離線資源與主要操作通過。
- 308 修正後用重建的 Windows 打包程式重測：8,830,492 bytes 的真實 ZIP 分三段上傳成功，瀏覽器下載後 SHA-256 相符；全新隔離目錄還原為 6 看板、6 貼文、9 檔案，逐筆及檔案雜湊一致，records 為空。合成學生在還原副本可閱讀 PDF、翻頁、下載同一份教材並重整，不需 Google 授權；此結果不取代真人學生驗收。
- 最新流程以重建的 Windows 候選程式真人驗收：既有新北登入及 Google 授權直接保留，首頁不再顯示首次授權。連續匯出兩份完整 ZIP，Google Drive 實際畫面確認同一個「我的雲端硬碟／MyPad」資料夾、擁有者為該教師，兩檔皆為私人檔案；程式核對兩次 parents 相同且檔案 ID 不同。從資料夾下載第二份 8,830,492 bytes ZIP，SHA-256 相符，全新隔離目錄還原 6 看板、6 貼文、9 檔案一致；原 5 看板、7 檔案未改動。沒有再次要求 Google 授權。

仍待完成：Google 文件轉 PDF 的真人驗收、非測試名單教師的對外授權可用性。候選安裝程式只供本機隔離驗收，未發布 Release，未覆蓋原安裝；學生真人跨裝置略過的狀態維持不變。

### 分段上傳修正

以實際 PDF 擴大備份後，發現超過單一 4 MB 區段的 ZIP 上傳會中斷：Google 用 HTTP 308 表示「尚未傳完」，原先 fetch 的轉址拒絕設定把它當成錯誤。已將 Google 續傳 PUT 改為手動讀取狀態，逐段核對 Range，仍不跟隨 Location 或轉送權杖。新增真實本機 HTTP 308 的多區段測試，以及錯誤 Range／非上傳 308 拒絕測試；公開版本尚未包含這次候選功能。

### 2026-12-10 測試名單錯誤已解除，對外發布仍待設定

先前學校 Google 帳號顯示 `403 access_denied`，原因為應用程式處於 Testing，該帳號尚未存入測試名單。本人按「儲存」後，Google Console 已顯示兩名測試使用者，接續真人 Drive 授權、選檔與上傳成功。不需要重裝 MyPad、清除課程或改用無痕視窗。

隔離測試可由維護者在「Google Auth Platform → 目標對象 → 測試使用者」加入實測信箱，儲存後回 MyPad 重新發起授權（舊請求會逾時）。正式分送則須完成維護者的對外發布與必要驗證，並確認學校政策；一般教師不應自行建立 OAuth 專案。候選環境目前暫用既有「MyPad安裝」桌面用戶端，正式 Drive 整合應分離測試／正式授權專案，避免變更既有雲端安裝工具的 OAuth 品牌與範圍。

測試名單限制與程式故障、帳號密碼錯誤、學校管理員封鎖不同。只有完成前一項設定、再實際授權後，才可判斷是否還有其他限制。[Google 測試與正式發布說明](https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification#projects-used-in-development-testing-or-staging-tiers)。
