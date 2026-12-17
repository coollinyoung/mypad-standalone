# MyPad 本機版 v1.0.48 · 文件修訂 1｜便利貼多人共貼與分組權限

[專案](https://github.com/coollinyoung/mypad-standalone) · [正式版](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.48) · [Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-Standalone-Setup-1.0.48-x64.exe) · [安裝檔校驗](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/SHA256SUMS.txt) · [教師部署包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-IT-Deployment-1.0.48.docs.1.zip) · [部署包校驗](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-IT-Deployment-1.0.48.docs.1.sha256.txt) · [完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-Standalone-Guide-1.0.48.docs.1.zip) · [獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-Standalone-Guide-1.0.48.docs.1.sha256.txt) · [研習網站](https://coollinyoung.github.io/mypad-standalone/installation/) · [藍色簡報](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) · [綠色簡報](https://coollinyoung.github.io/mypad-standalone/installation/forest.html) · [雙配色 HTML 下載](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-Workshop-v1.0.48-docs-r1.zip) · [簡報校驗](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-Workshop-v1.0.48-docs-r1.zip.sha256) · [操作說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md) · [共貼教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/STICKY-SHARING.md) · [公開驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.48-docs-r1-publication.json)

## 便利貼多人共貼與分組權限

老師在「功能表 → 功能開關 → 教學活動」開啟「多人共貼便利貼」。新增或打開一篇便利貼白板，確認「這篇開放多人共貼」已勾選。請同組學生各自打開同一篇白板，輸入想法並按「保存便利貼」。

指定組別的欄位只讓該組參與。共用欄位中，教師發的白板可供全班共貼，分組學生發的白板限本人和同組同學。已分組的看板上，未分組學生發的白板只限本人及教師操作。學生只能修改、移動、縮放或刪除自己的便利貼，教師可管理全部。

關閉單篇共貼後，僅教師和仍有投稿權的原作者可貼。關閉看板的「多人共貼便利貼」會套用到所有貼文。兩項預設開啟，仍受便利貼白板總開關、活動時間、欄位與投稿權限限制。

## 使用與更新

課後在原 Windows 帳戶用「軟體更新」升級。仍用原有新北市教育帳號登入，保留資料目錄、HTTPS 與 Drive 授權。安裝前先備份，覆蓋更新後檢查原班級、作品及附件。

[PDF](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261216.pdf) · [HTML](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261216.html) · [TXT](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261216.txt) · [ZIP](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261216.zip) · [四版交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md)

## 驗收方式與範圍

免啟用碼版 共用登入 16 項、看板 33 項、Windows 43 項，雲端版 Apps Script 模擬 819 項、Windows 雲端工具 106 項，本機版 本機版 278 項，板橋國小版 板橋國小版 282 項，共 1577 項通過。四版均以 Chrome、WebKit 的教師、兩名同組學生及一名他組學生模擬工作階段檢查權限。雲端共貼使用模擬 Google 服務，未以真人學生或實體 iPad 驗收。

保留原網址與資料。海山版等待校方補齊權限，學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。[公開下載、QR Code 與更新驗收紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.48-docs-r1-publication.json)獨立保存在離線包之外。

## 維護重點

共貼設定只由教師變更。伺服器依目前身分及群組重查寫入權限。升級沿用原資料，有既有便利貼的貼文不需重建。兩位同組學生同時新增時，不會用整張舊白板覆蓋對方的內容。
