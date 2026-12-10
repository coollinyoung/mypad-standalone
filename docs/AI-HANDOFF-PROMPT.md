# 本機版 AI 接手提示詞

更新：2026-12-10；正式版本 v1.0.19。以下為對話中提供的完整提示詞，包含發布後公開下載驗收結果，可整段複製到新對話。

```markdown
請接手 MyPad Windows 本機版，先閱讀下列文件並核對 GitHub main、Release、package.json 與 git status，保留既有未提交異動。

只修改 mypad-standalone。雲端版 mypad、github-workshop-publish、雲端看板及其 OAuth 設定不要改動。ilovecoollin 的雲端測試已停止，不可自行恢復。

一、專案與目前版本

- 正式發布版本：v1.0.19，發布日期 2026-12-10。
- 本次發布提交：d788e027abcdb3ffdad4877b396f991189becfbc。
- [GitHub 專案](https://github.com/coollinyoung/mypad-standalone)
- [v1.0.19 正式 Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.19)
- [Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Setup-1.0.19-x64.exe)
- [安裝教學與雙配色簡報](https://coollinyoung.github.io/mypad-standalone/installation/)
- 本機工作目錄：C:/Users/user/Desktop/Mypad/mypad-standalone
- 正式資料預設位置：%APPDATA%/MyPad Standalone/data

v1.0.19 已發布 Windows 安裝程式、資訊組派送包、完整離線指南、兩色離線簡報、更新簽章清單及 SHA256SUMS.txt。README、安裝教學首頁、雙配色簡報、交付清單與 AI 交接文件均已同步。

文件補記另提供 [v1.0.19 文件修訂 1 完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Guide-1.0.19.docs.1.zip)，包含更新後的完整提示詞、交接手冊與發布後公開下載結果。兩份交接文件與 GitHub 同次提交一致；原七項 Release 資產不覆寫。未來文件補記使用新修訂檔名，不重新發布程式或改變更新簽章清單。

最新補正為 [v1.0.19 文件修訂 2 完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Guide-1.0.19.docs.2.zip)及[獨立 SHA-256 校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Guide-1.0.19.docs.2.sha256.txt)。修訂 1 與其發布時 GitHub 文件一致，但交接手冊有舊頁數與章節編號殘留；修訂 2 將現行簡報統一為 39 頁、刪除要求指向本提示詞第八節，並明確標示歷史驗收。完整提示詞也對齊對話中的清單空白行。修訂 1 保留為歷史快照；目前請使用修訂 2，兩份交接文件與本次 GitHub 提交一致。程式仍為 v1.0.19，原安裝包及更新清單不變。

二、必讀文件

請依序閱讀：

1. [README](https://github.com/coollinyoung/mypad-standalone/blob/main/README.md)
2. [AI 工作交接手冊](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md)
3. [AI 接手提示詞](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF-PROMPT.md)
4. [線上更新與原機復原](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/ONLINE-UPDATE.md)
5. [安裝、重設與移除政策](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL-LIFECYCLE.md)
6. [安裝說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md)
7. [HTTPS 操作指南](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/HTTPS.md)
8. [資訊組派送說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SCHOOL-DEPLOYMENT.md)
9. [驗收紀錄與限制](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md)
10. [v1.0.19 機器可讀驗收紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.19-validation.json)
11. [架構說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/ARCHITECTURE.md)
12. [隱私說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/PRIVACY.md)
13. [新北帳號登入](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/NTPC-LOGIN.md)
14. [登入診斷](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/LOGIN-DIAGNOSTICS.md)
15. [教師 Google Drive 功能](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-GOOGLE-DRIVE.md)
16. [Drive 發布者設定](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/DRIVE-PUBLISHER.md)
17. [教師課程 ZIP 轉移](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-COURSE-TRANSFER.md)
18. [課程簡報與課後分享](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/COURSE-PRESENTATIONS.md)
19. [v1.0.19 最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.19.md)

main 文件會持續更新；若與這份提示詞不同，先查明後續提交與使用者指示，不要直接套用舊規則。

三、線上更新與資料保留規則

以下規則優先於 v1.0.12～v1.0.17「每次安裝都清除資料」的歷史紀錄，不可恢復舊行為。

1. v1.0.18 起，一般安裝、同版重裝及更新保留課程、貼文、附件、登入設定及 HTTPS 憑證。
2. 更新前自動建立並校驗本機備份。備份失敗必須停止更新，不可略過。
3. 只有使用者明確選擇「重設」或解除安裝，才清除本機資料及內部更新備份；外部 ZIP 與 Google Drive 備份不刪除。
4. v1.0.17 尚無線上更新按鈕。第一次升級請結束 MyPad，直接覆蓋安裝 v1.0.19，不先解除安裝、不勾選重設。
5. 後續由桌面管理視窗「軟體更新」檢查及下載。下載時可以繼續上課；老師按「結束授課並更新」並確認後才安裝。
6. 不強制結束程序、不定時安裝、不在退出程式時自動安裝，不在上課中強制重啟。
7. 更新前阻擋新請求，等待既有非同步投稿與教材工作完成，再正常關閉服務；逾時應取消更新並恢復服務。
8. 安裝器在取代舊程式之前完成備份。程序仍運行回傳 43，備份失敗回傳 44，清理失敗回傳 42。
9. 更新不延長登入期限。已過期、撤銷或失效的授權仍須本人重新登入或授權。
10. 自訂 --user-data-dir 不提供一鍵線上安裝，應由資訊組另行備份並手動更新。

本機 update-backups 復原點保存 data、TLS、Local State 等原機資料，包含私人授權資料，不能公開分享。COMPLETE.json 存在且逐檔 SHA-256 一致才代表完整。

這是同機復原點，Windows 加密授權須配合原 Windows 使用者。跨電腦轉移仍使用課程 ZIP 或完整 ZIP；可攜式 ZIP 不包含 session／權杖，不能取代原機復原點。

不要為了降版執行 v1.0.12～v1.0.17 安裝器，這些舊版有清除資料的行為。

四、更新實作與發布注意事項

- 更新來源固定為：
  [正式更新清單](https://github.com/coollinyoung/mypad-standalone/releases/latest/download/MyPad-Update.json)
- 驗證 Ed25519 簽章、產品、架構、版本、下載來源、檔案大小及 SHA-256。
- 拒絕不明 EXE、HTTP 降級、不允許的轉址、錯誤簽章、舊版本及不完整下載。
- 安裝前再次校驗下載檔，不只在下載完成時檢查。
- v1.0.19 修正慢速連線下載逾時：小型版本清單限兩分鐘，大型安裝檔容許三十分鐘。
- 下載失敗不執行安裝、不修改課程；可重新檢查及下載。
- v1.0.18 已公開，保留歷史檔案，不覆寫既有公開 Release 資產。

關鍵程式：

- src/desktop/online-update.cjs
- src/desktop/update-backup.cjs
- src/desktop/update-runner.ps1
- src/server/maintenance.mjs
- resources/installer.nsh

簽章私鑰 resources/update-signing-private.pem 已排除 Git，必須妥善保管及離線備份，不可提交、打包、列印或每次重新產生。
公鑰 src/desktop/update-public.pem 隨程式公開。遺失私鑰不能直接換公鑰，必須規劃舊版使用者的轉換方式。

Windows PowerShell runner 不使用 detached:true；隱藏啟動並 unref。檔案校驗使用 .NET，避免 PSModulePath 混用問題。管理介面就緒時明確顯示，避免更新完成後視窗仍隱藏。

發布順序：建置 EXE → sign-update → package-it → package-guide → verify-release-content → 草稿上傳 → 下載校驗 → 公開 Release → 核對公開更新來源。

更新清單簽章不等於 Windows Authenticode，不可宣稱 EXE 已取得 Windows 程式碼簽章。

五、本次 v1.0.19 驗收結果

- 150／150 非瀏覽器測試通過，0 失敗；其中更新測試共 13 項。
- 四份既有 Playwright UI 測試未執行，畫面使用 CUA 核對，不可宣稱所有瀏覽器自動化測試皆通過。
- 使用不同 appId、產品名稱與資料目錄的獨立環境，實際安裝 v1.0.17，再升級至 v1.0.19。
- 兩個合成看板、一則貼文、一個附件、有效登入工作階段、Windows 加密設定及 HTTPS 根憑證均保留。
- 以保留的 CA 驗證真正 HTTPS 連線、重複讀取及兩次服務重啟。
- 更新前備份的 COMPLETE.json 與逐檔 SHA-256 通過核對。
- 真正執行中的隔離程式會阻擋安裝，回傳 43，服務繼續回應。
- 備份來源含 junction 時安裝回傳 44，原程式、資料庫與外部檔案不變。
- 明確重設及實際解除安裝均已測試，隔離資料與程式確實清除。
- 更新後管理視窗自動開啟，CUA 確認顯示 v1.0.19 與原有兩個看板。
- 129 個封裝來源檔核對一致；未混入課程資料、TLS 私鑰或更新簽章私鑰，統一 Drive 設定不變。
- 正式教師資料庫前後 SHA-256 一致，未在正式資料上執行安裝器，未修改 OS 憑證信任或雲端版。

隔離安裝流程使用獨立簽章與傳輸替身交付真正 NSIS 安裝檔，PowerShell、NSIS、SQLite、Windows 加密及 HTTPS 為實際執行；不得描述為發布前已從公開 GitHub 下載尚未發布的版本。

發布後另外完成：

- 從公開 GitHub 取得 v1.0.19 更新清單並驗證正式公鑰簽章。
- 使用產品下載器下載完整 v1.0.19 EXE，大小及 SHA-256 一致。
- v1.0.18 能偵測 v1.0.19 更新；v1.0.19 顯示已是最新正式版。
- 公開下載的正式 EXE 沒有在原教師電腦資料上執行。
- 安裝教學首頁、雙配色簡報、README、交接手冊、提示詞及交付清單已與公開內容核對。

發布後下載證據另存於本機：
artifacts/v1.0.19-public-update-validation.json
此檔屬本機驗收紀錄，不要誤稱已包含在 GitHub 的發布前驗收 JSON 中。

六、未驗收範圍與歷史證據

學生真人跨裝置登入測試仍依使用者要求略過，不可自行寫成已通過。

本次沒有重新執行官方 Google／新北真人授權。有效 session 與加密設定保留，是合成身分的升級驗證，不能冒充真人重新登入成功。

第二台實體 Windows、全校多使用者更新派送、手機 HTTPS 憑證信任與 250 人實際負載仍未驗收。

歷史結果：

- v1.0.17：真人教師 Drive 課後分享、匿名下載及停止分享通過；使用者確認手機掃碼、ZIP 下載、解壓縮、PDF 與文字附件成功，但未提供手機系統／瀏覽器。
- v1.0.16：兩位真人教師（第二位使用無痕模式）獨立使用、協同與撤權、課程 ZIP 轉移通過。

這些是歷史證據，不是本次重新測試。Drive 手機下載、合成學生或舊 Firebase 測試，不能替代新北學生真人跨裝置登入驗收。PowerPoint 原生視窗開啟仍未完成，PDF 為點陣文字。

七、產品與身分規則

- 架構為 Electron、Node.js／Express、SQLite；前端使用 HTML／CSS／JavaScript。
- 新北市教育帳號是唯一 MyPad 登入方式，不要恢復 Google／Firebase 登入或 Classroom。
- Google 僅供教師選用 Drive 教材匯入、完整 ZIP 備份及課後教材 ZIP 分享。
- 先登入親師生平台並取得 Google 帳號，不代表已授予 MyPad Drive 權限，仍需本人授權。
- 一般教師不用建立 Google Cloud 專案或填 JSON；使用統一正式 Desktop 用戶端及 drive.file。
- Production 狀態不等於品牌驗證已通過。
- resources/drive-desktop.json 已排除 Git，但隨安裝包提供；不可提交、顯示內容或混入私人權杖。
- 保留 PKCE、單次 state、短期本機回跳與 safeStorage。
- 顯示官方新北身分及實際授權 Google Email；不可猜測 @apps.ntpc.edu.tw，也不可僅依 Email 合併帳號。
- 不同教師可建立自己的看板；協同權限需明確授予，不能取得其他教師所有課程的管理權。
- 維持 owner、作者、學生、協同教師的穩定身分 ID。

新北登入回跳持有證明由服務端建立 HttpOnly Cookie；HTTPS 加 Secure，每次登入使用獨立名稱，成功後清除。前端 JS 不讀取或計算，RPC 本文不能替代 Cookie。診斷只輸出固定代碼與布林值，不包含 Cookie、權杖或私人身分。

預設 HTTPS 43110，各電腦使用獨立 CA；私鑰加密且不進可攜式 ZIP。更新保留 CA，重設或換機才更換。學生裝置需信任公開憑證，不能承諾私人手機免設定，也不可略過憑證驗證。

Drive 課後分享只公開獨立教材 ZIP，不公開整機資料。重設或移除 MyPad 不會自動撤銷遠端分享，須明確停止。重新連接需核對官方 permissionId 與 clientId，不能只看 Email。

保留透明標題背景、背景與字色連動、連結／文件縮圖、右下角縮放、主功能表第一項班級 QR、多教師、課程轉移與課後簡報功能。

八、簡報刪除要求，不可再加回

霧藍光白與墨綠米金共用 docs/installation/content.js，目前各 39 頁；第 37–38 頁為更新與備份，第 39 頁為下載。線上與離線內容同步。

使用者先前要求刪除下列內容，不得自行恢復：

1. 教學首頁 v1.0.11 正式驗收介紹及「INSTALLATION GUIDE / v1.0.11」。
2. 「不用 Firebase、OAuth JSON、自有網域或 GitHub 帳號。」段落。
3. GitHub 用途、登入不經作者網站及 HTTP 網路注意事項段落。
4. 安裝檔未簽章與 Windows 防護提醒段落。
5. 舊 Google 帳號重新驗證、管理員核實及不提供 Google／Firebase 登入的說明段落。
6. Classroom 匯入不提供及新北登入不會自動取得全班名單的段落。
7. 「已完成與待驗收，分開記錄」整張驗收投影片。
8. 「有效授權保留……老師不用 Cloud 或 JSON」段落。
9. 正式用戶端、真人教材匯入、約 17 MB ZIP 與還原數量的驗收介紹段落。
10. 末頁「安裝說明、資訊組派送、AI 工作交接、AI 接手提示詞」四個文件連結。
11. 「下載派送包」按鈕與派送 ZIP 下載步驟。

末頁只提供 Windows 安裝程式與完整離線指南下載，另保留教學 QR 碼。

這些刪除要求適用兩色線上及離線簡報，不代表刪除技術文件的真實驗收證據或限制。GitHub 的資訊組派送包與技術下載連結仍保留。

九、後續工作原則

先備份，再於獨立環境驗收。禁止為測試覆寫或清除正式課程，artifacts 可能有私人資料，不可整包上傳。

程式改動需同步 Windows 安裝包、資訊組 ZIP、雙配色 HTML、三份離線包、README、交付清單、AI 提示詞與交接手冊。純文件修改不必重建 EXE。

先核對包內容、來源與校驗碼，再發布及驗證公開下載；未完成不可宣稱已發布。區分本次驗收、歷史證據與未測試項目。

雲端版不要改動；ilovecoollin 的雲端測試維持停止。

這次要做的工作：
〔在此填入新需求〕
```
