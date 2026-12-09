# MyPad Windows｜新北教育帳號專用安裝指南

適用 [v1.0.10-beta.2 試用版](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.10-beta.2)。舊 Google/Firebase 指南保留於 history，不適用本版。

正在準備 v1.0.11 正式版；候選來源 v1.0.11-beta.1 的[教師 Drive 教材與備份步驟](TEACHER-GOOGLE-DRIVE.md)已另列。真人一般檔案匯入、ZIP 上傳與下載還原已通過；Google 文件轉 PDF 與對外授權資格待驗收，尚未納入公開安裝包。[發布者一次性設定](DRIVE-PUBLISHER.md)不由每位教師操作。Google 只作選用教材服務，新北登入不變。

候選教師流程：先從親師生平台進入 Google 服務 → 用新北帳號進 MyPad → 首次在首頁按「授權我的 Google Drive」並允許。有效授權沿用；完整 ZIP 匯出會自動存到該教師 Drive 的 **MyPad** 資料夾。一般教師不進 Google Cloud，也不填 JSON。統一用戶端的正式發布由維護者完成；目前隔離用戶端仍是 Testing，不能直接作全校分送。

## 全新安裝

1. 從 [Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.10-beta.2) 下載 MyPad-Standalone-Setup-1.0.10-beta.2-x64.exe 與 SHA256SUMS.txt，核對 SHA-256。
2. 執行安裝或由資訊組[統一派送](SCHOOL-DEPLOYMENT.md)。程式包含 Node.js、Electron、SQLite 與 PDF 資源，不需開發工具。
3. 點桌面「MyPad 一鍵開啟看板」→「使用新北帳號建立教學空間」。
4. 本人在 `https://openid.ntpc.edu.tw/` 完成教師帳號登入及資料授權。程式收到官方簽署的教師職稱後建立第一個空間。
5. 回到「我的看板」，選擇或新增課程。

無 OAuth JSON、API 金鑰、Firebase 或 DNS 欄位。只有原生管理程式能發起首次教師認領，區網使用者無法搶先取得擁有權。

## 學生加入

教師從齒輪主功能表最上方「班級 QR 碼」分享網址及六位代碼。學生連同一網路，以電腦或手機瀏覽器開啟，登入自己的新北帳號，第一次輸入代碼。加入資格保存於 SQLite，下次同一身分登入可直接在「我的看板」選課。

授課時保持教師電腦喚醒、MyPad 開啟。IP 改變後重新分享網址，資料不變。

## 升級與舊帳號轉換

先匯出完整 ZIP，結束 MyPad，沿用同一 Windows 帳號及原安裝位置升級，不刪除資料。

- 已綁定新北：以原新北帳號登入，沿用原身分與權限。
- 未綁定：原教師在管理程式「舊帳號轉換」選取原帳號。
- 本人使用這台電腦或教師提供的 10 分鐘單次連結，在同一區網完成新北官方驗證。
- 此時尚未取得舊權限。教師回管理程式重新載入，核對原身分與新北身分，按「核對並轉換」並完成原生確認。
- 確認前自動備份到使用者資料目錄的 migration-backups；取消或失敗不改身分對應，完成後本人重新登入。

這是本機管理員核准的轉換，**不重新驗證舊 Google 帳號**。勿僅憑同名／Email 確認本人。已有課程的新北身分不能直接合併，每個舊身分只可對應一個新北帳號。

## 協同教師、教材與備份

教師先以新北帳號登入及用代碼加入課程，原教師再從齒輪「協同教師」選取已驗證教師。官方教師職稱不會自動取得其他看板管理權。

Google/Firebase 登入、Drive 選檔及 Classroom 匯入已移除；已匯入本機的附件、背景與名單保留。未完成的 Drive 草稿附件需下載後再上傳。

「資料與備份」可匯出／匯入完整 ZIP，含所有課程、貼文、留言、表情、活動、附件、背景及新北身分對應。還原前核對並確認，目的端原資料另存，取消不覆寫。登入狀態與舊密鑰不移植。

## 網路與常見問題

- TCP 43110，資訊組確認網卡、VLAN、Wi-Fi 隔離及防火牆。
- HTTP 僅用於受信任區網，不開公網；新北密碼只在官方 HTTPS 頁輸入。
- 看不到舊課程：核對帳號，未綁定者完成轉換，不要另建同名課程代替。
- 無教師職稱：核對官方帳號與授權，不能自行填入職稱略過驗證。
- 不同 Windows 使用者有獨立資料，相同 Windows 帳號共用空間。單台主機同時只開一份預設服務。
- 安裝檔未簽章，請依校方政策，不停用 Windows 防護。

## 看板縮圖與顯示比例

貼上公開網頁連結後，保存貼文即可看到預覽卡，原有貼文重新整理也會生效。PDF 自動顯示第一頁縮圖；其他文件顯示類型封面。預覽不會改動原文件。

右下角滑桿調整 50%～150%，百分比按鈕恢復 100%。例如 1920×1080 螢幕以 75% 可顯示更多完整欄位；選單及 PDF 閱讀器不會跟著縮小。詳見 [使用方式與限制](POST-PREVIEWS-ZOOM-QR.md)。

## 教學與驗收

[雙配色 HTML 簡報](https://coollinyoung.github.io/mypad-standalone/installation/)可公開觀看；[完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-Standalone-Guide-1.0.10-beta.2.zip)解壓縮後雙擊 index.html。官方帳號驗證及下載仍需網路。

本版學生真人跨裝置驗收依使用者要求略過；校內投入課堂前，請用自己的師生帳號檢查加入、投稿、重新整理及附件，參閱[驗證範圍](VALIDATION.md)。
