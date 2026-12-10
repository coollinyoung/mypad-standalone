# 資訊組統一派送｜新北專用版

## v1.0.16：多教師獨立使用與課程 ZIP 轉移

教師需確認一次 Windows 憑證信任，學生每台裝置也需信任老師的公開憑證。請先閱讀 [HTTPS 操作與派送說明](HTTPS.md)。每次安裝仍清除本機資料及 TLS 憑證，先匯出外部 ZIP；重裝後需重新派送信任。Windows 原生信任與真人 HTTPS 待現場驗收，正式發布不代表已完成全校驗收。

[v1.0.16 正式版](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.16)，尚未完成校方派送系統及第二台實體 Windows 靜默安裝驗收。打包啟動測試不等於全校派送通過。

只派送一致版本的 EXE，不派送教師資料庫、登入狀態或憑證。沿用 `tw.mypad.standalone` 與原資料路徑。

NSIS 支援以下參數，已核對本專案 electron-builder 範本：

```powershell
& '.\MyPad-Standalone-Setup-1.0.16-x64.exe' /S /allusers
```

以系統管理員或 SYSTEM 執行，`/S` 大寫。安裝結束不啟動 MyPad，不在 SYSTEM 帳號建立教師資料。教師日後點桌面捷徑，先在「HTTPS 連線」由本人核對並信任憑證，再完成新北官方驗證。

也可用 [Deploy-MyPad.ps1](../tools/Deploy-MyPad.ps1)，提供安裝檔及實際 SHA-256。使用中時腳本停止派送，避免中斷授課；請安排維護時段、先備份並結束程式。

```powershell
.\tools\Deploy-MyPad.ps1 -InstallerPath '.\MyPad-Standalone-Setup-1.0.16-x64.exe' -ExpectedSha256 'SHA256SUMS.txt 中安裝檔的64位校驗值'
```

腳本不修改防火牆。資訊組用既有 GPO／MDM 原則建立僅限授課網段的 TCP 43110 入站規則，不開放公網。Wi-Fi 必須允許裝置互連。安裝檔未簽章，須符合校方軟體信任政策。

資料位於 `%APPDATA%\MyPad Standalone\data`。全機安裝共用程式，各 Windows 使用者獨立保存；相同 Windows 帳號共用教學空間。每台主機同時提供一份預設 43110 服務；不能為另一位使用者啟動而強制結束授課服務。

**v1.0.12 起，每次派送／安裝均重設 MyPad 本機資料，解除安裝也刪除資料。** 全機模式清理 Windows 已登錄使用者的 MyPad 專用 Roaming／Local AppData 目錄，包括資料庫、附件、背景、登入與內部備份。請先安排所有教師將課程匯出到外部 ZIP 或 Drive，安裝後再視需要匯入；不會自動還原舊課程。一般重開程式仍保留資料。

清理失敗回傳非零結束碼，不可當作派送成功。路徑含 junction／符號連結、權限不足或檔案被占用時先處理再重試；重新導向 AppData、漫遊設定檔及自訂測試目錄需另行核對。自行匯出的外部 ZIP 與 Drive 備份不受影響。

## 同一服務供多位教師使用

同一主機服務可讓不同新北已驗證教師登入，各自建立自己的看板；登入不會自動取得其他教師課程管理權。協同教師需先加入再授權；各看板擁有者可分別匯出完整課程 ZIP，接手教師匯入為新看板。詳見[課程轉移](TEACHER-COURSE-TRANSFER.md)。

這是同一 SQLite 服務中的應用程式權限隔離，不是防止本機管理員讀取磁碟的加密隔離。整機備份仍由教學空間擁有者操作；不同 Windows 使用者的 AppData 仍各自獨立。

## 派送包內容

[下載資訊組派送 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.16/MyPad-NTPC-IT-Deployment-1.0.16.zip)，解壓縮後先讀「先讀我.html」。包含同版 EXE、tools/Deploy-MyPad.ps1、安裝／派送／轉換／驗證及 AI 接手文件、內部 SHA256SUMS.txt。Release 外層 SHA256SUMS.txt 另列整個 ZIP 校驗碼。

先在一台校內測試電腦執行，再以教師 Windows 帳號開啟、完成官方驗證，並從另一台學生裝置加入及投稿。實際校內驗收通過後再擴大派送；不要把使用者資料目錄一併派送。

## HTTPS 憑證派送

安裝檔不包含共用根憑證或私鑰；每個教師使用者資料目錄首次啟動自行產生 CA。教師匯出 `.cer` 後，資訊組核對指紋，再依校方政策派送該主機的公開根憑證至授課裝置；不要複製 TLS 私鑰或教師 userData。

重裝會換根，必須更新學生信任。解除安裝只移除目前執行使用者中已記錄的同一根；其他使用者、GPO 與手機的信任需另外移除。先依 [HTTPS 指南](HTTPS.md) 在一台師生裝置驗收，再擴大派送。派送腳本不自動修改憑證信任。
