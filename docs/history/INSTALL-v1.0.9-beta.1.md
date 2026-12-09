> 歷史快照：v1.0.9-beta.1；不適用目前新北專用版。

# MyPad Windows 11 安裝與授課指南

以下適用 **v1.0.9-beta.1 Firebase Google 登入試用版**。新北教師可直接從桌面建立教學空間，Google 可使用自己的 Firebase Authentication。既有 Google 課程請先用原帳號登入再綁定新北帳號。新北學生官方登入仍待真實帳號驗收，詳見[新北登入說明](../NTPC-LOGIN.md)。

## 1. 安裝程式

到 [v1.0.9-beta.1 下載頁](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.9-beta.1) 下載 `MyPad-Standalone-Setup-1.0.9-beta.1-x64.exe`，依畫面選擇安裝位置。安裝檔已包含桌面執行環境、SQLite 與 PDF 閱讀資源。

可用 PowerShell `Get-FileHash '下載的安裝程式路徑' -Algorithm SHA256` 與 Release 的 `SHA256SUMS.txt` 比對。此版尚未簽章；若校方政策不允許未知發行者程式，請交由資訊人員評估，不要關閉防護。

開啟 MyPad Standalone，全新安裝預設顯示「新北市教育帳號」。程式本身不會更動舊版 Apps Script 或 Drive 資料。

桌面捷徑名稱為 **「MyPad 一鍵開啟看板」**。首次教師設定完成後，每次雙擊會啟動服務，並在預設瀏覽器開啟「我的看板」。服務已在執行時，再次雙擊只會開啟網站，不會中斷學生。同一瀏覽器、同一網址在原登入有效期間重整或另開分頁可恢復登入；到期後須親自完成身分驗證。管理視窗請保持開啟，結束程式會停止學生連線。

只需開啟設定時，可用 `"MyPad Standalone.exe" --manage`，不會自動開瀏覽器。

### 從舊版升級

1. 先在桌面管理程式的「資料與備份」匯出完整 ZIP，保存到另一個安全位置。
2. 結束 MyPad，以原 Windows 使用者執行新版安裝程式，沿用原安裝位置；不需要移除資料目錄。
3. 從「MyPad 一鍵開啟看板」啟動，核對「我的看板」、既有貼文與附件。原登入若已到期，請重新登入。
4. 需要兩種登入方式時，再依下節完成一次帳號綁定；升級程式不會替您自動綁定帳號。

本版已在獨立目錄驗證師生 Firebase 登入、資料保留及打包程式重新啟動；教師雙帳號綁定另有歷史驗收。未對授課中的原電腦執行覆蓋安裝，亦未完成第二台實體電腦的整套搬移驗收。請保留備份再升級。

## 2. 選擇登入方式

### A. 新北市教師：直接開始

1. 桌面管理程式選「新北市教育帳號」，按「使用新北帳號建立教學空間」。
2. 在新北官方頁面親自登入並授權，程式核對官方教師身分後建立第一個共學牆。
3. 回到「我的看板」，核對姓名及工作信箱，選課或新建看板。接續第 3 節分享課程。

此路徑不用 Google 專案、OAuth JSON 或 API 金鑰。學生仍須以自己的帳號登入並輸入六位班級代碼。

已有 Google 課程時，先以原 Google 帳號登入，再到「登入方式與帳號綁定」驗證新北帳號並確認綁定。同名或同 Email 不會自動合併。

綁定後，登出 MyPad 再以新北帳號登入，核對「我的看板」、教師管理入口、貼文與附件，再重新整理確認。既有 Google 使用者仍顯示原本的主要 Email，這是沿用原課程身分。此次真人教師驗收已通過；[逐項結果與測試範圍](../VALIDATION.md#ntpc-binding-20261208)可供參考。

![桌面新北登入設定實際畫面](../assets/desktop-ntpc-setup.png)

### B. Google 登入：Firebase Authentication

每位教師使用自己的 Firebase 專案。Google 官方提供登入頁與 Firebase 驗證服務，MyPad 課程、資料庫與附件仍在教師電腦。**不需要自己的網域、DNS、GitHub 帳號或另外上傳網站，也不需要作者的 GitHub 回跳頁。** Google 登入仍需連上網際網路。

1. 在 [Firebase Console](https://console.firebase.google.com/) 建立供本機版使用的專案。選擇適合的免費方案即可進行本次基本登入設定，不需建立 Firestore 或 Storage，亦不需啟用 Analytics。若學校帳號受限，請由管理員確認服務政策。
2. 開啟 **Authentication → 開始使用 → 登入方式 → Google**，啟用 Google，選擇自己的支援 Email 並儲存。此頁是 Google 登入安全設定，由教師親自操作。
3. 到 **專案設定 → 一般設定 → 您的應用程式 → 網頁（</>）**，註冊自己的 MyPad 應用程式。**不用勾選 Firebase Hosting**。
4. 複製畫面的 `firebaseConfig`。MyPad 只接受 `apiKey`、`authDomain`、`projectId`、`appId` 四項公開 Web 設定。不要產生或匯入 service-account 私鑰，也不需下載舊版 Web OAuth JSON。
5. 回到 **MyPad 桌面管理 → Google 登入設定**，貼上 JSON 或完整 `firebaseConfig` 片段，填寫授課教師 Google Email。已有課程時必須填原教師帳號，不能藉更換登入設定移轉課程擁有者。
6. 在 **Authentication → 設定 → 已授權網域**，逐項新增桌面設定頁列出的位址。通常包括 `localhost`、`127.0.0.1` 及教師電腦目前的校園 IP，例如 `192.168.10.20`。**只填主機名稱或 IP，不填 http、連接埠、路徑**。保留 Firebase 原有的預設網域。
7. 按 MyPad 的 **儲存並使用 Firebase Google 登入**，回到教學空間，按 **開啟教師看板**。在一般 Chrome／Edge 按一次「使用 Google 登入」，由本人選帳號並完成驗證。登入成功後登入按鈕消失，回到自己的「我的看板」。
8. 用另一台同網路手機登入學生帳號，選課或輸入班級代碼，投稿並重新整理。既有學生以同一 Google 帳號登入會沿用原加入資格，不必重新輸入代碼。

![Firebase 本機設定實際畫面，位址已換成文件範例](../assets/desktop-google-setup.png)

IP 或 Wi-Fi 改變時，將新 IP 加入 Firebase 已授權網域，再分享新看板網址。未授權的位址會顯示明確提示，不會改用作者的 GitHub 頁面。

**舊版升級**：先匯出 ZIP，再設定 Firebase 與原教師 Email。程式保留舊 OAuth 設定、Google 原識別碼及新北綁定。需要回復時，可在同頁按「回復原 Google 登入」；只有此前已設定舊 OAuth 的電腦可用。舊模式仍依賴其 HTTPS 回跳頁，詳見[相容回復說明](../LEGACY-GOOGLE.md)。

官方參考：[Firebase Google 登入](https://firebase.google.com/docs/auth/web/google-signin)、[Firebase 網頁應用程式設定](https://firebase.google.com/docs/web/setup)。

## 3. 讓學生加入

1. 教師與學生連接同一個可互通的校園網路／Wi-Fi。
2. Windows 管理畫面選擇 Wi-Fi 或乙太網路，避免選到 Hyper-V、WSL、VPN 虛擬介面。
3. 按「開啟教師看板」，登入後選擇課程或新建空白看板。
4. 齒輪 → 分享／QR 碼，提供看板網址與六位班級代碼。
5. 學生以自己的新北帳號，或已設定的 Google 登入並輸入代碼。六位代碼只授予課程參與資格，不授予教師管理權。

**也可以只分享管理畫面的「學生連線網址」**：學生從主入口登入，再輸入六位代碼，程式會自動加入並開啟對應課程；不必手動輸入長的看板網址。各課程的代碼不同。若使用老師分享的特定看板連結，代碼必須符合該看板；錯誤代碼不會自動加入其他課程。全形數字及前後空白會自動整理，開頭的 0 會保留。

**班級代碼只在第一次加入課程時輸入。** 老師與學生登入主入口後都會先看到「我的看板」，即使只有一個看板也列出卡片，點選後才進入。首頁提供看板數量、背景縮圖、搜尋與分類。紀錄保存在老師電腦，重新整理、另開分頁或重新登入原帳號也能保留；老師更換代碼不影響已加入資格。想加入新課程時，在首頁按「加入看板」輸入新代碼；從課程上方按「我的看板」即可返回清單。教師建立、協同管理及以學生身分參加的課程會一起列出，學生沒有建立、刪除或還原看板權限。指定看板／QR 碼及文字雲活動連結仍保留原目的地。登入到期仍須重新完成 Google 驗證。

預設埠為 TCP **43110**。Windows 首次提示網路存取時，由使用者依校方規則允許適當網路；若仍無法連線，請資訊人員檢查防火牆、無線基地台用戶端隔離與 VLAN。`127.0.0.1` 只能教師電腦本機使用，不能分享給學生。

更換 Wi-Fi 或 IP 後，按「重新偵測網路與看板數量」、選定正確介面，再重新開啟分享視窗產生新連結。上課時不要休眠或關閉程式。程式結束後學生暫時無法操作；資料保留。

## 4. 選配：Drive 選檔與 Classroom 名單

基本貼文、便利貼與上傳本機檔案不需要這些設定。

**Drive**：在與 Firebase 相同的 Google Cloud 專案啟用 Google Drive API、Google Picker API，設定 `https://www.googleapis.com/auth/drive.file`。Firebase 模式自動採用 Web 設定的 API key 與 `appId` 中的專案編號。若 API key 有限制，須允許所需的 Authentication API 及 Google Picker API；有網站限制時也須依 [Picker 官方說明](https://developers.google.com/workspace/drive/picker/guides/web-picker) 加入實際來源與 `https://docs.google.com/*`。不要混用舊 OAuth 專案的金鑰或編號。選檔時才額外授權，副本保存到教師電腦，Google 文件／試算表／簡報轉為 PDF。舊 OAuth 模式仍使用原選配欄位。

**Classroom**：在同一 Firebase 專案啟用 Google Classroom API，加入以下範圍並儲存：

```text
https://www.googleapis.com/auth/classroom.courses.readonly
https://www.googleapis.com/auth/classroom.rosters.readonly
https://www.googleapis.com/auth/classroom.profile.emails
```

在看板齒輪 → 從 Google Classroom 匯入學生名單，完成額外授權後選班級、預覽、匯入。僅讀取教師可管理班級，不修改 Classroom。額外授權逾時可重新連接。

## 5. 舊課程搬到 Windows

舊 MyPad 齒輪 → 課程分享 → 下載課程包。Windows 版登入後選「匯入課程」，選擇該包，建立新的獨立看板。保留貼文、附件與背景；不匯入留言、反應、投票答案、文字雲答案與互評。舊看板不變。

這不是舊 Drive 全資料庫的原位移轉。若要保留過去學生互動紀錄，請另保留原線上看板或其匯出備份。

## 6. 一鍵 ZIP 備份與換電腦還原

也可使用 27 頁 HTML 安裝教學：[霧藍光白](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) · [墨綠米金](https://coollinyoung.github.io/mypad-standalone/installation/forest.html) · [離線下載](https://coollinyoung.github.io/mypad-standalone/installation/)。

![完整備份與還原管理畫面](../assets/desktop-backup.png)

### 舊電腦：匯出一個檔案

1. 在 **MyPad Standalone 桌面管理視窗 → 資料與備份** 按 **匯出完整備份 ZIP**。
2. 選擇資料目錄以外的存檔位置，按「儲存」，等待「備份完成」。備份採開始時的資料庫快照，未送出的草稿與匯出期間新提交的內容不包含在內；搬家前請先停止授課。
3. 把產生的 `MyPad-backup-日期時間.zip` 複製至新電腦或校方備份設備。不要只保存在原電腦同一顆磁碟。

### 新電腦：選 ZIP 即可還原

1. 安裝本版或相容的更新版 MyPad。只有新北登入的備份可直接匯入；使用 Google 時，目的電腦須設定自己的 Firebase Web 設定及原教師 Email，既有設定可沿用。
2. **資料與備份 → 匯入備份 ZIP**，直接選擇該 ZIP，不必自己解壓縮。
3. 等待 SQLite 與每份附件的 SHA-256 檢查。確認視窗會列出看板、貼文及附件數量。按「取消」不會更動目前資料；按 **還原並重新啟動** 才取代全部看板。這是整機還原，不是合併兩台電腦的課程。
4. 完成後按 **重新啟動 MyPad**。程式沿用新電腦的 Google 設定，師生重新登入原帳號，即可在「我的看板」看到原課程。只有需要 Google 的資料才須補上 Google 設定；新北登入及帳號綁定對應隨 ZIP 保留。
5. 選擇新電腦正確校園網路，重新分享網址／QR 碼。原看板代碼與學生加入資格保留；舊電腦的 IP 連結不會自動轉址。先開啟幾篇貼文與附件查核，再開始授課。

### 包含哪些資料

- 全部已保存的看板與 SQLite 資料：貼文、留言／回覆、反應、名單、分組、協同教師、活動設定、文字雲／投票結果等；也保留已移至垃圾桶的看板。
- 所有已完成附件、相片與背景圖片實體檔案。未完成的上傳／課程匯入不包含。
- **不包含** Firebase Web 設定、Google OAuth 密鑰、登入 session、額外 Google 授權 token、舊電腦網卡位址、TLS 私鑰或 Windows 安裝環境。還原保留目的電腦既有登入設定。

### 原資料與相容性

目前資料會另存於 `%APPDATA%\MyPad Standalone\data-before-restore-時間戳-識別碼`，切換失敗時嘗試放回原位。匯入損壞、不相容或未知格式的 ZIP 會停止，不改動教學資料。只接受 MyPad 完整備份 ZIP，不能以課程分享包或其他 ZIP 代替。

還原保留原授課教師擁有權；若新電腦設定為另一位教師會拒絕匯入。要把教材提供給另一位教師，請使用看板齒輪的「課程分享包」，它不含學生互動。

舊版含 `backup.json` 的資料夾仍可透過「舊版資料夾備份」匯入。ZIP 支援 ZIP64，但仍需要足夠的磁碟空間：匯出預留約三倍原資料大小；匯入需要完整解壓空間且保留目的端舊資料。備份本身未加密且含學生資料，請妥善保存。程式不會自動清除保留的舊資料。

解除安裝預設保留使用者資料；重新安裝會沿用原資料。

## 7. 給資訊人員：HTTPS 與限制

預設 HTTP 方便受信任區網使用，但課堂傳輸不加密。要處理敏感教材或學生資料，請依校方政策部署受信任 TLS 憑證與網路隔離。將 `tls-cert.pem`、`tls-key.pem` 放在 `%APPDATA%\MyPad Standalone\` 後重新啟動；憑證必須對實際使用的 IP 有效，所有裝置須信任簽發者。不要要求學生略過憑證警告。

本版只接受本機實際啟用的 IPv4 網卡網址，不含網域反向代理或 IPv6 支援。部分校園配發公有 IPv4，本版也會列出；此時請由校方把 TCP 43110 連入來源限制於授課網段，避免暴露於外網。不要為了上課關閉整體防火牆。非 HTTPS 的學生端可能無法使用即時相機權限，仍可選取相片／上傳檔案。Google 登入、YouTube、Drive 和 Classroom 需要網路。

文字雲每秒檢查、一般看板每三秒檢查，但這不是全班更新期限的保證。大檔複製、磁碟忙碌、Wi-Fi 隔離或大量連線會增加等待時間。本次未執行 250 人負載驗收。

## 8. 第一次正式授課前的必要驗收

請用授課教師、另一位學生的真實新北或 Google 帳號，在一般 Chrome 完成登入與重新整理；再用另一台同校園網路裝置掃碼、投稿與開啟附件。此版自動測試涵蓋 Google 協定的模擬回應，但尚未代替您學校的真實帳號與網路驗收。詳細結果見 [VALIDATION.md](../VALIDATION.md)。

官方參考：[Google 網頁伺服器 OAuth 流程](https://developers.google.com/identity/protocols/oauth2/web-server)、[Google OAuth 政策](https://developers.google.com/identity/protocols/oauth2/policies)。


## 桌面捷徑與初始畫面

「MyPad 一鍵開啟看板」與管理頁的「開啟教師看板」使用目前選定的校園網路位址，固定開啟 `?view=home`，不沿用上一門課程。沒有可用網卡時使用本機位址。未登入時顯示 MyPad 登入首頁；登入後列出所有可進入的看板。

同一瀏覽器設定檔、同一網站位址的新分頁會在原登入有效期間恢復身分。服務端以 HttpOnly、SameSite=Strict Cookie 驗證，原本 12 小時到期時間不會延長。登出或到期後須重新登入；不同 Chrome 設定檔、無痕視窗或換網路位址不共用登入。

從 v1.0.4 升級時，請先在原本已登入的看板分頁重新整理一次，讓新版建立可供新分頁使用的登入 Cookie。若舊登入已過期，正常完成 Google 登入即可。若同一設定檔登入多個帳號，新分頁使用最近確認的帳號，已開啟的分頁仍保留各自身分。

### Firebase 登入疑難排解

| 畫面／情況 | 處理方式 |
| --- | --- |
| 此電腦網址尚未加入 Firebase 授權清單 | 核對目前網址的 IP，加入已授權網域，只填 IP，不含連接埠 |
| Google 登入視窗沒有開啟 | 使用一般 Chrome／Edge／Safari，直接按登入；避免 LINE 內建瀏覽器。必要的彈出視窗許可由本人操作 |
| Google 顯示帳號或組織封鎖 | 依 Google 提示與校方政策處理，MyPad 無法略過官方限制 |
| 電腦成功、手機連不到看板 | 手機先連同一可互通 Wi-Fi，使用老師實際 IP；確認防火牆與 AP 隔離設定 |
| Drive／Classroom 要求重新連接 | 額外授權有時效，且切換專案後不沿用舊專案授權；基本課程與附件仍保留 |

本次 Firebase 真實師生登入、電腦重整與手機登入投稿重整已通過；手機系統與瀏覽器版本未回報，因此不代表所有手機組合均已驗收。完整紀錄見 [v1.0.9-beta.1](../releases/v1.0.9-beta.1.md)。
