# 安裝與移除資料政策｜v1.0.12

2026-12-10，依使用者新要求變更，取代 v1.0.11 及以前「重新安裝／移除保留資料」的行為。

**v1.0.14-rc.2 診斷版補充：** 清理範圍不變。程式仍執行時回傳 **43**，互動安裝提示先關閉 MyPad 桌面視窗再「重試／取消」；只關閉 Chrome 不夠。其餘清理失敗維持 **42**。PowerShell 系統查核採 Unicode 命令與 UTF-8 JSON，清理器僅輸出固定 ASCII 狀態，中文由安裝器顯示，不再攤開完整命令或亂碼。這次實測純 Node 程序檢查與 109 項回歸；以下實際 NSIS 安裝／移除是 v1.0.12 的歷史驗收，不能當作 rc.2 安裝器互動已驗收。

## 教師看到的結果

**v1.0.14-rc.4 HTTPS 補充：** TLS 私鑰與憑證位於產品的 `tls` 目錄，每次安裝／移除同樣清除；正常重啟及課程 ZIP 還原不更換本機憑證。清理前只撤銷本程式曾記錄加入「目前執行使用者」的精確 CA 指紋，核對失敗即停止。不會從其他使用者、手機或 GPO 自動移除信任，請由資訊組處理；重裝後新 CA 需重新信任。詳見 [HTTPS.md](HTTPS.md)。

| 操作 | 結果 |
| --- | --- |
| 安裝、同版重裝、覆蓋安裝 | 清理 MyPad 本機資料，首次開啟為 0 個看板、尚未認領的全新環境。 |
| 關閉程式、重新開啟、重開 Windows | 保留目前課程，不執行安裝器清理。 |
| 解除安裝 | 刪除程式及 MyPad 管理的本機資料，包含資料庫、附件、背景、登入／Drive 授權與內部備份。 |
| 安裝後主動匯入外部 ZIP | 由教師選擇還原課程；不自動找回或匯入舊資料。 |

要保留課程，請在安裝／移除之前先匯出完整 ZIP 至 MyPad 資料目錄以外或 Google Drive，並確認備份成功。這些外部備份不會刪除；MyPad 資料夾內的 migration-backups、還原前備份與暫存會一併刪除。

## 清理範圍與安全界線

清理 Windows Roaming／Local AppData 下的固定產品目錄 `MyPad Standalone`、舊套件目錄 `mypad-standalone` 及 `mypad-standalone-updater`。每個最終目標必須是已核對 AppData 的直接子目錄；先檢查所有目標，再刪除，禁止路徑越界及 junction／符號連結。

- 個人安裝：清理目前 Windows 使用者。
- 全機安裝：需要管理員權限，從 Windows ProfileList 取得已登錄的一般使用者設定檔，清理其產品資料。
- 檔案占用、權限不足或路徑異常：停止並回傳失敗，不以「重開機後刪除」假報完成。
- 不掃描其他軟體、外部 ZIP、Google Drive，或開發者以 `--user-data-dir` 指定的獨立驗收目錄。
- 特殊漫遊／重新導向 AppData 與離線設定檔由資訊組核對；不宣稱涵蓋所有學校的自訂環境。
- 一般檔案刪除不等於磁碟安全抹除。

## 實作位置

`resources/installer.nsh` 的 customInstall 與 customUnInstall 呼叫同一清理器；清理器用 Electron 的 Node 模式執行，不啟動瀏覽器或課程服務，也不建立新的使用者快取。清理失敗回傳 42 並停止安裝／移除。Electron-builder 的一般 deleteAppDataOnUninstall 保持關閉，由此受檢查的流程負責資料移除。

`src/desktop/install-cleanup.cjs` 讀取本產品名稱、Windows 使用者目錄及執行中程序。使用 PowerShell 僅讀取系統資訊，不改執行原則，不透過拼接 shell 命令刪檔。原有移除器在更新階段先只移除程式，新檔案就緒後才由新安裝器清理舊資料。

## 驗收

獨立測試包使用不同 appId、產品名稱、登錄資訊、捷徑與資料目錄，未執行正式安裝器，也未刪除正式課程。

- 單元測試：資料庫、教材、背景、登入資料、內部備份、舊快取清理；路徑越界、junction、檔案鎖定及外部資料保護。
- Windows NSIS 實測：個人安裝、同版重裝、個人移除，以及管理員全機安裝／移除。
- 首次啟動原生管理畫面：0 個看板、要求首次教師認領；正常關閉後資料庫仍存在。
- 實際安裝器遇到 junction 回傳 42 並停止，原測試資料與外部標記檔完整；排除異常後可成功重試。
- 97／97 非瀏覽器回歸測試通過，含新增 6 項清理測試。
- 正式資料庫測試前後 SHA-256 一致。

本機實測不替代全校派送、第二台實體 Windows 或學生真人跨裝置驗收。原 Google Drive 真人驗收保留為 v1.0.11 歷史證據；本次沒有重新操作 Google 授權。

## 重現方式（維護者）

一般清理測試執行 `node --test test/install-cleanup.test.mjs`。實際安裝驗收必須另外建置不同 appId、productName、package name 的測試包，不能只改安裝目錄；正式安裝器會清除正式資料。

本次隔離識別為 `tw.mypad.lifecycle.20261210`、`MyPad Lifecycle 20261210`、`mypad-lifecycle-20261210`，產物在 `artifacts/lifecycle-build-1210`。`tools/lifecycle-isolated-smoke.mjs` 在執行前核對包內名稱及建置收據的 appId、安裝檔 SHA-256；分別執行 install、reinstall-uninstall、allusers、failure 階段。install 後以電腦操作工具檢視原生初始畫面並正常關閉，才繼續後續階段。收據只能從確實執行的隔離建置產生，不得為了跳過檢查而替正式包偽造。

正式包與測試包共用安裝清理程式。正式包可靜態核對內容與建置，但本次未在教師原始資料上執行正式安裝器。
