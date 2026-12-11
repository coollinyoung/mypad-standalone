# MyPad Windows 本機版 v1.0.24「文件修訂 1」完整 AI 接手提示詞

以下整段可直接複製至新對話。程式維持 v1.0.24，最新文件為修訂 1；新增正式線上更新驗收及避免誤開測試版規則。發布當時提示詞已存入 [歷史快照](history/AI-HANDOFF-PROMPT-v1.0.24-release.md)。

```text
請接手 MyPad Windows 本機版。目前正式發布版本為 v1.0.24（2026-12-11），文件修訂 1，前版為 v1.0.23。文件修訂不需要重裝。
先讀下列文件與 Git 狀態，再依我提出的具體工作執行。雲端版不要改動；學生真人跨裝置登入測試仍維持略過。

一、專案與下載
GitHub：https://github.com/coollinyoung/mypad-standalone
Release：https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.24
Windows：https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Setup-1.0.24-x64.exe
完整離線包（文件修訂 1）：https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Guide-1.0.24.docs.1.zip
SHA-256：https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/SHA256SUMS.txt
文件修訂 1 校驗碼：https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Guide-1.0.24.docs.1.sha256.txt
最終交付清單：https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.24.md
雙配色簡報：https://coollinyoung.github.io/mypad-standalone/installation/blue.html
https://coollinyoung.github.io/mypad-standalone/installation/forest.html

二、必讀文件
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/ONLINE-UPDATE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL-LIFECYCLE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/HTTPS.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/BOARD-HEADER-BACKGROUND.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/STUDENT-HOME.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/NTPC-LOGIN.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-GOOGLE-DRIVE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-COURSE-TRANSFER.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/COURSE-PRESENTATIONS.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SCHOOL-DEPLOYMENT.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.24.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.24.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.24-validation.json
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.24-formal-update.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.24-formal-update.json
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.24-docs.1.md
本提示詞：https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF-PROMPT.md

操作前先核對正式入口：
本台正式執行檔為 C:\Program Files\MyPad Standalone\MyPad Standalone.exe；桌面捷徑為「MyPad 一鍵開啟看板」，資料為 %APPDATA%\MyPad Standalone。其他電腦也可能裝於 %LOCALAPPDATA%\Programs\MyPad Standalone，應從捷徑與安裝登錄核對。不能只看視窗標題或版本，必須同時檢查執行檔完整路徑、productName MyPad Standalone、appId tw.mypad.standalone 及資料目錄。
先前錯誤畫面來自 AI 遺留的 MyPad Footer Lab 1.0.24 NTPC 測試程式（顯示 1.0.23）；測試名稱中的點號導致備份路徑驗證拒絕、安裝 exit 44。已關閉它，工作區 mypad-standalone/artifacts/footer-upgrade-1.0.24-r2/installed 下該 EXE 與該 Lab updates/download-* 下 MyPad-Setup.exe 均改為 .exe.disabled。保留證據，不代表所有歷史 Lab 已解除安裝。不得重新啟用 .disabled、誤開 artifacts 內程式或交付測試安裝器。未放寬備份安全驗證。
隔離測試不論成功、失敗或中斷，都必須核對完整路徑並關閉自己產生的測試程序，再回到正式入口；不可模糊批次關閉全部 MyPad，避免誤停正式教學或雲端工具。正式版有問題時，讀正式資料目錄對應時間的 update-result.json 與 update-install-log.json，不引用 Lab 紀錄。

三、本次修正
底部「MyPad · 老師的資料，保存在老師的 Windows 電腦。」整列改為透明，移除自訂背景上的米白色底色。文字沿用看板深淺配色，照片背景保留文字陰影；不更動底部操作按鈕的預留空間。
CSS 檔案為 src/web/styles.css：移除 .custom-background .footer 米白底色，.footer 明確透明，使用 --board-heading-muted 與 --board-heading-shadow。底部留白仍供貼文按鈕與橫向捲動條使用。不要加回米白底列，也不要為此改動資料庫或帳號。

四、升級與資料保留
已使用 1.0.23 的教師可從「軟體更新」下載本版，下課後再按「結束授課並更新」。更早版本若遇到更新停住或安裝未啟動，請先完全關閉程式，再下載同產品新版 EXE 覆蓋安裝一次；不要先解除安裝，也不要勾選重設。
一般安裝、同版重裝與更新保留課程、貼文、附件、登入設定與 HTTPS 憑證。更新前自動備份，備份失敗停止更新；不在上課中強制安裝或重啟。只有明確重設或解除安裝才清除本產品內部資料，外部 ZIP／Drive 備份不刪除。
既有更新器保留簽章、大小、SHA-256 校驗、60 秒停傳逾時、30 分鐘下載上限、獨立 Windows 安裝程序與重新開啟流程。
預設快取：%APPDATA%\MyPad Standalone\updates\download-隨機字串\MyPad-Setup.exe，並非 Windows「下載」資料夾。
不得以單獨補跑更新 runner 代替桌面完整更新驗收。

五、本版驗證
本版完整自動測試 177 項通過、0 失敗；正式封裝 132 個來源檔一致，Google 用戶端及更新公鑰維持原設定。底列以建置後樣式與實際標記，在 1920 與 390 寬度、預設／漸層／深色／照片共 8 組隔離畫面通過透明與文字對比檢查。

隔離更新由 v1.0.23 標籤來源升至 v1.0.24：下載 100% → 舊 Electron 真正退出 → 真實 NSIS 安裝（exit 0）→ 自動重新開啟，更新前備份逐檔校驗通過。2 看板、1 附件、有效 session、加密設定與 HTTPS CA 保留，重整請求成功；沒有單獨補跑 runner 或修改安裝範圍檔。使用獨立產品識別、重新封裝的測試安裝器、本機傳輸及測試簽章，並非在正式教師資料上安裝。

正式封裝另外通過兩次啟動、首頁與課程重整、附件及 HTTPS 保存檢查。雙配色各 39 頁，桌面／手機尺寸、離線導覽、全螢幕、重新整理及配色切換通過。學生真人跨裝置登入測試仍略過。
正式發布程序先上傳草稿，再逐項完整下載核對 SHA-256，全部通過才公開；公開後另核對簽章下載、Pages 與 GitHub／離線文件一致性。原始證據存於 artifacts/footer-transparent/ 與 artifacts/publication.json；查證時以實際結果為準，不把預定檢查寫成通過。

文件修訂 1 新增的正式安裝驗收（與上述隔離測試分開）：
已在本台正式安裝由 v1.0.23 經桌面「檢查更新 → 下載新版 → 結束授課並更新」完成公開 GitHub 下載 100%、簽章／大小／SHA-256 校驗、舊程式退出、真實 NSIS exit 0、自動重啟 v1.0.24。畫面、安裝內 package.json 與 Windows 登錄一致。未人工覆蓋安裝、未單獨補跑 runner。安裝器自動備份 6 檔，COMPLETE.json 與逐檔 SHA-256 重驗通過。
正式資料 3 看板、6 筆設定前後逐筆一致，4 個 HTTPS 檔案位元組一致，原教師資訊仍顯示；附件 0 個，不能宣稱本次正式資料驗收了附件內容。records 7→6：清理 1 筆更新前已過期 ntpc-request，login-diagnostics 隨重啟更新，其餘紀錄一致。不能宣稱整個資料庫逐位元組不變。附件保存證據仍是先前隔離測試的 1 個附件。
本次是既有全機安裝、已提升權限環境；未另驗證從一般權限跳出 UAC 的同意流程。正式安裝與既有資料此次確實用於更新核對，但未重做新北／Google 真人授權。摘要見 v1.0.24-formal-update.json，私有原始證據留於 artifacts/formal-update-recovery/，不得上傳資料庫、帳號內容或私鑰。

六、驗收限制
學生真人跨裝置登入測試仍略過。本次未重做新北／Google 真人授權、手機憑證信任、第二台實體 Windows、全校派送或 250 人負載；桌面／手機尺寸檢查不代表真人手機驗收。雲端版不改動，ilovecoollin 測試維持停止。
歷史真人首次設定、教師登入、Windows HTTPS 信任及首頁重整來源為板橋國小版 v1.0.2，不能改稱本次真人驗收。
原始紀錄：https://github.com/coollinyoung/pcps-mypad-standalone/blob/efee7a6f50df32d9c4824c81adacf8b360f342d6/docs/releases/v1.0.2-first-setup.md
本次已在正式安裝更新並核對既有教師資料；沒有重設或解除安裝。學生真人跨裝置、其他實體電腦及一般權限起始的 UAC 同意流程仍未驗收。舊文件「未在正式教師資料安裝」僅描述發布前隔離測試，不可套用到本次新增結果。

七、產品與安全邊界
appId：tw.mypad.standalone
productName：MyPad Standalone
資料：%APPDATA%\MyPad Standalone\data
HTTPS：43110
維持本機版既有 Google Drive 用戶端；不得改用板橋國小版的憑證或更新金鑰。
兩產品的資料、埠、appId、Google 設定與更新簽章各自分離，不跨產品覆蓋安裝。
維持新北教育帳號登入；學生登入先到「我的看板」加入或選擇課程。Google 只供教師教材、備份及課後分享，親師生平台登入不等於 Drive 授權。
禁止用姓名或 Email 合併身分或直接授權；保留官方簽章、state、nonce、return_to、Cookie、穩定 sub 及每個看板的權限。
resources/drive-desktop.json、resources/update-signing-private.pem、真實資料庫、附件、session、TLS 私鑰、OAuth 權杖不得提交 Git 或放入離線說明包。既有電腦版 OAuth 設定僅由既定打包流程放入應用程式；不要輸出其內容。更新私鑰不可進任何交付包，不任意更換公鑰。

八、文件、簡報與發布
最新完整指南為 MyPad-Standalone-Guide-1.0.24.docs.1.zip；搭配同名 .sha256.txt。原始安裝程式、派送包、雙色獨立簡報 ZIP、原指南與 SHA256SUMS 均保留發布時快照；本次新增 2 個文件資產，不覆寫原始 7 項。線上及新完整包內含相同 AI 提示詞、交接手冊與正式更新紀錄，兩色簡報內容不新增技術驗收頁，只把完整指南連結指向文件修訂 1。
雙配色 HTML 簡報共用 docs/installation/content.js，各 39 頁；完整離線包與線上文件使用同一份來源。
使用者先前要求刪除的以下 11 項簡報內容，不可再加回：
1. 舊 v1.0.11 驗收前言與 INSTALLATION GUIDE / v1.0.11。
2. 不用 Firebase／OAuth JSON／自有網域／GitHub 帳號的段落。
3. GitHub 用途、登入不經作者網站及 HTTP 注意事項段落。
4. 未簽章與 Windows 防護提醒段落。
5. 舊 Google 身分重新驗證、管理員核實與停用 Google／Firebase 的說明。
6. Classroom 不提供及新北不自動取得全班名單段落。
7. 「已完成與待驗收，分開記錄」整張投影片。
8. 有效授權保留與老師不用 Cloud／JSON 的段落。
9. 正式用戶端、約 17 MB ZIP 及還原數量驗收段落。
10. 簡報末頁四個技術文件連結。
11. 「下載派送包」按鈕與派送 ZIP 下載步驟。

簡報末頁只提供安裝程式、完整離線指南與教學 QR。
上述刪除要求針對簡報呈現；技術文件仍須如實記錄限制。
保留版權：MyPad由板橋國小 楊凱文製作；Email:coollinyoung@gmail.com，Email 需為 mailto 連結。
後續發布同步安裝程式、簽章更新清單、資訊組派送包、README、安裝教學首頁、雙配色簡報、完整離線包、交付清單、AI 提示詞及工作交接。
使用既有建置、打包與發布工具；tools/publish.mjs 使用既有 Git credential helper，不輸出憑證。歷史 Release、標籤及已公開資產不得覆寫。純文件修訂使用新檔名與獨立校驗碼，不重新發布安裝程式。

請只處理後續明確要求的工作。雲端版不要改動。
```
