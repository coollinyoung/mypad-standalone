# 本機版 AI 接手提示詞

更新：2026-12-10；正式發布 **v1.0.11**。可將下列整段複製到新對話。

```text
請接手 MyPad Windows 本機版。先讀文件並核對實際 GitHub Release、main、package.json 與 git status，不覆蓋未提交的使用者異動。
正式版本：v1.0.11（2026-12-10）
GitHub：https://github.com/coollinyoung/mypad-standalone
Release：https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.11
工作目錄：C:/Users/user/Desktop/Mypad/mypad-standalone

必讀：
https://github.com/coollinyoung/mypad-standalone/blob/main/README.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-GOOGLE-DRIVE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/DRIVE-PUBLISHER.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/ARCHITECTURE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/PRIVACY.md
交付：https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.11.md
教學：https://coollinyoung.github.io/mypad-standalone/installation/

新北教育帳號是唯一 MyPad 登入。Google 只供教師選用的 Drive 教材與完整 ZIP 備份；不恢復 Google/Firebase 登入或 Classroom。教師先從親師生平台進入 Google，再以新北帳號登入 MyPad，首次按「授權我的 Google Drive」並允許。一般教師不進 Cloud、不填 JSON、不加入測試名單、不需 DNS／GitHub／Firebase。

專用 Google 專案 MyPad Standalone Drive（magnetic-alloy-517217-k7）已是 Production，Desktop 用戶端 MyPad Windows Drive、Drive／Picker API 與唯一 drive.file 已設定。非測試名單教育帳號授權通過。品牌尚未驗證，非敏感範圍不需資料存取權驗證；Production 不等於品牌驗證通過。不要重建設定，不要更改雲端安裝工具的舊 OAuth 專案。

發布者原生 JSON 在 Git 忽略的 resources/drive-desktop.json，建置隨包提供；不得輸出內容、提交 Git，或混入 Web 用戶端、教師權杖、資料庫。原生用戶端不是保密邊界；使用 PKCE、單次 state、127.0.0.1 隨機短期回跳及 Windows safeStorage。

完整 ZIP 存在實際教師 Drive/MyPad，核對本人擁有、可寫入、appProperties、parents、大小及 SHA-256；每次新建，不覆寫舊備份。只有空間擁有者可備份所有課程。有效授權重整／重啟沿用；選新教材依 Google 要求須 prompt=consent + trigger_onepick=true，只有明確換帳號才 select_account。不可移除必要 consent 假裝免授權。

v1.0.11：106/106 自動測試通過；正式教師真人授權、Google 原生文件轉1頁PDF、一般32頁PDF匯入與重整通過。兩份16,957,885 bytes ZIP存同一教師MyPad，下載SHA-256相符；全新目錄還原8看板、7貼文、11檔案逐筆一致，records為空。原8看板9檔案保留，只在測試看板增加驗收資料。Windows打包啟動、重啟保存、雙配色29頁及離線包通過。

學生真人跨裝置依要求略過；合成師生 UI、舊 Firebase 手機測試不可替代。全校派送、第二台實體 Windows 靜默安裝、原機覆蓋升級與250人負載未驗收；安裝檔未簽章，先校內試點。

保留穩定owner、作者、學生及協同主體ID，不依同名或Email合併，不猜@apps.ntpc.edu.tw。Google帳號只顯示目前用戶端實際授權資料。ZIP排除session、Google權杖及機器網路設定。原資料%APPDATA%/MyPad Standalone/data不能覆蓋；先備份、隔離驗收，使用者新建課程也要保留。artifacts可能含私人帳號／教材，不可公開。

2026-12-10 簡報另依使用者要求精簡為28頁，移除指定段落、驗收整頁與末頁四個文件連結，教學首頁與三份離線ZIP同步更新。上方29頁為初次發布驗收的歷史紀錄；本次只修訂教學文件，Windows EXE、資訊組派送包與應用程式不變。不要自行加回使用者刪除的簡報文字；技術驗收文件仍保留原始事實與限制。

同日追加要求：兩色簡報與離線簡報均移除「下載派送包」及派送 ZIP 下載步驟；末頁只提供 Windows 安裝程式與完整離線指南下載。維持28頁，不要自行恢復簡報中的派送包下載入口。既有資訊組派送 ZIP 及技術文件連結保留；程式與安裝檔不變。

更新只限mypad-standalone：依任務範圍同步程式、Windows EXE、資訊組派送包、README、安裝指南、雙配色HTML、離線包、交付清單與AI文件。純教學修訂無須重建EXE或派送包。發布前測試及核對包內容，再推送main；tools/publish.mjs先草稿上傳並下載核對SHA-256，再公開stable，--draft-only不等於發布。未完成不得宣稱已發布。

雲端mypad／github-workshop-publish不可改動；ilovecoollin雲端測試已停止。GitHub只作程式／教學／下載，不作本機登入中繼。

這次要做的工作：〔請填入〕
```
