# 本機版 AI 接手提示詞

更新：2026-12-10。目標 v1.0.11 正式版仍在發布準備；目前公開下載 v1.0.10-beta.2。可複製下列整段。

```text
請接手 MyPad Windows 本機版，完成已獲授權的正式發布。
GitHub：https://github.com/coollinyoung/mypad-standalone
工作目錄：C:/Users/user/Desktop/Mypad/mypad-standalone
公開發布：v1.0.10-beta.2（試用版）
候選來源：v1.0.11-beta.1；目標正式版 v1.0.11，尚未公開 Release。
先讀以下文件並核對 git status、分支、origin/main 與 package.json，不覆蓋未提交異動：
https://github.com/coollinyoung/mypad-standalone/blob/main/README.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/DRIVE-PUBLISHER.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-GOOGLE-DRIVE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/ARCHITECTURE.md
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/PRIVACY.md
雙配色簡報：https://coollinyoung.github.io/mypad-standalone/installation/

新北是 MyPad 唯一登入；教師先在親師生平台進入 Google，再在 MyPad 首次授權自己的 Drive。Google 只供教師教材匯入及完整 ZIP 備份，不提供 Google/Firebase 登入或 Classroom。一般教師不填 Google Cloud、OAuth JSON、Firebase、DNS 或 GitHub。

完整 ZIP 自動存至實際教師 Google Drive 的 MyPad 資料夾，重用本人擁有且可寫入的資料夾，每次保留新檔，核對 parents／大小／SHA-256。有效授權重整及重啟保留；選新教材依 Google 桌面 Picker 規定必須 prompt=consent + trigger_onepick=true，不能為減少畫面移除此必要參數。只有明確換帳號才 select_account。

候選目前借用舊「MyPad安裝」Testing 桌面用戶端，成功兩個測試帳號不代表全體教師可用。已新建 MyPad Standalone Drive 專案（magnetic-alloy-517217-k7），尚待本人完成品牌、Desktop 用戶端、Drive／Picker API、drive.file、Production 及適用驗證。官方登入與安全／授權設定由本人完成；不得改動雲端安裝工具的 OAuth 專案。新 Desktop JSON 放被忽略的 resources/drive-desktop.json，不輸出或提交憑證。

正式發布前用新用戶端完成非測試名單教師授權、Google 原生文件轉 PDF、一般教材匯入及 Drive ZIP 下載／獨立還原。原 PDF 匯入通過不能稱為 Docs 轉 PDF 通過。通過後將版本及文件、安裝／派送／離線包同步 1.0.11，再正式發布並下載核對 SHA-256，未完成不得宣稱已發布。

已有真人新北／Drive 授權、32 頁 PDF 匯入重整、8.83 MB 多段 ZIP 上傳下載與還原證據。兩份 ZIP 在本人同一 MyPad 資料夾；還原 6 看板、6 貼文、9 檔案一致，原資料未改。2026-12-10 修正 Picker consent 後完整105/105通過；雙配色29頁與教學首頁檢查通過。學生真人跨裝置依要求略過；合成學生及舊 Firebase 手機結果不能替代。全校派送、第二台 Windows、原機覆蓋升級及250人負載未驗收。

保留穩定作者／owner／學生主體 ID，不憑姓名或 Email 合併，不猜 @apps.ntpc.edu.tw。備份排除 session 及 Google 權杖。原安裝與原資料未被覆蓋，隔離環境後續可能新增課程；不要回寫舊基準。artifacts、資料庫、教材與權杖不可公開，公開截圖只用合成資料。

發布更新僅 mypad-standalone：Windows 安裝包、資訊組派送包、README、安裝文件、網站、雙配色 HTML、離線包、交付清單及 AI 文件。雲端 mypad／github-workshop-publish 不可改動，ilovecoollin 雲端測試已停止。tools/publish.mjs 的 --draft-only 只建草稿，stable正式發布應prerelease=false。

這次要做的工作：〔請填入〕
```
