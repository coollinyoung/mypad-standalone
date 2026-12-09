# 雙配色 HTML 安裝簡報

v1.0.10-beta.2，共用 content.js 的 27 頁逐步教學。

- [霧藍・光白](blue.html)
- [墨綠・米金](forest.html)
- [教學首頁及離線下載](index.html)

內容包含新北免填設定安裝、資訊組派送、舊帳號轉換、網路與學生加入、縮圖、縮放、QR、課程分享、ZIP 備份及驗收限制。不再提供 Firebase／Google 安裝流程。原生管理介面與課程畫面取自隔離環境，帳號及位址是範例；圖片可點擊放大，數字對應操作步驟。

方向鍵換頁、F 全螢幕、Esc 返回；第一頁與首頁 QR 可放大、下載及複製教學網址。解壓縮後可離線開啟；下載及新北登入需網路。

維護：修改 content.js 後執行 node tools/build-guides.mjs；再以 slides-smoke.mjs、docs-smoke.mjs 與 verify-offline-guides.mjs 檢查兩色、手機、圖像與離線連結。
