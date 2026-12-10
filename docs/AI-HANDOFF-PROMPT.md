# 本機版 AI 接手提示詞

更新：2026-12-10；正式版本 v1.0.19。可將下方完整區塊複製到新對話。

```text
請接手 MyPad Windows 本機版。先讀必讀文件、核對 main／Release／package.json／git status，保留使用者未提交的異動。
只修改 mypad-standalone；雲端 mypad、github-workshop-publish、雲端看板及其 OAuth 設定不要改動。ilovecoollin 雲端測試已停止，不可自行恢復。

一、專案與目前版本
正式版本：v1.0.19，2026-12-10。
GitHub：https://github.com/coollinyoung/mypad-standalone
Release：https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.19
本機工作目錄：C:/Users/user/Desktop/Mypad/mypad-standalone
教學與雙配色簡報：https://coollinyoung.github.io/mypad-standalone/installation/

二、必讀文件
https://github.com/coollinyoung/mypad-standalone/blob/main/README.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF-PROMPT.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/ONLINE-UPDATE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL-LIFECYCLE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/HTTPS.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SCHOOL-DEPLOYMENT.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.19-validation.json
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/ARCHITECTURE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/PRIVACY.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/NTPC-LOGIN.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/LOGIN-DIAGNOSTICS.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-GOOGLE-DRIVE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/DRIVE-PUBLISHER.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-COURSE-TRANSFER.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/COURSE-PRESENTATIONS.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.19.md

三、v1.0.19 更新與資料規則（優先於所有舊紀錄）
v1.0.19 修正公開下載實測發現的慢速連線逾時：小型版本清單仍限兩分鐘，大型安裝包容許三十分鐘。下載失敗不安裝、不變動課程，可重新檢查及下載；不會自動降低簽章或雜湊驗證。 v1.0.18 已公開且保留歷史檔案，不可覆寫。
v1.0.18 起，一般安裝、同版重裝及更新保留課程、附件、登入設定與 HTTPS 憑證；更新前自動備份。只有明確重設或解除安裝才清除本機資料及內部備份，外部 ZIP／Drive 備份不刪除。
v1.0.17 首次升級必須用新版安裝檔直接覆蓋，不先解除安裝、不勾重設；v1.0.18 起桌面「軟體更新」檢查、下載，由老師本人選「結束授課並更新」。不在上課中自動安裝、不強制結束程序、不在退出時自動安裝。
更新前先阻擋新寫入並等待既有工作完成，再正常關閉。NSIS 在取代舊程式前逐檔備份／校驗；程序仍運行回傳 43，備份失敗 44，清理失敗 42。不得把失敗改成略過。
本機 update-backups 復原點保留 data、TLS、Local State 等原機資料，含私人授權，不能公開；COMPLETE.json 存在且逐檔 SHA-256 一致才完整。可攜式 ZIP 不含 session／權杖，不能取代原機復原點。自訂 --user-data-dir 禁止一鍵線上安裝。
更新採固定 GitHub Release 來源、Ed25519 公鑰、版本、大小與 SHA-256 核對；不能接受網頁指定 EXE、降級、HTTP 或簽章錯誤。resources/update-signing-private.pem 必須保管、離線備份，不可提交、打包或列印；不能每次重生。公鑰在 src/desktop/update-public.pem。先建置 EXE，再 sign-update、package-it、package-guide、verify-release-content，最後草稿上傳校驗後公開。
Windows PowerShell runner 不使用 detached:true（會直接結束），隱藏啟動並 unref；校驗用 .NET，避免 PSModulePath 混用。管理介面就緒時明確 show，避免重新開啟後被隱藏。

四、本次與歷史驗收範圍
本次以不同 appId／產品名／資料夾進行真實 NSIS v1.0.17 → v1.0.19 升級。兩個合成課程、貼文、附件、有效登入工作階段、Windows 加密設定與 HTTPS 根憑證保留；HTTPS 重複讀取與服務重啟核對。安裝程序占用 43、備份路徑異常 44 皆停止且保留原資料；明確重設／移除清理另測。
下載器以獨立簽章及傳輸替身送入真正安裝檔，實際 PowerShell／NSIS 執行；不將此描述為發布前已從公開 GitHub 下載新版。精確數字、封裝及發布後檢查以 VALIDATION 與 v1.0.19-validation.json 為準。未在正式教師資料上跑安裝器，未改 OS 憑證信任。
v1.0.17 歷史：137 項非瀏覽器測試、真人教師 Drive 分享／匿名下載／撤權通過；使用者確認手機掃碼、ZIP 下載、解壓縮、PDF 與文字附件成功，裝置／瀏覽器未提供。這不是本次重新測試，也不是新北學生跨裝置登入驗收。
v1.0.16 歷史：兩位真人教師（第二位無痕）獨立使用、協同及撤權、課程 ZIP 轉移通過。
學生真人跨裝置登入仍依使用者要求略過；第二台實體 Windows、全校多使用者更新派送、手機 HTTPS 信任及 250 人實際負載未驗收。不得用合成身分、舊 Firebase 或 Drive 手機下載冒充通過。PowerPoint 原生視窗開啟仍未完成，PDF 為點陣文字。

五、產品與身分規則
Electron、Node.js／Express、SQLite，前端 HTML／CSS／JavaScript。新北市教育帳號是唯一 MyPad 登入方式；不要恢復 Google／Firebase 登入或 Classroom。
Google 僅供教師選用 Drive 教材匯入、完整 ZIP 備份及獨立課後教材 ZIP 分享。先從親師生平台登入 Google 不代表授予 MyPad Drive 權限，仍需本人授權；一般教師不建立 Cloud、不填 JSON。只用 drive.file，統一正式 Desktop 用戶端已設定；Production 不等於品牌驗證通過。
resources/drive-desktop.json 已忽略但隨包提供，不能提交 Git、顯示內容或混入私人權杖。保留 PKCE、單次 state、短期本機回跳、safeStorage。有效授權沿用，過期或撤銷不可假裝有效。
頁首使用官方新北身分與實際授權 Google Email，不猜 @apps.ntpc.edu.tw、不依 Email 合併身分。官方教師能建自己的看板；協同權限須明確授予，不能管理別人的全部課程。維持 owner／作者／學生／協同的穩定 ID。
新北回跳持有證明由服務端建立 HttpOnly Cookie，HTTPS 加 Secure；每次登入獨立名稱、成功清除。JS 不讀取／計算，RPC 本文不能替代。診斷只輸出固定代碼與布林值，不含 Cookie、權杖或私人身分。
預設 HTTPS 43110，各電腦獨立 CA，私鑰加密不進可攜式 ZIP。更新保持 CA；重設／換機才更換。各學生裝置需信任公開憑證，不能承諾私人手機免設定。不可略過憑證驗證。
Drive 分享只公開獨立教材 ZIP，不公開整機資料。分享不隨本機期限、重設或移除自動撤權；須明確停止。重新連接需核對官方 permissionId + clientId，不只 Email。
標題 .hero 保持透明，背景與字色連動；班級 QR 在主功能表第一項。保留縮圖、縮放、多教師、課程轉移及課後簡報。

六、簡報刪除要求，不可再加回
霧藍光白與墨綠米金共用 docs/installation/content.js，目前各 39 頁：37–38 為線上更新，39 下載；線上與離線同步。
使用者已明確要求刪除以下簡報內容，後續不得自行恢復：

1. 教學首頁的 v1.0.11 正式驗收介紹段落，以及「INSTALLATION GUIDE / v1.0.11」文字。
2. 「不用 Firebase、OAuth JSON、自有網域或 GitHub 帳號。」段落。
3. GitHub 用途、登入不經作者網站及 HTTP 網路注意事項段落。
4. 安裝檔未簽章與 Windows 防護提醒段落。
5. 舊 Google 帳號重新驗證、管理員核實及不提供 Google／Firebase 登入的說明段落。
6. Classroom 匯入不提供及新北登入不會自動取得全班名單的段落。
7. 「已完成與待驗收，分開記錄」整張驗收投影片。
8. 「有效授權保留……老師不用 Cloud 或 JSON」段落。
9. 正式用戶端、真人教材匯入、約 17 MB ZIP 與還原數量的驗收介紹段落。
10. 末頁的「安裝說明、資訊組派送、AI 工作交接、AI 接手提示詞」四個文件連結。
11. 「下載派送包」按鈕與派送 ZIP 下載步驟。末頁原「Windows 與派送包」已改為 Windows 安裝程式直接下載。

最新末頁只提供 Windows 安裝程式與完整離線指南下載，另保留教學 QR 碼。

上述要求適用兩色線上簡報及離線簡報，不代表刪除技術文件中的真實驗收證據與限制。GitHub 既有資訊組派送 ZIP 及技術文件下載連結仍保留。

七、工作與發布原則
先備份、獨立環境驗收。原資料預設 %APPDATA%/MyPad Standalone/data，禁止為測試覆寫或清除正式課程。artifacts 可能有私人驗收資料，不整包上傳。
程式改動同步 Windows 安裝包、資訊組 ZIP、兩色 HTML、三份離線包、README、交付清單、提示詞與交接；純文件改動不必重建 EXE。先核對來源與包內容、校驗碼，再草稿發布及公開下載驗證。未完成不可宣稱已發布；不要把歷史測試列為本次通過。

這次要做的工作：〔填入新需求〕
```
