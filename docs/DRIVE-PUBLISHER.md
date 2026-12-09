# Google Drive 正式發布：維護者一次性設定

更新：2026-12-10。這份文件供 MyPad 發布者操作；資訊組及一般教師不必逐一建立 Google Cloud 專案、提供 JSON 或加入測試名單。

## 本次正式發布狀態

**v1.0.11 正式版**已使用獨立專案 **MyPad Standalone Drive**（magnetic-alloy-517217-k7）。品牌資料、Desktop 用戶端 `MyPad Windows Drive`、Drive／Picker API、唯一 `drive.file` 範圍及 Production 已設定；不在測試名單的教育教師完成正式授權。原生 Google 文件轉 PDF、普通 PDF 匯入、兩次 Drive／MyPad ZIP 上傳下載與全新目錄還原通過，詳見 [驗收紀錄](VALIDATION.md)。

新 Desktop JSON 只放在被 Git 忽略的 `resources/drive-desktop.json`，由建置程序放入安裝包；不包含教師權杖。一般教師不用進 Google Cloud 或提供 JSON。既有設定不需重建，原「MyPad安裝」Testing 專案及雲端版維持不變。

Google 驗證中心顯示：非敏感範圍不需資料存取權驗證；品牌尚未驗證、未向使用者顯示。不可把正式環境狀態宣稱為品牌驗證通過。以下步驟保留供未來維護者查閱，已完成的設定不必重建。原「MyPad安裝」Testing 專案及雲端安裝工具維持不變。

## 1. 建立應用程式身分

在專用專案的 Google Auth Platform → 開始：

- 應用程式名稱：`MyPad Standalone`。
- 支援信箱與開發人員聯絡信箱：發布者實際管理的 Google 信箱。
- 使用者類型：外部，才能服務不同學校及個人教師帳號。
- 由發布者閱讀並同意 Google 要求的政策；AI 不代替本人勾選同意。

品牌資訊使用以下公開頁面（不需要登入）：

| 欄位 | 網址 |
| --- | --- |
| 應用程式首頁 | https://coollinyoung.github.io/mypad-standalone/ |
| 隱私權政策 | https://coollinyoung.github.io/mypad-standalone/privacy.html |

若 Google 要求授權網域或擁有權驗證，由發布者依目前介面完成。教學網站只提供說明與下載，**不是登入回跳站台**；老師電腦不需要依賴 GitHub 才能登入或備份。

## 2. 啟用服務與設定最小權限

啟用 **Google Drive API**、**Google Picker API**。在資料存取權加入唯一範圍：

```text
https://www.googleapis.com/auth/drive.file
```

只讀寫使用者選取或由 MyPad 建立的檔案。不要加入完整 Drive、Gmail、Classroom、Apps Script 等範圍。新北登入仍是 MyPad 的登入方式，Google 只提供教師選用的教材與備份功能。

## 3. 建立桌面用戶端

用戶端 → 建立用戶端 → 類型選 **電腦版應用程式 / Desktop app**，名稱可用 `MyPad Windows Drive`。下載 JSON，交給發布者的建置環境放在 `resources/drive-desktop.json`。

不能使用 Web 用戶端、Firebase 或需要 GitHub 回跳的 JSON。程式使用 PKCE 及短期 `127.0.0.1` 隨機埠，無須為每位老師設定回跳網址。原生桌面用戶端可分送識別設定；教師的 access token、refresh token、session 和資料庫絕不能放進程式碼或安裝包。

## 4. 對外發布與驗證

目標對象 → 發布應用程式，確認狀態為 **正式環境 / In production**。如 Google 要求完成品牌驗證，依驗證中心辦理；Production 與「已通過 Google 驗證」是不同狀態，請分別記錄。

接著以**未列入測試使用者的教師帳號**實際授權、選檔及備份。若學校管理員封鎖第三方應用程式，仍須由學校管理員核准；不能保證所有學校政策相同，也不能要求每位老師建自己的 OAuth 專案迴避。

## 5. 發布前完成實測與建置

1. 匯入新的桌面設定，重建隔離 Windows 程式；更換用戶端後重新由本人授權。舊課程、附件與新北主體 ID 保留。
2. 用新用戶端完成普通教材匯入，以及 Google 原生文件轉 PDF 實測；重整後確認附件可讀。
3. 連續上傳兩份完整 ZIP 至教師自己 Drive 的同一 MyPad 資料夾。下載一份、比對 SHA-256，在全新資料目錄還原，確認所有資料及附件一致。
4. 通過後將 package 與 lockfile 同步為 `1.0.11`，更新 README、安裝說明、網站／雙配色簡報、Release 說明與 AI 文件的版本及下載連結。歷史版本紀錄保留。
5. 建置 NSIS、資訊組派送包與三份離線包；執行程式測試、打包啟動及離線教學檢查。來源推至本機版 main 後，發布工具先上傳草稿、逐檔下載核對 SHA-256，再公開正式 Release。`--draft-only` 只準備草稿，不代表已發布。

本版已分別完成 Google 原生文件轉 PDF（1 頁）與原有 PDF（32 頁）真人匯入，兩種證據分開記錄。學生真人跨裝置依使用者要求略過，此限制在正式版仍須如實保留；雲端版不改動。

## 授權保留與選檔確認

Google 桌面 Picker 規定 `trigger_onepick=true` 必須搭配 `prompt=consent`。每次選取新教材可能出現官方檔案授權確認，這不表示原授權遺失，也不是要求老師重新設定 Cloud。有效授權保存在 Windows；重整、重啟及 ZIP 備份沿用，只有明確切換帳號才要求 `select_account`。

官方依據：[正式發布準備](https://developers.google.com/identity/protocols/oauth2/production-readiness/overview)、[Drive 最小權限](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)、[桌面 Picker 必要參數](https://developers.google.com/workspace/drive/picker/guides/desktop-mobile-picker)。
