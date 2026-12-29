# MyPad 新北專用版（Windows 本機版）v1.0.102

## 桌面捷徑更名為「MyPad新北專用版」

安裝後，請在桌面點兩下「MyPad新北專用版」。若桌面沒有捷徑，請從開始功能表搜尋「MyPad新北專用版」。

更新時請先結束授課並關閉 MyPad，沿用原安裝範圍與位置，勿勾選重設。保留原帳號、教室網址、課程資料與設定。

沿用舊版預設捷徑時，安裝程式會將其改名。已刪除的桌面捷徑不會在保留捷徑的更新模式下強制重建。

## 更新前先備份

下課後匯出完整備份，停板並退出程式。從「軟體更新」下載同版本系列的更新，或比對安裝檔 SHA-256 後覆蓋安裝。使用原 Windows 帳戶，保留資料目錄。安裝可離線，啟動及登入需要網路。

[Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.102/MyPad-Standalone-Setup-1.0.102-x64.exe) · [完整離線部署包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.102/MyPad-Standalone-Offline-v1.0.102.zip) · [離線包 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.102/MyPad-Standalone-Offline-v1.0.102.zip.sha256) · [操作說明](https://github.com/coollinyoung/mypad-standalone/blob/v1.0.102/docs/INSTALL.md) · [SDD](https://github.com/coollinyoung/mypad-standalone/blob/v1.0.102/docs/SDD-SHORTCUT.md)

安裝檔 SHA-256 為 b39b621019a43d72de81b2556847100162f4b94cf19ed73f49e6d6dc59d447b7。

## 自動驗證與限制

456 項自動測試通過，另完成 55 次 iPhone WebKit 模擬。解包比對安裝程式，隔離啟動後確認原測試教師和三個測試看板仍在。另以安裝器的 NSIS 捷徑程式碼在隔離目錄測試全新安裝、原名升級、已刪除與已改名四種狀態，核對七個捷徑的目的地。

安裝程式未加 Windows 程式碼簽章，Windows 可能顯示未知發行者。請核對來源與 SHA-256，遵守學校安裝規定。線上更新資訊另有數位簽章。未變更正式 DNS 或操作既有教室。

校內實體網卡雙向切換、無線網路重新認證、校園與權威 DNS 同步、憑證簽發及續期、受管 iPad、真人登入、實機覆蓋安裝及還原、Drive 授權、真實 AI API 及多人負載均另列補測。

[公開下載與線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.102-docs-r1-publication.json)
