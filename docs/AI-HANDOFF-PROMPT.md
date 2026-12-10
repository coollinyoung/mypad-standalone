# 本機版 AI 接手提示詞

更新：2026-12-10；正式發布 **v1.0.16**。Windows／手機原生信任及真人 HTTPS 仍待現場驗收，學生真人跨裝置已略過。以下可整段複製到新對話。

本機另有 **v1.0.17-beta.1 課程簡報開發版，尚未發布**；下面提示詞已納入此項，請不要把本機版本號當作 GitHub 正式版本。

```text
請接手 MyPad Windows 本機版，依下列資料繼續工作。

最新工作：2026-12-10 已在獨立環境實作 v1.0.17-beta.1「課程簡報與下載 QR 碼」，尚未發布 GitHub Release／Windows 安裝包。原正式版仍是 v1.0.16。只修改本機版，雲端版不要改動。
必讀本機文件 docs/COURSE-PRESENTATIONS.md、docs/VALIDATION.md 最新章節與 docs/AI-HANDOFF.md。COURSE-PRESENTATIONS.md 尚未上傳 GitHub，不要向使用者提供尚不存在的遠端連結。
新增頁首獨立按鈕，可選欄位產生可編輯 PPTX、點陣 PDF、雙配色及下載 QR 碼；預設排除學員作品、作者姓名與留言。原班級 QR 碼仍在功能表第一項。只有看板擁有者可產生／管理。下載是內容快照，不是課程還原 ZIP。
隔離合成資料已完成 CUA 匯出墨綠 6 頁／霧藍 7 頁、實際下載比對、重整及服務重啟保存、停止連結失效；不是真人學生或實體手機驗收。Drive 課後分享已實作、模擬 API 校驗通過，仍待本人真實上傳／匿名下載／撤權驗收；不能把舊 Drive 完整備份驗收當作此功能已通過。PowerPoint 實際開啟驗收亦未完成。
只分享新建教材 ZIP，不能公開整機備份或資料夾。本機連結七天到期不會撤除 Drive 分享；安裝清理前需管理遠端連結。不要反覆安裝清掉原課程，不恢復被要求刪除的簡報內容。

一、專案與目前版本

正式版本：v1.0.16，文件更新日期 2026-12-10。
本次新增：新北已驗證教師可獨立建立看板；加入其他教師課程後，需明確授予協同管理權。只有看板擁有者能匯出完整課程 ZIP；匯入者取得新看板、新網址與新代碼，保留原作者、學生歷程與附件，不沿用協同管理權、登入或 Drive 授權。
兩位真人新北教師已完成官方登入（第二位使用 Chrome 無痕）、獨立建立、協同授權／撤權、投稿、實際 ZIP 匯出匯入、附件下載、重新整理與服務重啟驗收。2 篇貼文、1 則留言、1 次按讚、1 個附件及背景一致；另做新 SQLite 匯入與重新開啟驗證。130 項非瀏覽器測試通過。真人環境為本機 loopback HTTP，不代表第二台實體電腦或真人 HTTPS 已驗收。
雙配色簡報各 34 頁，第 30 頁透明背景，第 31–33 頁多教師與課程轉移，第 34 頁下載。安裝包、資訊組派送包與三份離線包同步 v1.0.16；發布內容仍需核對實際 main、tag、package.json 與工作樹。
沿用透明標題背景、HTTPS、新北登入及 Drive。SQLite 結構與安裝清理政策未變。完整課程格式採白名單與分塊續傳，不接受 ZIP 建立全站帳號綁定；官方 Email 僅供顯示，不能取代主體身分授權。
學生真人跨裝置已略過；Windows 原生信任、手機憑證、家中真人 HTTPS 仍待現場驗收。不要反覆安裝清除唯一課程資料，不自行繞過憑證警告或放寬登入驗證。
GitHub：
https://github.com/coollinyoung/mypad-standalone

正式 Release：
https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.16

本機工作目錄：
C:/Users/user/Desktop/Mypad/mypad-standalone

開始前，先閱讀交接文件，核對 GitHub main、Release、package.json 與 git status。保留未提交的使用者異動，不要只依提示詞推定目前狀態。

二、必讀文件

多教師與完整課程轉移：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-COURSE-TRANSFER.md

本次標題背景與更新方式：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/BOARD-HEADER-BACKGROUND.md

HTTPS 使用、信任與派送限制：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/HTTPS.md

目前登入診斷操作、資料範圍與代碼：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/LOGIN-DIAGNOSTICS.md

README：
https://github.com/coollinyoung/mypad-standalone/blob/main/README.md

AI 工作交接手冊：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF.md

AI 接手提示詞：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-HANDOFF-PROMPT.md

安裝說明：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md

資訊組派送：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SCHOOL-DEPLOYMENT.md

教師 Google Drive 操作：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-GOOGLE-DRIVE.md

Google Drive 發布者設定：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/DRIVE-PUBLISHER.md

驗收結果與限制：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/VALIDATION.md

程式架構：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/ARCHITECTURE.md

隱私與資料處理：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/PRIVACY.md

v1.0.16 最終交付清單：
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.16.md

安裝教學與雙配色簡報：
https://coollinyoung.github.io/mypad-standalone/installation/

三、產品與登入規則

1. 本機版使用 Electron、Node.js／Express、SQLite；前端為 HTML、CSS、JavaScript。
2. 新北市教育帳號是唯一 MyPad 登入方式。不要自行恢復 Google／Firebase 登入或 Classroom。
3. Google 僅供教師選用的 Drive 教材匯入與完整 ZIP 備份。
4. 教師可先從親師生平台進入 Google 服務，再以新北帳號登入 MyPad，按「授權我的 Google Drive」完成本人授權。先登入 Google 不等於已授予 MyPad Drive 權限。
5. 一般教師不需建立 Google Cloud 專案、填 OAuth JSON、加入測試名單或設定網域。
6. 頁首顯示官方新北身分與實際授權的 Google Drive Email，不猜測 @apps.ntpc.edu.tw 帳號，不依同名或 Email 自動合併身分。
7. Google 專案 MyPad Standalone Drive、Desktop 用戶端 MyPad Windows Drive 已統一設定為 Production，僅使用 drive.file。不要任意重建或擴大權限；Production 不代表品牌驗證通過。
8. resources/drive-desktop.json 已被 Git 忽略，建置時隨包提供。不得輸出內容、提交 Git，或混入教師權杖與私人資料。
9. 保留 PKCE、單次 state、本機短期回跳及 Windows safeStorage。有效授權可沿用，但不可移除 Google 必要的授權確認。

四、安裝／移除與資料管理原則

最新安裝／移除規則（v1.0.12，優先於舊版保留資料描述）：
v1.0.12 起，每次安裝（含重裝與覆蓋更新）都會重設 MyPad；解除安裝會刪除本機資料庫、課程、附件、背景、登入／Drive 授權及內部備份。 一般關閉後重開仍保留資料。要保留課程，請事先匯出到外部 ZIP 或 Google Drive，安裝後再主動匯入；不會自動還原。
個人模式清理當前使用者；全機模式清理已登錄使用者的產品資料。異常路徑、占用或權限不足必須停止，不可吞錯。測試仍需不同 appId、產品名稱及資料目錄；不得在原教師資料上直接跑安裝器。
必讀：https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL-LIFECYCLE.md
v1.0.12 歷史驗收：97／97 非瀏覽器測試通過；實際隔離 NSIS 個人安裝／重裝／移除及全機安裝／移除、異常路徑 42 通過。首次 0 看板，正式資料庫 SHA-256 未變。未重跑 Google 真人或學生跨裝置登入。


原始資料預設位置：
%APPDATA%/MyPad Standalone/data

先備份、再於獨立環境驗收，不覆寫原課程或使用者新增資料。

保留看板、貼文、留言、反應、附件、背景及穩定的 owner／作者／學生／協同教師主體 ID。

完整 ZIP 備份存至實際授權教師的 Google Drive／MyPad 資料夾。每次建立新備份，不覆寫舊備份，核對位置、大小及 SHA-256。

只有教學空間擁有者可備份整個空間。ZIP 不包含 session、Google 權杖或機器網路設定。

artifacts 可能含私人帳號、教材與驗收資料，不可整包上傳 GitHub。

五、本版與歷史驗收結果

v1.0.16：130／130 非瀏覽器測試通過；兩位真人教師官方登入、獨立建立、協同管理與撤權、課程 ZIP 轉移及實際服務重啟保存通過。第二位以無痕視窗測試。Windows 封裝、34 頁雙配色簡報與四份 ZIP 校驗，以 docs/VALIDATION.md 及 docs/releases/v1.0.16-validation.json 為準。未執行產品安裝器，不將本機 HTTP 驗收寫成真人 HTTPS／第二台 Windows 驗收。

以下 v1.0.14 與更早版本全部是歷史證據。

v1.0.14 正式發布：本次重跑 120／120 非瀏覽器測試，NSIS x64 建置及封裝 117 個來源／dist 檔案相符；EXE SHA-256 為 290804b066da2b9ba33abe82b5b8ffe7f581b45667af1cd9d5b3ee7775dcc42f。兩套 30 頁 HTML 經 CUA 逐頁檢查，新增 HTTPS 頁與下載頁另查手機寬度。四份 ZIP 以 tools/verify-release-content.mjs 核對同版內容、相對資源及校驗碼；靜態校驗不冒充斷網瀏覽器驗收。Release 提供 EXE、資訊組 ZIP、完整指南 ZIP、霧藍／墨綠 ZIP、SHA256SUMS.txt；工具先草稿上傳下載校驗，再以正式版公開。沒有執行產品安裝器或改系統信任。

以下候選版與 v1.0.11～v1.0.13 是歷史證據，不能誤當目前版本或新的真人驗收。

v1.0.14-rc.4：120 項非瀏覽器測試通過。Node 真實 HTTPS 合成登入、CA／SAN 校驗、Secure Cookie、課程／附件重啟保存通過；CUA 的 HTTP 版面測試在 1920×1080 與 390×844 確認三按鈕間距 14px，不能冒充 HTTPS 瀏覽器驗收。用戶新截圖是教師首頁但未顯示版本，仍需版本及 HTTPS 真人確認。

v1.0.14-rc.3：116 項非瀏覽器測試通過；相較 rc.2 新增 7 項 Cookie 回歸，包括缺失／錯誤／重複、跨站請求、舊 API 降級拒絕、多分頁覆寫、JS 儲存遺失、官方簽章失敗、學生不可建立擁有者、服務重啟後課程／附件一致。私網 HTTP 實際 Chromium 合成提供者跨來源 POST、教師建立、投稿及重整通過。未重試封裝 EXE 啟動；家中第二台 Windows 與學生真人跨裝置未列通過。
服務端 H01 找不到有效交接、H02 看板不符、H03 持有證明不符、H04 格式錯；新版 B01 缺少登入 Cookie；舊入口 C01 待登入資料遺失／逾時。桌面「複製登入診斷」只輸出版本、是否建立空間、時間、固定階段與布林值（含 browserCookieMode），48 筆／24 小時；無密碼、Cookie 值、權杖、身分、IP、課程，不自動上傳，不設網路診斷 API，不進備份。
rc.2 另修正安裝器程序仍執行時的亂碼與命令外洩，提供重試／取消；靜默程序占用回傳 43，其餘清理錯誤 42。兩項新回歸含真實 Windows 純 Node 程序檢查；安裝器互動仍未實測。桌面診斷按鈕在首次建立下方，Chrome 網頁沒有此按鈕。
本機私網 HTTP 合成 Chromium 登入通過，但不能代表家中真人問題已修好；家中 v1.0.13 已明確回報失敗，待診斷版的實際結果。本次未執行產品安裝器，也未重試被審查阻擋的封裝程式啟動。不要以功能測試冒充家中驗收。
v1.0.14 依使用者要求正式發布，EXE、資訊組 ZIP、雙配色 30 頁及三份離線包同步，均附校驗碼。每次安裝會清除資料，須先外部備份；正式發布不等於新增真人驗收結果。

v1.0.13：修正多分頁首次登入互相覆寫驗證資料；登入資料改按分頁隔離，儲存失敗會在跳轉前提示，逾時／遺失提供桌面重試步驟。
102 項非瀏覽器自動測試通過（新增 5 項登入回歸）。獨立 Chromium 實測兩個分頁開始建立、第一分頁合成驗證返回、教師首頁、投稿及重新整理保存。官方提供者使用測試替身；後續家中第二台 Windows 真人重試已回報失敗，詳見最新診斷紀錄。
必讀：https://github.com/coollinyoung/mypad-standalone/blob/main/docs/NTPC-LOGIN.md
新版持有證明由服務端產生、保存在 HttpOnly Cookie；每次請求用獨立名稱固定，成功後清除。JS 不可取得／計算 Cookie 證明，也不可由 RPC 本文提供證明。舊 verifier API 仍嚴格驗證且不得兌換新 Cookie 交接。分頁儲存只留活動目的地；不可讀入舊版共用 localStorage verifier 或放寬官方驗證。家中 rc.2 已回報失敗與 H03，rc.3 尚待真人確認。
rc.4 Windows 桌面預設 HTTPS 43110，每個 userData/tls 產生獨立 CA，私鑰 safeStorage 加密且不進課程 ZIP；本人同意後才信任 CurrentUser Root，只匯出公開 .cer。正常重啟／還原沿用本機根，重裝重建且學生需重新信任；清理器只移除目前使用者的已記錄同一根，其他使用者／裝置需資訊組處理。Windows 原生信任尚未真人驗收，也未修改本機 OS 信任。私人 IP 的本機 CA 需各連入裝置信任，不能承諾私人手機完全免設定且無警告，也不能說 HTTPS 已解決 H03。
NSIS 建置及封裝內容校驗通過；封裝 EXE 獨立啟動命令被自動審查阻擋、file:// 簡報預覽被瀏覽器拒絕，兩項不列為通過。本次未重跑安裝／移除流程，不得挪用歷史結果當作本次實測。


依 v1.0.11 驗收紀錄：
- 106／106 自動測試通過。
- 正式教師新北登入與 Google Drive 真人授權通過。
- Google 原生文件轉 PDF、一般 PDF 教材匯入及重新整理保存通過。
- 兩份約 17 MB ZIP 上傳至教師 Drive／MyPad，下載 SHA-256 相符。
- 獨立環境還原 8 個看板、7 篇貼文、11 個檔案，資料與檔案校驗一致。
- Windows 打包啟動、重啟後登入／授權／課程附件保留通過。

學生真人跨裝置測試已依使用者要求略過，不得宣稱通過。合成師生測試及舊 Firebase 手機測試不能替代本版新北學生真人驗收。

全校派送、第二台實體 Windows 靜默安裝、原機覆蓋升級及 250 人負載未驗收。後續報告必須區分既有紀錄與本次實際測試。

六、簡報刪除要求：不要再加回

兩套簡報為「霧藍・光白」與「墨綠・米金」，共用：
docs/installation/content.js

目前都是 34 頁，第 30 頁保留透明背景，第 31–33 頁為多教師與課程轉移，第 34 頁下載；既有 HTTPS 頁保留。歷史頁數不能當作目前頁數。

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

七、工作與發布範圍

只處理 mypad-standalone 本機版。

雲端版 mypad、github-workshop-publish、原雲端看板及其 OAuth 設定都不要改動。ilovecoollin 的雲端測試已停止，不要自行恢復。

標題區 .hero 不可恢復固定底色；背景配色與重置時的文字顏色須同步。

依新任務範圍同步必要文件及產物。純簡報／文件修改不需重建 Windows 程式；程式功能變更則需依交接文件完成測試、建置與發布。

發布前核對來源、包內容及校驗碼；發布後確認 GitHub Release 公開下載與 Pages。未完成不得宣稱已發布，不把舊測試結果當作本次驗收。

除必要的本人登入、授權及安全設定操作外，已授權範圍內的工作直接完成，避免逐項反覆確認。

這次要做的工作：
〔請在此填入新需求〕
```
