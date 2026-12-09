# MyPad 本機版 AI 工作交接手冊

更新：2026-12-10。本文件只適用 Windows 本機版 mypad-standalone。

## 發布狀態

- 公開下載：**v1.0.10-beta.2**。最新公開 Release 不能與 main 的新程式碼混為一談。
- 目標：**v1.0.11 正式版**。使用者已授權正式發布、同步安裝程式、派送包、網站、簡報及 AI 文件。
- 來源目前仍標記 **v1.0.11-beta.1**，防止把未完成對外授權的安裝包當成正式可用版本。Google 前置條件完成後才同步切換 package／lockfile／下載連結與正式 Release。
- 尚未發布的原因：候選程式借用舊「MyPad安裝」Testing 桌面用戶端，只有兩名測試使用者；不可直接分送一般教師，也不可改動原雲端安裝工具 OAuth 專案。
- 已新建獨立 Google 專案 **MyPad Standalone Drive**，ID magnetic-alloy-517217-k7，尚待本人完成 OAuth 品牌、Desktop 用戶端、drive.file 及 Production／適用驗證。參閱 [維護者設定](DRIVE-PUBLISHER.md)。

## 下一步：完成正式發布

1. 核對 git status、分支、origin/main 及套件版本。工作目錄 C:/Users/user/Desktop/Mypad/mypad-standalone；保留未提交的使用者改動。
2. 官方認證、OAuth／存取權設定由本人操作。新專案只啟用 Drive API、Picker API；只使用 drive.file，不要增加完整 Drive、Classroom、Apps Script 或 Firebase。
3. 下載新的 Desktop JSON，放到被忽略的 resources/drive-desktop.json；不輸出內容、不提交 Git。檢查必須是 installed 原生用戶端，不是 web。
4. 使用新用戶端重建獨立 Windows 程式。需要本人重新授權；保留原隔離 SQLite、課程、附件及新北登入，不能重置資料來讓測試通過。
5. 用不在測試名單的教師帳號驗證授權、教材匯入、Google 原生文件轉 PDF；再做 Drive／MyPad ZIP 備份、下載 SHA-256 及全新目錄還原。已有真人 PDF 原檔匯入，不等於原生文件轉 PDF 已驗收。
6. 通過後版本改為 1.0.11，同步 README、INSTALL、PRIVACY、驗收、雙配色簡報、交付清單及本文件。歷史版本紀錄保留。
7. 完成同版 NSIS、資訊組派送 ZIP、完整指南、Blue／Forest ZIP 和 SHA256SUMS。提交推送本機 repo main，發布工具上傳草稿並下載核對後公開，stable 標籤 prerelease=false、make_latest=true。再驗證 Pages 與公開下載。

目前只完成準備，不能回覆「正式版已發布」。Google Production 不等於已通過品牌驗證；學校 Workspace 管理員的政策可能另外限制授權。

## 產品與身分規則

新北教育帳號是唯一 MyPad 登入。教師先在親師生平台進入 Google 服務，再登入 MyPad，首次按「授權我的 Google Drive」。Google 只作教師選用的教材與備份；不恢復 Google/Firebase 登入或 Classroom。一般教師不填 Cloud、OAuth JSON、Firebase、DNS 或 GitHub 設定。

頁首同時標示官方新北身分與實際授權 Google Drive Email。只使用官方回傳資料，不把帳號猜成 @apps.ntpc.edu.tw，不讀 Google cookie，不以同名或 Email 合併。穩定 owner、作者、學生與協同主體 ID 不重編。未綁定舊帳號只經原生管理流程、本人官方驗證及管理員確認，確認前備份。

首頁首次授權提示在連接後消失；重整、重啟、ZIP 備份沿用有效授權。Google 桌面選檔規定 trigger_onepick=true 必須搭配 prompt=consent，選新教材仍有檔案確認；只有明確換帳號才加 select_account。不要再次刪除 consent 參數來假裝免授權。

## 程式位置與資料保存

Electron + Node.js/Express + SQLite；前端 HTML/CSS/JavaScript。

| 位置 | 責任 |
| --- | --- |
| src/server/teacher-drive.mjs | PKCE、loopback、加密授權、選檔下載、Google PDF 匯出、MyPad 資料夾與 ZIP 續傳校驗 |
| src/server/drive-client.mjs | 載入發布者提供的原生桌面設定；拒絕 Web 設定及使用者權杖 |
| src/server/auth.mjs | 官方身分／Drive 帳號呈現，保留穩定主體 |
| src/web/teacher-drive-client.js | 教師選檔與備份 UI；學生不能連接 Drive |
| src/desktop/main.cjs | Windows safeStorage、既有資料／一鍵啟動 |
| test/teacher-drive*.test.mjs | 隔離資料、假 Google 及真實獨立 Chromium 回歸 |

資料預設 %APPDATA%/MyPad Standalone/data。本次隔離驗收未覆蓋原安裝與原資料。完整 ZIP 含全部看板、資料庫、附件／背景及身分對應，不含 session、Google 存取／更新權杖。只有教學空間擁有者可匯出全空間；協同教師不能因此取得其他課程。

Drive 僅要求 drive.file。自動建立／重用實際授權教師擁有且可寫入、帶 MyPad 標記的資料夾；不誤用他人分享同名資料夾。每次新增 ZIP，不搬移或刪除舊根目錄備份。上傳完成核對 parents、大小及 SHA-256；Google 未提供 SHA-256 時讀回計算。分段 308 僅用於續傳 PUT，核對 Range，不追蹤轉址或轉送權杖。匯出過程切換帳號須中止。

## 驗收證據與限制

2026-12-10 補正 Picker 必要 consent 參數後，完整測試 **105／105 通過**，無失敗或跳過；雙配色 29 頁桌機／手機／離線檢查及教學首頁檢查通過。最新日誌 artifacts/drive-final-publication-tests.log。真人證據與自動測試分開記錄：

- 新北教師登入及 Google 官方授權、ZIP／一般 PDF 選檔匯入發布與重整通過。32 頁、8.38 MB PDF 可翻頁；Google 下載與本機教材 SHA-256 相同。
- 真實 8.83 MB ZIP 多段上傳，兩次存到教師自己的同一 Drive／MyPad 資料夾；下載及全新隔離還原一致：6 看板、6 貼文、9 檔案。原 5 看板、4 貼文及7 附件／背景完整。後續使用者可能新增課程，驗收須重新取快照，不能套用舊數量。
- 實際打包程式重啟後登入、Drive 授權及資料保留；Windows 打包啟動、ZIP 還原、safeStorage、29 頁雙配色簡報與離線包測試通過。
- 還原副本合成學生可預覽／下載 PDF；**學生真人跨裝置依使用者要求略過**。不能引用 Firebase 手機測試當成新北學生證據。
- 未完成：新正式用戶端與非測試名單驗收、Google 原生文件轉 PDF 真人測試、第二台實體 Windows／全校派送、原機覆蓋升級及 250 人負載。

私有 artifacts/teacher-drive-current.json 記錄現行隔離目錄與入口；teacher-drive-live-result.json 和測試日誌保存驗收證據。候選檔在 artifacts/drive-release-1.0.11-beta.1/。這些可能含真實帳號／教材，不可整包公開，也不要任意停止未知實驗服務。現有隔離實測的新課程資料應保留。

## 建置與文件

npm ci → npm run build → npm test。npm run pack／dist 檢查桌面用戶端，建置時隨包提供發布者原生用戶端識別設定；不能包含使用者權杖、Web 私密用戶端或資料庫。Windows NSIS 未簽章，依校方信任政策使用。

tools/build-guides.mjs 產生雙配色；tools/slides-smoke.mjs／docs-smoke.mjs 檢查；tools/package-it.mjs 和 package-guide.mjs 可指定獨立輸出目錄，verify-offline-guides.mjs 實際解壓離線驗證。tools/publish.mjs 要求遠端 main 與 HEAD 一致，逐檔 SHA-256；--draft-only 不公開。git credential 只能記憶體使用，禁止輸出。

派送支援 /S /allusers；不以 SYSTEM 啟動教學程式。安裝結束不自動執行。資訊組限定授課網段及防火牆；不要把 HTTP 服務轉送公網。

**雲端 mypad、github-workshop-publish 與雲端安裝工具不可改動；ilovecoollin 雲端測試已停止。** 本機 GitHub 僅為程式／教學／下載，不是登入中繼。
