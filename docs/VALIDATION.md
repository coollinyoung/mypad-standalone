# MyPad 新北專用版 v1.0.105

## 第三階段課堂教學與學習回饋

[安裝檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.105/MyPad-Standalone-Setup-1.0.105-x64.exe) · [完整離線部署包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.105/MyPad-Standalone-Offline-v1.0.105.zip) · [校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.105/MyPad-Standalone-Offline-v1.0.105.zip.sha256)

1. **備課**　建立「我的觀察」「小組推論」「我想再問」三欄。在「教學階段」選「課前準備」。若要分組，先在學生分組中指定組員及對應討論欄。
2. **獨立作答**　選「學生作答」，再到「作品公開與分組」設定「我的觀察」。選「同欄先交再看」，學生交出通過審核的作品後才能看該欄其他學生的內容。教師教材仍可見。若原本有審核、隱藏或時間限制，仍然有效。定時公開使用臺北時間。
3. **設倒數**　在「課堂倒數」選「投稿」，按「3 分鐘」。也能選留言與按讚、投票、白板、同儕互評或離堂回饋。剩 30 秒會變色，提示音依裝置播放權限而定。到期後先保留草稿。老師可延長 1 分鐘或按「解除倒數限制」。暫停倒數時仍可作答。
4. **追蹤進度**　在「全班進度」點選欄位，查看完成率、待審及未交學生。點座號欄可填寫，點作品標題可定位，按「提醒未完成者」會在學生看板顯示提醒。投影時選「匿名投影」，結束投影後可匯出 Excel。近期連線反映兩分鐘內看板回應，不能作為出缺席證明。
5. **小組與分享**　選「小組討論」，確認受限欄位已指定組別。學生可看自己的討論欄及共用欄。「公開各組成果」解除小組閱讀限制，原有分組投稿規則仍保留。若要評閱同學作品，先建立互評任務，在「教學階段」選擇任務再按「同儕互評」。
6. **退回與重交**　選學生作品，填寫退回原因與具體建議，按「私下退回給作者」。學生按「修改並重交」，在原欄編輯後送出。老師可對照文字及時間，視需要先核准，開啟「AI 重新評量」，最後確認 1 至 10 分。原先未保存的舊稿無法回溯。
7. **收課**　開啟匿名或記名「離堂回饋」。學生填寫所學、疑惑、理解程度及提問。匿名模式分開保存完成名單和無署名答案，仍應提醒學生不要在回答中填入個資。教師可檢視歷次回饋。使用「AI 下堂課建議」前，請先設定本分頁共用金鑰並自行摘要概念。確認後才會把摘要和理解度統計送到所選服務，可能產生費用。最後選「課程結束」並備份。

下課後先備份，使用原版別的軟體更新，保留原網址、帳號與教學資料。

真人登入、真實 Google Drive 備份還原、外部 AI 服務、校內網路、實體手機與多人負載仍待補測。自動測試採合成資料。

## 自動驗收

自動測試 481 項通過，另完成 55 次 iPhone WebKit 模擬。

以合成資料在 Chromium 與行動版 WebKit 檢查進度、匿名投影、Excel、先交再看、階段切換與復原、退回重交、倒數及離堂回饋。另以 100 名合成學生依序檢查定時公開、截止後延長、匿名回饋去重與讀取隔離。這些檢查不代表多人實機同時上線。

---

# 前版驗收與持續適用的限制

# MyPad 新北專用版 v1.0.104

## 課堂操作 B01–B06

[安裝檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.104/MyPad-Standalone-Setup-1.0.104-x64.exe) · [完整離線部署包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.104/MyPad-Standalone-Offline-v1.0.104.zip) · [校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.104/MyPad-Standalone-Offline-v1.0.104.zip.sha256)

- 備課時開啟「齒輪 → 看板工具 → 上課前檢查」。用另一台裝置掃碼進入教室，再發給全班。複製診斷結果時會移除識別資訊。
- 匯入備份前核對看板、貼文、留言和附件。單板匯入會新增副本，教師完整課程 ZIP 不含 AI 評量紀錄。整機還原會取代目前資料，確認前請先另存備份。
- 協同教師可各自復原筆畫。若斷線，請保留原分頁，重連後等筆畫儲存完成再離開。
- 在「AI 共用金鑰」選擇模型，按「測試 API 連線」。確認後才會傳送不含學生資料的短文，服務商可能計費。全班評量前請核對預估請求次數。
- 在「看板工具」選擇基礎、教學或進階模式，以星號收藏，再拖曳或按上下移動排序。偏好依教師和看板分開保存。

下課後先備份，使用原版別的軟體更新，保留原網址、帳號與教學資料。

真人登入、真實 Google Drive 備份還原、外部 AI 服務、校內網路、實體手機與多人負載仍待補測。自動測試採合成資料。

## 自動驗收

自動測試 466 項通過，另完成 55 次 iPhone WebKit 模擬。

以合成資料在 Chromium 與行動版 WebKit 確認課前檢查、工具收藏與看板切換、AI 測試取消及確認、共同畫記與重連後不重複寫入。未確認的筆畫只暫存在原分頁。

---

# 前版驗收與持續適用的限制

# MyPad 新北專用版 v1.0.103

## 課堂操作 A01–A08

[安裝檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.103/MyPad-Standalone-Setup-1.0.103-x64.exe) · [完整離線部署包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.103/MyPad-Standalone-Offline-v1.0.103.zip) · [校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.103/MyPad-Standalone-Offline-v1.0.103.zip.sha256)

- 白板暫停投稿時，可以複製便利貼文字或選「保留草稿並關閉」。回到同一白板核對後再儲存。AI 助教按 × 或 Esc 可繼續編輯、保留草稿或放棄內容。草稿只在同一分頁，換板、登出或重新整理前請先另存。
- 「學習評量」與 Excel 分列繳交狀態。待審核、隱藏及尚未開放等作品不會提供給模型。其他人按讚不妨礙覆核，作品或評語變更時請先複製自己的評語再重新讀取。
- 開啟即時引導後，貼文標題與內文都會檢查。修改引導模式及提醒詞後請按「儲存引導設定」。
- 課程 ZIP 清單上限為 10 MiB，附件容量限制維持不變。過大時可先複製看板，再於副本分單元整理。
- 複製整板時預設清除時間限制，也可沿用或平移日期。手動隱藏及鎖定維持不變。發出班級代碼前請先檢查學生可見內容。

下課後先備份，使用原版別的軟體更新，保留原網址、帳號與教學資料。

真人登入、真實 Google Drive 備份還原、外部 AI 服務、校內網路、實體手機與多人負載仍待補測。自動測試採合成資料。

## 自動驗收

自動測試 461 項通過，另完成 55 次 iPhone WebKit 模擬。

另以合成課程確認兩種 ZIP 各一千篇中文貼文可往返，並用隔離瀏覽器測試唯讀草稿、AI 預覽、即時引導及評量設定。

---

# 前版驗收與持續適用的限制

# MyPad 本機版 v1.0.102 · 文件修訂 1

## 桌面捷徑更名為「MyPad新北專用版」

安裝後，請在桌面點兩下「MyPad新北專用版」。若桌面沒有捷徑，請從開始功能表搜尋「MyPad新北專用版」。更新時請先結束授課並關閉 MyPad，沿用原安裝範圍與位置，勿勾選重設。保留原帳號、教室網址、課程資料與設定。 [捷徑與升級驗收規格](SDD-SHORTCUT.md)

## 換網卡首次連線提示與 DNS 更新重試

換卡按下啟動就顯示完整提示。DNS 位址更新暫時失敗時倒數 10 秒再試，含首次最多 3 次，成功即停，可按「取消等待」。首次連線即顯示「換網卡重新連線，自動嘗試3次，可以按取消。第一次連接成功後，往後可加快速度，請耐心等待...」下方另列次數或倒數。例如第 25 秒遇到暫時失敗，約第 35 秒進行第 2 次。若網卡變動、限流、遭拒或結果不明，請依診斷處理。更新確認後等待 DNS 解析通常最多 75 秒，仍查到舊位址時可延至 120 秒。

同一台教師電腦、同一瀏覽器成功載入新版入口後，支援 Service Worker 的瀏覽器可在原分頁重試入口連線，含首次最多 3 次，每次失敗後等 10 秒。已交給瀏覽器時可停止載入或關閉分頁。若仍遭拒，請先核對網卡再按「開啟我的看板」。不必刪除教室，遇到憑證警告請停止登入。

保留原專屬網址、教師帳號、教材、附件及備份。真實 IP、虛擬 IP 均使用 Let’s Encrypt 公開憑證。學生請重掃當次新碼。

## 共用登入站正式部署驗收（2026-12-28）

先前共用登入站已修正 DNS 位址更新逾時。拒絕連線重試功能需更新教師主機程式。

四版相關自動測試 189 項全部通過（共用服務及 Windows 免啟用碼版 129、本機版 21、板橋國小版 21、macOS 版 18）。原登入站 8 項線上檢查在部署後兩輪均符合預期。校內實機、正式 DNS 寫入與同步、真人登入及受管 iPad 另列補測。

| 測試 | 結果 |
|---|---|
| 隔離環境模擬區域查詢、讀取紀錄或寫入延遲 9 秒 | 三種情況均完成。查詢暫時失敗時，最多額外重查一次。 |
| 模擬寫入後回應遺失 | 新位址符合才通過。兩次讀回仍為舊值就停止。每次請求只寫入一次。 |
| 原站首頁、健康檢查、隱私權、使用條款 | 4 項 HTTP 200，HTTPS、D1、Google 與 LAN 設定正常。 |
| 未授權與錯誤方法 | GET /v2/lan 回傳 405。未帶主機憑據的 POST /v2/lan、/v2/network、/v2/create 均回傳 403，符合預期。 |

[原共用登入站](https://mypad-login-lab.pages.dev/) 的 8 項回應內容 SHA-256 與部署前一致。以專用標記確認健康檢查及未授權的位址規劃請求均經由新部署處理。這兩筆追蹤不另計。未操作正式教室、變更正式 DNS 紀錄或重新簽發憑證。原版安裝與線上更新驗收沿用發行當時紀錄。

## 換網卡後重新連線與 DNS 等待改善

請選學生可連到的實體網卡。若專屬網址更新未確認，請先看啟動診斷，確認網路已連線。若換卡後已確認更新但仍查到舊位址，會從 75 秒延長至最多 120 秒，只重查 DNS，可取消。

私有 IP 更新若尚未建立連線，可在核對原網卡後重連一次。送出結果不明、拒絕或限流時不自動重送。等滿仍未解析成功時，保持程式開啟，約一分鐘後再按啟動。原教室及相同私有網卡兩分鐘內首次手動重試可只重查 DNS。若仍失敗，請資訊組核對校內 DNS，並請維護人員比對權威 DNS。

保留原專屬網址、教師帳號、教材及備份。真實 IP 和虛擬 IP 均核對 DNS、公開憑證及 HTTPS。學生請掃當次新碼。不要略過安全警告。

## v1.0.102 本次驗收

456 項自動測試與 55 次 iPhone WebKit 模擬通過。隔離執行 NSIS 捷徑邏輯，確認四種情境及七個捷徑目標。安裝檔解包啟動後，原測試教師、三個看板與原網卡設定保留，另測手動切換網卡後保留新選擇。Windows 實機覆蓋安裝及真人校內操作另列補測。

[本版測試與待驗項目](releases/v1.0.102-validation.json) · [正式下載與更新驗收](releases/v1.0.102-docs-r1-publication.json)

## OpenAI 與 Gemini 生成及預覽修正

在「看板工具 → AI 共用金鑰」選擇服務並套用金鑰。「已設定」只代表本分頁已暫存金鑰。開啟「AI 助教 → 生成貼文」，先試一篇不含個資的題目，按「生成並預覽」，核對後再發布。

展開「指定模型」，留白使用預設值。OpenAI 改用 gpt-6.1-terra，Gemini 使用 gemini-4-hydrogen。若專案無權使用，請改選可用型號。費率依模型而異。失敗會保留題目，請依提示核對權限、額度或服務狀態後再手動重試。

## 畫筆、步驟與蓋章後，背景維持滿版

在內容較少的看板開啟「畫筆」，畫第一筆、放置步驟編號或蓋章時，背景會持續覆蓋整個視窗。按「復原」「重做」或「完成」後，底部也不會露出底色。

若筆跡超出視窗，仍可用「移動」捲動查看。既有背景、貼文及畫記都會保留，無須重新設定。更新完成後，請先儲存工作再重新整理原看板。

## AI 共用金鑰新增「查看 API 金鑰申請圖解」

教師開啟「功能與設定 → 看板工具 → AI 共用金鑰」，選 Gemini 或 OpenAI，按「查看 API 金鑰申請圖解」另開教學分頁。Gemini 見第 2 頁，OpenAI 見第 4 頁。切回原分頁即可繼續設定。在同一分頁、同一看板與同一教師帳號下，AI 助教和 AI 學習評量共用這個設定。

兩個工具的「設定共用金鑰」都開啟同一個遮蔽欄位。金鑰只暫存在記憶體，切換服務或重新整理後須重新設定。請勿把金鑰貼到貼文、投影或傳給他人。設定時不呼叫模型，使用前請確認校方規範、預覽內容和費用。

## 歷次功能與驗收紀錄

以下舊版紀錄僅適用於各次驗收，請以頁首連結核對本版結果。

## AI 學習評量與 AI 即時學習引導

教師從「功能與設定」→「看板工具」→「學生參與統計」開啟「AI 學習評量」。設定學習目標、選擇作品，預覽送出內容後再執行。模型預設關閉，使用外部模型會傳送預覽文字，請先依校方規範核對資料與費用。

檢視每件作品的 1～10 分建議、總評語與異常標記。教師可定位原文、調整分數、確認或撤回，選擇只給學生本人查看。修改後重新讀取並重評，可匯出 Excel。缺乏評分依據時請人工檢視。

「即時學習引導」預設為課後分析。可改為溫和提醒或提醒並列入教師檢視。送出前只用裝置上的規則提醒，不外送草稿，學生可修改或照常送出。標記供教師覆核，請勿直接用來處分學生。

[教師操作說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-LEARNING.md) · [ACT-08 需求與驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SDD-ACT-08.md)

## 學生參與統計

教師開啟「功能與設定」→「看板工具」→「學生參與統計」，即可查看全班的貼文、便利貼、按讚、留言及收到的讚與留言。零參與的學生也會列出。

停在數字上預覽明細，點選可定位原貼文、回覆或便利貼。觸控裝置先點數字，再選「查看原文」。可依姓名、組別或次數排序，依欄位、活動、指定貼文和表情篩選。

按「匯出 Excel」下載統計、明細與範圍。投影前先開啟「匿名投影」，只顯示代號與數字，匯出也會隱藏姓名、組別和原文。報表限授課與協同教師查閱，按「重新整理」可更新資料。

## 尚未儲存內容的離開提醒

貼文還沒發布、附件尚未上傳，或留言、白板和活動內容還沒儲存時，離開看板前會提醒。按「取消」可留在原畫面繼續編輯。

縮小貼文框可保留草稿。儲存失敗時仍會提醒，儲存成功或復原原文後不再提醒。重新整理、關閉分頁時由瀏覽器決定是否顯示警告，手機強制關閉可能無法提醒。未上傳的附件離開後可能要重新選取，請先確認送出成功。

ACT-08 以合成貼文、留言和模擬模型檢查權限、文字預覽、加權、異常標記、教師確認與撤回、內容異動、重新評量、送出前提醒及 Excel 匯出。真實 AI 模型、真人及實機另列補測。

ACT-07 驗收涵蓋教師及協同教師查閱、學生拒絕、同名與零參與、篩選、排序、編輯刪除還原、匿名投影、觸控定位和 Excel 明細。各版最終測試數及公開下載校驗見本版發布紀錄。真人與實機另列補測。

[啟動失敗自動診斷](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md) · [公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.102-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.88 · 文件修訂 2

核對 NET-01、NET-02 與 NET-05。隱私權說明與 HTML 頁面須一致。驗證手動停板後不再續期，自動啟動設定已清除。只結束程式後再次開啟，應以原網址及設定重新核對。

[本次文件修訂的公開回讀與下載驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.88-docs-r2-publication.json)。下列紀錄依原版本保留。

# MyPad 本機版 v1.0.88 · 文件修訂 2

384 項自動測試通過。NET-05 開板前取消等待後，模擬一小時與程式重開，均未自動重試。手動可再啟動，遲到的結果不會開板。保留已開板連線及續期，暫時連線失敗仍會重試，停止設定寫入失敗會提示。解開安裝程式，以隔離教室核對兩種 IP、計時、原教師及三面看板。五種 iPhone WebKit 設定共 55 次模擬通過。未改寫正式 DNS。真人登入與校內受管 iPad Safari 的成人教師新北登入待補測。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.88-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.87 · 文件修訂 2

380 項自動測試通過。NET-05 選好網卡後可直接啟動，網卡下方逐秒顯示進度。等待 DNS 時可取消，重試歸零。解開安裝程式，以隔離教室核對公網與私有 IPv4、計時、原教師及三面看板。NET-03、NET-04 依有效登入帳號及逐板授權開啟，學生仍須當次邀請。五種 iPhone WebKit 設定共 55 次模擬通過。未改寫正式 DNS。真人登入與校內受管 iPad Safari 的新北教師登入依本次安排另列補測。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.87-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.86 · 文件修訂 2

379 項自動測試通過。NET-03、NET-04 已驗證兩張網卡雙向切換，教師依登入帳號與看板授權開啟原看板。過期登入、撤權、舊邀請與遠端裝置不得取得教師權限。保留 NET-05 的 DNS 等待、取消與重試。五種 iPhone WebKit 設定共 55 次模擬通過。已解開安裝檔，在隔離教室驗證原教師及三面看板、公網與私有 IPv4 實體網卡切換、啟用前確認、取消與重試。公網來源核對通過，未寫入正式 DNS。真人登入與校內受管 iPad Safari 的新北教師登入依本次安排另列補測。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.86-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.85 · 文件修訂 2

375 項自動測試通過。NET-05 已驗證逾時、取消等待、切回原卡、拒絕連線後恢復與憑證錯誤攔截。五種 iPhone WebKit 設定共 55 次模擬通過。已解開安裝檔，在隔離教室驗證原教師及三面看板、公網與私有 IPv4 實體網卡切換、啟用前確認、取消與重試。公網來源核對通過，未寫入正式 DNS。真人登入與校內受管 iPad Safari 的新北教師登入依本次安排另列補測。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.85-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.84 · 文件修訂 2

367 項自動測試通過。五種 iPhone WebKit 設定共 55 次模擬通過。已解開安裝檔，在隔離教室驗證原教師及三面看板、公網與私有 IPv4 實體網卡切換、啟用前確認、取消與重試。公網來源核對通過，未寫入正式 DNS。真人登入與校內受管 iPad Safari 的新北教師登入排定 2026-12-26 補測。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.84-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.83 · 文件修訂 2

363 項自動測試通過。五種 iPhone WebKit 設定共 55 次模擬通過。已解開安裝檔，在隔離教室驗證原教師及三面看板、實體內網篩選、首頁啟用、取消與重試。真人登入與校內受管 iPad Safari 的新北教師登入排定 2026-12-26 補測。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.83-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.82 · 文件修訂 2

360 項自動測試通過。五種 iPhone WebKit 設定共 55 次模擬通過。隔離教室使用既有 Let’s Encrypt 公開憑證，HTTPS 健康檢查、QR 解碼、錯誤 Host、錯誤 SNI、直接 IP 與停用後拒絕連線均通過。另用 Pebble 隔離測試 DNS-01 簽發、錯誤金鑰、網卡變更、快取與續期。未在正式教室測試。受管 iPad 真人登入留待到校補驗。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.82-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.81 · 文件修訂 2

356 項自動測試通過。兩面畫布九種工具的紫色箭頭在 Chrome 與 WebKit 通過切換、點選中心、拖曳起點、手型切換、唯讀與平移後 10%、100%、600% 座標驗證。登入帳號與 Google Drive 上下對齊，長信箱、切換身分與登出通過隔離驗證。直線拖曳、框選擦除及共作同步通過。畫筆及共作白板 12 種幾何、7 種文具圖形，點放、拖曳、同步與還原通過隔離驗證。Chrome 與 WebKit 隔離測試通過。長欄滾輪、右緣整頁捲動、二至三指換指橫移與底部滑桿同步。共作白板支援雙指與三指平移、滾輪以游標為中心縮放 10%～600%，各人視角獨立。未使用實體大屏。延伸筆跡可同步、收回發文及以課程 ZIP 還原。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.81-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.80 · 文件修訂 2

356 項自動測試通過。紫色圖形指標在 Chrome 與 WebKit 通過點選中心、拖曳起點、手型切換、唯讀與平移後 10%、100%、600% 座標驗證。登入帳號與 Google Drive 上下對齊，長信箱、切換身分與登出通過隔離驗證。直線拖曳、框選擦除及共作同步通過。畫筆及共作白板 12 種幾何、7 種文具圖形，點放、拖曳、同步與還原通過隔離驗證。Chrome 與 WebKit 隔離測試通過。長欄滾輪、右緣整頁捲動、二至三指換指橫移與底部滑桿同步。共作白板支援雙指與三指平移、滾輪以游標為中心縮放 10%～600%，各人視角獨立。未使用實體大屏。延伸筆跡可同步、收回發文及以課程 ZIP 還原。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.80-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.79 · 文件修訂 2

354 項自動測試通過。登入帳號與 Google Drive 上下對齊，長信箱、切換身分與登出通過隔離驗證。直線拖曳、框選擦除及共作同步通過。畫筆及共作白板 12 種幾何、7 種文具圖形，點放、拖曳、同步與還原通過隔離驗證。Chrome 與 WebKit 隔離測試通過。長欄滾輪、右緣整頁捲動、二至三指換指橫移與底部滑桿同步。共作白板支援雙指與三指平移、滾輪以游標為中心縮放 10%～600%，各人視角獨立。未使用實體大屏。延伸筆跡可同步、收回發文及以課程 ZIP 還原。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.79-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.78 · 文件修訂 2

352 項自動測試通過。直線拖曳、框選擦除、共作權限及同步通過隔離驗證。畫筆及共作白板 12 種幾何、7 種文具圖形，點放、拖曳、同步與還原通過隔離驗證。Chrome 與 WebKit 隔離測試通過。長欄滾輪、右緣整頁捲動、二至三指換指橫移與底部滑桿同步。共作白板支援雙指與三指平移、滾輪以游標為中心縮放 10%～600%，各人視角獨立。未使用實體大屏。延伸筆跡可同步、收回發文及以課程 ZIP 還原。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.78-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.77 · 文件修訂 2

349 項自動測試通過。畫筆及共作白板 12 種幾何、7 種文具圖形，點放、拖曳、同步與還原通過隔離驗證。Chrome 與 WebKit 隔離測試通過。長欄滾輪、右緣整頁捲動、二至三指換指橫移與底部滑桿同步。共作白板支援雙指與三指平移、滾輪以游標為中心縮放 10%～600%，各人視角獨立。未使用實體大屏。延伸筆跡可同步、收回發文及以課程 ZIP 還原。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.77-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.76 · 文件修訂 2

346 項自動測試通過。Chrome 與 WebKit 隔離測試通過。長欄滾輪、右緣整頁捲動、二至三指換指橫移與底部滑桿同步。共作白板支援雙指與三指平移、滾輪以游標為中心縮放 10%～600%，各人視角獨立。未使用實體大屏。延伸筆跡可同步、收回發文及以課程 ZIP 還原。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.76-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.75 · 文件修訂 2

345 項自動測試通過。所有共作者都能用手型平移與滑桿縮放 10%～600%，回復原點會還原初始 100%。延伸筆跡可同步、收回發文及以課程 ZIP 還原。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.75-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.74 · 文件修訂 2

344 項自動測試通過。「我的看板」與齒輪只保留單板操作，無整機表單、前綴、結果與連結。三主機另測 Drive 管理與教材，雲端版隔離工具指令。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.74-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.73 · 文件修訂 2

343 項自動測試通過。隔離驗證齒輪「看板資料」只提供「備份看板」與「匯入看板」，整機功能、前綴、狀態與連結不出現在此選單。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.73-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.72 · 文件修訂 2

342 項自動測試通過。隔離驗證整機自訂檔名前綴、612 和 613 分別編號、留空沿用舊名及拒絕無效輸入。Drive 採模擬測試。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.72-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.71 · 文件修訂 2

341 項自動測試通過。隔離驗證教師選板、匯入備份、帳號權限與 Server、Pad 分流及序號。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.71-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.70 · 文件修訂 2

340 項自動測試通過。隔離驗證文字雲 QR 碼在桌機、投影、手機直橫向及縮放時完整顯示，畫面與下載圖均解碼至同一活動。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.70-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.69 · 文件修訂 2

339 項自動測試通過。隔離驗證活動捷徑、分組補欄與備份範圍。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.69-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.68 · 文件修訂 2

333 項自動測試通過。驗證共作白板圖章按鈕、選取狀態、連續蓋印及唯讀模式。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.68-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.67 · 文件修訂 2

332 項自動測試通過。隔離驗證更新確認、取消及各版修正說明。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.67-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.66 · 文件修訂 2

328 項自動測試通過。隔離驗證清空回收桶、權限、還原衝突及共用附件保護。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.66-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.65 · 文件修訂 2

325 項自動測試通過。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。iPhone 為模擬裝置與合成帳號。

校內受管 iPad 以真人新北教師帳號掃描隔離教室的私人設定碼，在 Safari 登入並開啟看板，未出現憑證警告。確認兩版各自公開簽發。安裝檔內的啟動程式重用加密憑證，另以 WebKit 解碼進入登入頁並檢查錯碼指引。

隔離 ACME 驗證涵蓋 DNS-01、清理 TXT、重用、網卡位址更新、舊 DNS 阻擋及到期前換證。跨網段授權使用合成位址。未等待正式憑證到期，未修改校園路由、防火牆或 MDM。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.65-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.64 · 文件修訂 2

319 項自動測試通過。以 Playwright WebKit 模擬五種 iPhone 直橫向設定，驗證看板 QR 解碼、模擬身分回傳、錯碼後直接重試及貼文操作。未使用實體 iPhone、相機或真實帳號授權。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.64-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.63 · 文件修訂 2

319 項自動測試通過。驗證授課教師直接從自己的貼文卡片取消及確認整區刪除、保留原文、單張操作、學生權限與版本衝突。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.63-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.62 · 文件修訂 2

318 項自動測試通過。驗證教師整區移除、學生越權拒絕、唯讀與版號衝突、重送保護、保留原貼文及單張刪除。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.62-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.61 · 文件修訂 2

314 項自動測試通過。已驗證教師設定底圖、PDF 選頁、10% 至 500% 縮放、移動、唯讀權限、整板複製及課程 ZIP 還原。單張便利貼刪除涵蓋取消、作者權限、衝突及保留貼文。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.61-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.60 · 文件修訂 2

309 項自動測試通過。以教師與模擬學生分別登入，驗證單篇貼文隱藏、霧化、解除隱藏、學生閱讀器關閉與草稿保留。欄位、電子牆、表格、時間軸和地圖均通過。另核對附件權限、排程、課程 ZIP 還原及複製後的隱藏狀態。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.60-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.59 · 文件修訂 2

303 項自動測試通過。以測試課程建立六色貼文與便利貼，匯出 ZIP 再匯入，核對鮮豔漸層及六色作品。檢查新布景文字對比及舊色相容性。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.59-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.58 · 文件修訂 2

300 項自動測試通過。隔離教室中以兩位同組模擬成員同時書寫，步驟依序編號，其他組唯讀。關閉共作後可點貼文放大唯讀，已開啟的作品同步隱藏工具，禁止修改。重新開啟後作品保留，仍依原權限書寫。課程 ZIP 匯入後筆跡仍在，新班級由授課教師重新指定共作範圍。另以本機完整 ZIP 匯出並還原，核對欄位分組、共作權限、畫幅和筆跡。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.58-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.57 · 文件修訂 2

299 項自動測試通過。隔離教室中以兩位同組模擬成員同時書寫，步驟依序編號，其他組唯讀。教師關閉開關後共作停止，重開後作品保留。課程 ZIP 匯入後筆跡仍在，新班級由授課教師重新指定共作範圍。另以本機完整 ZIP 匯出並還原，核對欄位分組、共作權限、畫幅和筆跡。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.57-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.56 · 文件修訂 2

293 項自動測試通過。在隔離看板以 Chromium 檢查 32 種視窗寬度，核對單列功能按鈕和兩列帳號、四角畫記、從頁面指向貼文的箭頭、捲動、儲存重載及模擬師生端筆跡顯示與隱藏。本機 ZIP 匯出後在隔離目錄還原，比對全頁筆跡和設定。本機版另以 WebKit 驗證版面與畫記。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.56-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.55 · 文件修訂 2

292 項自動測試通過。在隔離看板用 Chrome 測試畫筆、連續步驟、跨欄箭頭、六款圖章、復原重做、保存重載及模擬觸控筆和手指分流。權限測試含拒絕學生寫入、撤銷協同教師、隱藏筆跡與舊版號衝突。課程 ZIP 測試包含新舊格式、編號與貼文重新定位。未使用實體 iPad、真人學生或正式教室。另用獨立師生工作階段測試顯示、隱藏及再次顯示，並實際匯出與還原含筆跡和權限的本機 ZIP。另以 WebKit 驗證保存、重載及學生顯示。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.55-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.54 · 文件修訂 2

287 項自動測試通過。新增影音容量、功能開關及課程 ZIP 往返測試。用 Chrome 及合成 MP4、MP3 在隔離看板驗證發文前預覽、發布後播放、快轉、調速、全螢幕與分段讀取，並確認未登入請求遭拒。本機版另以三個各 1 GiB 的測試影片分段上傳，達 3 GiB 後再新增 1 位元組遭拒。完整 ZIP 還原後，逐檔核對 SHA-256 及看板資料相符。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.54-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.53 · 文件修訂 2

283 項自動測試通過。已確認首頁及課程看板均移除更新選項，Windows 啟動程式保留更新功能。以 WebKit 模擬 iPad Mini，從全新瀏覽器掃指定與預設看板，核對畫面、投影、PNG 和 PDF 內的 QR 碼。使用模擬登入，錯誤代碼遭拒，正確加入後重新整理仍在原看板。未使用實體 iPad。解開 Windows 安裝檔，在隔離教室從 v1.0.52 升級測試。原有課程、成員、附件、登入狀態與 HTTPS 憑證均保留。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.53-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.52 · 文件修訂 2

283 項自動測試通過。已檢查啟動程式、內附說明及看板更新入口，保留版本查詢及更新功能。以 WebKit 模擬 iPad Mini，從全新瀏覽器掃指定與預設看板，核對畫面、投影、PNG 和 PDF 內的 QR 碼。使用模擬登入，錯誤代碼遭拒，正確加入後重新整理仍在原看板。未使用實體 iPad。解開 Windows 安裝檔，在隔離教室從 v1.0.51 升級測試。原有課程、成員、附件、登入狀態與 HTTPS 憑證均保留。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.52-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.51 · 文件修訂 2

283 項自動測試通過。以 WebKit 模擬 iPad Mini，從全新瀏覽器掃指定與預設看板，核對畫面、投影、PNG 和 PDF 內的 QR 碼。使用模擬登入，錯誤代碼遭拒，正確加入後重新整理仍在原看板。未使用實體 iPad。解開 Windows 安裝檔，在隔離教室從 v1.0.50 升級測試。原有課程、成員、附件、登入狀態與 HTTPS 憑證均保留。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.51-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.50 · 文件修訂 2

283 項自動測試通過。已驗證標準、寬版、短欄名、單行長標題、改短復原、窄螢幕放大至 150% 的翻頁定位和超長欄名分段捲動。解開 Windows 安裝檔，在隔離教室從 v1.0.49 升級測試。原有課程、成員、附件、登入狀態與 HTTPS 憑證均保留。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.50-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad 本機版 v1.0.49 · 文件修訂 2

282 項自動測試通過。隔離教室以成人帳號完成 Google Drive 授權並讀取備份清單，確認匯入、匯出入口及原擁有者與看板名稱。未還原或覆寫正式課程。 本次未安排真人學生跨裝置測試。

[公開下載和線上更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.49-docs-r1-publication.json)

## 歷次驗收紀錄

# MyPad Windows 本機版 驗收紀錄 · MyPad Windows 本機版 v1.0.48 · 文件修訂 3

## 便利貼多人共貼與分組權限

老師在「功能表 → 功能開關 → 教學活動」開啟「多人共貼便利貼」。新增或打開一篇便利貼白板，確認「這篇開放多人共貼」已勾選。請同組學生各自打開同一篇白板，輸入想法並按「保存便利貼」。

指定組別的欄位只讓該組參與。共用欄位中，教師發的白板可供全班共貼，分組學生發的白板限本人和同組同學。已分組的看板上，未分組學生發的白板只限本人及教師操作。學生只能修改、移動、縮放或刪除自己的便利貼，教師可管理全部。

關閉單篇共貼後，僅教師和仍有投稿權的原作者可貼。關閉看板的「多人共貼便利貼」會套用到所有貼文。兩項預設開啟，仍受便利貼白板總開關、活動時間、欄位與投稿權限限制。

[專案](https://github.com/coollinyoung/mypad-standalone) · [正式版](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.48) · [Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-Standalone-Setup-1.0.48-x64.exe) · [安裝檔校驗](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/SHA256SUMS.txt) · [教師部署包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-IT-Deployment-1.0.48.docs.3.zip) · [部署包校驗](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-IT-Deployment-1.0.48.docs.3.sha256.txt) · [完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-Standalone-Guide-1.0.48.docs.3.zip) · [獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-Standalone-Guide-1.0.48.docs.3.sha256.txt) · [研習網站](https://coollinyoung.github.io/mypad-standalone/installation/) · [藍色簡報](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) · [綠色簡報](https://coollinyoung.github.io/mypad-standalone/installation/forest.html) · [雙配色 HTML 下載](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-Workshop-v1.0.48-docs-r1.zip) · [簡報校驗](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-Workshop-v1.0.48-docs-r1.zip.sha256) · [操作說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/INSTALL.md) · [共貼教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/STICKY-SHARING.md) · [公開驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.48-docs-r1-publication.json)

[本版驗收範圍](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.48.md) · [前一版原文](https://github.com/coollinyoung/mypad-standalone/blob/cb57579a1c2a4abce081e360b4cc3022ba2ec436/docs/VALIDATION.md)

## MyPad 本機版 v1.0.48 教師研習 · 文件修訂 3

[研習首頁](https://coollinyoung.github.io/mypad-standalone/installation/) · [播放霧藍版](https://coollinyoung.github.io/mypad-standalone/installation/blue.html) · [播放墨綠版](https://coollinyoung.github.io/mypad-standalone/installation/forest.html) · [程式下載區](https://coollinyoung.github.io/mypad-standalone/installation/#download) · [Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-Standalone-Setup-1.0.48-x64.exe)

兩色各 51 頁。封面可直接下載本版的 Windows x64 安裝程式。按「開始研習」進入目錄，按「安裝教學」跳到第 4 頁。用新北市教育帳號登入，帶學生加入看板、分組發文，再把課程備份到 Google Drive。

| 教材 | 下載 | 校驗 |
|---|---|---|
| 單檔 HTML | [霧藍版](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/blue.html) · [墨綠版](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/forest.html) | [發布驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.48-docs-r1-publication.json) |
| 雙配色簡報 | [簡報 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-Workshop-v1.0.48-docs-r1.zip) | [SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-Workshop-v1.0.48-docs-r1.zip.sha256) |
| 完整離線部署包 | [離線 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-Standalone-Guide-1.0.48.docs.3.zip) | [SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-Standalone-Guide-1.0.48.docs.3.sha256.txt) |
| 教師部署包 | [教師 ZIP](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-IT-Deployment-1.0.48.docs.3.zip) | [SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.48/MyPad-NTPC-IT-Deployment-1.0.48.docs.3.sha256.txt) |

**投影與分享**　點封面 QR 碼放大，掃描後開啟研習首頁。按「程式下載碼」或簡報工具列的「下載」，可複製安裝檔連結，或放大下載區的 QR 碼並另存 PNG。按 Esc 返回。學生用瀏覽器加入課程，只有教師電腦需要安裝程式。上課用的班級 QR 碼由教師主機另行產生。

**離線使用**　下載任一 HTML 即可播放，圖片與 QR 碼都隨檔保存。完整離線包解壓後開啟 index.html 或 installation/index.html。需要安裝程式時另下載 EXE 或使用含安裝程式的教師部署包。對外下載與帳號登入需要網路。

本次為便利貼共貼與分組權限更新。保留舊附件、原有網址與資料。[公開下載與 QR 碼驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.48-docs-r1-publication.json) 獨立保存於離線包之外。

### 維護與回歸測試

教材來源在 tools/workshop/。課程與版型也在 docs/installation/content.js、deck.js、deck.css。建置請執行 node tools/build-guides.mjs。不要只修改產生的 HTML。

測試兩種配色、單檔離線開啟、窄螢幕按鈕、圖片、複製、下載及 QR 解碼。只更新本版本的教材，不改動登入服務、程式簽章與資料。驗收時依本次獨立紀錄為準，舊驗收數字僅供比對。



## 歷次驗收與版本紀錄

## 四版本最終交付清單與 75 項公開回讀

2026 年 12 月 17 日同步手冊、交付清單與離線文件。免啟用碼版為文件修訂 2，雲端版、本機版及板橋國小版為文件修訂 3。沿用正式程式、網址、資料及安裝檔，舊附件繼續保留。

[分享首頁](https://coollinyoung.github.io/mypad-standalone/delivery/) · [PDF 列印版](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261216.pdf) · [HTML 網頁版](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261216.html) · [TXT 網址清單](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261216.txt) · [ZIP 三檔合集](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261216.zip)

[四版本交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md) · [逐項回讀紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/2026-12-16-delivery-75.json) · [本次文件核對](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.47-docs-r3-handoff.json) · [前次文件核對](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.47-docs-r2-handoff.json)

四版交付清單同步後，75 項公開回讀全部相符，差異 0 項。免啟用碼版 12 項、雲端版 23 項、本機版 20 項、板橋國小版 20 項。按來源分為 GitHub main 檔案 47 項、GitHub Pages 21 項、學生操作說明 4 項、舊版 HTML 入口 3 項。四版共 16 份清單檔案與當時原檔一致。Chrome 與 WebKit 檢查 13 個 HTML 頁面，新增按鈕未見重疊。

這 75 項屬於前次清單同步，與程式發布及本次文件核對分開計算。清單 ZIP 只收錄 PDF、HTML 與 TXT。安裝程式及完整離線部署包請依版本下載並使用同修訂的獨立 SHA-256 校驗檔。

## 本機版文件修訂 3｜四版交接同步

[完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-Standalone-Guide-1.0.47.docs.3.zip) · [獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-Standalone-Guide-1.0.47.docs.3.sha256.txt) · [教師部署包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-NTPC-IT-Deployment-1.0.47.docs.3.zip) · [部署包 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-NTPC-IT-Deployment-1.0.47.docs.3.sha256.txt)

[分組、移除與還原操作](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEST-STUDENTS.md) · [原正式發布驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.47-publication.json) · [文件同步核對](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.47-docs-r3-handoff.json)

按「測試學生」→「測試學生分組」，或開啟「功能表」→「班級與資料」→「學生分組與欄位投稿權限」，選擇正式學生或測試學生。12 位測試學生使用獨立名單，可手動、順序或亂數分組。用「選擇測試學生」依分組名單試用，按「返回授課教師」結束。練習僅留於目前分頁，與正式名冊及作品隔離。

在學生總表按姓名旁的「移除」，核對身分與影響範圍後按「確認移除」。正式學生退出本看板及組別，不能以原班級代碼重加，帳號、作品與其他看板保留。測試學生只從本分頁練習名單移除，無法切換且不參與自動分組。展開「已移除的學生」或「已移除的測試學生」，按「還原」並確認，還原後為未分組，請重新指定組別。

### 原正式發布與文件修訂分開核對

275 項自動測試通過，46 項公開回讀相符，7 個 Release 附件下載、大小及 SHA-256 核對通過。原離線包 267 個檔案。v1.0.46 至 v1.0.47 完成隔離升級。實際 Windows 程式檢查更新、下載、校驗、快取重讀及最新版辨識通過，保留原資料與產品身分。

免啟用碼版 v1.0.9　自動測試 89 項，公開回讀 46 項，Release 附件 5 個。
雲端版 v0.2.99（工具 0.1.31）　自動測試 919 項，公開回讀 52 項，Release 附件 19 個。
本機版 v1.0.47　自動測試 275 項，公開回讀 46 項，Release 附件 7 個。
板橋國小版 v1.0.29　自動測試 279 項，公開回讀 46 項，Release 附件 7 個。

四版原正式發布合計 1,562 項自動測試通過，190 項公開回讀相符，38 個 Release 附件下載及 SHA-256 校驗通過。
這些數字屬於 2026 年 12 月 16 日原正式發布。文件修訂追加的附件與回讀另計，不重複累加。Windows 升級測試使用隔離資料，未在教師現場電腦執行覆蓋安裝。安裝檔未作 Authenticode 簽章，請核對來源及 SHA-256，保留原有更新驗證機制。

保留原網址與資料。海山版等待校方補齊權限，學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

本次僅更新交接文件及相關封裝，保留原標籤、下載網址、安裝檔及更新機制。新 ZIP 請使用同修訂號的獨立校驗檔，追加核對見包外紀錄。


## 測試學生獨立分組與移除、還原學生

按「測試學生」再選「測試學生分組」，或從「功能表」的「班級與資料」開啟「學生分組與欄位投稿權限」。選擇正式或測試名單。12 位測試學生可依序、亂數或手動分組，按「選擇測試學生」即可依組別試用，按「返回授課教師」結束。

在學生總表按姓名旁的「移除」，核對後再確認。移除正式學生會取消此看板資格及組別，保留帳號、作品與其他看板。在「已移除的學生」按「還原」後，請重新指定組別。測試名單的分組、欄位及移除只影響目前分頁。重新整理、清除練習或正式看板更新後再次進入即重設。

用「軟體更新」檢查並下載，下課後按「結束授課並更新」。舊版可用同一 Windows 帳號覆蓋安裝。保留課程、附件、登入設定與 HTTPS 憑證，不要先解除安裝或重設。

[測試學生操作](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEST-STUDENTS.md) · [完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-Standalone-Guide-1.0.47.docs.3.zip) · [校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-Standalone-Guide-1.0.47.docs.3.sha256.txt) · [四版本交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md) · [雙配色簡報](https://coollinyoung.github.io/mypad-standalone/)

## 驗收

已通過看板自動測試 275 項。已解開 Windows 安裝檔，使用隔離資料驗證舊版升級。 本次未執行學生真人跨裝置測試，ilovecoollin 測試維持停止，海山版等待校方補齊權限。Windows 安裝檔未作 Authenticode 簽章，請核對下載來源與 SHA-256。

Windows 安裝檔 SHA-256

1ae1e6636d64f2ae725f9f7f132fae02d49ca5e08a13d3a058c24f781d483689

[發布後公開下載與更新核對](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.47-publication.json)

## MyPad Windows 本機版 v1.0.47

教師用新北教育帳號登入，資料存在授課電腦。資訊組可用派送包統一安裝。 解壓縮後開啟 index.html。雙配色簡報各 50 頁。

- [Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-Standalone-Setup-1.0.47-x64.exe)
- [部署包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-NTPC-IT-Deployment-1.0.47.docs.3.zip)
- [完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-Standalone-Guide-1.0.47.docs.3.zip)
- [獨立 SHA-256 校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-Standalone-Guide-1.0.47.docs.3.sha256.txt)
- [安裝教學](https://coollinyoung.github.io/mypad-standalone/)
- [藍色簡報](https://coollinyoung.github.io/mypad-standalone/installation/blue.html)
- [綠色簡報](https://coollinyoung.github.io/mypad-standalone/installation/forest.html)
- [藍色簡報下載](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-Install-Slides-Blue-1.0.47.zip)
- [綠色簡報下載](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.47/MyPad-Install-Slides-Forest-1.0.47.zip)
- [分組及移除學生教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEST-STUDENTS.md)
- [AI 助教](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-ASSISTANT.md)
- [API 串接](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-ASSISTANT.md#%E6%88%91%E8%A6%81%E8%AE%93%E5%A4%96%E9%83%A8%E5%B7%A5%E5%85%B7%E7%9B%B4%E6%8E%A5%E9%80%81%E7%A8%BF)
- [教師刪除操作](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-DELETION.md)
- [Safari](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SAFARI.md)


- [GitHub](https://github.com/coollinyoung/mypad-standalone)
- [發布後公開下載核對紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.47-publication.json)

保留原網址、帳號、課程、授權、看板、附件、分組及教學資料。禁止清空或重建正式環境，不在版本庫、部署包或輸出中包含金鑰及真實名冊。只修改本專案。海山版等待校方補齊權限，真人學生跨裝置測試略過，ilovecoollin 測試維持停止。

## 先前版本紀錄（沿用當時版本與驗收數據）

## 12 位測試學生與一鍵返回授課教師

開啟看板後按頁首「測試學生」，或從「功能表 → 班級與資料 → 測試學生名單」進入。點選任一位已登入的測試學生，即可體驗學生畫面。

試著發文、留言或投票，再按同一顆「返回授課教師」按鈕。若有分組專屬欄位，可模擬指定組別或未分組，檢查「＋」的顯示位置。12 人在同一分頁共用練習副本，不會混入正式名冊或寫入正式看板。重新整理或按「清除練習內容」可重設，練習附件每個上限 5 MB。

用「軟體更新」檢查並下載，下課後按「結束授課並更新」。舊版可用同一 Windows 帳號覆蓋安裝。保留課程、附件、登入設定與 HTTPS 憑證，不要先解除安裝或重設。

[測試學生操作](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEST-STUDENTS.md) · [完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.46/MyPad-Standalone-Guide-1.0.46.zip) · [校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.46/SHA256SUMS.txt) · [三版本交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md) · [雙配色簡報](https://coollinyoung.github.io/mypad-standalone/)

## 驗收

已通過看板自動測試 271 項。已解開 Windows 安裝檔，使用隔離資料驗證舊版升級。 本次未執行學生真人跨裝置測試，ilovecoollin 測試維持停止，海山版等待校方補齊權限。Windows 安裝檔未作 Authenticode 簽章，請核對下載來源與 SHA-256。

Windows 安裝檔 SHA-256

5e624a73a3bb4ffe51a99f64c3d320fa27377ea660ec443fc734550411459097

[發布後公開下載與更新核對](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.46-publication.json)

## MyPad Windows 本機版 v1.0.46

教師用新北教育帳號登入，資料存在授課電腦。資訊組可用派送包統一安裝。 解壓縮後開啟 index.html。雙配色簡報各 48 頁。

- [Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.46/MyPad-Standalone-Setup-1.0.46-x64.exe)
- [部署包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.46/MyPad-NTPC-IT-Deployment-1.0.46.zip)
- [完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.46/MyPad-Standalone-Guide-1.0.46.zip)
- [獨立 SHA-256 校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.46/SHA256SUMS.txt)
- [安裝教學](https://coollinyoung.github.io/mypad-standalone/)
- [藍色簡報](https://coollinyoung.github.io/mypad-standalone/installation/blue.html)
- [綠色簡報](https://coollinyoung.github.io/mypad-standalone/installation/forest.html)
- [藍色簡報下載](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.46/MyPad-Install-Slides-Blue-1.0.46.zip)
- [綠色簡報下載](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.46/MyPad-Install-Slides-Forest-1.0.46.zip)
- [測試學生教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEST-STUDENTS.md)
- [AI 助教](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-ASSISTANT.md)
- [API 串接](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-ASSISTANT.md#%E6%88%91%E8%A6%81%E8%AE%93%E5%A4%96%E9%83%A8%E5%B7%A5%E5%85%B7%E7%9B%B4%E6%8E%A5%E9%80%81%E7%A8%BF)
- [教師刪除操作](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-DELETION.md)
- [Safari](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SAFARI.md)


- [GitHub](https://github.com/coollinyoung/mypad-standalone)
- [發布後公開下載核對紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.46-publication.json)

保留原網址、帳號、課程、授權、看板、附件、分組及教學資料。禁止清空或重建正式環境，不在版本庫、部署包或輸出中包含金鑰及真實名冊。只修改本專案。海山版等待校方補齊權限，真人學生跨裝置測試略過，ilovecoollin 測試維持停止。

## 先前版本紀錄（沿用當時版本與驗收數據）

文件修訂 2 核對了簡報總頁數和分組教學所在位置。雲端版兩款簡報各 106 頁，第 104 頁示範分組。本機版和板橋國小版兩款簡報各 47 頁，第 46 頁示範分組。程式、安裝檔、更新通道和資料格式不變。文件修訂 2 的公開驗收紀錄見 https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.45-docs-2-publication.json 。

雲端版、本機版與板橋國小版的分組功能共通過 1,434 項自動測試（801、103、263、267 項，含雲端工具）。正式發布後核對 129 項公開網頁與檔案，下載 33 個 Release 附件，大小和 SHA-256 全數相符。舊版可下載新版並核對快取，新版可正確辨識版本。更新測試使用隔離環境，未在授課主機執行覆蓋安裝。保留原網址與資料。海山國小版等待校方補齊權限，學生真人跨裝置測試略過，ilovecoollin 測試維持停止。

## MyPad Windows 本機版 v1.0.45 · 文件修訂 2｜2026-12-16

在「功能表」的「班級與資料」中開啟「學生分組與欄位投稿權限」。等學生登入並加入看板，輸入組數，選「順序分組」或「亂數分組」，按「自動分組」。

36 人分 6 組時，每組 6 人。順序分組依首次加入看板的先後排列。學生總表在姓名旁顯示組別，可手動調整。預設補齊各組專屬欄位。學生只能在自己組和全班共用欄位新增貼文，其他組看不到「＋」。教師仍可在各組投稿。

用「軟體更新」檢查並下載，下課後按「結束授課並更新」。舊版可用同一 Windows 帳號覆蓋安裝。保留課程、附件、登入設定與 HTTPS 憑證，不要先解除安裝或重設。

[三版本最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md) · [安裝與教學](https://coollinyoung.github.io/mypad-standalone/) · [Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.45/MyPad-Standalone-Setup-1.0.45-x64.exe) · [完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.45/MyPad-Standalone-Guide-1.0.45.docs.2.zip) · [SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.45/MyPad-Standalone-Guide-1.0.45.docs.2.sha256.txt) · [本版交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.45.md) · [發布後公開驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.45-publication.json)

[AI 助教與 API 教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-ASSISTANT.md) · [四種格式交付清單](https://coollinyoung.github.io/mypad-standalone/delivery/)

每次修改介面與發布前執行 node --test test/account-layout-ui.test.mjs，並執行完整 npm test。使用 Chrome 實測首頁帳號區、目前帳號、更名視窗與看板工具在 320、375、680、681、820、1440 像素的排版，含長姓名、長信箱及放大字級。可見按鈕間距不足 8 像素、互相重疊或超出邊界時須先修正。新增按鈕時一併擴充檢查。

看板自動測試 263 項通過。分組測試涵蓋首次加入順序、亂數分配、總表標記及跨組投稿限制。

從 Windows 安裝檔解出封裝程式，核對 155 個來源檔案。隔離資料從 v1.0.44 更新至 v1.0.45，未在教師電腦執行安裝或改寫正式資料。

瀏覽器尺寸測試不代表實體 iPad 或 Mac 驗收。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

Windows 安裝程式 SHA-256

249f7bbe93291ac3aced93b04a3b30b11e1d12c5e4a85970acaa593b4dd57ecc

更新清單已簽章。安裝程式未加 Windows Authenticode 簽章。

## 歷史紀錄

## MyPad Windows 本機版 v1.0.44 · 文件修訂 2｜2026-12-15

在「我的看板」或「功能表」→「我的帳號」按「更改顯示名稱」，輸入 1 至 20 個字後儲存，也可恢復原名。

帳號資料與操作按鈕分行排列，按鈕之間保留 14 像素。長姓名及信箱可換行，登入資料、名冊與原有權限不變。「更改顯示名稱」與「登入帳號資訊」上下等寬，分別開啟更名和登入資訊視窗。

用「軟體更新」檢查並下載，下課後按「結束授課並更新」。舊版可用同一 Windows 帳號覆蓋安裝。保留課程、附件、登入設定與 HTTPS 憑證，不要先解除安裝或重設。

[三版本最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md) · [安裝與教學](https://coollinyoung.github.io/mypad-standalone/) · [Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.44/MyPad-Standalone-Setup-1.0.44-x64.exe) · [完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.44/MyPad-Standalone-Guide-1.0.44.zip) · [SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.44/SHA256SUMS.txt) · [本版交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.44.md) · [發布後公開驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.44-publication.json)

[AI 助教與 API 教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-ASSISTANT.md) · [四種格式交付清單](https://coollinyoung.github.io/mypad-standalone/delivery/)

每次修改介面與發布前執行 node --test test/account-layout-ui.test.mjs，並執行完整 npm test。使用 Chrome 實測首頁帳號區、目前帳號、更名視窗與看板工具在 320、375、680、681、820、1440 像素的排版，含長姓名、長信箱及放大字級。可見按鈕間距不足 8 像素、互相重疊或超出邊界時須先修正。新增按鈕時一併擴充檢查。

看板自動測試 258 項通過。使用隔離帳號在 Chrome 與 WebKit 各驗證 6 種寬度，確認按鈕沒有相碰或溢出，涵蓋更名、取消、儲存、重新整理、恢復原名及開啟登入帳號資訊。

從 Windows 安裝檔解出封裝程式，核對 155 個來源檔案。隔離資料從 v1.0.43 更新至 v1.0.44，未在教師電腦執行安裝或改寫正式資料。

瀏覽器尺寸測試不代表實體 iPad 或 Mac 驗收。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

Windows 安裝程式 SHA-256

e9b8f881c5bc9af4ebfa541bad39489dd661c49462e6dd14f6ef0afe527698ca

更新清單已簽章。安裝程式未加 Windows Authenticode 簽章。

## 歷史紀錄

## MyPad Windows 本機版 v1.0.43 · 文件修訂 5｜2026-12-14



### 自訂帳號顯示名稱

[Safari 上課說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SAFARI.md) · [安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Setup-1.0.43-x64.exe) · [完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Guide-1.0.43.docs.5.zip) · [本版交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.43.md) · [三版本最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md) · [公開下載與更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.43-publication.json)

在「我的看板」或「功能表」→「我的帳號」選「更改顯示名稱」，輸入 1 至 20 個字後按「儲存」。選「恢復原名」可改回登入姓名。

名稱跟著登入帳號保存在這個 MyPad 站台。所有看板的新舊貼文、留言和回覆會使用新名稱。登入姓名、教師名冊、作品歸屬與權限維持原樣。

用「軟體更新」檢查並下載，下課後按「結束授課並更新」。舊版可用同一 Windows 帳號覆蓋安裝。保留課程、附件、登入設定與 HTTPS 憑證，不要先解除安裝或重設。

文件修訂 5 收錄文件修訂 4 正式發布後的 221 項公開回讀及 8 個 Release 附件下載驗收結果。原網址、資料、安裝程式、部署包與更新通道均保留，教師無須重新安裝。

[完整離線包（文件修訂 5）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Guide-1.0.43.docs.5.zip) · [獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Guide-1.0.43.docs.5.sha256.txt) · [正式程式發布後驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.43-publication.json) · [文件修訂 5 驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.43-docs-5-publication.json)

### 三版本最終交付清單與離線包

[雲端版清單首頁](https://coollinyoung.github.io/mypad-standalone/delivery/) · [PDF 列印版](https://coollinyoung.github.io/mypad/delivery/MyPad-20261214.pdf) · [HTML 互動版](https://coollinyoung.github.io/mypad/delivery/MyPad-20261214.html) · [TXT 純文字版](https://coollinyoung.github.io/mypad/delivery/MyPad-20261214.txt) · [ZIP 三檔合集](https://coollinyoung.github.io/mypad/delivery/MyPad-20261214.zip)

[雲端版 v0.2.95（Windows 工具 0.1.26） 完整離線包](https://github.com/coollinyoung/mypad/releases/download/v0.2.95/MyPad-Workshop-v0.2.95-docs-r5.zip) · [SHA-256](https://github.com/coollinyoung/mypad/releases/download/v0.2.95/MyPad-Workshop-v0.2.95-docs-r5.zip.sha256) · [程式驗收](https://github.com/coollinyoung/mypad/blob/main/docs/releases/v0.2.95-docs-r1-publication.json) · [文件修訂 5 驗收](https://github.com/coollinyoung/mypad/blob/main/docs/releases/v0.2.95-docs-r5-publication.json)

[本機版清單首頁](https://coollinyoung.github.io/mypad-standalone/delivery/) · [PDF 列印版](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261214.pdf) · [HTML 互動版](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261214.html) · [TXT 純文字版](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261214.txt) · [ZIP 三檔合集](https://coollinyoung.github.io/mypad-standalone/delivery/MyPad-20261214.zip)

[本機版 v1.0.43 完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Guide-1.0.43.docs.5.zip) · [SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Guide-1.0.43.docs.5.sha256.txt) · [程式驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.43-publication.json) · [文件修訂 5 驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.43-docs-5-publication.json)

[板橋國小版清單首頁](https://coollinyoung.github.io/pcps-mypad-standalone/delivery/) · [PDF 列印版](https://coollinyoung.github.io/pcps-mypad-standalone/delivery/MyPad-20261214.pdf) · [HTML 互動版](https://coollinyoung.github.io/pcps-mypad-standalone/delivery/MyPad-20261214.html) · [TXT 純文字版](https://coollinyoung.github.io/pcps-mypad-standalone/delivery/MyPad-20261214.txt) · [ZIP 三檔合集](https://coollinyoung.github.io/pcps-mypad-standalone/delivery/MyPad-20261214.zip)

[板橋國小版 v1.0.25 完整離線包](https://github.com/coollinyoung/pcps-mypad-standalone/releases/download/v1.0.25/MyPad-PCPS-Guide-1.0.25.docs.5.zip) · [SHA-256](https://github.com/coollinyoung/pcps-mypad-standalone/releases/download/v1.0.25/MyPad-PCPS-Guide-1.0.25.docs.5.sha256.txt) · [程式驗收](https://github.com/coollinyoung/pcps-mypad-standalone/blob/main/docs/releases/v1.0.25-publication.json) · [文件修訂 5 驗收](https://github.com/coollinyoung/pcps-mypad-standalone/blob/main/docs/releases/v1.0.25-docs-5-publication.json)

清單 ZIP 只含 PDF、HTML、TXT 三檔。完整離線包請選擇對應版本，解壓縮後開啟 index.html。

### 文件修訂 4 正式發布後驗收

文件修訂 4 在 2026-12-14 共通過 221 項公開回讀，包含 181 項 GitHub 檔案和 40 項 GitHub Pages 網址。三站合計 12 個清單下載已計入 221 項。另有 8 個 Release 附件下載通過大小與 SHA-256 核對。雲端看板及 Windows 工具兩個 Release 各提供同一組 ZIP 和校驗檔，兩個單機版各提供一組。

**雲端版 v0.2.95（工具 0.1.26）**

公開回讀 83 項（GitHub 檔案 63 項、GitHub Pages 20 項），另驗證 4 個 Release 附件。修訂 4 完整離線包共 221 個項目，ZIP 大小 14,226,271 位元組。

[修訂 4 驗收 JSON](https://github.com/coollinyoung/mypad/blob/main/docs/releases/v0.2.95-docs-r4-publication.json) · [完整離線包](https://github.com/coollinyoung/mypad/releases/download/v0.2.95/MyPad-Workshop-v0.2.95-docs-r4.zip) · [校驗檔](https://github.com/coollinyoung/mypad/releases/download/v0.2.95/MyPad-Workshop-v0.2.95-docs-r4.zip.sha256) · [Windows 工具 Release 同版離線包](https://github.com/coollinyoung/mypad/releases/download/cloud-installer-v0.1.26/MyPad-Workshop-v0.2.95-docs-r4.zip) · [工具端校驗檔](https://github.com/coollinyoung/mypad/releases/download/cloud-installer-v0.1.26/MyPad-Workshop-v0.2.95-docs-r4.zip.sha256)

文件提交 `b5e53f1e56c413aa783b99eee02143751f15fdf7`

發布後驗收紀錄提交 `ddad71a8d8ec973919c3ad47082673d399728f98`

修訂 4 完整離線包 SHA-256 `439ef68e30342cea445398fe28d25f2235a4d169da09ea6659825028f3913c80`

**本機版 v1.0.43**

公開回讀 69 項（GitHub 檔案 59 項、GitHub Pages 10 項），另驗證 2 個 Release 附件。修訂 4 完整離線包共 245 個項目，ZIP 大小 7,252,865 位元組。

[修訂 4 驗收 JSON](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.43-docs-4-publication.json) · [完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Guide-1.0.43.docs.4.zip) · [校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Guide-1.0.43.docs.4.sha256.txt)

文件提交 `eaac9b40fa126a28f91fa09e4c1d937906114cb8`

發布後驗收紀錄提交 `92469299a5fc3f2e1d565392997d0319490d92ce`

修訂 4 完整離線包 SHA-256 `33dfa0ad9817e993908ea61ad026598abd8b52621aa8b2f4fc43cbcdf26d2ad2`

**板橋國小版 v1.0.25**

公開回讀 69 項（GitHub 檔案 59 項、GitHub Pages 10 項），另驗證 2 個 Release 附件。修訂 4 完整離線包共 202 個項目，ZIP 大小 7,129,610 位元組。

[修訂 4 驗收 JSON](https://github.com/coollinyoung/pcps-mypad-standalone/blob/main/docs/releases/v1.0.25-docs-4-publication.json) · [完整離線包](https://github.com/coollinyoung/pcps-mypad-standalone/releases/download/v1.0.25/MyPad-PCPS-Guide-1.0.25.docs.4.zip) · [校驗檔](https://github.com/coollinyoung/pcps-mypad-standalone/releases/download/v1.0.25/MyPad-PCPS-Guide-1.0.25.docs.4.sha256.txt)

文件提交 `4a00116c3ddc91e487f745d978cdbfab83c33b57`

發布後驗收紀錄提交 `221e77b4699097f6f5d636fbec53c6cbdfee9add`

修訂 4 完整離線包 SHA-256 `6943eae3cb29a9e7735a9c1709eef553aeccfe68ecc6708bdaeddc48707de7a5`

三份修訂 4 離線包內的驗收紀錄及最終交付清單與各自發布時的 GitHub 檔案相符。三站的 README 與安裝教學首頁均有交付清單連結。同格式檔案的 SHA-256 一致，清單 ZIP 內的 PDF、HTML、TXT 與分開下載的檔案相符。網站在 Chromium 和 WebKit 的 360、414、820、1280 像素寬度下通過顯示、複製及剪貼簿不可用時的替代操作檢查。

修訂 4 比修訂 3 的 216 項多了三份修訂 3 驗收 JSON，以及雲端修訂 4 離線包和校驗檔的兩個網站網址。三包共 668 個項目。雲端 ZIP 的 221 個項目與三站的 221 項公開回讀各自計算。以上僅為文件驗收，原程式測試另列。未在教師電腦重裝，未進行學生真人跨裝置測試。

本次同步前已逐一重新核對修訂 4 的 221 項公開內容與 8 個附件。修訂 5 收錄以上結果及本版修訂 4 驗收 JSON，供離線查閱。修訂 4 的網址和校驗檔繼續保留。比對歷史檔案時，請從該次 documentationCommit 讀取，避免把後續 main 的變動當作舊包錯誤。

每次封裝後才會產生該包的最終 SHA-256 與公開驗收紀錄。請由下列修訂 5 驗收 JSON 讀取 publicReadbackCount、publicAssetDownloads、publicDownloadSha256AndSizeMatch 與 sha256。delivery.threeSitePublicReadbacks 和 delivery.threeSiteReleaseDownloads 為三站合計，只讀一次。請將封裝內容與包外回執一併交接，不需要為了把同一包的最終結果寫回 ZIP 而重複升版。

[雲端版修訂 5 驗收 JSON](https://github.com/coollinyoung/mypad/blob/main/docs/releases/v0.2.95-docs-r5-publication.json) · [本機版修訂 5 驗收 JSON](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.43-docs-5-publication.json) · [板橋國小版修訂 5 驗收 JSON](https://github.com/coollinyoung/pcps-mypad-standalone/blob/main/docs/releases/v1.0.25-docs-5-publication.json)

[本版修訂 4 驗收紀錄（隨包收錄）](releases/v1.0.43-docs-4-publication.json)

### 文件修訂 3 正式發布後驗收

依三份 GitHub 公開驗收紀錄，三版合計通過 216 項公開回讀，包含 178 項 GitHub 檔案及 38 項 GitHub Pages 網址。三站合計 12 個清單下載已包含在 216 項內。另核對 8 個 Release 附件下載，大小與 SHA-256 全部相符。雲端看板與 Windows 工具的兩個 Release 各提供同一組 ZIP 及校驗檔。

**雲端版 v0.2.95（工具 0.1.26）**

公開回讀 80 項（GitHub 檔案 62 項、GitHub Pages 18 項），另驗證 4 個 Release 附件。修訂 3 完整離線包共 220 個項目。

[修訂 3 驗收 JSON](https://github.com/coollinyoung/mypad/blob/main/docs/releases/v0.2.95-docs-r3-publication.json) · [原離線包](https://github.com/coollinyoung/mypad/releases/download/v0.2.95/MyPad-Workshop-v0.2.95-docs-r3.zip) · [原校驗檔](https://github.com/coollinyoung/mypad/releases/download/v0.2.95/MyPad-Workshop-v0.2.95-docs-r3.zip.sha256)

文件提交 `0f235b622fd0160092823fea7f26a2e74ac4b3cc`

發布後驗收紀錄提交 `23bc315a9a0e2720f941896568e86f2915d085b8`

修訂 3 完整離線包 SHA-256 `c6b406b0eeb58b9c3a68378a3a85ad3bbc57347b9b70e9555364efc371d8501c`

**本機版 v1.0.43**

公開回讀 68 項（GitHub 檔案 58 項、GitHub Pages 10 項），另驗證 2 個 Release 附件。修訂 3 完整離線包共 244 個項目。

[修訂 3 驗收 JSON](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.43-docs-3-publication.json) · [原離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Guide-1.0.43.docs.3.zip) · [原校驗檔](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.43/MyPad-Standalone-Guide-1.0.43.docs.3.sha256.txt)

文件提交 `ac9c984bbf81cf9a9f5ca60cb0109d9a6ba378a2`

發布後驗收紀錄提交 `20955514fb3e1b0014248fa20a19eeb3468d9ebc`

修訂 3 完整離線包 SHA-256 `e7ba67a9ca2e2995e2ccd339cfc58b0b778fb0e74c5d6a8f490f6cbc191b9b1e`

**板橋國小版 v1.0.25**

公開回讀 68 項（GitHub 檔案 58 項、GitHub Pages 10 項），另驗證 2 個 Release 附件。修訂 3 完整離線包共 201 個項目。

[修訂 3 驗收 JSON](https://github.com/coollinyoung/pcps-mypad-standalone/blob/main/docs/releases/v1.0.25-docs-3-publication.json) · [原離線包](https://github.com/coollinyoung/pcps-mypad-standalone/releases/download/v1.0.25/MyPad-PCPS-Guide-1.0.25.docs.3.zip) · [原校驗檔](https://github.com/coollinyoung/pcps-mypad-standalone/releases/download/v1.0.25/MyPad-PCPS-Guide-1.0.25.docs.3.sha256.txt)

文件提交 `4f57bdedb25e490cc355b141d3db1a4241992004`

發布後驗收紀錄提交 `907df2058f13e3bccc5d466cac220746179a3483`

修訂 3 完整離線包 SHA-256 `7961b8960f813393352b2c126e4d1316620ad04c945463ed9b99fa3ccbc6e55b`

三份離線包的驗收紀錄和交付清單均與修訂 3 發布時的 GitHub 檔案相符。三站同格式清單的 SHA-256 相同，ZIP 內 PDF、HTML 和 TXT 也與單獨下載的檔案一致。網站已用 Chromium、WebKit 在 360、414、820、1280 像素寬度檢查，包含複製及無法使用剪貼簿時的替代操作。

這些數字屬於文件修訂 3 的公開下載與檔案核對。原程式功能測試另列，未在教師電腦重裝，也未執行學生真人跨裝置測試。

文件修訂 4 已把上述結果與各版自己的修訂 3 驗收 JSON 收進離線包。修訂 3 的 ZIP 和校驗碼繼續有效，只能互相比對。核對修訂 4 時請使用各版修訂 4 的校驗檔與發布後驗收 JSON。

交接時，先讀對應版本的發布後驗收 JSON。引用 publicReadbackCount 及 publicAssetDownloads 時要註明版本與文件修訂，同一批清單下載不要重複加總。每份離線包的最終 SHA-256 與發布後結果在封裝完成後才產生，保存在包外。

[本版修訂 3 驗收紀錄（隨包收錄）](releases/v1.0.43-docs-3-publication.json)

### 原始程式與文件修訂 2 驗收

原始程式發布時，雲端版下載 19 個附件並核對 43 項公開內容，本機版與板橋國小版各下載 7 個附件並核對 37 項公開內容。共 33 個附件及 117 項公開網頁、文件與原始碼。附件大小與 SHA-256 均相符。

本機版文件修訂 2 通過 63 項公開回讀，另核對 2 個 ZIP 或校驗檔下載項目。原離線包有 242 個項目。 [文件修訂 2 回執](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.43-docs-2-publication.json)

本版當時的離線包 SHA-256 為 `f4b2528c6be464a4f7f5d6ffd7f4c36b4f686622cdff4038ba30f9f260c72e21`。

本版後續補登交付清單的提交為 `9fc596362fac91749805b6b03b788d83d78bdf14`，核對 11 個 GitHub 檔案和 7 個網站網址，含 4 個下載。

三版文件修訂 2 共通過 199 項公開回讀，另有 8 個離線包及校驗檔下載項目。之後補登四種格式的清單時，核對了 35 個 GitHub 檔案及 21 個 GitHub Pages 網址，其中包含 12 個清單下載。三站同格式檔案的 SHA-256 一致，合集內三個檔案與單獨下載的檔案相符。

這次同步只更新文件，程式發布驗收採用下方紀錄。依使用者指定範圍處理，未指定時預設只改本版。

### 顯示名稱與身分核對

登入後預設顯示帳號登記的姓名。教師和學生只能變更自己的名稱。拒絕空白、控制字元及不支援的符號，取消不寫入。重新整理或再次登入後，仍使用儲存的名稱。恢復原名只影響本人。

用已驗證的帳號識別碼判斷身分，不能用顯示名稱或 Email 合併帳號。兩名學生使用相同名稱時，仍不得編輯或刪除彼此的作品。只在顯示作者時套用新名稱，不改寫原始課程、會員或歷史作品，也不把整份帳號對照表傳給前端。

桌面版以 SQLite 設定保存各帳號的顯示名稱。重開資料庫及重新連接 Google Drive 後仍須保留自訂名稱。

本機版使用 MyPad Standalone、預設 HTTPS 連接埠 43110 及獨立 Google Drive 用戶端。保留原網址、資料目錄、登入、授權、憑證及全部課程。不得誤開 MyPad Footer Lab 或啟用 .disabled 測試程式。

海山國小版 hsps-mypad-standalone 已保留修正，等待校方補齊 Google Drive 桌面 OAuth 所需權限，完成實際授權與備份還原驗收前暫不正式發布。不得代用其他版本的憑證或修改海山專案。

學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

### 正式發布後公開下載與更新驗收

2026-12-14 程式發布後，文件修訂 2 的 GitHub main 核對基準為 c556813，程式標籤為 v1.0.43。接手時請先檢查有無更新版本，不可降版。後續變更須另外測試並記錄結果。

正式發布時已從 GitHub 公開下載 7 個附件，檔案大小與 SHA-256 全部相符。另核對 37 項公開網頁、文件與原始碼。Release 標籤及發布說明與程式發布提交一致。

隔離環境以 v1.0.42 的正式封裝程式檢查更新至 v1.0.43，完成下載、簽章與雜湊驗證。首次下載與重開後的快取均通過校驗，安裝按鈕可用。新版能辨識已是最新。舊版與新版切換及重啟後，課程、附件、身分及 HTTPS 憑證均保留。

另用兩個同名學生帳號、兩個看板及兩次 SQLite 重開驗證，確認跨看板署名、權限隔離、恢復原名與原始作品紀錄一致。

本次只修訂文件。程式驗收採用 v1.0.43 發布時的測試結果，未在教師正式電腦執行安裝。原始文件修訂 2 的離線包有 241 個項目，驗收紀錄和三版本最終交付清單與當時 GitHub 的內容相符。當時的校驗碼只適用於該舊檔。

文件修訂 5 的公開驗收紀錄與校驗檔另存於包外。離線閱讀時可查閱隨包收錄的[原始發布驗收](releases/v1.0.43-publication.json)。

### 程式建置驗收範圍

已從安裝檔解出封裝程式，比對 155 個來源檔案。隔離環境以測試資料從 v1.0.42 切換至 v1.0.43，沒有在教師電腦執行安裝或改寫正式資料。

看板自動測試 257 項通過。以虛構學生帳號在 Chrome 桌面與 WebKit 窄螢幕驗證首頁及功能表，涵蓋空白攔截、改名、重新整理、取消和恢復原名。桌面版使用隔離的 SQLite 資料。

瀏覽器尺寸測試不代表實體 iPad 或 Mac 驗收。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

Windows 安裝檔 SHA-256

3bda5e2bfca15d0073b42b1011c215e8126e38d40eb5e0f91e49f7cdd202e575

更新清單有簽章。安裝檔未加 Authenticode 簽章。

## 先前發布紀錄

## MyPad Windows 本機版 v1.0.42 · 文件修訂 2｜2026-12-14



### 看板工具的圖示與文字對齊

[Safari 上課說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SAFARI.md) · [安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.42/MyPad-Standalone-Setup-1.0.42-x64.exe) · [完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.42/MyPad-Standalone-Guide-1.0.42.zip) · [本版交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.42.md) · [三版本最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md) · [公開下載與更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.42-publication.json)

開啟「功能表」→「看板工具」。九個選項使用等寬圖示欄，同一欄的圖示和文字起點一致。窄畫面自動排成單欄。

「指定同儕互評」切換為「我的互評與回饋」，或「欄位顯示設定」更新隱藏數量時，圖示仍保留。長文字換行從文字起點接續。按鈕依原權限顯示。

用「軟體更新」檢查並下載，下課後按「結束授課並更新」。舊版可用同一 Windows 帳號覆蓋安裝。保留課程、附件、登入設定與 HTTPS 憑證，不要先解除安裝或重設。

### 驗收範圍

已從安裝檔解出封裝程式，比對 155 個來源檔案。隔離環境以測試資料從 v1.0.41 切換至 v1.0.42，沒有在教師電腦執行安裝或改寫正式資料。

看板自動測試 254 項通過。以 Chromium 與 WebKit 進行 12 組版面檢查，涵蓋 320 至 1440 像素、150% 及 200% 字級。九個按鈕同欄對齊、無溢出，隱藏按鈕不佔位。角色與隱藏欄數變動後仍保留圖示。

瀏覽器尺寸測試不代表實體 iPad 或 Mac 驗收。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

Windows 安裝檔 SHA-256

bd433629c20ff7d60dc635dacb5fa60cb3be821fd3e3bdddb22032d48c290798

更新清單有簽章。安裝檔未加 Authenticode 簽章。

## 先前發布紀錄

## MyPad Windows 本機版 v1.0.41 · 文件修訂 2｜2026-12-14



### iPad 與 MacBook 的 Safari 上課支援

[Safari 上課說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SAFARI.md) · [安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.41/MyPad-Standalone-Setup-1.0.41-x64.exe) · [完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.41/MyPad-Standalone-Guide-1.0.41.zip) · [本版交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.41.md) · [三版本最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md) · [公開下載與更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.41-publication.json)

學生使用 iPad 或 MacBook 的 Safari，免安裝 Windows 程式。老師在 Windows 主機開啟教學空間。學生用 iPad 掃描班級 QR 碼或在 MacBook 開啟校園網址，以 Safari 登入新北市教育帳號。第一次加入時輸入老師的六位數代碼。請資訊組先確認網路可連到主機並核對 HTTPS 憑證。

輸入貼文後點一次「發布」即可送出。若無法預覽鏡頭，可用裝置相機或選取照片。裝置能讀取的 HEIC／HEIF 相片會先轉成 JPG，讀取失敗可重選 JPG 或 PNG。

用「軟體更新」檢查並下載，下課後按「結束授課並更新」。舊版可用同一 Windows 帳號覆蓋安裝。保留課程、附件、登入設定與 HTTPS 憑證，不要先解除安裝或重設。

### 驗收範圍

已從安裝檔解出封裝程式，比對 155 個來源檔案。隔離環境以測試資料從 v1.0.40 切換至 v1.0.41，沒有在教師電腦執行安裝或改寫正式資料。

看板自動測試 253 項通過。WebKit 以直向、橫向、窄畫面及桌面視窗檢查貼文、選圖、留言和回覆。另在隔離 HTTPS 主機驗證模擬新北登入、回到課程、重試和重新整理。

WebKit 測試使用模擬身分。未用實體 iPad 或 MacBook 驗收真人登入、相機和原生 HEIC 解碼。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

Windows 安裝檔 SHA-256

ce16c322f9e0ee2aa910223faf6ea76107cc4e957140859d384c9f8d2574146a

更新清單有簽章。安裝檔未加 Authenticode 簽章。

## 先前發布紀錄

## MyPad Windows 本機版 v1.0.40 · 文件修訂 2｜2026-12-14

### 教師刪除學生貼文、留言與回覆

授課教師與協同教師可按學生貼文上方的垃圾桶，或展開留言，按姓名旁的「刪除留言」或「刪除回覆」。請先核對作者和內容，再按確認視窗中的刪除按鈕。

確認視窗顯示作者與貼文標題或留言摘要。按「取消」保持原狀，只有確認後才刪除。欄位、電子牆、表格、時間軸與地圖都必須提供就地操作。

貼文移到原作者的回收區，只有原作者能還原，附件和討論會保留。刪除單則留言會保留下方的回覆。老師與原留言者可在「已刪留言」還原，仍須符合活動時間設定。

學生只能刪除自己的內容。老師不能代改學生的文字，也不能刪除另一位老師的貼文。學生檢視維持唯讀。

伺服器每次都要核對目前的教師資格、課程權限及內容版本。撤銷協同教師資格後，舊畫面送出的刪除要求也必須拒絕。若學生剛修改內容，請重新整理後再次核對，舊版號不得覆蓋新內容。外部 AI API 不提供刪除權限。

[操作說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-DELETION.md) · [本版交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.40.md) · [三版本交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-ALL.md)

[Windows 安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.40/MyPad-Standalone-Setup-1.0.40-x64.exe) · [完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.40/MyPad-Standalone-Guide-1.0.40.docs.2.zip) · [公開下載驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.40-publication.json)

請在「軟體更新」檢查並下載，下課後再按「結束授課並更新」。不支援線上更新的舊版，請用同一個 Windows 帳號覆蓋安裝，保留課程、附件、登入設定與 HTTPS 憑證。請勿重設或先解除安裝。

### 驗收範圍

本版升級與下載驗收使用隔離環境，未覆蓋教師日用電腦。

252 項自動測試通過。已解開安裝檔，核對 155 個封裝檔案，並以合成帳號從 v1.0.39 升級至 v1.0.40。重新開啟後，原有兩門測試課程、成員、附件內容、登入狀態和 HTTPS 連線均正常。

在欄位、電子牆、表格、時間軸與地圖驗證貼文、留言及回覆的刪除入口、取消與操作結果。

保留原有資料與連線設定。版號、releaseLabel 與更新清單須一致。

已核對 Windows 安裝檔和封裝程式，未在教師日用電腦執行覆蓋安裝。更新清單已簽章，Windows 安裝檔未做 Authenticode 簽章。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

雙配色簡報各 46 頁。第 20 頁為教師刪除操作，第 28、29 頁為 Google Drive 授權與備份，第 45 頁為 AI 助教。 [建置驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.40-validation.json) · [公開下載驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.40-publication.json)

### 正式發布後驗收與文件修訂 2

已公開下載並比對 7 件附件，大小與 SHA-256 均相符。另回讀 22 個網站與原始檔。以隔離環境執行 v1.0.39 封裝程式，確認可更新至 v1.0.40。下載達 100% 且校驗通過，安裝按鈕可用。重開舊版能讀回已下載的檔案，新版顯示已是最新版。教師刪除操作見雙配色簡報第 20 頁。

文件修訂 2 的完整離線包包含 224 個項目。已公開下載並核對 2 件文件附件，另完成 20 項公開回讀。[查看文件修訂 2 驗收紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.40-docs-1-publication.json)。

前版檔案 [MyPad-Standalone-Guide-1.0.40.docs.1.zip](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.40/MyPad-Standalone-Guide-1.0.40.docs.1.zip) 的 SHA-256 為 `fdbe40695bc96c0f99ba4acfa26c327a8dd948833ea6746eb3dec15b660ac206`。請用下方獨立校驗檔核對本次修訂。

文件修訂 2 補齊教師刪除與還原規則、前次公開下載驗收結果。程式、安裝檔及更新通道不變，已更新程式的老師無須重新安裝。

[程式公開驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.40-publication.json) · [完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.40/MyPad-Standalone-Guide-1.0.40.docs.2.zip) · [獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.40/MyPad-Standalone-Guide-1.0.40.docs.2.sha256.txt) · [文件回讀](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.40-docs-2-publication.json)

## 歷史紀錄

以下內容僅適用於各自標示的舊版本。

## MyPad Windows 本機版 v1.0.39 · 文件修訂 2 · 2026-12-14

### 留言網址與縮圖

前一版 v1.0.38 已支援留言網址與縮圖，但管理視窗和更新提示會顯示 1.0.37。本次修正後兩處均顯示 1.0.39。可直接檢查更新或覆蓋安裝，無須解除安裝。

在留言或回覆貼上以 https://、http:// 或 www. 開頭的網址。送出後，點網址或下方的預覽卡即可另開分頁。舊留言重新載入就會套用，無須重新張貼。

展開留言並捲到連結時，系統才讀取公開網頁的封面、圖片或 YouTube 縮圖。同一則留言的相同目的網址只顯示一張卡片，最多顯示 8 張，其餘網址仍能點擊。網站未提供圖片、需要登入或讀取失敗時，保留網址與可用的網站資訊。

[操作方式與隱私說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/COMMENT-LINKS.md)

使用「軟體更新」或直接覆蓋安裝，保留課程、附件、帳號設定與 HTTPS 憑證。請勿解除安裝或選擇重設資料。

[完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.39/MyPad-Standalone-Guide-1.0.39.docs.1.zip) · [最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.39.md) · [公開下載驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.39-publication.json)

### 本版驗收

247 項自動化測試通過，零失敗。核對 154 個封裝檔案，從新版 EXE 解出的程式與建置結果一致。

在隔離資料夾以 v1.0.38 啟動，升級至 v1.0.39 再重新啟動，核對虛構課程、會員、附件位元組、登入工作階段、擁有者與 HTTPS 憑證一致。

使用正式安裝包解出的程式與模擬縮圖，以虛構教師驗證留言、回覆、多網址、中文標點、重複連結、另開分頁、編輯後移除舊網址、重載、放大閱讀及 390 像素窄螢幕。另以預覽服務測試 Wikipedia 首頁與 YouTube，均取得縮圖。未在正式課程張貼測試留言。未執行安裝精靈，EXE 未加 Windows 程式碼簽章，更新清單另有簽章。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

### 正式發布後公開下載驗收（2026-12-14）

7 件正式附件公開下載的大小及 SHA-256 均相符。另核對 10 個 Pages 資源及 31 個 GitHub 原始檔，雙配色簡報各 46 頁。初版完整離線包共 213 個檔案。

已實測 v1.0.38 檢查更新時顯示「可更新至 1.0.39」，下載達 100% 且安裝按鈕可用。重開舊版後快取重新校驗成功，啟動新版後管理視窗顯示 1.0.39 且判定已是最新正式版。

原 v1.0.38 的顯示版號停留在 1.0.37。本版已確認安裝版號、管理視窗與簽章更新清單相符。刻意設定不一致時，簽署程式會停止。請同步調整 package.json 的 version、releaseLabel 與 package-lock.json 的版本欄位。保留 tools/sign-update.mjs 的版號檢查及 test/release-label.test.mjs 回歸測試。

已在隔離課程使用封裝程式測試同則留言內的 Wikipedia 與 YouTube 公開網址，兩張實際縮圖在重新載入後仍能正確顯示。

GitHub 的驗收紀錄、置頂操作、留言連結與最終交付清單共 5 份文件均與離線包相符。

Windows 安裝精靈未在使用者電腦執行。本次不包含學生真人跨裝置、ilovecoollin 或正式課程寫入測試。

正式程式提交 7dd34ffa0828915a22b941f22e3e5db6c4ab22ae，發布後驗收提交 54772aae4b4eb2ca7d6f3509df512e992bf244a8。

前端從 src/web/responses-client.js、src/web/link-preview.js、src/web/link-preview-client.js、src/web/client.js、src/web/styles.css 追查，並核對 src/server/link-preview.mjs 和 src/server/boards.mjs。留言與回覆的回歸測試在 test/comment-links.test.mjs。

原發布的 MyPad-Standalone-Guide-1.0.39.zip 僅供追溯，其 SHA-256 為 9590a30aa61554224fca757e1d5a3408047fccd253130584747d8916a75c46ab。

[程式驗收原始紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.39-publication.json)

### 文件修訂 2

文件修訂 2 同步驗收紀錄、留言網址與縮圖、版號說明及正式發布後的公開下載驗收紀錄。這次只更新文件，保留原網址與資料，無須重新安裝或部署。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

完整離線包解壓後請開啟 index.html。原發布紀錄位於 MyPad-Standalone-Guide/releases/v1.0.39-publication.json。新版 ZIP 請使用同名版本的獨立校驗檔，文件發布後的驗收紀錄另存於 GitHub。

[完整離線說明包（文件修訂 2）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.39/MyPad-Standalone-Guide-1.0.39.docs.1.zip) · [獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.39/MyPad-Standalone-Guide-1.0.39.docs.1.sha256.txt) · [文件下載驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.39-docs-1-publication.json)



以下紀錄僅適用於所列舊版本。

## MyPad Windows 本機版 v1.0.38 · 2026-12-14

### 留言網址與縮圖

在留言或回覆貼上以 https://、http:// 或 www. 開頭的網址。送出後，點網址或下方的預覽卡即可另開分頁。舊留言重新載入就會套用，無須重新張貼。

展開留言並捲到連結時，系統才讀取公開網頁的封面、圖片或 YouTube 縮圖。同一則留言的相同目的網址只顯示一張卡片，最多顯示 8 張，其餘網址仍能點擊。網站未提供圖片、需要登入或讀取失敗時，保留網址與可用的網站資訊。

[操作方式與隱私說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/COMMENT-LINKS.md)

使用「軟體更新」或直接覆蓋安裝，保留課程、附件、帳號設定與 HTTPS 憑證。請勿解除安裝或選擇重設資料。

[完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.38/MyPad-Standalone-Guide-1.0.38.zip) · [最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.38.md) · [公開下載驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.38-publication.json)

### 本版驗收

246 項自動化測試通過，零失敗。核對 154 個封裝檔案，從新版 EXE 解出的程式與建置結果一致。

在隔離資料夾以 v1.0.37 啟動，升級至 v1.0.38 再重新啟動，核對虛構課程、會員、附件位元組、登入工作階段、擁有者與 HTTPS 憑證一致。

使用正式安裝包解出的程式與模擬縮圖，以虛構教師驗證留言、回覆、多網址、中文標點、重複連結、另開分頁、編輯後移除舊網址、重載、放大閱讀及 390 像素窄螢幕。另以預覽服務測試 Wikipedia 首頁與 YouTube，均取得縮圖。未在正式課程張貼測試留言。未執行安裝精靈，EXE 未加 Windows 程式碼簽章，更新清單另有簽章。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

## MyPad Windows 本機版 v1.0.37 · 2026-12-14

有管理權限的老師可按貼文右上角的圖釘置頂，再按一次即可解除。學生可看到置頂標記。

在「欄位」版面拖曳貼文左上角的把手，可調整同一區內的順序或跨欄移動。也能聚焦把手後按上下鍵排序、左右鍵換欄，或在「⋯」選「移動貼文…」。移到另一欄時仍會置頂。若要排進一般貼文，請先解除置頂。

欄位和表格各欄置頂，電子牆將各欄的置頂貼文集中排在前面。時間軸各欄先列出置頂貼文，其餘依建立時間排列。地圖調整清單順序，保留地點座標。置頂不會改變隱藏、排程或審核規則。

使用「軟體更新」或執行本版安裝程式覆蓋更新。保留課程、附件、帳號設定與 HTTPS 憑證。請勿解除安裝或選擇重設資料。

[完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.37/MyPad-Standalone-Guide-1.0.37.zip) · [最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.37.md) · [發布後公開下載驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.37-publication.json)

### 本版驗收

241 項自動化測試通過，零失敗。核對 154 個封裝檔案，從新版 EXE 解出的程式與建置結果一致。

在隔離資料夾以 v1.0.36 啟動，升級至 v1.0.37 再重新啟動，核對虛構課程、會員、附件位元組、登入工作階段、擁有者與 HTTPS 憑證一致。

以安裝檔解出的正式程式和虛構教師測試圖釘切換、多篇置頂排序、跨欄移動、重新載入及 390 像素窄螢幕，均通過。未在正式課程新增測試貼文。未執行 Windows 安裝精靈，EXE 未加 Windows 程式碼簽章，線上更新清單另有簽章。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。

## MyPad Windows 本機版 v1.0.36 · 文件修訂 2｜AI 助教建立欄位與貼文（2026-12-14）

在「設定」→「看板工具」→「AI 助教」選「欄位與貼文」，輸入欄位數、貼文總篇數及教學需求。也可選「只建欄位」或「只寫貼文」。

免金鑰練習可選「匯入」→「欄位與貼文範例」→「預覽貼文」。先改欄名、調整貼文歸屬，再按「確認發布」或「確認建立」。

同名可見欄位會沿用，隱藏欄位受保護。每批最多 20 篇，每個看板合計最多 50 欄。復原時貼文移至回收桶，只封存本批新建且未被修改、沒有其他貼文的欄位。

教師在預覽中改欄名時，貼文歸屬會跟著調整。外部工具可用 `create_posts` 同送 `sections` 與 `posts`，只建空欄時傳入 `posts: []`。預設送審，教師確認後才寫入。單欄操作 `create_section` 限明確授權直接發布的金鑰使用。

[AI 助教操作與 API 串接](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-ASSISTANT.md) · [藍色示範](https://coollinyoung.github.io/mypad-standalone/installation/blue.html#45) · [綠色示範](https://coollinyoung.github.io/mypad-standalone/installation/forest.html#45)

請在下課後從「軟體更新」檢查並下載，確認後執行更新。也可用同一 Windows 帳號覆蓋安裝同一版本系列。保留課程、貼文、附件、登入設定及憑證。請勿解除安裝或選擇重設。

[最終交付清單](FINAL-DELIVERY-v1.0.36.md) · [離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.36/MyPad-Standalone-Guide-1.0.36.docs.1.zip)

### 本版驗收

237 項自動化測試全部通過。AI 助教支援建立空欄、批次建立欄位與貼文及沿用原有欄位。已驗證預覽與欄位分配、同名欄位沿用、隱藏欄位保護、送審與直接發布權限、批次操作與撤回保護。外部模型使用模擬回應。

已解出正式安裝檔並核對 154 個程式檔、更新公鑰與 Drive 設定。隔離資料先以 v1.0.35 開啟，再以 v1.0.36 連續啟動兩次，課程、貼文、名單、附件、登入狀態、擁有者與 HTTPS 憑證皆保留。未在老師的電腦上執行覆蓋安裝。

學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。未使用真人 ChatGPT、Gemini 帳號或付費模型。Windows 安裝檔未加 Authenticode 簽章，線上更新清單另有數位簽章。

安裝檔 MyPad-Standalone-Setup-1.0.36-x64.exe 共 147691963 bytes，SHA-256 為 a84c4608f47a48a450caa6ebc8255333c28e4609fb1723606b25bb8258579aaf。

### 程式正式發布後的公開下載驗收

7 個正式附件均已匿名下載並核對 SHA-256。10 項 GitHub Pages 資源、25 份 GitHub 原文核對一致。初版完整離線包共 197 個檔案。

封裝版以模擬 Gemini 回應建立欄位與貼文，並透過 MCP 送出只建欄位的草稿，經教師確認後重新整理仍保留。隔離環境由 v1.0.35 檢查到 v1.0.36，已驗證更新清單簽章、下載 100% 及安裝檔 SHA-256。狀態進入 ready，按鈕「結束授課並更新」可用。舊版重開會重新驗證快取，新版辨識為最新。驗收到下載就緒，未在教師電腦執行 NSIS 安裝。

原版 [MyPad-Standalone-Guide-1.0.36.zip](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.36/MyPad-Standalone-Guide-1.0.36.zip) 的 SHA-256 為 `a34e896076a2ca1725ba7027a664ca5af26c7ed308d06bf46f1cf5247727a13b`。請用下方獨立校驗碼核對新版文件。

[正式發布驗收原始紀錄](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.36-publication.json)

### 文件修訂 2（2026-12-14）

文件修訂 2 收錄驗收紀錄及程式正式發布後的公開下載驗收紀錄。保留原網址與資料，無須重新安裝或部署。解壓後開啟 index.html。本次文件包的公開下載驗收另存於 GitHub，方便獨立核對 ZIP 的 SHA-256。

[完整離線說明包（文件修訂 2）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.36/MyPad-Standalone-Guide-1.0.36.docs.1.zip) · [獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.36/MyPad-Standalone-Guide-1.0.36.docs.1.sha256.txt) · [文件下載驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.36-docs-1-publication.json)
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.36-validation.json
https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.36-publication.json

## MyPad Windows 本機版 v1.0.35｜Google Drive 桌面授權與 ZIP 備份（2026-12-14）

在 Windows 管理視窗開啟「資料與備份」，按「授權 Google Drive」。完成後核對信箱，可直接匯出或匯入完整備份 ZIP。桌面與「我的看板」共用有效授權。

備份存入「我的雲端硬碟 → MyPad」，依臺灣日期從 MyPad-20261214-1.zip、MyPad-20261214-2.zip 依序新增，每天從 -1 開始。請等大小與 SHA-256 核對完成。

匯入時可從清單選擇，或按「在 Google Drive 選取其他 ZIP」。檢查通過後仍須確認。還原會取代全部看板，原資料另存保留，取消則維持原狀。還原後請重新登入及授權 Drive。

[Google Drive 操作說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/TEACHER-GOOGLE-DRIVE.md) · [霧藍版第 28–29 頁](https://coollinyoung.github.io/mypad-standalone/installation/blue.html#28) · [墨綠版第 28–29 頁](https://coollinyoung.github.io/mypad-standalone/installation/forest.html#28)

授課電腦的管理教師可從「軟體更新」檢查並下載新版，下課後按「結束授課並更新」。更新前會建立並檢查還原點，沿用原網址、登入設定、課程、權限、附件與 HTTPS 憑證。若舊版無法啟動安裝，請完全關閉程式，用原 Windows 帳號覆蓋安裝同一產品。請勿解除安裝或選擇「重設」。

[安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.35/MyPad-Standalone-Setup-1.0.35-x64.exe) · [交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.35.md) · [建置驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.35-validation.json)

[完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.35/MyPad-Standalone-Guide-1.0.35.zip) · [SHA-256 校驗碼](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.35/SHA256SUMS.txt) · [公開下載與更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.35-publication.json)

桌面授權與 ZIP 備份由 src/desktop/panel-drive.js、preload.cjs、main.cjs 及 src/server/desktop-drive.mjs 處理。桌面僅操作本機擁有者的備份，須完成新北教師登入或舊帳號轉換。網頁使用原有工作階段，完整還原須在教師電腦確認。兩個入口共用 teacher-drive.mjs 和 drive-backups.mjs。維持 drive.file 範圍，禁止將完整備份當作一般貼文附件。不同版本只看得到各自獲授權的檔案。

### 本版驗收

230 項自動化測試通過，零失敗。隔離的 Windows 管理視窗通過授權取消與重試、拒絕換帳號後沿用原授權、同日第 1 與第 2 份 ZIP、清單與選取舊檔、取消及確認還原測試。實際建立 ZIP 並還原隔離資料。Google 回應與系統確認對話框採模擬，未以真人 Google 帳號測試本次操作。

核對兩代安裝程式的 SHA-256，並驗證新版封裝內 154 個程式檔、更新公鑰與專用 Drive 設定。用 v1.0.34 開啟隔離資料，再用 v1.0.35 連續啟動兩次，確認桌面授權入口，以及原課程、貼文、名單、附件、登入狀態、擁有者和 HTTPS 憑證均保留。使用安裝包解出的程式，未執行正式電腦覆蓋安裝。

學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。未使用付費模型或真人 ChatGPT、Gemini 帳號測試。Windows 安裝程式未加 Authenticode 簽章，MyPad-Update.json 使用本產品的獨立簽章。

安裝檔 MyPad-Standalone-Setup-1.0.35-x64.exe 共 147686388 bytes，SHA-256 為 9dd276d2f6e2de378bf950eb1f79041eee24b6d049cd41458f5aadeef4fd17cc。

公開驗收涵蓋 7 個附件的匿名下載、檔案大小及 SHA-256，以及 v1.0.34 檢查 v1.0.35、更新清單驗簽、下載至 ready、快取重讀與新版辨識。ready 表示安裝檔已備妥。發布提交與實際結果請核對 GitHub 的 docs/releases/v1.0.35-publication.json。

雙配色 HTML 簡報各 46 頁，已確認桌面與手機寬度、離線瀏覽、導覽與切換配色。離線包收錄建置驗收。發布後的下載紀錄另存於 GitHub，避免把 ZIP 的校驗碼寫回同一個 ZIP。

以下版本、檔案與驗收結果僅適用於各自的發布日期與版次。

## MyPad Windows 本機版 v1.0.34｜功能表圖示對齊（2026-12-13）

在看板右上角點齒輪，「功能與設定」左側的圖示排成一直線，選項文字從同一位置開始。「課程簡報與下載 QR 碼」換行時，圖示仍然對齊。「班級 QR 碼」維持單行。手機可左右滑動上方分類。

[霧藍版第 19 頁](https://coollinyoung.github.io/mypad-standalone/installation/blue.html#19) · [墨綠版第 19 頁](https://coollinyoung.github.io/mypad-standalone/installation/forest.html#19)

授課電腦的管理教師可從「軟體更新」檢查並下載新版，下課後按「結束授課並更新」。更新前會建立並檢查還原點，沿用原網址、登入設定、課程、權限、附件與 HTTPS 憑證。若舊版無法啟動安裝，請完全關閉程式，用原 Windows 帳號覆蓋安裝同一產品。請勿解除安裝或選擇「重設」。

[安裝程式](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.34/MyPad-Standalone-Setup-1.0.34-x64.exe) · [交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.34.md) · [建置驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.34-validation.json)

[完整離線說明包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.34/MyPad-Standalone-Guide-1.0.34.zip) · [SHA-256 校驗碼](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.34/SHA256SUMS.txt) · [公開下載與更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.34-publication.json)

維護 src/web/styles.css 的 .settings-nav 時，所有分類按鈕靠左排列，圖示固定為 1.375rem 且不可壓縮。班級 QR 碼用內框，維持相同的圖示和文字起點。681 像素以上垂直排列，680 像素以下沿用可滑動的橫列。test/ui.test.mjs 量測可見圖示的中心線，並確認 QR 碼文字單行且未裁切。

### 本版驗收

224 項自動化測試通過，零失敗。桌面與手機共 8 組畫面實測中，10 個可見圖示的中心線偏差均為 0 像素。桌面文字起點一致，放大字體到 150% 仍對齊，長標題可換行。

核對 Windows 封裝中的 151 個程式檔案及專用 Drive 設定。先驗證 v1.0.33 安裝檔的 SHA-256，再用解出的舊版程式開啟隔離測試資料，接著用 v1.0.34 連續啟動兩次。課程、貼文、名單、附件內容、登入狀態、擁有者與 HTTPS 憑證均保留。未在教師正式電腦執行安裝或重新登入。

學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。未使用付費模型或真人 ChatGPT、Gemini 帳號測試。Windows 安裝程式未加 Authenticode 簽章，MyPad-Update.json 使用本產品的獨立簽章。

安裝檔 `MyPad-Standalone-Setup-1.0.34-x64.exe` 共 147674631 bytes，SHA-256 為 `7e8edbf00fffcf0d73c95825a73c66756aa0f04a61bf902e8ab5c773e703056e`。

公開驗收涵蓋 7 個附件的匿名下載、檔案大小與 SHA-256，以及 v1.0.33 偵測 v1.0.34、更新清單驗簽、下載至 ready、快取重讀和新版不重複提示。實際結果與發布提交以 GitHub 的驗收紀錄為準。ready 僅表示安裝檔已備妥。

雙配色 HTML 簡報各 46 頁，已確認桌面與手機寬度、離線瀏覽、導覽與切換配色。離線包收錄建置驗收。發布後的下載紀錄另存於 GitHub，避免把 ZIP 的校驗碼寫回同一個 ZIP。

## MyPad Windows 本機版 v1.0.33 · 文件修訂 2｜2026-12-13

**文件修訂 2**　本次只更新交接文件、教學與離線包，無須重新安裝或部署。原網址、登入設定、權限、課程與附件維持不變。

[完整離線說明包（文件修訂 2）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.33/MyPad-Standalone-Guide-1.0.33.docs.1.zip) · [獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.33/MyPad-Standalone-Guide-1.0.33.docs.1.sha256.txt) · [文件下載驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.33-docs-1-publication.json)

[原程式發布驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.33-publication.json)記錄當時的測試和附件。此包收錄原驗收紀錄，本次離線包的公開回讀結果另存於 GitHub，以免將檔案本身的雜湊放回包內。

原發布的 7 個附件均已匿名下載並核對大小及 SHA-256。從 v1.0.32 偵測到 v1.0.33，經 checking → available → downloading → verifying → ready，已驗證簽章、雜湊、快取重讀及最新版不重複提示。ready 代表已備妥，未在正式授課電腦安裝或重新登入。原完整離線包 181 項，資訊組派送包 34 項。

原安裝檔 `MyPad-Standalone-Setup-1.0.33-x64.exe` 共 147674306 bytes，SHA-256 為 `f6e8c8a28222edb8070b203d376b42520d7d9c8cd4f505997c7a29d3c1fd70f1`。更新清單有獨立簽章，Windows EXE 未加 Authenticode 簽章。

本次文件核對不重跑原程式測試。模型回覆採模擬資料，未驗收付費模型或真人 ChatGPT、Gemini 帳號串接。學生真人跨裝置測試維持略過，ilovecoollin 測試維持停止。


開啟「設定」→「看板工具」→「AI 助教」。先選「匯入」→「載入範例」→「預覽貼文」。每批可編輯 1 至 20 篇，調整欄位、顏色、排程、圖釘與連結，再按「確認發布」。

使用 ChatGPT 或 Gemini 網頁可先複製提示詞，再匯入 JSON。直接生成需自備模型 API 金鑰，可能產生費用。請勿輸入學生個資。外部串接預設先送審，看板金鑰限七天，可隨時撤銷，請勿貼入 AI 對話。

[AI 助教與 API 教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/AI-ASSISTANT.md) · [藍色版第 45 頁](https://coollinyoung.github.io/mypad-standalone/installation/blue.html#45) · [綠色版第 45 頁](https://coollinyoung.github.io/mypad-standalone/installation/forest.html#45)

在「看板外觀」的「版面配置」選「地圖」。左側清單依欄位顯示貼文與縮圖。點清單會移到對應圖釘，點圖釘也會選取貼文。手機可從左下角展開清單。未設定地點的貼文集中在下方「未定位」區。

放大看路名、學校與地標。點空白處或拖放彩色圖釘選地點，選名稱會保留原落點。請用公共場所練習，避免分享住家位置。「街道」會連線載入圖資，按「查附近門牌」才會把約略座標送到 Photon。關閉「街道」仍可用內建地圖及自訂名稱。

[地圖貼文教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/MAP.md) · [霧藍版第 44 頁](https://coollinyoung.github.io/mypad-standalone/installation/blue.html#44) · [墨綠版第 44 頁](https://coollinyoung.github.io/mypad-standalone/installation/forest.html#44)

變更設定、發布貼文、留言或按讚時，看板上方不再出現白色長條，貼文位置也不會被往下推。一般結果仍可用螢幕閱讀器聽取。操作失敗或需要手動處理時，請查看左下角的提示。按「×」即可關閉。

[五種版面教學](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/BOARD-LAYOUTS.md) · [簡報示範](https://coollinyoung.github.io/mypad-standalone/installation/blue.html#43)

按右上角齒輪，選「看板外觀」→「版面配置」。點選版面即可預覽，等「已保存」出現，全班就會套用同一種版面。

「欄位」可拖曳整理貼文。「電子牆」把各欄貼文排在一起，卡片會標示欄名。「表格」依欄位分組，每篇貼文一列。「時間軸」依欄位展開，各欄按建立時間從左向右排列。「地圖」依地點呈現貼文，未設定座標的貼文保留在「未定位」區。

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

224 項自動測試通過。以模擬教師在 Chrome 桌面與 390 像素窄螢幕驗證範例匯入、編輯、發布、整批撤回、API 送審、圖釘與排程，以及撤銷金鑰。模型回覆使用模擬資料，未使用付費模型或外部聊天帳號。封裝核對 151 個檔案。隔離啟動兩次後，課程、名單、附件、登入狀態與 HTTPS 憑證均保留。未在授課電腦覆蓋安裝或重做真人登入。

學生真人跨裝置測試依要求略過。ilovecoollin 測試維持停止。

[欄位操作說明](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/SECTION-VISIBILITY.md) · [最終交付清單](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/FINAL-DELIVERY-v1.0.33.md) · [驗收報告](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.33-validation.json)

「看板外觀」開啟時，.function-drawer 的 ::backdrop 須透明，視窗外側不得投影。保留其他設定頁的遮罩、原有關閉操作、背景識別碼及自動儲存。請用開關視窗前後同一區域的像素比對預覽效果。

[正式發布後的下載與更新驗收](https://github.com/coollinyoung/mypad-standalone/blob/main/docs/releases/v1.0.33-publication.json)

程式從 src/web/board-layout.js 產生各版面。版面設定 `boardLayout` 支援五種值，分別是欄位 `columns`、電子牆 `wall`、表格 `table`、時間軸 `timeline` 和地圖 `map`。舊看板未指定時沿用 `columns`。時間軸以各欄內的貼文建立時間排序顯示，缺少時間的貼文排在末尾。保留欄位、附件、排程與學生權限限制，並核對課程複製、ZIP 匯入與舊客戶端保存。

## 先前版本紀錄

以下依當時的版號與驗收範圍保存。現行版本及下載請以上方清單為準。

## v1.0.24 文件修訂 2：正式線上更新與測試殘留處理（2026-12-11）

程式維持 v1.0.24。本台正式本機版已從 v1.0.23 經桌面按鈕完成 GitHub 下載 100%、校驗、安裝 exit 0 及自動重啟至 v1.0.24。3 個看板、6 筆設定與 4 個 HTTPS 檔案一致；附件 0 個，本次沒有實際附件內容可驗收。records 的差異只有清理一筆原已過期的登入請求與更新診斷事件，不能宣稱整個資料庫完全不變。安裝器自動備份 6 檔逐檔 SHA-256 通過。

先前舊版畫面是 AI 遺留的 `MyPad Footer Lab 1.0.24 NTPC` 失敗測試視窗，安裝退出碼 44；該 r2 測試 EXE 與快取安裝器已改名為 .exe.disabled，證據仍保留。新 AI 不得重新啟用它；啟動前必須核對完整執行檔、產品識別、捷徑及資料目錄，不能僅看視窗標題或版本。本台正式入口為 `C:\Program Files\MyPad Standalone\MyPad Standalone.exe`，資料為 `%APPDATA%\MyPad Standalone`。

[完整處理紀錄與避免誤開規則](releases/v1.0.24-formal-update.md)／[驗收摘要](releases/v1.0.24-formal-update.json)／[完整離線包（文件修訂 2）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Guide-1.0.24.docs.1.zip)／[獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.24/MyPad-Standalone-Guide-1.0.24.docs.1.sha256.txt)。

本次只更新文件及指南下載入口，原始 7 項 Release 資產、安裝程式及更新簽章清單不覆寫，文件修訂不需重裝。全機安裝是在已提升權限的環境完成，不能宣稱另驗證了 UAC 同意流程；未重做真人授權。學生真人跨裝置測試仍略過，雲端版及板橋國小版均不改動。

以下為發布時與歷史紀錄；涉及「未在正式教師資料安裝」的舊敘述，只描述當時的隔離驗證，本節為其後新增的正式安裝實測。

## v1.0.24：底列透明（2026-12-11）

本版完整自動測試 177 項通過、0 失敗；正式封裝 132 個來源檔一致，Google 用戶端及更新公鑰維持原設定。底列以建置後樣式與實際標記，在 1920 與 390 寬度、預設／漸層／深色／照片共 8 組隔離畫面通過透明與文字對比檢查。

隔離更新由 v1.0.23 標籤來源升至 v1.0.24：下載 100% → 舊 Electron 真正退出 → 真實 NSIS 安裝（exit 0）→ 自動重新開啟，更新前備份逐檔校驗通過。2 看板、1 附件、有效 session、加密設定與 HTTPS CA 保留，重整請求成功；沒有單獨補跑 runner 或修改安裝範圍檔。使用獨立產品識別、重新封裝的測試安裝器、本機傳輸及測試簽章，並非在正式教師資料上安裝。

正式封裝另外通過兩次啟動、首頁與課程重整、附件及 HTTPS 保存檢查。雙配色各 39 頁，桌面／手機尺寸、離線導覽、全螢幕、重新整理及配色切換通過。學生真人跨裝置登入測試仍略過。

詳細證據：[v1.0.24-validation.json](releases/v1.0.24-validation.json)。學生真人跨裝置登入測試仍略過。本次未重做新北／Google 真人授權、手機憑證信任、第二台實體 Windows、全校派送或 250 人負載；桌面／手機尺寸檢查不代表真人手機驗收。雲端版不改動，ilovecoollin 測試維持停止。

以下保留歷史驗收，不能當作本次新增結果。

## v1.0.23 文件修訂 2：保存指定（2026-12-11）

[完整離線說明包（文件修訂 2）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.23/MyPad-Standalone-Guide-1.0.23.docs.2.zip)／[獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.23/MyPad-Standalone-Guide-1.0.23.docs.2.sha256.txt)。程式版號及安裝程式不變；原始 7 項資產與文件修訂 2 的 2 項資產保留，不覆寫。最新線上／離線交接以本修訂為準。

已將使用者上一則指定的「文件修訂 2」逐字存入  的文字區塊，包含完整必讀網址、首次覆蓋安裝、資料保留、公開下載驗收、證據限制與 11 項簡報刪除要求。原文 SHA-256：`b85e85747b2c8502ac10265b61a168f9ac77d0398f6d97ae13b023ae04a12529`。原文中的修訂 1 與 9 項資產是歷史快照，檔案頂端另註明目前修訂 2 的下載入口，避免混淆。

GitHub main 與離線包以同一份來源打包，README、交付清單、安裝教學首頁及雙配色簡報的完整包連結一併更新。安裝器、程式來源、Google 設定及更新簽章不變；文件修訂不需重裝。受影響舊程式仍須先下載同產品新版 EXE 覆蓋安裝，不先解除安裝、不選重設。更新保留課程、附件、登入設定及 HTTPS 憑證，並先備份。

本次僅核對文件及離線包，不新增或擴張程式／真人驗收結果；既有公開下載證據仍見 [發布後驗收](releases/v1.0.23-postrelease.json)。學生真人跨裝置測試仍略過；雲端版不改動。[文件修訂 2 紀錄](releases/v1.0.23-docs.2.md)。

以下為歷史交接紀錄；舊文件修訂的「最新」與資產數量只代表當時。

## v1.0.23 文件修訂 2：發布後驗收（2026-12-11）

[完整離線說明包（文件修訂 2）](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.23/MyPad-Standalone-Guide-1.0.23.docs.1.zip)／[獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.23/MyPad-Standalone-Guide-1.0.23.docs.1.sha256.txt)。程式版號不變，本次不修改安裝程式、簽章更新清單或原始公開資產。原派送包、雙色獨立簡報 ZIP 與原完整指南保留發布時快照；最新 AI 文件以 GitHub main 及文件修訂 2 完整包為準。

已將上一則對話的原文存入 ，並保留原始 11 項簡報刪除清單。本文中的首次覆蓋安裝指舊程式升級，本次純文件修訂不需重裝。

發布後實際結果：

- 正式發布提交為 8afdd24f7d09a70504b11de6840364f4e2fc5da4，原始 Release 有 7 項資產，發布工具逐項完整下載核對 SHA-256。
- 產品更新器已完成公開安裝檔下載：143920157 bytes、ready、100%，原簽章及 SHA-256 通過；未執行正式教師安裝器。
- 安裝檔 SHA-256：6592b253c1df4377261231f63d929a23644594cdde1fb493dba29c2d8177c6ab。
- GitHub 與原完整包的 操作說明、交接手冊、安裝、線上更新、驗收及交付清單已核對一致；Pages 首頁、安裝教學首頁與簡報來源一致。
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

[本版驗證](releases/v1.0.23-validation.json) · [版本說明](releases/v1.0.23.md) · [交付清單](FINAL-DELIVERY-v1.0.23.md)

以下為歷史紀錄；舊版安裝接續結論以本節更正為準。

## v1.0.22：看板更新入口與安裝接續（2026-12-11）

「我的看板」及課程主功能表新增「軟體更新」。管理教師在授課電腦按「開啟更新並檢查」即可開啟桌面更新頁。下載期間繼續上課，只有本人確認後才安裝；學生、遠端及其他教師不能啟動主機更新。

修正個人安裝的 CurrentUser/current 格式不一致，安裝器固定寫入 current 或 all；接受舊 AllUsers/all 標記。Windows 更新程序必須回報相符 PID，桌面才結束授課服務，啟動失敗則恢復服務。下載停傳逾時、重試、大小、SHA-256、簽章與產品來源限制保持有效。

舊版若回報「無法確認安裝範圍」，請完全關閉 MyPad，下載同產品新版 EXE 覆蓋安裝一次，不先移除、不勾重設；舊程式本身無法只靠新下載檔修正。一般安裝及更新保留課程、附件、登入設定與 HTTPS 憑證，更新前自動備份。只有明確重設或解除安裝才清除本產品內部資料。

完整自動測試 175 項通過、0 失敗；正式封裝 132 個來源檔一致。兩次正式封裝啟動確認課程、附件、登入與 HTTPS 保存；兩色各 39 頁桌機／手機尺寸及離線操作通過。原 v1.0.21 更新器接受新正式清單及原公鑰。

隔離產品從 v1.0.21 下載已簽署的 v1.0.22 測試包、取消安裝仍可授課，再以真實 PowerShell／NSIS 完成升級（exit 0）。備份逐檔 SHA-256 一致；升級與重啟後 2 看板、1 附件、登入設定、有效 session、加密資料及 HTTPS CA 保留，新版首頁與課程更新按鈕可開啟桌面並檢查版本。此測試使用本機傳輸與測試金鑰；先重現舊版 CurrentUser 錯誤，再僅修正隔離安裝的範圍檔。當時實際 runner 另行執行，未驗證父程序退出後的自動交接；原因與完整驗收已在 v1.0.23 節更正。

[本版驗證](releases/v1.0.22-validation.json) · [版本說明](releases/v1.0.22.md) · [交付清單](FINAL-DELIVERY-v1.0.22.md)

學生真人跨裝置登入仍略過。本次未重做新北／Google 真人授權、手機憑證信任、第二台實體 Windows 或全校派送；正式教師資料與雲端版均未改動。 歷史真人教師驗收來源仍是板橋國小版 v1.0.2，不能改寫成本版真人驗收。兩個 Windows 版本各自保存 Google 用戶端、產品識別、資料目錄、HTTPS 埠及更新金鑰。

以下為歷史紀錄，版本及測試數量只代表當時。

## v1.0.21：更新下載進度修正（2026-12-11）

修正下載已校驗後，底部仍停在 98%／99% 的顯示。更新改用獨立狀態與進度列：下載中 → 校驗中 → 完成 100%；延遲的舊進度不會蓋掉完成狀態。下載連線連續 60 秒沒有新資料會停止等待，提供「重試下載」，只有大小與 SHA-256 校驗通過才可安裝。

舊版顯示「下載已校驗」即可在下課後按更新。必要時下載新版覆蓋安裝，不先移除、不勾重設。一般安裝、同版重裝與更新保留課程、附件、登入設定及 HTTPS 憑證；更新前自動備份，備份失敗停止更新，不在上課中強制重啟。只有明確重設或解除安裝才清除本產品內部資料；外部 ZIP／Drive 備份不刪除。

新增獨立更新 IPC，完整狀態由 checking／available／downloading／verifying／ready／error 推送，序號避免舊事件蓋掉新結果；不再借用備份提示列顯示百分比。60 秒無新資料停止等待，30 分鐘下載上限仍保留；重試重新下載並校驗，不接受半成品。簽章、產品、網址、大小與 SHA-256 檢查不放寬。

本次完整自動測試 170 項通過、0 失敗；Windows 安裝包 129 個來源檔核對一致。打包程式於隔離資料完成兩次啟動，課程、附件、登入狀態與 HTTPS 憑證保留；兩色 39 頁簡報桌機／手機尺寸與離線操作通過。修正後下載器另已完整下載並校驗前一公開版本，完成狀態為 100%；此下載驗收沒有執行安裝器。

[本版驗證](releases/v1.0.21-validation.json) · [版本說明](releases/v1.0.21.md) · [交付清單](FINAL-DELIVERY-v1.0.21.md)

真人首次設定、教師登入、Windows HTTPS 信任與首頁重整來源為板橋國小版 v1.0.2；只能作參考，不得改寫成原本機版此次真人驗收。學生真人跨裝置登入測試仍維持略過。本次未重做新北／Google 真人授權、手機信任、第二台實體 Windows、全校派送或 250 人負載；沒有在正式教師資料上執行安裝器、重設或移除。本次同時修正兩個 Windows 版本，但 Google 設定、產品識別、資料目錄、HTTPS 埠與更新金鑰各自獨立。雲端版不改動，ilovecoollin 測試維持停止。

下方是歷史版本與文件修訂紀錄；其中的「本次」只指當時，不代表 v1.0.21 新驗收。

## v1.0.20 文件修訂 2：首次設定說明同步（2026-12-11）

這次為原本機版 v1.0.20「文件修訂 2」，同步首次設定、教師登入、HTTPS 與重新整理的操作說明。真人驗收實際在板橋國小版 v1.0.2 完成，原本機版這次沒有重新執行真人驗收；不得將跨版本參考改寫成本版通過。來源與操作判讀見[首次設定說明與驗收來源](releases/v1.0.20-first-setup-guide.md)、[結構化範圍](releases/v1.0.20-first-setup-reference.json)。

來源確認：板橋國小版正式安裝後由 `ownerReady=false` 完成教師建立；新北官方交接成功，Windows 目前使用者信任與 HTTPS 連線通過，瀏覽器重新整理後同一教師與一個預設看板保留。該正式資料當時沒有附件；不能據此宣稱附件重整驗收。

原本機版應依 `MyPad Standalone`、資料 `%APPDATA%/MyPad Standalone/data` 與 HTTPS 43110 操作；不混用 PCPS 的 43120、Google 設定、更新簽章或資料。僅有 `service-start` 不是登入失敗；新資料目錄不自動帶入隔離測試資料也不是更新清空資料。

本次不改程式或安裝器，新增[文件修訂 2 完整離線包](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.20/MyPad-Standalone-Guide-1.0.20.docs.1.zip)與[獨立 SHA-256](https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.20/MyPad-Standalone-Guide-1.0.20.docs.1.sha256.txt)。原七項 Release 資產維持快照，最新安裝說明與 AI 文件以 GitHub main 及修訂 1 完整包為準。兩色仍各 39 頁，只同步下載入口，先前刪除內容不加回。

學生真人跨裝置仍略過；本次未重做原本機版真人登入／Windows 信任、Drive／ZIP、重啟、更新、NSIS 或其他裝置實測。雲端版不改動，ilovecoollin 測試維持刪除／停止。

## v1.0.20：學生登入首頁修正（2026-12-11）

學生完成新北登入後先進入「我的看板」，從一般課程網址或班級 QR 開始登入也相同。首頁可輸入班級代碼加入課程，或選擇已加入的課程。返回首頁會切換到 /?view=home，重新整理不會回到舊課程。已登入的課程瀏覽、教師指定課程、文字雲與嵌入活動保留原目的地。

本次完整 npm test 共 165 項通過、0 失敗，包含 15 項獨立 Chromium 測試；新北官方回應使用明確測試替身。 本次正式建置與封裝紀錄見 [v1.0.20-validation.json](releases/v1.0.20-validation.json)。所有測試使用獨立資料。學生真人跨裝置維持略過，沒有重新進行真人 Drive 授權或全校派送驗收。



Windows 封裝的 129 個來源檔逐一核對一致；兩次隔離啟動確認學生首頁、課程、貼文、附件、有效 session 與 HTTPS 根憑證保留，Windows safeStorage 加密回讀正常。兩色各 39 頁已在 1440 與 390 像素寬度及離線模式檢查，全部頁面無溢位或缺圖，導覽、放大、QR、重整與切換配色通過。本次沒有重新執行 NSIS 安裝／移除或真人授權。

舊測試結果保留於以下歷史段落，不擴張為本版已完成的新驗收。


## v1.0.19 正式發布驗證：線上更新與慢速下載修正

2026-12-10。**150／150 非瀏覽器測試通過，0 失敗**，更新測試共 13 項。四份 Playwright UI 檔未執行，畫面使用 CUA 核對。

| 檢查 | 結果與範圍 |
| --- | --- |
| 真實 v1.0.17 → v1.0.19 | 重新安裝隔離 v1.0.17，以獨立簽章及串流替身交付真正 v1.0.19 NSIS，實際 PowerShell 等父程序正常結束、安裝並自動開啟管理視窗。CUA 確認 v1.0.19 與原有 2 看板。 |
| 資料與憑證 | 課程、貼文、附件、有效 session、Windows safeStorage 加密設定與 HTTPS 根憑證保留；兩次服務重啟及真正 HTTPS 連線、重複讀取均通過。更新前 COMPLETE.json 與所有備份雜湊一致。 |
| 授課與失敗保護 | 真正執行中的服務使安裝器回傳 43，服務持續回應；junction 備份來源使安裝器回傳 44，原程式、資料庫與外部檔案不變。既有寫入排空、中斷連線及磁碟失敗另由測試驗證。 |
| 重設與移除 | 實際 /MYPADRESET 清除隔離資料，再重建資料並解除安裝，確認資料與程式都消失。正式教師 SQLite 前後 SHA-256 不變。 |
| 下載修正 | v1.0.18 公開下載在慢速連線超過兩分鐘時安全中止；v1.0.19 將大型 EXE 期限改為三十分鐘，小型清單仍為兩分鐘。補上縮時慢速串流成功及串流中斷不可安裝測試，並以修正版成功下載公開 v1.0.18 完整安裝檔，核對正式簽章、大小與 SHA-256，未執行該正式檔。 |
| 封裝與簡報 | 本版 NSIS x64、129 個封裝來源檔一致，未混入資料庫、TLS／更新簽章私鑰，Drive 統一設定不變。兩色各 39 頁；CUA 核對本版更新文字及管理畫面，v1.0.18 的版面／窄螢幕證據保留為歷史。離線包另做同版文件及校驗碼檢查。 |

更新保留資料，只有明確重設與解除安裝才清除。v1.0.17 第一次直接覆蓋安裝 v1.0.19，不先移除、不勾重設。v1.0.18 保留為歷史公開版本，不覆寫原資產。

本次使用合成身分與加密設定，沒有重新執行官方 Google／新北真人授權。學生真人跨裝置仍略過；第二台實體 Windows、全校多使用者更新、手機憑證信任與 250 人負載仍未驗收。沒有在正式教師資料上執行安裝器，未改 OS 信任與雲端版。

[機器可讀紀錄](releases/v1.0.19-validation.json) · [版本說明](releases/v1.0.19.md) · [交付清單](FINAL-DELIVERY-v1.0.19.md) · [更新與復原](ONLINE-UPDATE.md)

## 歷史 v1.0.18 正式發布驗證：線上更新

2026-12-10。**148／148 非瀏覽器測試通過，0 失敗**；新增 11 項更新測試，四份既有 Playwright UI 檔未執行，畫面使用 CUA 核對。

| 檢查 | 結果與範圍 |
| --- | --- |
| v1.0.17 實際升級 | 以不同 appId、產品名及資料路徑安裝真正 v1.0.17，建立合成教師、兩看板、貼文及文字教材，再用 v1.0.18 NSIS 升級；原課程及附件一致。未使用正式教師資料。 |
| 登入與 HTTPS 保留 | 有效 session 可續用；Windows safeStorage 加密設定原樣保留並可解密；原 HTTPS 根指紋一致，以該 CA 驗證真正 HTTPS 連線及重複請求，兩次服務重啟仍通過。合成設定不代表重新完成官方 Google 授權。 |
| 更新器完整流程 | 獨立簽章及傳輸替身交付真正 NSIS 檔，下載校驗、等待正常父程序退出、PowerShell 安裝、重新開啟管理視窗通過。CUA 看見 v1.0.18 與原有兩課程。未使用假結果取代安裝。 |
| 更新前備份 | 在程式替換前建立 COMPLETE.json 與逐檔 SHA-256，備份 SQLite 與升級前雜湊相符；含附件、加密設定與 TLS。未完成備份不得成為復原點。 |
| 授課保護 | 真正開啟的隔離服務阻擋安裝，回傳 43，原服務仍回應。單元測試另驗證既有非同步投稿、瀏覽器中途斷線、拒絕新請求及超時恢復，不會把斷線當成寫入完成。 |
| 失敗保護 | 實際備份來源含 junction 時 NSIS 回傳 44，程式、SQLite 與連結外檔案不變；模擬磁碟寫入失敗停止下載／備份。錯誤簽章、改檔、截斷、異常轉址與舊版本均不得安裝。 |
| 重設與移除 | 明確 /MYPADRESET 清除隔離資料；重建資料再實際解除安裝，確認資料夾與程式消失。正式 MyPad 資料庫前後 SHA-256 一致。 |
| 封裝 | NSIS x64 成功，129 個來源／前端檔案逐檔一致；Drive 統一設定不變，未混入課程、TLS 私鑰或更新簽章私鑰。 |
| 文件與畫面 | 雙配色各 39 頁，37–38 更新／備份、39 下載；CUA 目視新增頁及下載頁，另核對 390×844 的文字與寬度。11 項簡報刪除要求維持。四份 ZIP 同版文件、相對資源、內含 EXE 與校驗碼另做靜態檢查。 |

學生真人跨裝置仍依要求略過。本次沒有重新進行官方新北／Google 真人授權，沒有第二台實體 Windows、全校多使用者更新、手機憑證信任或 250 人實際負載驗收。桌面尺寸模擬不算實體手機；ZIP 靜態核對不算 file:// 斷網瀏覽器實測。正式教師程式、原資料及 OS 信任未更動，雲端倉庫保持原狀。

本版一般安裝／同版重裝／更新保留資料，明確重設與移除才清除；此規則取代下方舊版安裝政策。v1.0.17 第一次用新版 EXE 覆蓋安裝，不先解除安裝、不勾重設。

[機器可讀紀錄](releases/v1.0.18-validation.json) · [版本說明](releases/v1.0.18.md) · [交付清單](FINAL-DELIVERY-v1.0.18.md) · [更新與復原](ONLINE-UPDATE.md)

## 歷史 v1.0.17 正式發布驗證

2026-12-10，在獨立資料副本以真人新北教師登入，沿用正式桌面用戶端完成 Google Drive 授權。新建範例教材產生 4 頁 PPTX／PDF 與 2 份附件，實際上傳至 Drive；瀏覽器與不帶登入憑證下載的 ZIP 均與本機 SHA-256 相符。使用者確認手機掃碼、ZIP 下載、解壓縮、PDF 與文字附件成功；未提供手機系統／瀏覽器。停止分享後，Drive 顯示「僅限我使用」，匿名下載轉到 Google 登入頁，不能取得 ZIP。來源及隔離副本的原有 8 看板、11 附件雜湊皆不變。

- **137／137 非瀏覽器測試通過，0 失敗**，包括簡報 6 項與授權損壞後重新連接回歸；四份 Playwright 測試檔未執行，UI 操作用 CUA。
- 真實分享 ZIP：259,204 bytes；SHA-256：`3f5a1badacd55c5e875636e0c72c5f677897e8dc506f26f5667a42582a6cdb38`。含 PPTX、PDF、2 附件、閱讀說明；無資料庫或登入資料。
- Drive 撤權後保留私人 ZIP；匿名 HTTP 請求跟隨重新導向後為 Google 登入 HTML，不再提供 ZIP。
- 修正舊授權不可解密卻顯示已連接；重新授權可取代不可解密的舊授權。同帳號重授權可撤回原分享，不同官方帳號不能接管。
- 簡報歷史與原教材於服務重啟後保留；資料不寫入正式安裝環境。

本次手機是 Google Drive HTTPS 教材下載，不代表新北學生真人登入或本機 HTTPS 憑證信任驗收。學生真人跨裝置仍依先前要求略過；第二台 Windows、全校派送與 250 人負載未驗收。PowerPoint 原生視窗因最小化且操作工具無法恢復，未完成原生開啟目視；PPTX 結構、可編輯文字、圖片及下載雜湊已校驗。PDF 為點陣文字。

Windows NSIS x64 建置成功，118 個程式／前端檔案與來源逐檔相符，統一 Drive 設定一致；安裝包不含課程資料庫或 TLS 私鑰。兩色第 34–37 頁已用 CUA 目視，第 36–37 頁另以 390×844 核對，沒有水平溢出。這是桌面瀏覽器尺寸模擬；不代表重新目視全部歷史頁。

四份 ZIP 的同版文件、相對資源、包內 EXE 及內外校驗碼均通過靜態核對；不當作 file:// 斷網瀏覽器實測。

安裝包、37 頁雙配色簡報、離線包與派送包的精確校驗見[機器可讀紀錄](releases/v1.0.17-validation.json)。第 34–36 頁為新功能、第 37 頁下載，11 項刪除內容不加回。未執行產品安裝器或改變系統信任，雲端版未改動。

[版本說明](releases/v1.0.17.md) · [最終交付清單](FINAL-DELIVERY-v1.0.17.md) · [功能操作](COURSE-PRESENTATIONS.md)

## 歷史開發階段：v1.0.17-beta.1：課程簡報獨立測試（尚未發布）

2026-12-10。只更動本機版；公開正式版仍為 v1.0.16。使用全新暫存 SQLite 與合成教師／學員，未操作原課程，未執行安裝器或變更 Windows 憑證。測試入口只監聽 `127.0.0.1`。

| 檢查 | 結果與範圍 |
| --- | --- |
| 非瀏覽器回歸 | **136／136 通過，0 失敗**，其中新簡報測試 6 項。最終執行集合排除四份既有 Playwright UI 檔；本節瀏覽器證據採 CUA。 |
| 權限與投影 | 只有擁有者能產生／管理；拒絕其他教師、學生、協同教師及跨看板工作 ID。預設排除學員作品、姓名與留言，未公開貼文不進快照；課程原始資料不變。擁有者更換不會移交舊簡報歷史或本機下載權。 |
| 保存與下載 | 2 MB 分塊、錯誤格式／進度、未完成檔案拒絕；關閉再開 SQLite 仍保留檔案雜湊。真實 HTTP 路由只允許登記檔案，標題 HTML 已跳脫，停止、到期及看板刪除後失效。 |
| 瀏覽器與產出 | CUA 在隔離看板實際產生墨綠 6 頁、霧藍 7 頁。墨綠預設排除學員；霧藍選入學員、作者及留言。中文字長文分頁、圖片、兩個附件、封面與頁碼正常；PDF 使用 Poppler 渲染核對。 |
| 實際下載 | 瀏覽器下載 PPTX／PDF，與伺服器輸出 SHA-256 完全一致。綠色 PPTX 含 6 頁、48 個可編輯文字節點；藍色 7 頁、56 個文字節點。XML 內容有選入作者與留言，沒有合成帳號 Email。PDF 可解析，無 JavaScript。未在 PowerPoint 應用程式開啟驗收。 |
| 重整／服務重啟 | 隔離服務停止再啟動後，原有 3 篇測試貼文、附件及下載紀錄保留。停止舊分享後，CUA 重新整理下載頁顯示已停止／到期。 |
| 版面與功能表 | CUA 確認獨立匯出按鈕、QR 碼及歷史；原班級 QR 碼為選單首項。學生檢視隱藏匯出。下載頁 390×844 可讀，屬桌面瀏覽器尺寸模擬，不是實體手機測試。 |
| Google Drive 替身 | 專用 ZIP 含 PPTX／PDF，不含資料庫；上傳後校驗大小、資料夾、SHA-256。缺 SHA 時讀回校驗，截斷／不一致不分享。只對單一 ZIP 加 anyone/reader；403 失敗不回報分享成功，仍可撤權；DELETE 204 正確處理。全部為模擬 API。 |
| 建置與依賴 | `npm run build` 通過；`npm audit --omit=dev` 為 0 項生產依賴弱點。新增 PptxGenJS／JSZip 授權文件及建置複製，未建置新版 Windows 安裝包。 |

**待驗收：** 真實教師 Drive 課後分享、匿名下載及撤權，PowerPoint 應用程式顯示，實體手機掃碼下載、第二台電腦及 HTTPS 現場信任。學生真人跨裝置依原要求略過。不得用過往登入／備份驗收或此處合成身分替代。

本機開發證據在忽略提交的 `artifacts/presentation-samples/` 與 `artifacts/presentation-nonbrowser-tests-final.log`；檔案是合成教材。公開頁面、原 v1.0.16 安裝包、雙配色安裝教學與離線包未改版。詳見 [操作與限制](COURSE-PRESENTATIONS.md)。

## 歷史：v1.0.16 正式發布驗證

2026-12-10，在獨立 loopback HTTP 服務與全新 SQLite 實測兩位不同的新北教師，第二位使用 Chrome 無痕視窗。兩人均由本人完成新北官方登入，未以合成身分替代。

- **130／130 非瀏覽器測試通過，0 失敗**，其中教師課程轉移測試 10 項；四份 Playwright 測試檔未執行，瀏覽器操作使用 CUA。
- 教師 B 首次登入看不到教師 A 的私有課程，可獨立建立自己的看板。輸入 A 的班級代碼後先取得參與資格；A 授予協同權限後，B 可管理並投稿。撤回協同權限後，B 回到參與者權限，已發表貼文保留。
- A 實際匯出完整課程 ZIP，B 從瀏覽器選檔匯入為自己的新看板，取得新網址與新代碼；不繼承協同管理權，A 不能直接存取 B 的匯入課程。
- 匯入前後 **2 篇貼文、1 則留言、1 次按讚、1 個附件及晴空藍背景**一致；保留原作者。B 實際下載附件，SHA-256 與來源相符，目的端檔案獨立保存。
- 重新整理及實際停止／重新啟動隔離服務後，登入、3 個看板、貼文互動、背景與授權／撤權狀態仍保留。B 首頁為 2 個擁有、0 個協同、1 個參與。
- 同一份真人匯出的 ZIP 另匯入全新 SQLite，核對資料及附件，關閉資料庫再開啟仍相符；目的端原有另一個課程不變。這項是跨資料庫驗證，不是第二台實體電腦登入。
- 修正協同教師名單中，新北擁有者的官方姓名與 Email 顯示；Email 僅供辨識，同 Email 的其他主體不能取得管理權。

原課程未操作，未執行產品安裝器、未修改系統憑證信任。真人瀏覽器驗收為本機 HTTP，不能替代 Windows／手機憑證或真人 HTTPS 驗收。學生真人跨裝置依先前要求略過；第二台實體 Windows 安裝、全校派送及 250 人負載未驗收。背景照片、活動歷程、分組與私密互評的完整範圍由自動測試覆蓋，不宣稱全部逐項真人操作。

| 發布檢查 | 結果與範圍 |
| --- | --- |
| Windows 封裝 | NSIS x64 建置成功，114 個程式／前端檔案與來源逐檔相符，統一 Drive 設定一致，無課程資料庫或 TLS 私鑰。EXE 為 143,284,119 bytes，SHA-256：`0dab25a5059d83cd1c6f2629a7c81211156058889ffabecc4e879986deb14717`。未執行安裝器或封裝 EXE。 |
| 雙配色簡報 | 各 34 頁。CUA 目視兩色第 22 頁格式比較、第 31–33 頁新增功能及第 34 頁下載；霧藍第 33、34 頁另查 390×844 手機排版，沒有水平溢出。未重新逐頁目視全部歷史頁。11 項刪除要求維持。 |
| 離線／派送包 | `tools/verify-release-content.mjs` 核對四份 ZIP 的同版文件、簡報、相對資源、資訊組包內 EXE、內外校驗碼與禁止恢復的內容。屬靜態校驗，不當作 file:// 斷網瀏覽器實測。 |

[機器可讀資料](releases/v1.0.16-validation.json) · [教師課程轉移](TEACHER-COURSE-TRANSFER.md) · [最終交付清單](FINAL-DELIVERY-v1.0.16.md)

**安裝規則不變：** 每次安裝含覆蓋更新會清除本機資料，需先外部備份、安裝後主動匯入。雲端版未改動，ilovecoollin 雲端測試維持停止。

## 歷史：v1.0.15 正式發布驗證

2026-12-10。本次僅修正透明標題背景與文字配色，沿用既有登入、HTTPS、SQLite 與安裝清理規則。下方舊版真人證據保留歷史標示，不當作本版重測。

| 項目 | 本次結果與範圍 |
| --- | --- |
| 回歸 | **120／120 非瀏覽器測試通過，0 失敗**；含 Node HTTPS、Cookie、合成新北驗證、課程與附件保存。沒有執行四份 Playwright 瀏覽器測試檔。 |
| 背景畫面 | CUA 操作獨立 loopback HTTP、臨時 SQLite 與合成教師。深色純色、暮色漸層、山間湖泊照片均透出；照片重整後保留，既有合成貼文仍在；恢復預設並重整後底圖清除、字色還原、陰影消失。不是官方真人登入或 HTTPS 瀏覽器驗收。 |
| Windows 封裝 | NSIS x64 建置成功；來源與 dist 逐檔核對、統一 Drive 設定相同、沒有課程資料庫或 TLS 私鑰。沒有執行安裝器、移除流程或封裝 EXE，沒有修改系統信任。精確檔數、EXE 大小與 SHA-256 見機器可讀紀錄。 |
| 雙配色簡報 | 各 **31 頁**；第 30 頁新增背景、第 31 頁下載。CUA 目視兩色新頁，另查墨綠版 390×844 的新頁與下載頁，沒有水平溢出。未重新逐頁檢查其餘歷史頁面。11 項簡報刪除要求維持。 |
| 離線與派送包 | 使用 tools/verify-release-content.mjs 核對四份 ZIP 的同版檔案、圖片／相對資源、資訊組包 EXE、內外 SHA-256 與禁止恢復的簡報內容。此為靜態校驗，不冒充 file:// 斷網瀏覽器實測。 |
| 影響範圍 | 只建置與隔離驗收，未操作原課程，雲端版未改動。 |

[本版機器可讀驗證與 EXE 雜湊](releases/v1.0.15-validation.json) · [最終交付清單](FINAL-DELIVERY-v1.0.15.md)

**仍待現場驗收：** Windows 原生憑證信任、手機憑證、家中真人 HTTPS、第二台 Windows 安裝、全校派送及 250 人負載。本版未重新執行 Google 真人授權；學生真人跨裝置先前依使用者要求略過。雲端 ilovecoollin 測試維持停止。

**安裝規則未變：** 每次安裝含覆蓋更新會清除資料，需先外部備份，安裝後主動匯入。建置通過不代表已更新使用者電腦。

## 歷史：v1.0.14 正式發布驗證

2026-12-10，依使用者明確要求正式發布。採用 rc.4 的 HTTPS 與帳號按鈕修正，同步 Windows EXE、資訊組派送 ZIP、雙配色簡報、三份離線包、README、安裝指南與。正式發布不表示下列待驗收項目已通過。

| 項目 | 本次結果與範圍 |
| --- | --- |
| 回歸測試 | **120／120 非瀏覽器測試通過**，0 失敗。包含 Node HTTPS、CA／SAN 驗證、拒絕錯主機／未信任 CA、Secure Cookie、合成新北回跳及課程／附件重啟保存。測試紀錄 `artifacts/release-1.0.14-tests.log`（未公開私人 artifacts）。 |
| Windows 建置 | NSIS x64 成功；封裝內 **117 個來源／dist 檔逐檔相符**，無課程資料庫、測試入口或 TLS 金鑰。EXE 143,274,734 bytes，SHA-256：`290804b066da2b9ba33abe82b5b8ffe7f581b45667af1cd9d5b3ee7775dcc42f`。沒有執行安裝器或封裝 EXE；不能列為實機安裝通過。 |
| 雙配色 HTML | 共 **30 頁**；新增教師與學生 HTTPS 憑證操作。CUA 本機靜態網站逐頁檢查兩色，無水平溢出或破圖；目視新頁、封面、下載頁，390×844 手機寬度檢查新增頁與下載頁。未重新加入使用者刪除的 11 項內容。 |
| 交付包 | `tools/verify-release-content.mjs` 校驗四份 ZIP 的內容、相對資源、同版簡報、資訊組包內 EXE 與文件、內外 SHA-256。此為靜態檔案校驗，不是瀏覽器斷網／file:// 驗收。Release 工具在草稿中上傳、逐檔下載校驗後才公開。 |
| 原資料與雲端版 | 本次僅建置與隔離測試，未執行產品安裝器、未操作原課程、未變更系統憑證信任；雲端倉庫／看板未改動。 |

**仍待現場驗收：** Windows 原生憑證同意與信任、手機憑證、家中第二台 Windows 新北真人 HTTPS 登入、全校派送及 250 人實機負載。**學生真人跨裝置依先前要求略過**。舊 Firebase 手機結果及合成提供者不能替代這些項目；先前自動審查阻擋的封裝 EXE 啟動未重試。既有 v1.0.11 Google Drive 真人結果仍屬歷史證據。

[正式版交付清單](FINAL-DELIVERY-v1.0.14.md) · [HTTPS 操作與限制](HTTPS.md) · [版本說明](releases/v1.0.14.md)

## 歷史：v1.0.14-rc.4 HTTPS 與版面驗證

2026-12-10，候選版。120／120 非瀏覽器測試通過（新增 4 項 HTTPS 測試）。實際 Node HTTPS 驗證 CA、主機名、拒絕未信任／錯主機、Secure Cookie、合成新北回跳與教師權限；重啟後完整看板（扣除 serverNow）及附件 bytes 相同。憑證唯一性、私鑰加密、重啟、IP 變更／續期、損毀拒絕、信任需同意及依精確指紋移除亦通過。Windows 信任命令使用替身，未變更 OS 信任。

CUA 實際 Chromium 在獨立 HTTP 版面環境，合成教師首頁：1920×1080 時按鈕高 72／48／48px、間距均 14px；390×844 時三顆均 48px、間距均 14px。已查看兩尺寸畫面，沒有重疊。測試服務已停止。

**未通過項目不得混寫：** 未執行安裝器、未重試被自動審查拒絕的封裝 EXE 啟動、未修改 Windows 憑證庫。Windows 原生信任與手機憑證／HTTPS 真人登入待驗收；學生真人跨裝置仍依要求略過。新截圖顯示教師首頁但未識別版本，不宣稱 rc.3 或 rc.4 家中已通過。不新增自動忽略憑證警告的途徑。

證據：ignored `artifacts/https-rc4-tests.log`、`test/https.test.mjs`、CUA 版面操作紀錄。原課程與雲端版未寫入。完整規格與操作見 [HTTPS.md](HTTPS.md)。

NSIS 封裝建置成功，來源與 dist 逐檔一致，沒有打包資料庫、課程、TLS 金鑰或測試入口。EXE 143,275,080 bytes；SHA-256：`bd6328b44dc1420dc4c5046fc80f8426ab6f26fd0af5405edc87de5369724157`。此為靜態封裝檢查，非實機安裝通過。

## 歷史：v1.0.14-rc.3 登入修正候選版驗證

2026-12-10。家中 rc.2 實際診斷：官方驗證成功，交接存在、看板一致、格式正確，但 proofMatch=false（NTPC-H03），約 272 毫秒即拒絕，ownerReady=false。使用者確認沒有再次點擊、返回或重整。證據足以定位到持有證明比對，但尚未證實原 JS 保存／雜湊哪一環造成差異；不能歸因於逾時、連按或宣稱精確根因已重現。

新版以服務端產生的 HttpOnly Cookie 及每次請求專用 Cookie 綁定取代新入口的前端 verifier。缺失、錯誤或重複 Cookie 仍拒絕；舊 verifier API 不能降級兌換新交接。沒有放寬官方簽章、state、nonce、return_to、教師資格、原生能力碼、看板或一次性交接驗證。

| 項目 | 結果與邊界 |
| --- | --- |
| 非瀏覽器回歸 | **116／116 通過**，相較 rc.2 新增 7 項 Cookie 驗證。包括固定 Cookie 屬性與 TLS Secure 旗標、跨站拒絕、缺 Cookie 不消耗原生能力碼、錯／重複 Cookie、RPC 本文偽造／舊 API 降級、錯看板、重放、同時首次分頁互不覆寫、學生不得建立擁有者及官方驗證失敗拒絕。 |
| 前端儲存遺失 | happy-dom 與實際 HTTP／SQLite：禁止使用 JS id／digest、儲存區拒寫及回跳已遺失時仍以正確 Cookie 完成；導頁後維持按鈕鎖定。 |
| 保存與重啟 | 合成教師首次建立、上傳教材 PNG、投稿、恢復 session；關閉該測試服務再用同一臨時資料庫啟動，教師權限與完整看板一致（扣除即時 serverNow），附件 bytes 相同。備份仍排除診斷。 |
| 實際瀏覽器 | 私網 HTTP、獨立空白 SQLite、CUA 操作 Chromium。假提供者從另一來源 form POST 返回 → 建立教師 → 我的看板 → 投稿 → 重新整理，教師控制項、身分與貼文仍存在；交接 proofMatch=true。只替換測試導頁與官方簽章驗證器，不把測試入口納入產品。 |
| Windows 封裝 | NSIS 建置成功，封裝中的本次來源與 dist 逐檔一致，無課程資料或測試替身。EXE **143,270,370 bytes**，SHA-256 **84fcd0b2c8d6dd8b4c85b2366662c318159f7b9b86550d8693b7ed594ac6884f**。這是封裝靜態核對，沒有執行原產品安裝器。 |
| 未完成的真人驗收 | **rc.3 家中第二台 Windows 待使用者重試**，不能標成已解決。學生真人跨裝置依要求略過；未重跑 Google 真人授權、全校派送或 250 人測試。未重試先前遭自動審查阻擋的封裝程式啟動。 |

證據：本機 ignored `artifacts/login-cookie-tests.txt`、`login-http-browser-harness.mjs`、`login-diagnostic-1.0.14-rc.3/static-validation.json` 及本次 CUA 操作紀錄。4 個既有瀏覽器測試檔未納入 116 項；瀏覽器另以 CUA 驗收。測試服務已停止，原課程與雲端版未寫入。只發布候選 EXE 與校驗碼，正式版、雙配色簡報及離線／資訊組派送包維持 v1.0.13。

## 歷史：v1.0.14-rc.2 診斷測試範圍

2026-12-10。**家中第二台 Windows 的 v1.0.13 真人重試已回報失敗**：從桌面建立開始約 10 秒，交接錯誤，桌面仍是首次建立。確切原因尚未確認，不能宣稱只是逾時或已修好。

- 109 項非瀏覽器自動測試通過，0 失敗；相較 v1.0.13 新增 5 項診斷與 2 項安裝檢查測試。驗證四類服務端失敗、原交接仍只可成功一次、過期拒絕、不洩露憑證／身分、48 筆／24 小時上限、SQLite 重開、診斷寫入失敗仍正確驗證、備份排除診斷，以及桌面按鈕成功／失敗訊息。桌面按鈕使用 happy-dom 與 IPC 替身，不是封裝程式真人操作。
- 本次補做私網 HTTP 的獨立 Chromium 合成登入：跨來源 POST 返回、首次教師建立及教師首頁通過。服務端 recordFound、boardMatch、proofMatch 均為 true。這是本機私網測試位址，不是使用者的家中電腦；官方提供者為合成替身，不能代表真人案例已通過。
- SHA-256 瀏覽器 fallback 與服務端比較 100 組相同；完整打包前端在沒有 subtle 的 happy-dom 情境可產生正確 challenge。僅排除這個測試範圍，不能推論使用者瀏覽器的實際原因。
- v1.0.14-rc.2 增加安全診斷、錯誤分類與安裝失敗提示；未改變資料清理範圍、授課資料、Google Drive 設定或雲端專案。學生真人跨裝置維持略過；未重跑 Google 真人授權、全校派送、250 人測試。
- 本次未在原資料上執行產品安裝器，也未重試先前被自動審查阻擋的封裝程式啟動。診斷 EXE 的家中安裝／真人重試仍待回報。正常正式版教學及離線包保持 v1.0.13，不把診斷版當作正式修正版。

- 安裝錯誤修正：Windows PowerShell 使用 EncodedCommand 與 UTF-8 JSON；回傳固定代碼，不將原始命令與 stderr 顯示給使用者。純 Node 實際程序驗證自身排除、其他程序占用拒絕與關閉後重試通過；中文路徑回傳、未知錯誤收斂通過。NSIS 加入重試／取消提示，仍保留清理前檢查。未在正式資料上操作安裝器互動。
- rc.2 Windows NSIS 建置成功，封裝來源校驗一致、無課程資料。安裝檔 143,268,686 bytes；SHA-256 為 db225da491ec7d34f9283686e087b01eac6471d63a806c9a715c00364ad2e30d。這是靜態封裝校驗，不等於家中安裝器與真人登入已驗收。

本機證據：artifacts/login-diagnostic-rc2-regression-1210.log、probe-insecure-login.mjs、login-http-browser-harness.mjs。這些測試替身只留 ignored artifacts，不得打包進正式服務。操作見 [LOGIN-DIAGNOSTICS.md](LOGIN-DIAGNOSTICS.md)。

## 歷史：v1.0.13 驗證範圍

日期：2026-12-10。只修改本機版；修正一個可重現的多分頁交接問題，未解決後續家中真人回報，詳見上方。

102 項非瀏覽器自動測試通過（新增 5 項登入回歸）。獨立 Chromium 實測兩個分頁開始建立、第一分頁合成驗證返回、教師首頁、投稿及重新整理保存。官方提供者使用測試替身；後續家中第二台 Windows 真人重試已回報失敗，詳見最新診斷紀錄。

| 項目 | 本次結果 |
| --- | --- |
| 舊版重現 | 兩分頁共用 localStorage、第二次建立覆寫 verifier，原分頁 finishLogin 回覆「登入交接已過期或不屬於這個瀏覽器」。修正前回歸測試確實失敗，修正後通過。 |
| 新版回歸 | 分頁／看板隔離、同分頁重建控制器、首次教師建立、儲存封鎖／丟棄、遺失／逾時指引、錯 verifier／錯看板及重放拒絕通過。 |
| 瀏覽器 | 獨立 Chromium、空白 SQLite、合成新北提供者。兩分頁同時開始 → 跨來源 POST 返回 → 教師首頁 → 新增貼文 → 重整，身分、教師控制項及貼文保留，登入按鈕隱藏。 |
| 安全邊界 | 未放寬新北簽章、state、nonce、return_to、verifier、看板或單次使用檢查；沒有新增正式測試入口。 |
| 原資料 | 使用全新臨時資料庫，不執行原產品安裝器；原課程未寫入或清理。安裝器仍依 v1.0.12 政策重設，升級前先外部備份。 |
| 發布包 | Windows NSIS 建置完成；ASAR 與本次來源、離線包與線上簡報來源、派送包及發布檔案 SHA-256 一致；未包含課程資料或測試替身。 |
| 補充查核限制 | 封裝 EXE 的獨立啟動命令被自動審查阻擋（未提供具體理由）；瀏覽器拒絕 file:// 簡報預覽。這兩項不列為通過；本次未重跑安裝／移除流程。 |
| 未驗收 | 家中第二台 Windows 真人重試後續回報失敗；學生真人跨裝置仍依要求略過。本次未重跑 Google 真人授權或全校派送、250 人測試。 |

證據：本機 artifacts/login-handoff-regression-1210.log、login-browser-acceptance-1210.json。4 個既有瀏覽器測試檔未納入 102 項，不和歷史 106 項混算；瀏覽器另由 CUA 操作驗收。詳見[新北登入](NTPC-LOGIN.md)及[安裝重試步驟](INSTALL.md)。

## 歷史：v1.0.12 驗證範圍

日期：2026-12-10。只修改本機版。

**v1.0.12 起，每次安裝（含重裝與覆蓋更新）都會重設 MyPad；解除安裝會刪除本機資料庫、課程、附件、背景、登入／Drive 授權及內部備份。** 一般關閉後重開仍保留資料。要保留課程，請事先匯出到外部 ZIP 或 Google Drive，安裝後再主動匯入；不會自動還原。

| 項目 | 本次結果 |
| --- | --- |
| 程式回歸 | **97／97 非瀏覽器測試通過**；含新增 6 項清理、外部資料保護、路徑拒絕與檔案鎖定測試。未重跑 4 個瀏覽器 UI 測試檔，不與上版 106 項混算。 |
| 個人安裝 | 使用不同 appId、產品名稱及登錄資訊的隔離 NSIS；6 個模擬資料／快取目錄清除，首次原生畫面為 0 個看板、尚未認領。 |
| 重裝與移除 | 同版覆蓋重裝、個人解除安裝，資料庫／附件／背景／登入／內部備份皆刪除。 |
| 管理員全機 | /allusers 安裝與解除安裝通過；只測本機現有設定檔，不代表所有校方派送系統通過。 |
| 失敗處理 | 目錄含 junction 時，實際安裝器結束碼 42；未開始資料清理，外部標記檔保留。修正測試路徑後可再安裝／移除。 |
| 一般關閉 | 正常關閉後資料庫仍存在；清理只由安裝器／移除器觸發。 |
| 原課程安全 | 未執行正式產品安裝器；正式資料庫前後 SHA-256 一致。 |

完整實作、清理範圍與重現方式見 [INSTALL-LIFECYCLE.md](INSTALL-LIFECYCLE.md)。證據保留於本機 artifacts/lifecycle-acceptance-1210.json、lifecycle-regression-1210.log；不公開真實資料。

本次未重新驗證 Google 真人授權或學生登入。**學生真人跨裝置依要求略過**；全校派送、第二台實體 Windows、特殊漫遊設定檔及 250 人負載未驗收。下方為歷史結果，不可視為本版重跑。

## 歷史：v1.0.11 驗證範圍

日期：2026-12-10；[正式版 Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.11)。只更新本機版，雲端版未改動。

| 項目 | 結果 |
| --- | --- |
| 自動測試 | **106／106 通過**，0 失敗、0 跳過；含權限、教學、UI、Google 授權拒絕、帳號切換與完整性。 |
| 正式授權 | 新北教師真人登入；專用 Production 桌面用戶端對不在測試名單的教育 Google 帳號授權成功。 |
| 教材 | 官方 Picker：Google 原生文件轉 1 頁 PDF（27,558 bytes）；一般 32 頁 PDF（8,378,467 bytes）匯入、預覽及重整通過。 |
| Drive 備份 | 兩份 16,957,885 bytes ZIP 存入同一教師 MyPad 資料夾，不覆寫舊檔；下載大小與 SHA-256 一致。 |
| 獨立還原 | **8 看板、7 貼文、11 檔案**逐筆／SHA-256 相同，SQLite 重開通過，records 為空。 |
| 原資料 | 原 8 看板、9 檔案保留；7 個非測試課程完全相同，測試看板僅增加驗收貼文／附件。原安裝資料未覆蓋。 |
| 還原 UI | 合成師生可預覽、翻頁、下載與重整；學生不能使用教師 Drive 功能。不是真人學生驗收。 |
| 打包與教學 | Windows 獨立啟動、safeStorage、ZIP 還原／重啟；雙配色 29 頁、桌機／手機尺寸、三份離線 ZIP 檢查。 |
| 未驗收 | **學生真人跨裝置依要求略過**；全校派送、第二台實體 Windows 靜默安裝、原機覆蓋升級、250 人負載。 |

[完整 Drive 驗收](TEACHER-GOOGLE-DRIVE.md#驗收狀態)。正式版不表示所有校園環境已通過；Google 品牌尚未驗證，Production 與品牌驗證應分開記錄。套件未簽章，校方先小規模試點。

## 歷史：v1.0.10-beta.2

日期：2026-12-09；[Release](https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.10-beta.2)。這是新北教育帳號專用試用版。

| 項目             | 結果                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 自動測試         | 78／78 通過，無失敗或跳過；含權限、教學功能、NTPC 拒絕案例、身分轉換、備份及瀏覽器 UI。                                        |
| 新功能           | 公開網頁縮圖、PDF 首頁、其他文件類型封面、另開分頁、50%～150% 縮放、75% 六欄及拖曳、QR 選單位置與師生權限通過。                |
| Windows 打包程式 | 獨立資料目錄啟動、離線說明、第二次開啟首頁、ZIP 匯出／取消／還原／重啟通過。沒有覆寫原安裝。                                   |
| 原資料           | NTPC 隔離驗收中，3 個原看板、3 篇原貼文及 4 個附件／背景逐列／SHA-256 一致；教師重整、PDF 翻頁、圖片、文字下載及互動紀錄正常。 |
| 教師真人         | beta.1 隔離環境由使用者完成官方新北驗證，沿用既有綁定；beta.2 的新增 UI 使用合成身分，未重做真人驗證。                         |
| 學生真人跨裝置   | 使用者要求略過，不能以自動模擬或舊 Firebase 手機結果視為通過。                                                                 |
| 部署規模         | 尚未完成學校派送系統、第二台實體 Windows 靜默安裝、原機覆蓋升級及 250 人負載驗收。                                             |

[新北完整驗收紀錄](NTPC-ONLY-VALIDATION.md) · [預覽、縮放與 QR 詳細驗證](POST-PREVIEWS-ZOOM-QR.md) · [版本說明](releases/v1.0.10-beta.2.md)。

本次指南使用隔離測試畫面；帳號為合成資料，IP／路徑為教學範例。官方登入必須由本人操作。各校先以真實師生完成小規模驗收，再擴大使用。舊版 Google／Firebase 紀錄僅供歷史參考，不代表本版已驗證相同登入路徑。
