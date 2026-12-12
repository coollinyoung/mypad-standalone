# MyPad Windows 本機版 工作交接手冊

## MyPad Windows 本機版 v1.0.29｜2026-12-12

[四種版面教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/BOARD-LAYOUTS.md) · [簡報示範](https://coollinyoung.github.io/mypad-standalone/installation/blue.html#43)

按右上角齒輪，選「看板外觀」→「版面配置」。點選版面即可預覽，等「已保存」出現，全班就會套用同一種版面。

「欄位」可拖曳整理貼文。「電子牆」把各欄貼文排在一起，卡片會標示欄名。「表格」依欄位分組，每篇貼文一列。「時間軸」依欄位展開，各欄按建立時間從左向右排列。

「班級 QR 碼」維持單行。電腦上的設定面板固定在右側，手機小螢幕改用全螢幕，可左右滑動上方分類。

原有看板預設沿用欄位版面。切換版面不會改寫貼文順序，也不會公開隱藏欄位或未到發布時間的貼文。

在「看板外觀」點選背景時，設定視窗不再用遮罩或陰影壓暗看板。視窗旁看到的顏色和亮度，關閉後保持一致。

開啟看板右上角的齒輪，選「看板外觀」，往下捲到「背景設定」。先選分類，再點縮圖。勾號表示目前選用的背景，等「已保存」出現後即可關閉。

內建 42 個純色、18 個漸層、18 個紋理、20 張照片與 12 幅插畫。照片包含留白較多的海面、雲朵與霧山。舊看板會沿用原背景。

切換分類只會瀏覽，點選縮圖才會套用並自動儲存，全班同步。滑鼠停留可看名稱。也可在「純色」自訂顏色、在「自訂」上傳圖片，或按「恢復預設背景」。

[110 款背景圖庫教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/BACKGROUND-GALLERY.md) · [簡報操作示範](https://coollinyoung.github.io/mypad-standalone/installation/blue.html#43)

老師新增或編輯自己的貼文時，展開主題下方的「顯示時間」，依臺北時間設定「開始顯示」和「停止顯示」。開始留白就立即顯示，停止留白就持續顯示。

設定未來的開始時間後按「排程發布」。貼文到期會自動隱藏，原文、留言與附件都會保留。在原欄展開「排程與已到期」，按「編輯貼文」修改或清除時間，再按「儲存變更」。

在「看板外觀」點選佈景、字型或貼文寬度，畫面立即套用並自動儲存。可選黑體、明體、楷體或預設字型。標準欄寬為 230 像素，寬版為 340 像素。舊看板未設定時保留寬版。

[貼文排程與看板外觀](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/POST-TIME.md) · [簡報操作示範](https://coollinyoung.github.io/mypad-standalone/installation/blue.html#40)

在欄位標題旁按「⋯」→「隱藏欄位」，即可暫時收起整欄。要逐欄開放或一次調整多欄，請選齒輪 →「看板工具」→「欄位顯示設定」，勾選要顯示的欄位，再按「套用設定」。

教師投影與學生看板同步顯示已開放的欄位。隱藏會保留原來的貼文、留言、投票與附件。全部隱藏時，教師可從看板中央的「欄位顯示設定」重新開放，學生暫時無法投稿。

授課電腦的管理教師可在「軟體更新」檢查並下載，待下課後按「結束授課並更新」。安裝前會自動建立並檢查還原點，更新保留課程、附件、登入設定與 HTTPS 憑證。若舊版無法啟動更新，請完全關閉程式，以相同帳號覆蓋安裝同一產品的新版。切勿先解除安裝或選擇重設，這兩項會清除本機資料與內部備份。

198 項自動測試通過。Chrome 已在 390、768、1130、1440 像素寬度檢查班級 QR 碼單行顯示與六個設定分類的定位。四種版面均可切換並放大閱讀，切回欄位後貼文順序不變。隔離師生帳號完成重新整理、隱藏欄位與權限檢查。課程 ZIP 匯入另一個獨立資料庫再重開，學生端仍顯示時間軸。封裝檔已比對 136 個來源檔。程式使用獨立資料啟動兩次，課程、名單、附件、登入狀態與 HTTPS 憑證均保留。兩套 44 頁簡報通過桌面與窄螢幕檢查。未在授課電腦覆蓋安裝或重做真人登入。

學生真人跨裝置測試依要求略過。ilovecoollin 測試維持停止。

[欄位操作說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SECTION-VISIBILITY.md) · [最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.29.md) · [驗收報告](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.29-validation.json)

確認捷徑及執行檔指向正式安裝目錄。不得誤開 Footer Lab 測試程式、將 .disabled 測試檔重新啟用或把測試資料當成正式資料。保留新北帳號登入、每位老師的獨立權限、既有網址及授權設定。不得混用另一產品的 OAuth、更新簽章、下載來源或資料目錄。

本版回歸測試見 test/background-gallery.test.mjs、test/post-time.test.mjs、test/post-width.test.mjs 和 test/section-visibility.test.mjs。雙配色簡報各 44 頁，第 39 頁說明隱藏欄位，第 40–41 頁介紹貼文排程與看板外觀，第 42 頁示範背景圖庫，第 43 頁介紹四種版面。更新以同一產品的正式來源為準。

[完整提示詞](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF-PROMPT.md) · [離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.29/MyPad-Standalone-Guide-1.0.29.zip)

「看板外觀」開啟時，.function-drawer 的 ::backdrop 須透明，視窗外側不得投影。保留其他設定頁的遮罩、原有關閉操作、背景識別碼及自動儲存。請用開關視窗前後同一區域的像素比對預覽效果。

[正式發布後的下載與更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.29-publication.json)

程式從 src/web/board-layout.js 產生各版面。boardLayout 僅接受 columns、wall、table、timeline，舊看板未指定時用 columns。時間軸以每欄建立時間排序顯示，缺少時間的貼文排在末尾。保留欄位、附件、排程與學生權限限制，並核對課程複製、ZIP 匯入與舊客戶端保存。

## 先前版本紀錄

以下依當時的版號與驗收範圍保存。現行版本及下載請以上方清單為準。

## v1.0.24 文件修訂 1：正式線上更新與測試殘留處理（2026-12-11）

程式維持 v1.0.24。本台正式本機版已從 v1.0.23 經桌面按鈕完成 GitHub 下載 100%、校驗、安裝 exit 0 及自動重啟至 v1.0.24。3 個看板、6 筆設定與 4 個 HTTPS 檔案一致；附件 0 個，本次沒有實際附件內容可驗收。records 的差異只有清理一筆原已過期的登入請求與更新診斷事件，不能宣稱整個資料庫完全不變。安裝器自動備份 6 檔逐檔 SHA-256 通過。

先前舊版畫面是 AI 遺留的 `MyPad Footer Lab 1.0.24 NTPC` 失敗測試視窗，安裝退出碼 44；該 r2 測試 EXE 與快取安裝器已改名為 .exe.disabled，證據仍保留。新 AI 不得重新啟用它；啟動前必須核對完整執行檔、產品識別、捷徑及資料目錄，不能僅看視窗標題或版本。本台正式入口為 `C:\Program Files\MyPad Standalone\MyPad Standalone.exe`，資料為 `%APPDATA%\MyPad Standalone`。

[完整處理紀錄與避免誤開規則](releases/v1.0.24-formal-update.md)／[驗收摘要](releases/v1.0.24-formal-update.json)／[完整離線包（文件修訂 1）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Guide-1.0.24.docs.1.zip)／[獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Guide-1.0.24.docs.1.sha256.txt)。

本次只更新文件及指南下載入口，原始 7 項 Release 資產、安裝程式及更新簽章清單不覆寫，文件修訂不需重裝。全機安裝是在已提升權限的環境完成，不能宣稱另驗證了 UAC 同意流程；未重做真人授權。學生真人跨裝置測試仍略過，雲端版及板橋國小版均不改動。

以下為發布時與歷史紀錄；涉及「未在正式教師資料安裝」的舊敘述，只描述當時的隔離驗證，本節為其後新增的正式安裝實測。

## v1.0.24：看板底列透明正式版（2026-12-11）

底部「MyPad · 老師的資料，保存在老師的 Windows 電腦。」整列改為透明，移除自訂背景上的米白色底色。文字沿用看板深淺配色，照片背景保留文字陰影；不更動底部操作按鈕的預留空間。

已使用 1.0.23 的教師可從「軟體更新」下載本版，下課後再按「結束授課並更新」。更早版本若遇到更新停住或安裝未啟動，請先完全關閉程式，再下載同產品新版 EXE 覆蓋安裝一次；不要先解除安裝，也不要勾選重設。

一般安裝、同版重裝與更新保留課程、貼文、附件、登入設定與 HTTPS 憑證。更新前自動備份，備份失敗停止更新；不在上課中強制安裝或重啟。只有明確重設或解除安裝才清除本產品內部資料，外部 ZIP／Drive 備份不刪除。

本版完整自動測試 177 項通過、0 失敗；正式封裝 132 個來源檔一致，Google 用戶端及更新公鑰維持原設定。底列以建置後樣式與實際標記，在 1920 與 390 寬度、預設／漸層／深色／照片共 8 組隔離畫面通過透明與文字對比檢查。

隔離更新由 v1.0.23 標籤來源升至 v1.0.24：下載 100% → 舊 Electron 真正退出 → 真實 NSIS 安裝（exit 0）→ 自動重新開啟，更新前備份逐檔校驗通過。2 看板、1 附件、有效 session、加密設定與 HTTPS CA 保留，重整請求成功；沒有單獨補跑 runner 或修改安裝範圍檔。使用獨立產品識別、重新封裝的測試安裝器、本機傳輸及測試簽章，並非在正式教師資料上安裝。

正式封裝另外通過兩次啟動、首頁與課程重整、附件及 HTTPS 保存檢查。雙配色各 39 頁，桌面／手機尺寸、離線導覽、全螢幕、重新整理及配色切換通過。學生真人跨裝置登入測試仍略過。

[本版驗證](releases/v1.0.24-validation.json)／[版本說明](releases/v1.0.24.md)／[最終交付清單](FINAL-DELIVERY-v1.0.24.md)／[完整接手提示詞](AI-HANDOFF-PROMPT.md)／[完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Guide-1.0.24.zip)。兩色簡報同為 39 頁，底列修正合併至「看板外觀」頁；維持既有 11 項刪除要求。

學生真人跨裝置登入測試仍略過。本次未重做新北／Google 真人授權、手機憑證信任、第二台實體 Windows、全校派送或 250 人負載；桌面／手機尺寸檢查不代表真人手機驗收。雲端版不改動，ilovecoollin 測試維持停止。歷史真人驗收來源維持板橋國小版 v1.0.2；沒有擴張成此次真人結果。

公開發布仍採草稿資產逐一完整下載校驗；發布後核對簽章安裝檔、Pages 與離線文件。維護者證據位於 artifacts/footer-transparent/ 與 artifacts/publication.json。

以下皆為歷史紀錄；舊版「最新」與「本次首次覆蓋安裝」只描述當時版本。

## v1.0.23 文件修訂 2：保存指定完整提示詞（2026-12-11）

[完整離線說明包（文件修訂 2）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.23/MyPad-Standalone-Guide-1.0.23.docs.2.zip)／[獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.23/MyPad-Standalone-Guide-1.0.23.docs.2.sha256.txt)。程式版號及安裝程式不變；原始 7 項資產與文件修訂 1 的 2 項資產保留，不覆寫。最新線上／離線交接以本修訂為準。

已將使用者上一則指定的「文件修訂 1」完整提示詞逐字存入 [AI-HANDOFF-PROMPT.md](AI-HANDOFF-PROMPT.md) 的文字區塊，包含完整必讀網址、首次覆蓋安裝、資料保留、公開下載驗收、證據限制與 11 項簡報刪除要求。原文 SHA-256：`b85e85747b2c8502ac10265b61a168f9ac77d0398f6d97ae13b023ae04a12529`。原文中的修訂 1 與 9 項資產是歷史快照，檔案頂端另註明目前修訂 2 的下載入口，避免混淆。

GitHub main 與離線包以同一份來源打包，README、交付清單、安裝教學首頁及雙配色簡報的完整包連結一併更新。安裝器、程式來源、Google 設定及更新簽章不變；文件修訂不需重裝。受影響舊程式仍須先下載同產品新版 EXE 覆蓋安裝，不先解除安裝、不選重設。更新保留課程、附件、登入設定及 HTTPS 憑證，並先備份。

本次僅核對文件及離線包，不新增或擴張程式／真人驗收結果；既有公開下載證據仍見 [發布後驗收](releases/v1.0.23-postrelease.json)。學生真人跨裝置測試仍略過；雲端版不改動。[文件修訂 2 紀錄](releases/v1.0.23-docs.2.md)。

以下為歷史交接紀錄；舊文件修訂的「最新」與資產數量只代表當時。

## v1.0.23 文件修訂 1：完整提示詞與發布後驗收（2026-12-11）

[完整離線說明包（文件修訂 1）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.23/MyPad-Standalone-Guide-1.0.23.docs.1.zip)／[獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.23/MyPad-Standalone-Guide-1.0.23.docs.1.sha256.txt)。程式版號不變，本次不修改安裝程式、簽章更新清單或原始公開資產。原派送包、雙色獨立簡報 ZIP 與原完整指南保留發布時快照；最新 AI 文件以 GitHub main 及文件修訂 1 完整包為準。

已將上一則對話的完整提示詞原文存入 [AI-HANDOFF-PROMPT.md](AI-HANDOFF-PROMPT.md)，並保留原始 11 項簡報刪除清單。本文中的首次覆蓋安裝指舊程式升級，本次純文件修訂不需重裝。

發布後實際結果：

- 正式發布提交為 8afdd24f7d09a70504b11de6840364f4e2fc5da4，原始 Release 有 7 項資產，發布工具逐項完整下載核對 SHA-256。
- 產品更新器已完成公開安裝檔下載：143920157 bytes、ready、100%，原簽章及 SHA-256 通過；未執行正式教師安裝器。
- 安裝檔 SHA-256：6592b253c1df4377261231f63d929a23644594cdde1fb493dba29c2d8177c6ab。
- GitHub 與原完整包的 AI 提示詞、交接手冊、安裝、線上更新、驗收及交付清單已核對一致；Pages 首頁、安裝教學首頁與簡報來源一致。
- 這些是發布後公開下載證據，與隔離 NSIS 安裝接續測試分開記錄，不混稱真人驗收。

[公開驗收摘要](releases/v1.0.23-postrelease.json) 收錄核對結果與原始資產識別。舊安裝交接修正、首次覆蓋安裝、更新前備份及課程／附件／登入／HTTPS 保存規則均維持。學生真人跨裝置測試仍略過；所有使用者 UAC 完整流程未重測；雲端版與正式教師資料不改動。

## v1.0.23：更新下載完成後的安裝交接修正（2026-12-11）

舊版直接從 Node 啟動 PowerShell，再呼叫 unref，仍可能在桌面父程序退出時一起被終止；安裝檔已下載完成卻沒有開始安裝。現在以 Windows Start-Process 啟動獨立更新程序，確認 PID 回報後才退出桌面，接續校驗、備份、NSIS 安裝及自動重新開啟。

本次請先完全關閉 MyPad，從同產品 v1.0.23 Release 下載 EXE 覆蓋安裝一次，不先解除安裝、不勾選重設。舊版正在執行的啟動錯誤無法只靠下載新檔修正；本次覆蓋後，後續更新才使用新的接續流程。

新增「開啟下載資料夾」，預設 %APPDATA%/MyPad Standalone/updates；每份安裝檔在 download-隨機字串/MyPad-Setup.exe，不在 Windows「下載」。重啟後按「檢查更新」，會以目前正式清單重驗快取的原簽章、版本、網址、大小及 SHA-256；符合才沿用，不接受半成品或遭修改的檔案。update-install-log.json 記錄安裝階段，update-result.json 記錄結果，不含課程與權杖。保留 60 秒停傳逾時、30 分鐘下載上限及手動確認；重新下載不是斷點續傳。

完整自動測試 177 項通過、0 失敗；正式封裝 132 個來源檔一致。tools/verify-update-handoff.mjs 由修正版 v1.0.23 升級至僅供隔離驗收的合成 v1.0.24（未發布）：從桌面按鈕下載到 100%、取消仍能授課，再確認更新；舊 Electron 真正退出後，由它啟動的更新程序自行完成 NSIS（exit 0）與自動重新開啟。沒有單獨補跑 runner、沒有編輯安裝範圍檔。更新前備份逐檔校驗通過，2 看板、1 附件、有效 session、加密設定及 HTTPS CA 保留，重整請求成功。正式封裝另通過兩次啟動，雙配色各 39 頁桌機／手機尺寸及離線操作通過。

更正 v1.0.22 的驗收解讀：當時在舊程式結束後另外執行 runner，只證明安裝器及資料保存，沒有證明原桌面能把更新工作完整交接。先前將此現象歸因於 Playwright 清理子程序並不充分；本次以獨立 Node 父程序也重現舊啟動方式失敗，已確認為實際啟動生命週期問題。歷史公開資產與標籤不覆寫。

以上使用獨立產品識別、虛構師生、本機傳輸及測試簽章，不等於真人登入或公開 GitHub 下載驗收，也不代表尚未修正的舊版可以自行完成這次升級。完整安裝接續在隔離的個人安裝範圍驗收；所有使用者安裝的 UAC 提升流程未重做完整端到端驗收。學生真人跨裝置測試仍略過。原教師資料、Google 設定及雲端版均未改動。

一般安裝、同版重裝及更新保留課程、附件、登入設定與 HTTPS 憑證；更新前自動備份，只有明確重設或解除安裝才清除本產品內部資料。各產品 Google 用戶端、資料目錄、埠與更新金鑰保持分離。

[本版驗證](releases/v1.0.23-validation.json) · [版本說明](releases/v1.0.23.md) · [交付清單](FINAL-DELIVERY-v1.0.23.md) · [完整 AI 提示詞](AI-HANDOFF-PROMPT.md)

以下為歷史紀錄；舊版安裝接續結論以本節更正為準。

## v1.0.22：看板更新入口與安裝接續（2026-12-11）

「我的看板」及課程主功能表新增「軟體更新」。管理教師在授課電腦按「開啟更新並檢查」即可開啟桌面更新頁。下載期間繼續上課，只有本人確認後才安裝；學生、遠端及其他教師不能啟動主機更新。

修正個人安裝的 CurrentUser/current 格式不一致，安裝器固定寫入 current 或 all；接受舊 AllUsers/all 標記。Windows 更新程序必須回報相符 PID，桌面才結束授課服務，啟動失敗則恢復服務。下載停傳逾時、重試、大小、SHA-256、簽章與產品來源限制保持有效。

舊版若回報「無法確認安裝範圍」，請完全關閉 MyPad，下載同產品新版 EXE 覆蓋安裝一次，不先移除、不勾重設；舊程式本身無法只靠新下載檔修正。一般安裝及更新保留課程、附件、登入設定與 HTTPS 憑證，更新前自動備份。只有明確重設或解除安裝才清除本產品內部資料。

完整自動測試 175 項通過、0 失敗；正式封裝 132 個來源檔一致。兩次正式封裝啟動確認課程、附件、登入與 HTTPS 保存；兩色各 39 頁桌機／手機尺寸及離線操作通過。原 v1.0.21 更新器接受新正式清單及原公鑰。

隔離產品從 v1.0.21 下載已簽署的 v1.0.22 測試包、取消安裝仍可授課，再以真實 PowerShell／NSIS 完成升級（exit 0）。備份逐檔 SHA-256 一致；升級與重啟後 2 看板、1 附件、登入設定、有效 session、加密資料及 HTTPS CA 保留，新版首頁與課程更新按鈕可開啟桌面並檢查版本。此測試使用本機傳輸與測試金鑰；先重現舊版 CurrentUser 錯誤，再僅修正隔離安裝的範圍檔。當時實際 runner 另行執行，未驗證父程序退出後的自動交接；原因與完整驗收已在 v1.0.23 節更正。

[本版驗證](releases/v1.0.22-validation.json) · [版本說明](releases/v1.0.22.md) · [交付清單](FINAL-DELIVERY-v1.0.22.md) · [完整 AI 提示詞](AI-HANDOFF-PROMPT.md)

學生真人跨裝置登入仍略過。本次未重做新北／Google 真人授權、手機憑證信任、第二台實體 Windows 或全校派送；正式教師資料與雲端版均未改動。 歷史真人教師驗收來源仍是板橋國小版 v1.0.2，不能改寫成本版真人驗收。兩個 Windows 版本各自保存 Google 用戶端、產品識別、資料目錄、HTTPS 埠及更新金鑰。

以下為歷史紀錄，版本及測試數量只代表當時。

## v1.0.21：更新下載進度修正（2026-12-11）

修正下載已校驗後，底部仍停在 98%／99% 的顯示。更新改用獨立狀態與進度列：下載中 → 校驗中 → 完成 100%；延遲的舊進度不會蓋掉完成狀態。下載連線連續 60 秒沒有新資料會停止等待，提供「重試下載」，只有大小與 SHA-256 校驗通過才可安裝。

舊版顯示「下載已校驗」即可在下課後按更新。必要時下載新版覆蓋安裝，不先移除、不勾重設。一般安裝、同版重裝與更新保留課程、附件、登入設定及 HTTPS 憑證；更新前自動備份，備份失敗停止更新，不在上課中強制重啟。只有明確重設或解除安裝才清除本產品內部資料；外部 ZIP／Drive 備份不刪除。

新增獨立更新 IPC，完整狀態由 checking／available／downloading／verifying／ready／error 推送，序號避免舊事件蓋掉新結果；不再借用備份提示列顯示百分比。60 秒無新資料停止等待，30 分鐘下載上限仍保留；重試重新下載並校驗，不接受半成品。簽章、產品、網址、大小與 SHA-256 檢查不放寬。

本次完整自動測試 170 項通過、0 失敗；Windows 安裝包 129 個來源檔核對一致。打包程式於隔離資料完成兩次啟動，課程、附件、登入狀態與 HTTPS 憑證保留；兩色 39 頁簡報桌機／手機尺寸與離線操作通過。修正後下載器另已完整下載並校驗前一公開版本，完成狀態為 100%；此下載驗收沒有執行安裝器。

[本版驗證](releases/v1.0.21-validation.json) · [版本說明](releases/v1.0.21.md) · [交付清單](FINAL-DELIVERY-v1.0.21.md) · [AI 提示詞](AI-HANDOFF-PROMPT.md)

真人首次設定、教師登入、Windows HTTPS 信任與首頁重整來源為板橋國小版 v1.0.2；只能作參考，不得改寫成原本機版此次真人驗收。學生真人跨裝置登入測試仍維持略過。本次未重做新北／Google 真人授權、手機信任、第二台實體 Windows、全校派送或 250 人負載；沒有在正式教師資料上執行安裝器、重設或移除。本次同時修正兩個 Windows 版本，但 Google 設定、產品識別、資料目錄、HTTPS 埠與更新金鑰各自獨立。雲端版不改動，ilovecoollin 測試維持停止。

下方是歷史版本與文件修訂紀錄；其中的「本次」只指當時，不代表 v1.0.21 新驗收。

## v1.0.20 文件修訂 1：首次設定說明同步（2026-12-11）

這次為原本機版 v1.0.20「文件修訂 1」，同步首次設定、教師登入、HTTPS 與重新整理的操作說明。真人驗收實際在板橋國小版 v1.0.2 完成，原本機版這次沒有重新執行真人驗收；不得將跨版本參考改寫成本版通過。來源與操作判讀見[首次設定說明與驗收來源](releases/v1.0.20-first-setup-guide.md)、[結構化範圍](releases/v1.0.20-first-setup-reference.json)。

來源確認：板橋國小版正式安裝後由 `ownerReady=false` 完成教師建立；新北官方交接成功，Windows 目前使用者信任與 HTTPS 連線通過，瀏覽器重新整理後同一教師與一個預設看板保留。該正式資料當時沒有附件；不能據此宣稱附件重整驗收。

原本機版應依 `MyPad Standalone`、資料 `%APPDATA%/MyPad Standalone/data` 與 HTTPS 43110 操作；不混用 PCPS 的 43120、Google 設定、更新簽章或資料。僅有 `service-start` 不是登入失敗；新資料目錄不自動帶入隔離測試資料也不是更新清空資料。

本次不改程式或安裝器，新增[文件修訂 1 完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.20/MyPad-Standalone-Guide-1.0.20.docs.1.zip)與[獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.20/MyPad-Standalone-Guide-1.0.20.docs.1.sha256.txt)。原七項 Release 資產維持快照，最新安裝說明與 AI 文件以 GitHub main 及修訂 1 完整包為準。兩色仍各 39 頁，只同步下載入口，先前刪除內容不加回。

學生真人跨裝置仍略過；本次未重做原本機版真人登入／Windows 信任、Drive／ZIP、重啟、更新、NSIS 或其他裝置實測。雲端版不改動，ilovecoollin 測試維持刪除／停止。

## v1.0.20 程式發布紀錄（2026-12-11，非本次重新驗收）

學生完成新北登入後先進入「我的看板」，從一般課程網址或班級 QR 開始登入也相同。首頁可輸入班級代碼加入課程，或選擇已加入的課程。返回首頁會切換到 /?view=home，重新整理不會回到舊課程。已登入的課程瀏覽、教師指定課程、文字雲與嵌入活動保留原目的地。

目前只修改 mypad-standalone 文件；先前兩版曾同步學生首頁修正，各版的資料、Google 設定、安裝識別、更新來源與簽章金鑰保持獨立。雲端版 mypad／github-workshop-publish 不要改動，ilovecoollin 雲端測試維持刪除／停止。學生真人跨裝置登入依要求略過，不可把模擬登入、教師驗收或手機 Drive 下載當作學生真人驗收。

一般安裝、同版重裝與更新保留課程、附件、登入設定及 HTTPS 憑證；更新前自動備份，備份失敗停止更新，不在上課中強制重啟。只有明確重設及解除安裝才清除該產品內部資料，外部 ZIP／Drive 備份不刪除。不可恢復歷史版本「每次安裝清除資料」規則。

appId tw.mypad.standalone；產品 MyPad Standalone；資料 %APPDATA%/MyPad Standalone/data；HTTPS 43110。保持原本機版的 Google Drive 用戶端與更新公鑰，不混入板橋國小版設定。

完整最新版提示詞見 [AI-HANDOFF-PROMPT.md](AI-HANDOFF-PROMPT.md)；[學生首頁修正](STUDENT-HOME.md)、[本版驗證](releases/v1.0.20-validation.json)、[交付清單](FINAL-DELIVERY-v1.0.20.md)。v1.0.20 程式發布時曾重新打包安裝程式、雙配色簡報、派送包及完整離線包；文件修訂 1 不重建安裝程式或派送包；既有公開版本不覆寫。公開狀態以正式 Release 為準。

本次完整 npm test 共 165 項通過、0 失敗，包含 15 項獨立 Chromium 測試；新北官方回應使用明確測試替身。 詳細來源與限制見本版驗證 JSON。



Windows 封裝的 129 個來源檔逐一核對一致；兩次隔離啟動確認學生首頁、課程、貼文、附件、有效 session 與 HTTPS 根憑證保留，Windows safeStorage 加密回讀正常。兩色各 39 頁已在 1440 與 390 像素寬度及離線模式檢查，全部頁面無溢位或缺圖，導覽、放大、QR、重整與切換配色通過。本次沒有重新執行 NSIS 安裝／移除或真人授權。

## 歷史版本紀錄（下文版本與測試數量僅代表當時）



更新：2026-12-10。本文件只適用 Windows 本機版 mypad-standalone。

## 最新正式版 v1.0.19：線上更新與資料保留

v1.0.19 修正公開下載實測發現的慢速連線逾時：小型版本清單仍限兩分鐘，大型安裝包容許三十分鐘。下載失敗不安裝、不變動課程，可重新檢查及下載；不會自動降低簽章或雜湊驗證。 v1.0.18 已發布，應升級至本版；不可覆寫或重打包既有公開資產。

v1.0.18 起，一般安裝、同版重裝及更新保留課程、附件、登入設定與 HTTPS 憑證；更新前自動備份。只有明確重設或解除安裝才清除本機資料及內部備份，外部 ZIP／Drive 備份不刪除。 此規則優先於下方 v1.0.12～v1.0.17 歷史紀錄；不可恢復「每次安裝都清除」。

先讀 [線上更新與復原](ONLINE-UPDATE.md)、[完整提示詞](AI-HANDOFF-PROMPT.md)、[本次驗收](releases/v1.0.19-validation.json)及[交付清單](FINAL-DELIVERY-v1.0.19.md)。v1.0.17 第一次直接執行 v1.0.19 安裝器；後續由桌面「軟體更新」檢查、下載、下課確認安裝。新備份在程式替換之前完成，不強制結束任何使用者程序。

關鍵程式：src/desktop/online-update.cjs（固定簽章／下載），update-backup.cjs（原機復原點），update-runner.ps1（等正常退出、安裝、重開），src/server/maintenance.mjs（既有工作排空），resources/installer.nsh（保留／重設／移除）。簽章私鑰 resources/update-signing-private.pem 不進 Git 或包，必須離線妥善保管；遺失不能隨意換公鑰。Windows PowerShell 不用 detached:true；避免依賴父程序 PSModulePath，管理畫面就緒需明確 show。

本次真實隔離 NSIS 由 v1.0.17 升級，兩課程／貼文／附件、有效 session、加密設定及 HTTPS 根保留，重複請求與服務重啟通過。以合成教師和授權設定驗證，不冒充官方重新登入。下載傳輸使用替身但安裝器、runner、Windows 加密及 HTTPS 為真實；細節與限制見 VALIDATION。學生真人跨裝置仍略過，未新增第二台 Windows／全校派送／250 人驗收。

### 完整提示詞與發布後驗收補記（2026-12-10）

已將對話中提供的 **完整 v1.0.19 AI 接手提示詞**同步至 [AI-HANDOFF-PROMPT.md](AI-HANDOFF-PROMPT.md)，包含九個章節、19 份必讀文件、更新與資料保留規則、發布後公開下載結果及 11 項簡報刪除要求。新 AI 請直接複製該文件的完整區塊；本節與提示詞使用相同的驗收範圍。

正式版的程式提交為 `d788e027abcdb3ffdad4877b396f991189becfbc`，版本仍為 **v1.0.19**。[正式 Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.19) 最初公開七項程式與教學資產，文件修訂另增 ZIP 與校驗檔。程式驗收為 **150／150 非瀏覽器測試通過，0 失敗**，更新測試共 13 項；四份 Playwright UI 檔未執行，不能稱為全部瀏覽器自動化測試通過。封裝核對 129 個來源檔一致。

隔離安裝流程與發布後公開下載是兩次不同檢查：前者使用獨立簽章與傳輸替身送入真正 NSIS，後者在正式 Release 公開後使用產品下載器連線公開 GitHub。不得把兩者混寫，也不得將公開 EXE 下載描述為已在原教師資料上安裝。

| 發布後檢查 | 已確認結果 |
| --- | --- |
| 正式更新清單 | 從公開 GitHub 取得 v1.0.19 清單，固定正式公鑰簽章驗證通過。 |
| 真正公開 EXE 下載 | 產品下載器完整下載 `MyPad-Standalone-Setup-1.0.19-x64.exe`，大小 **143,916,227 bytes**，SHA-256 與發布檔一致。 |
| EXE SHA-256 | `5c4e34f78ac47396b6c4ee6802ee5a1b4c9e75d208f1040bcf0d2fa28741f913` |
| 版本判斷 | v1.0.18 能偵測 v1.0.19；v1.0.19 顯示已是最新正式版。 |
| 原資料保護 | 公開下載的正式 EXE 未執行；正式教師資料庫前後 SHA-256 一致。實際升級、重設及移除只在不同產品身分的隔離環境進行。 |
| 公開文件 | 安裝教學首頁、雙配色簡報、README、交接手冊、提示詞及交付清單已與當次發布內容核對；這次補記再同步兩份交接文件。 |

發布後下載的原始紀錄位於本機 `artifacts/v1.0.19-public-update-validation.json`；這是本機證據，**未包含在 GitHub 的發布前 [v1.0.19-validation.json](releases/v1.0.19-validation.json)**。本節將其結果整理成公開文字供新 AI 讀取，不上傳整個 artifacts，也不將私人驗收資料納入倉庫。

本次同步屬於文件補記，不代表重新執行官方真人登入或重新跑完程式測試。原先七項 Release 資產保留發布當時快照，不重建或覆寫安裝包、更新簽章清單與原離線包。

先前發布的 [v1.0.19 文件修訂 1 完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Guide-1.0.19.docs.1.zip)與其發布時 GitHub 文件逐位元組一致，並包含發布後公開下載結果；本次重新下載 ZIP 及校驗檔確認相符。對話中的完整提示詞與當時文件字句一致，只有三處清單前空白行差異。

一致性複核發現本手冊共通段落仍寫「目前 37 頁」、「提示詞第六節」及舊版號，現已補正為 v1.0.19、39 頁與第八節；v1.0.11 驗收加上歷史標題，原測試數據不改寫。最新下載為 [v1.0.19 文件修訂 2 完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Guide-1.0.19.docs.2.zip)及[獨立 SHA-256 校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.19/MyPad-Standalone-Guide-1.0.19.docs.2.sha256.txt)。修訂 2 同步完整提示詞與本手冊，兩份 Markdown 以 Git 的 LF 換行保存，不改寫原文；README、安裝指南、教學首頁、雙配色簡報下載入口及交付清單均改用修訂 2。修訂 1 與原個別簡報 ZIP 保留歷史快照；最新文件與雙色簡報請取修訂 2。程式版本仍為 v1.0.19，沒有重建安裝包或擴張真人驗收範圍。

維護者從倉庫根目錄執行 `node tools/package-guide.mjs release --docs-revision=2` 可建置修訂包，再以 `node tools/verify-release-content.mjs release --docs-revision=2` 檢查交接文件、39 頁雙配色簡報、離線資源、刪除要求及校驗碼。既有修訂檔不覆寫；未來補記應使用新修訂編號，公開下載後再將包內兩份交接文件與 GitHub 同次提交逐位元組比對。接手時同時核對 main 的後續異動與使用者指示。

**學生真人跨裝置登入仍依使用者要求略過。** 第二台實體 Windows、全校多使用者更新、手機 HTTPS 信任及 250 人實際負載未驗收；合成身分、舊 Firebase 或 Drive 手機下載不能替代。雲端版不要改動，ilovecoollin 雲端測試維持停止。

兩色各 39 頁，37–38 新增更新與復原點，39 下載；11 項簡報刪除要求維持。雲端版不改動，ilovecoollin 測試維持停止。

下方各歷史版本章節保留當時證據，日期相同也不能混作本次重新驗收。共通維護規則以本文件頂部 v1.0.19 與最新提示詞為準。

## 歷史正式版 v1.0.17：課程簡報與課後分享

v1.0.17 新增「匯出課程簡報」獨立按鈕：選取欄位產生可編輯 PPTX、PDF 與教材下載 QR 碼，提供墨綠米金／霧藍光白配色、分享歷史及停止分享。教師可上傳獨立教材 ZIP 至自己的 Google Drive，供學員課後下載。原班級 QR 碼仍在主功能表第一項。

2026-12-10，在獨立資料副本以真人新北教師登入，沿用正式桌面用戶端完成 Google Drive 授權。新建範例教材產生 4 頁 PPTX／PDF 與 2 份附件，實際上傳至 Drive；瀏覽器與不帶登入憑證下載的 ZIP 均與本機 SHA-256 相符。使用者確認手機掃碼、ZIP 下載、解壓縮、PDF 與文字附件成功；未提供手機系統／瀏覽器。停止分享後，Drive 顯示「僅限我使用」，匿名下載轉到 Google 登入頁，不能取得 ZIP。來源及隔離副本的原有 8 看板、11 附件雜湊皆不變。

137 項非瀏覽器測試通過；程式、Windows EXE、派送 ZIP、兩色各 37 頁簡報與三份離線包同步。完整證據見 [VALIDATION.md](VALIDATION.md) 及 [v1.0.17-validation.json](releases/v1.0.17-validation.json)。先讀 [COURSE-PRESENTATIONS.md](COURSE-PRESENTATIONS.md)。

本次手機是 Google Drive HTTPS 教材下載，不代表新北學生真人登入或本機 HTTPS 憑證信任驗收。學生真人跨裝置仍依先前要求略過；第二台 Windows、全校派送與 250 人負載未驗收。PowerPoint 原生視窗因最小化且操作工具無法恢復，未完成原生開啟目視；PPTX 結構、可編輯文字、圖片及下載雜湊已校驗。PDF 為點陣文字。

技術注意：Drive 帳號顯示須以可解密授權為準；損壞授權不應阻止本人重新授權。課後分享使用 Google permissionId＋clientId 核對重新連接者，單次操作仍使用 connectionId 防競態。

簡報 ZIP 不含資料庫或權杖，不能還原課程；只有看板擁有者可產生或管理。Drive 分享不會隨本機七天期限結束；重裝清除分享紀錄前須管理遠端連結。維持原登入、HTTPS、安裝清理政策與 11 項簡報刪除要求。原課程及雲端版未改動。

接手入口：[完整 AI 接手提示詞](AI-HANDOFF-PROMPT.md)。2026-12-10 已將最新完整版本存入該文件，包含必讀網址、既有驗收與限制、11 項簡報刪除要求，以及雲端版不可改動的範圍。README 同步指向這份完整提示詞；本手冊保留較詳細的技術紀錄。

## 歷史正式版 v1.0.16：多教師與完整課程轉移

先讀 [TEACHER-COURSE-TRANSFER.md](TEACHER-COURSE-TRANSFER.md)。新北已驗證教師可從零建立看板；新建、複製與匯入歸實際建立者。每個看板獨立判斷權限，加入代碼不等於協同授權。只有看板擁有者可匯出完整課程；匯入為目前教師的新看板與新代碼，保留原作者與學生歷程，協同管理權須重新授予。整機備份仍限本機擁有者。

來源為 src/server/teacher-course.mjs、src/web/teacher-course.js、teacher-course-client.js、boards.mjs；格式 mypad-teacher-course v1 採白名單，不接收全站設定、登入授權或 TLS 私鑰。暫存匯入不公開，4 MB 分塊可續傳，伺服器產生附件 ID。SQLite 結構未改。身分仍以官方主體判斷，不因姓名或 Email 相同合併。

2026-12-10，在獨立 loopback HTTP 服務與全新 SQLite 實測兩位不同的新北教師，第二位使用 Chrome 無痕視窗。兩人均由本人完成新北官方登入，未以合成身分替代。

- **130／130 非瀏覽器測試通過，0 失敗**，其中教師課程轉移測試 10 項；四份 Playwright 測試檔未執行，瀏覽器操作使用 CUA。
- 教師 B 首次登入看不到教師 A 的私有課程，可獨立建立自己的看板。輸入 A 的班級代碼後先取得參與資格；A 授予協同權限後，B 可管理並投稿。撤回協同權限後，B 回到參與者權限，已發表貼文保留。
- A 實際匯出完整課程 ZIP，B 從瀏覽器選檔匯入為自己的新看板，取得新網址與新代碼；不繼承協同管理權，A 不能直接存取 B 的匯入課程。
- 匯入前後 **2 篇貼文、1 則留言、1 次按讚、1 個附件及晴空藍背景**一致；保留原作者。B 實際下載附件，SHA-256 與來源相符，目的端檔案獨立保存。
- 重新整理及實際停止／重新啟動隔離服務後，登入、3 個看板、貼文互動、背景與授權／撤權狀態仍保留。B 首頁為 2 個擁有、0 個協同、1 個參與。
- 同一份真人匯出的 ZIP 另匯入全新 SQLite，核對資料及附件，關閉資料庫再開啟仍相符；目的端原有另一個課程不變。這項是跨資料庫驗證，不是第二台實體電腦登入。
- 修正協同教師名單中，新北擁有者的官方姓名與 Email 顯示；Email 僅供辨識，同 Email 的其他主體不能取得管理權。

原課程未操作，未執行產品安裝器、未修改系統憑證信任。真人瀏覽器驗收為本機 HTTP，不能替代 Windows／手機憑證或真人 HTTPS 驗收。學生真人跨裝置依先前要求略過；第二台實體 Windows 安裝、全校派送及 250 人負載未驗收。背景照片、活動歷程、分組與私密互評的完整範圍由自動測試覆蓋，不宣稱全部逐項真人操作。

下載見 [v1.0.16 交付清單](FINAL-DELIVERY-v1.0.16.md)，封裝與文件校驗見 [本版驗證](VALIDATION.md)及[機器可讀資料](releases/v1.0.16-validation.json)。雙配色各 34 頁；第 30 頁保留透明背景，第 31–33 頁為獨立教師、協同與課程轉移，第 34 頁為下載。11 項禁止恢復內容繼續適用。

沿用 v1.0.15 的透明 .hero 與背景文字同步；不得恢復固定底色。沿用 HTTPS、新北登入、Google Drive 及安裝清理規則。雲端版不改動，ilovecoollin 雲端測試停止。

**每次安裝（含覆蓋更新）都清除本機資料。** 先外部備份，安裝後主動還原；不要在唯一課程資料上跑安裝器。發布建置不表示已替使用者安裝。

## 歷史正式版 v1.0.14

本次發布核對：重新執行 120／120 非瀏覽器測試；NSIS x64 建置及封裝 117 個檔案一致性通過。雙配色 30 頁 CUA 逐頁檢查及手機寬度檢查完成，新增兩頁 HTTPS 操作。資訊組 ZIP 加入 HTTPS 與登入診斷文件；`tools/verify-release-content.mjs` 負責四份 ZIP 靜態校驗。`tools/publish.mjs` 改為草稿上傳、分段下載校驗後公開，正式版 prerelease=false；既有已公開版本不得覆寫。

當時正式下載與交付入口均指向 v1.0.14；下文 rc.2／rc.3／rc.4、v1.0.13 及 28／29 頁描述均為歷史，不能當作目前發布狀態。實際發布結果仍須核對 GitHub Release、標籤與 main。

2026-12-10：修正首頁三個帳號按鈕重疊，預設 Windows HTTPS 43110，新增管理視窗「HTTPS 連線」。120 項非瀏覽器測試通過；CUA 桌機 1920×1080 與 390×844 確認間距 14px。新使用者截圖顯示教師首頁，但沒有版本識別，不視為特定版家中完成驗收。Windows 原生信任與真人 HTTPS 待測；學生真人跨裝置依要求略過。使用者已明確要求正式發布 v1.0.14；安裝程式、派送包、雙配色 30 頁簡報、三份離線包與 AI 文件一併同步。正式發布不擴張驗收範圍。

先讀 [HTTPS.md](HTTPS.md)、[正式發行紀錄](releases/v1.0.14.md)與[最終交付清單](FINAL-DELIVERY-v1.0.14.md)、[VALIDATION.md](VALIDATION.md)。`src/desktop/tls-manager.cjs` 產生每台主機自己的 CA／網站憑證，safeStorage 加密私鑰、只匯出公開 DER `.cer`。網站證書 90 天、根 5 年，網卡變更或剩餘 <30 天時換發網站憑證，保留同根；根過期／損壞不得靜默換根或降級 HTTP。外部 tls-cert.pem／tls-key.pem 保留。`tls-trust.cjs` 僅在原生本人確認後加入 CurrentUser Root；精確信任標記供清理器移除本使用者同一憑證。其他使用者／手機／GPO 信任由資訊組移除；不得宣稱跨裝置自動清除。

TLS 在 userData/tls，位於 data/ 外，不進課程 ZIP。正常重啟／ZIP 還原維持本機憑證；每次安裝清除並產生新 CA，需重新派送學生信任。私人 IP 沒有公開信任鏈，不承諾所有陌生手機免設定；不能略過瀏覽器警告或匯出私鑰。Google Drive 的桌面 loopback 回跳保持原流程。沒有改動雲端版，也沒有將合成驗收或 Node HTTPS 冒充真人瀏覽器驗收。

## 歷史發布狀態（rc.3）

**當時發布 [v1.0.14-rc.3 登入修正候選版](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.14-rc.3)，家中真人重試待回報。** rc.2 實際診斷已收到：官方驗證成功、交接存在、看板一致、codeShape 正確，約 272 毫秒後因 proofMatch=false 被 NTPC-H03 拒絕；ownerReady=false。使用者確認沒有重複點擊、返回或重整，不能再歸因於連按或逾時。尚未證明原前端雜湊／保存哪個環節異常；rc.3 改用服務端 Cookie 綁定而非放寬驗證。正式下載、派送包及簡報仍為 v1.0.13。

接手優先讀 [LOGIN-DIAGNOSTICS.md](LOGIN-DIAGNOSTICS.md) 與 [VALIDATION.md](VALIDATION.md)。116 項非瀏覽器測試與實際私網 Chromium 合成登入／投稿／重整通過，不等於家中真人通過。不要放寬簽章、state、nonce、return_to、Cookie／舊 verifier、看板或一次性驗證，不要為了重試反覆清除唯一課程資料。診斷使用 records，最近 24 小時最多 48 筆，明確白名單，不記錄登入秘密或身分，不進 ZIP，不設網路 API。程式入口 src/server/login-diagnostics.mjs、login-browser.mjs、auth.mjs、server.mjs 與受限桌面 IPC。

新版 getPublicInfo 先設基礎 HttpOnly Cookie；beginNtpcBrowserLogin 必須收到該 Cookie，消耗原生能力碼後固定本次請求專用 Cookie。回跳簽章驗證不靠 Cookie；finishNtpcBrowserLogin 依服務端交接紀錄選專用 Cookie 再比對，JSON 本文不能提供證明。每個請求的 Cookie 不互相覆寫，成功後清除，最多 20 分鐘；請求與交接各最多 10 分鐘。缺 Cookie 回 NTPC-B01。舊 finishLogin 明確只傳兩個參數，不能從 args 注入驗證方法或降級新交接。分頁儲存只留活動目的地；不需要前端雜湊。新增回歸在 test/login-browser.test.mjs。

rc.3 時使用者另詢問 HTTPS，當時僅支援外部 PEM；rc.4 實作已見上節。本機作業系統信任尚未由工具變更。私人 IP 的本機 CA 需各連入裝置信任；不能承諾無網域、私人手機免設定且完全無警告。不要把改成 HTTPS 當成本次 H03 已證實修復。

**v1.0.13 正式版，2026-12-10**。來源、Windows 安裝程式、資訊組派送包、教學網站／雙配色 28 頁、三份離線包與交接文件。[Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.13) · [交付清單](FINAL-DELIVERY-v1.0.13.md)。接手仍須核對實際 Release、main 與工作樹，不能只根據文件推論發布成功。

2026-12-10 教學文件修訂：依使用者列出的 10 項刪除要求，移除簡報指定段落、整頁驗收內容及末頁四個文件連結，29 頁調整為 28 頁。同步教學首頁與三份離線 ZIP；Windows EXE、資訊組派送包及應用程式不變。下方 29 頁驗收紀錄是原始發布時的歷史結果，不能視為本次修訂後的驗收。技術文件的實測證據與限制繼續保留。

同日追加修訂：依使用者要求，兩種配色簡報移除「下載派送包」按鈕及派送 ZIP 下載步驟，末頁「Windows 與派送包」改為 Windows 安裝程式直接下載。同步三份離線 ZIP、Release 說明、校驗碼及交接文件，維持 28 頁。不要自行加回簡報中的派送包下載入口。此要求限簡報呈現；既有資訊組派送 ZIP 與技術文件下載連結保留，程式及安裝檔未更動。

Google 專案 **MyPad Standalone Drive**（magnetic-alloy-517217-k7）、Desktop 用戶端 **MyPad Windows Drive**、Drive／Picker API、唯一 drive.file 與 Production 已設定。非測試名單教育教師真人授權通過；不必再重建或要求每位教師填設定。Google 驗證中心顯示品牌未驗證、非敏感範圍不需資料存取權驗證，不能把 Production 說成品牌驗證通過。原雲端安裝工具的 Testing 專案未改。

新 Desktop JSON 位於 Git 忽略的 resources/drive-desktop.json，由安裝包內建；不得輸出內容、提交 Git 或混用舊 Testing 設定。使用者已授權正式發布，後續工作仍須先核對新任務範圍，保留未提交異動。

## rc.2 安裝阻擋與診斷按鈕位置

使用者回報安裝器判定 MyPad 仍在執行，卻顯示亂碼與整段 PowerShell；之後 Chrome 仍顯示舊版未分類錯誤，桌面沒有診斷按鈕。rc.2 改固定編碼、JSON／ASCII 代碼與中文重試提示，rc.3 沿用；保留執行中程序與路徑保護。診斷按鈕在新版桌面管理視窗建立按鈕下方，不在 Chrome。接手時先核對左下角版本與本文件頂部的正式版 v1.0.19；本段僅保留歷史診斷，不代表需要重新發起真人重試。rc.2 已收到家中診斷，不應再說尚無資料；rc.3 家中驗收未確認。

## 簡報刪除清單（不得自行恢復）

以下內容與完整接手提示詞第八節一致，維護時須同步兩份文件。

兩套簡報為「霧藍・光白」與「墨綠・米金」，共用：
docs/installation/content.js

目前 v1.0.19 兩色各 39 頁，第 30 頁保留透明背景，第 31–33 頁為多教師與課程轉移，第 34–36 頁為課程簡報與分享，第 37–38 頁為線上更新與備份，第 39 頁下載；既有 HTTPS 頁保留。v1.0.17 的 37 頁是歷史數據，不能當作目前頁數。

使用者已明確要求刪除以下簡報內容，後續不得自行恢復：

1. 教學首頁的 v1.0.11 正式驗收介紹段落，以及「INSTALLATION GUIDE / v1.0.11」文字。
2. 「不用 Firebase、OAuth JSON、自有網域或 GitHub 帳號。」段落。
3. GitHub 用途、登入不經作者網站及 HTTP 網路注意事項段落。
4. 安裝檔未簽章與 Windows 防護提醒段落。
5. 舊 Google 帳號重新驗證、管理員核實及不提供 Google／Firebase 登入的說明段落。
6. Classroom 匯入不提供及新北登入不會自動取得全班名單的段落。
7. 「已完成與待驗收，分開記錄」整張驗收投影片。
8. 「有效授權保留……老師不用 Cloud 或 JSON」段落。
9. 正式用戶端、真人教材匯入、約 17 MB ZIP 與還原數量的驗收介紹段落。
10. 末頁的「安裝說明、資訊組派送、AI 工作交接、AI 接手提示詞」四個文件連結。
11. 「下載派送包」按鈕與派送 ZIP 下載步驟。末頁原「Windows 與派送包」已改為 Windows 安裝程式直接下載。

最新末頁只提供 Windows 安裝程式與完整離線指南下載，另保留教學 QR 碼。

上述要求適用兩色線上簡報及離線簡報，不代表刪除技術文件中的真實驗收證據與限制。GitHub 既有資訊組派送 ZIP 及技術文件下載連結仍保留。

v1.0.11 的簡報刪除要求維持；v1.0.12 另外更新安裝／移除資料規則，重建 Windows EXE、資訊組派送包及三份離線包。發布情況仍以實際 Release 與 main 核對。

## v1.0.13 新北首次登入回跳修正

修正多分頁首次登入互相覆寫驗證資料；登入資料改按分頁隔離，儲存失敗會在跳轉前提示，逾時／遺失提供桌面重試步驟。

102 項非瀏覽器自動測試通過（新增 5 項登入回歸）。獨立 Chromium 實測兩個分頁開始建立、第一分頁合成驗證返回、教師首頁、投稿及重新整理保存。官方提供者使用測試替身；後續家中第二台 Windows 真人重試已回報失敗，詳見最新診斷紀錄。

必讀 [新北登入與重試步驟](NTPC-LOGIN.md)、[本次驗證](VALIDATION.md)。歷史 v1.0.13 的 verifier 按 sessionStorage 隔離，不讀舊 localStorage；rc.3 新入口改為上述服務端 Cookie 綁定。不可撤銷 Cookie／舊 verifier、伺服器簽章或一次性驗證。

家中電腦從桌面「使用新北帳號建立教學空間」開始，私網 HTTP 回跳。只重現並修正了一個多分頁問題；家中 v1.0.13 真人重試已失敗，不能宣稱該機已通過。測試替身僅在 ignored artifacts，不可打包或公開。

NSIS 建置及封裝內容校驗通過；封裝 EXE 獨立啟動命令被自動審查阻擋，本機 file:// 簡報預覽亦被瀏覽器拒絕，兩項不列為通過。本次未重跑安裝／移除流程；不要把 v1.0.12 的生命週期實測算成本次重測。

## v1.0.12 安裝／移除改動

歷史安裝／移除規則（v1.0.12～v1.0.17，已被 v1.0.19 取代）：
v1.0.12 起，每次安裝（含重裝與覆蓋更新）都會重設 MyPad；解除安裝會刪除本機資料庫、課程、附件、背景、登入／Drive 授權及內部備份。 一般關閉後重開仍保留資料。要保留課程，請事先匯出到外部 ZIP 或 Google Drive，安裝後再主動匯入；不會自動還原。
個人模式清理當前使用者；全機模式清理已登錄使用者的產品資料。異常路徑、占用或權限不足必須停止，不可吞錯。測試仍需不同 appId、產品名稱及資料目錄；不得在原教師資料上直接跑安裝器。
必讀：https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL-LIFECYCLE.md
v1.0.12 歷史驗收：97／97 非瀏覽器測試通過；實際隔離 NSIS 個人安裝／重裝／移除及全機安裝／移除、異常路徑 42 通過。首次 0 看板，正式資料庫 SHA-256 未變。未重跑 Google 真人或學生跨裝置登入。

## 後續工作原則

1. 工作目錄 C:/Users/user/Desktop/Mypad/mypad-standalone；先讀 README、INSTALL、TEACHER-GOOGLE-DRIVE、DRIVE-PUBLISHER、VALIDATION、ARCHITECTURE、PRIVACY。
2. 一般教師不需要 Cloud／JSON／測試名單。維護者統一用戶端已設定，學校第三方應用程式政策仍有效。
3. 開發驗收不能覆寫原 %APPDATA%/MyPad Standalone/data；正式 v1.0.19 安裝器預設保留，只有明確重設及移除清除。現行隔離驗收資料也含使用者新增課程；先取新快照，不回寫舊基準。
4. 不得擴大成完整 Drive 權限，不恢復 Google/Firebase 登入或 Classroom。
5. 依新任務範圍同步必要產物、指南及 AI 文件；純文件修改不需重建 Windows EXE 或資訊組派送包。程式發布須先草稿上傳校驗，確認公開 Release 與 Pages 後才能宣稱完成。

## 產品與身分規則

新北教育帳號是唯一 MyPad 登入。教師先在親師生平台進入 Google 服務，再登入 MyPad，首次按「授權我的 Google Drive」。Google 只作教師選用的教材與備份；不恢復 Google/Firebase 登入或 Classroom。一般教師不填 Cloud、OAuth JSON、Firebase、DNS 或 GitHub 設定。

頁首同時標示官方新北身分與實際授權 Google Drive Email。只使用官方回傳資料，不把帳號猜成 @apps.ntpc.edu.tw，不讀 Google cookie，不以同名或 Email 合併。穩定 owner、作者、學生與協同主體 ID 不重編。未綁定舊帳號只經原生管理流程、本人官方驗證及管理員確認，確認前備份。

首頁首次授權提示在連接後消失；重整、重啟、ZIP 備份沿用有效授權。Google 桌面選檔規定 trigger_onepick=true 必須搭配 prompt=consent，選新教材仍有檔案確認；只有明確換帳號才加 select_account。不要再次刪除 consent 參數來假裝免授權。

## 程式位置與資料保存

Electron + Node.js/Express + SQLite；前端 HTML/CSS/JavaScript。

| 位置 | 責任 |
| --- | --- |
| src/server/teacher-drive.mjs | PKCE、loopback、加密授權、選檔下載、Google PDF 匯出、MyPad 資料夾與 ZIP 續傳校驗 |
| src/server/drive-client.mjs | 載入發布者提供的原生桌面設定；拒絕 Web 設定及使用者權杖 |
| src/server/auth.mjs | 官方身分／Drive 帳號呈現，保留穩定主體 |
| src/web/teacher-drive-client.js | 教師選檔與備份 UI；學生不能連接 Drive |
| src/desktop/install-cleanup.cjs、resources/installer.nsh | 安裝與移除資料清理，拒絕越界／連結，失敗停止 |
| src/desktop/main.cjs | Windows safeStorage、既有資料／一鍵啟動 |
| test/teacher-drive*.test.mjs | 隔離資料、假 Google 及真實獨立 Chromium 回歸 |

資料預設 %APPDATA%/MyPad Standalone/data。本次隔離驗收未覆蓋原安裝與原資料。完整 ZIP 含全部看板、資料庫、附件／背景及身分對應，不含 session、Google 存取／更新權杖。只有教學空間擁有者可匯出全空間；協同教師不能因此取得其他課程。

Drive 僅要求 drive.file。自動建立／重用實際授權教師擁有且可寫入、帶 MyPad 標記的資料夾；不誤用他人分享同名資料夾。每次新增 ZIP，不搬移或刪除舊根目錄備份。上傳完成核對 parents、大小及 SHA-256；Google 未提供 SHA-256 時讀回計算。分段 308 僅用於續傳 PUT，核對 Range，不追蹤轉址或轉送權杖。匯出過程切換帳號須中止。

## v1.0.11 歷史驗收證據與限制

以下是 2026-12-10 v1.0.11 當時的驗收，不能當作 v1.0.19 重新執行的結果。當時完整自動測試 **106／106 通過**，0 失敗、0 跳過；日誌 artifacts/drive-production-full-tests.log。正式用戶端真人證據與合成測試分開記錄：

- 本人新北教師登入及正式 Google 授權通過，非測試名單教育 Google 帳號可用。
- 官方 Picker 原生 Google 文件轉成 27,558 bytes、1 頁 PDF，內容與預覽正常；一般 8,378,467 bytes、32 頁 PDF 另行匯入，與原檔 SHA-256 相同。發布、重整正常。
- 兩份 16,957,885 bytes ZIP 上傳到同一個教師 Drive/MyPad，檔案 ID 不同。下載校驗、全新目錄還原 **8 看板、7 貼文、11 檔案**逐列及 SHA-256 一致；records 為空，重開 SQLite 通過。
- 原基準 8 看板9檔案保留；7個非測試看板完全一致，測試看板原貼文／設定／附件保留，只新增驗收貼文及兩份教材。原安裝資料未改。
- Windows 打包程式重啟後原新北登入、Drive 連接及課程附件保留；safeStorage、獨立打包啟動／ZIP 還原及雙配色29頁／離線包檢查通過。
- 還原副本合成師生可預覽、翻頁、下載、重整，教師與學生 Drive 權限正確。**學生真人跨裝置依要求略過**，舊 Firebase 結果不可替代。
- 未驗收：全校派送、第二台實體 Windows 靜默安裝、原機覆蓋升級與250人負載。安裝程式未簽章。

私有證據：artifacts/production-drive-acceptance.json、production-drive-backups.json、production-restored-ui.json、production-drive-after.json、teacher-drive-current.json 與各驗收日誌。不得整包公開 artifacts、帳號、教材、資料庫或權杖。正式同版包在 release；舊 artifacts/drive-production-prep 使用舊 Testing 用戶端，不可誤發。現行隔離資料 teacher-drive-live-ViE5bk 與64830埠持續保留，未知實驗服務不要任意停止。

## 建置與文件

npm ci → npm run build → npm test。npm run pack／dist 檢查桌面用戶端，建置時隨包提供發布者原生用戶端識別設定；不能包含使用者權杖、Web 私密用戶端或資料庫。Windows NSIS 未簽章，依校方信任政策使用。

tools/build-guides.mjs 產生雙配色；tools/package-it.mjs 和 package-guide.mjs 可指定獨立輸出目錄。tools/verify-release-content.mjs 做 ZIP 靜態一致性校驗，版面另以允許的瀏覽器工具查看；既有 slides-smoke／docs-smoke／verify-offline-guides 使用 Playwright，只能在允許該方式的環境執行。本次 CUA 檢查本機靜態網站，不等於 file:// 斷網驗收。tools/publish.mjs 要求遠端 main 與 HEAD 一致，逐檔下載 SHA-256 後公開；--draft-only 不公開。git credential 只能記憶體使用，禁止輸出。

派送支援 /S /allusers；不以 SYSTEM 啟動教學程式。安裝結束不自動執行。資訊組限定授課網段及防火牆，另處理各主機公開憑證的裝置信任；不要把授課服務轉送公網。

**雲端 mypad、github-workshop-publish 與雲端安裝工具不可改動；ilovecoollin 雲端測試已停止。** 本機 GitHub 僅為程式／教學／下載，不是登入中繼。
