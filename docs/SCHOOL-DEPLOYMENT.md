# 資訊組統一派送｜新北專用版

[v1.0.10-beta.2 試用版](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.10-beta.2)，尚未完成校方派送系統及第二台實體 Windows 靜默安裝驗收。打包啟動測試不等於全校派送通過。

只派送一致版本的 EXE，不派送教師資料庫、登入狀態或憑證。沿用 `tw.mypad.standalone` 與原資料路徑。

NSIS 支援以下參數，已核對本專案 electron-builder 範本：

```powershell
& '.\MyPad-Standalone-Setup-1.0.10-beta.2-x64.exe' /S /allusers
```

以系統管理員或 SYSTEM 執行，`/S` 大寫。安裝結束不啟動 MyPad，不在 SYSTEM 帳號建立教師資料。教師日後點桌面捷徑，第一次完成新北官方驗證即可。

也可用 [Deploy-MyPad.ps1](../tools/Deploy-MyPad.ps1)，提供安裝檔及實際 SHA-256。使用中時腳本停止派送，避免中斷授課；請安排維護時段、先備份並結束程式。

```powershell
.\tools\Deploy-MyPad.ps1 -InstallerPath '.\MyPad-Standalone-Setup-1.0.10-beta.2-x64.exe' -ExpectedSha256 'SHA256SUMS.txt 中安裝檔的64位校驗值'
```

腳本不修改防火牆。資訊組用既有 GPO／MDM 原則建立僅限授課網段的 TCP 43110 入站規則，不開放公網。Wi-Fi 必須允許裝置互連。安裝檔未簽章，須符合校方軟體信任政策。

資料位於 `%APPDATA%\MyPad Standalone\data`。全機安裝共用程式，各 Windows 使用者獨立保存；相同 Windows 帳號共用教學空間。每台主機同時提供一份預設 43110 服務；不能為另一位使用者啟動而強制結束授課服務。

解除安裝保留資料。重大升級前匯出 ZIP；回復舊版時使用原程式及資料備份，勿刪除資料目錄。專用版保留舊加密設定作資料相容用途，但不提供 Google／Firebase 登入。

## 派送包內容

[下載資訊組派送 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/MyPad-NTPC-IT-Deployment-1.0.10-beta.2.zip)，解壓縮後先讀「先讀我.html」。包含同版 EXE、tools/Deploy-MyPad.ps1、安裝／派送／轉換／驗證及 AI 接手文件、內部 SHA256SUMS.txt。Release 外層 SHA256SUMS.txt 另列整個 ZIP 校驗碼。

先在一台校內測試電腦執行，再以教師 Windows 帳號開啟、完成官方驗證，並從另一台學生裝置加入及投稿。實際校內驗收通過後再擴大派送；不要把使用者資料目錄一併派送。
