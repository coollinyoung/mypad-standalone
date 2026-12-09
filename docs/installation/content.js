/* 純本機的教學內容；不讀取帳號、金鑰或看板資料。兩套樣式共用此檔。 */
const RELEASE =
  "https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.10-beta.2";
const DOWNLOAD =
  "https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.10-beta.2/";
const GUIDE = "https://coollinyoung.github.io/mypad-standalone/installation/";

const REPO = "https://github.com/coollinyoung/mypad-standalone";
const external = (href, text, cls = "") =>
  `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const steps = (items) =>
  `<ol class="steps">${items.map(([title, text]) => `<li><div><b>${title}</b><p>${text}</p></div></li>`).join("")}</ol>`;
const note = (text) => `<div class="note">${text}</div>`;
const shot = (file, caption, pins = [], crop = "") =>
  `<figure class="screen-figure"><button class="screen" data-image="${file}" aria-label="放大操作畫面：${caption}"><img src="assets/${file}" alt="${caption}">${pins.map(([x, y, n]) => `<span class="pin" style="--x:${x}%;--y:${y}%" aria-hidden="true">${n}</span>`).join("")}</button><figcaption>${caption} · 點圖可放大，Esc 返回</figcaption></figure>`;
const split = (left, right, cls = "") =>
  `<div class="split ${cls}"><div>${left}</div>${right}</div>`;
const section = (chapter, title, lead, body, extra = {}) => ({
  chapter,
  title,
  lead,
  body,
  ...extra,
});
const qr = `<div class="qr-block"><button class="qr-button" data-qr aria-label="放大安裝教學 QR 碼"><img src="assets/guide-qr.svg" alt="安裝簡報公開網址 QR 碼"></button><p>掃碼帶走這份教學<br>兩種配色・線上觀看・離線下載<br><b>點擊 QR 碼可放大投影</b></p></div>`;
const SLIDES = [
  section(
    "開始",
    "讓每個想法，<br><em>在課堂相遇。</em>",
    "",
    split(
      `<p class="eyebrow">MyPad Standalone / Windows 11</p><h1>讓每個想法，<br><em>在課堂相遇。</em></h1><p class="intro">從安裝到第一堂共學課。<br>新北教育帳號，教師免填設定。</p>${qr}<span class="edition">v1.0.10-beta.2 教師試用版　／　2026.12.09</span>`,
      `<div class="cover-art" aria-label="共學牆版型示意"><p class="label">MY TEACHING SPACE</p><div class="mini-title">今天，我們一起探索。</div><div class="mini-board"><div class="mini-column">觀察與提問<div class="mini-post">一個問題，<br>打開新的世界。<small>留下你的第一個想法</small></div></div><div class="mini-column">我們的發現<div class="mini-post">讓不同觀點<br>彼此連結。<small>傾聽・回應・一起學習</small></div></div></div><div class="stamp">Windows 電腦安裝<br>學生用瀏覽器加入</div></div>`,
    ),
    { cover: true },
  ),

  section(
    "開始",
    "四個階段，走進共學課堂",
    "教師免填應用程式設定；官方登入仍由本人完成",
    split(
      steps([
        ["安裝桌面程式", "下載 → 安裝 → 點桌面捷徑"],
        ["用新北帳號建立空間", "首次教師認領；舊帳號另走核對轉換"],
        ["邀請學生、開始教學", "選課 → 分享 QR 與代碼 → 投稿互動"],
        ["備份、換機與派送", "完整 ZIP 帶走資料，資訊組統一安裝"],
      ]),
      '<div class="diagram"><p class="label">課前準備</p><ul class="checklist"><li>Windows 11 x64 教師電腦</li><li>可登入的新北教育帳號</li><li>可互連的校園網路／Wi-Fi</li><li>一台學生測試裝置</li></ul>' +
        note("不用 Firebase、OAuth JSON、自有網域或 GitHub 帳號。") +
        "</div>",
    ),
  ),
  section(
    "開始",
    "資料在教師電腦，學生用瀏覽器加入",
    "教師電腦保持喚醒並開啟 MyPad，官方登入需要網際網路",
    '<div class="flow"><div class="node"><span class="symbol">▣</span><b>教師電腦</b><p>MyPad + SQLite<br>課程、附件與背景</p></div><span class="arrow">⇄</span><div class="node"><span class="symbol">⌘</span><b>校園網路</b><p>預設 TCP 43110<br>同網路裝置可互連</p></div><span class="arrow">⇄</span><div class="node"><span class="symbol">▤</span><b>學生瀏覽器</b><p>自己的新北帳號<br>加入課程及互動</p></div></div>' +
      note(
        "GitHub 僅供下載與教學，登入不經作者網站。預設 HTTP 不加密，請限受信任授課網路，勿直接開放公網。",
      ),
  ),
  section(
    "安裝",
    "01　下載同一版本的安裝程式",
    "v1.0.10-beta.2 新北專用試用版，不需自行建置",
    split(
      steps([
        ["開啟 Release", "下載 Windows x64 EXE 與 SHA256SUMS.txt。"],
        [
          "核對版本與校驗碼",
          "檔名含 1.0.10-beta.2；資訊組可協助核對 SHA-256。",
        ],
        ["執行安裝", "依安裝畫面完成；已含 Node.js、SQLite 與 PDF 閱讀器。"],
      ]),
      '<div class="diagram"><p class="label">官方下載</p><h3>先安裝，再開啟教學空間</h3><div class="actions">' +
        external(RELEASE, "開啟 Release ↗", "button") +
        "</div>" +
        note(
          "安裝檔尚未簽章，請依校方軟體信任政策處理，不需關閉 Windows 防護。",
        ) +
        "</div>",
    ),
  ),
  section(
    "安裝",
    "02　點桌面捷徑，開啟 MyPad",
    "安裝結束不自動啟動，請由教師自己的 Windows 帳號開啟",
    split(
      steps([
        ["點桌面捷徑", "開啟「MyPad 一鍵開啟看板」。"],
        ["首次進入管理畫面", "看到「使用新北帳號建立教學空間」。"],
        ["日後一鍵使用", "已有空間時開啟「我的看板」，選擇要授課的課程。"],
      ]),
      shot("desktop-ntpc-only.png", "v1.0.10-beta.2 實際管理介面；位址為範例", [
        [46, 36, 1],
      ]),
    ),
  ),
  section(
    "安裝",
    "03　以新北教師帳號建立空間",
    "只在新北官方 HTTPS 頁面輸入帳號與密碼",
    split(
      steps([
        ["從桌面程式開始", "按「使用新北帳號建立教學空間」。"],
        [
          "本人完成官方驗證",
          "核對 openid.ntpc.edu.tw，登入教師帳號並審閱授權。",
        ],
        ["返回 MyPad", "取得官方教師資格後建立空間；選擇或新增課程。"],
      ]),
      shot("desktop-ntpc-only.png", "按鈕 1 開啟官方驗證；不代填登入資料", [
        [46, 36, 1],
      ]),
    ),
  ),
  section(
    "安裝",
    "舊課程升級，先備份再轉換",
    "已綁定新北直接沿用；未綁定的舊帳號由本機管理員核對",
    split(
      steps([
        ["升級前先匯出 ZIP", "結束 MyPad，沿用原 Windows 帳號及安裝位置。"],
        [
          "在「舊帳號轉換」選取原身分",
          "用 10 分鐘單次連結，由本人完成新北官方驗證。",
        ],
        [
          "回到管理程式核對",
          "確認是本人後按「核對並轉換」；程式先備份，再保存對應。",
        ],
      ]),
      '<div class="diagram"><p class="label">原課程與作者保留</p><ul class="checklist"><li>不重編歷史作者 ID</li><li>不憑同名或 Email 自動合併</li><li>取消不變更身分對應</li></ul>' +
        note(
          "此流程不重新驗證舊 Google 帳號，管理員需核實本人。新版不提供 Google／Firebase 登入。",
        ) +
        "</div>",
    ),
  ),
  section(
    "資訊組",
    "資訊組派送，教師不用填設定",
    "先在一台校內電腦驗收，再擴大部署",
    split(
      steps([
        [
          "下載資訊組派送 ZIP",
          "同版 EXE、Deploy-MyPad.ps1、文件及內部校驗碼一次取得。",
        ],
        ["安排維護時段", "先備份、結束 MyPad；腳本在程式使用中會拒絕派送。"],
        ["管理員執行安裝", "使用 /S /allusers；安裝結束不以 SYSTEM 自動啟動。"],
      ]),
      '<div class="diagram"><p class="label">派送前要知道</p><p>不同 Windows 使用者有自己的資料；相同帳號共用教學空間。</p><p>派送程式，不派送教師資料庫、登入狀態或備份。</p><div class="actions">' +
        external(
          DOWNLOAD + "MyPad-NTPC-IT-Deployment-1.0.10-beta.2.zip",
          "下載派送包 ↓",
          "button",
        ) +
        "</div></div>",
    ),
  ),
  section(
    "連線",
    "讓學生連到正確的教師電腦",
    "網卡、防火牆與 Wi-Fi 隔離由資訊組協助確認",
    split(
      steps([
        ["選擇授課網路", "使用與學生相同、可互連的校園網路／Wi-Fi。"],
        [
          "分享管理頁顯示的位址",
          "使用實際 IP 與連接埠；不能把 localhost 給另一台裝置。",
        ],
        [
          "從另一台裝置開啟",
          "無法連線時先檢查 TCP 43110、VLAN 及 Wi-Fi 裝置隔離。",
        ],
      ]),
      '<div class="diagram"><p class="label">網址範例</p><h3>http://192.168.10.20:43110/</h3><p>這是說明用位址，請以您電腦畫面顯示的網址為準。</p>' +
        note("IP 改變後重新分享網址和 QR，課程資料不會因此消失。") +
        "</div>",
    ),
  ),
  section(
    "教學",
    "我的看板，依課程選擇教學空間",
    "師生登入主入口後，列出自己可進入的課程",
    split(
      steps([
        ["選擇課程卡片", "在「我的看板」搜尋並進入指定課程。"],
        [
          "準備不同主題",
          "教師按「空白看板」，或複製／匯入課程包建立另一個看板。",
        ],
        ["確認課程後再分享", "不同看板有自己的加入資格及班級代碼。"],
      ]),
      shot(
        "board-previews-75.png",
        "合成帳號與獨立示範課程；右上可返回我的看板",
        [
          [69, 4, 1],
          [80, 4, 2],
        ],
      ),
    ),
  ),
  section(
    "教學",
    "班級 QR 碼，移到主功能表第一項",
    "教師點齒輪 →「班級 QR 碼」，就能投影與下載",
    split(
      steps([
        ["打開齒輪主功能表", "選第一項「班級 QR 碼」。"],
        ["投影或分享", "全螢幕投影、下載圖片／PDF，將班級代碼交給學生。"],
        ["提醒學生登入加入", "QR 只開啟課程，仍需自己的帳號與首次加入代碼。"],
      ]),
      shot("board-qr.png", "隔離課程示例 QR；請勿掃此圖加入正式課程", [
        [53, 25, 1],
        [53, 36, 2],
        [54, 81, 3],
      ]),
    ),
  ),
  section(
    "教學",
    "貼上網址，讓教材有辨識度",
    "既有貼文也會產生預覽，不必重新編輯",
    split(
      steps([
        ["貼入公開連結", "在貼文內文或「加入連結」貼上網址，保存貼文。"],
        ["自動載入封面卡", "網站有公開提供封面時，顯示圖片、標題及摘要。"],
        ["點卡片前往網站", "連結在另一分頁開啟，原課程保留。"],
      ]),
      shot(
        "board-previews-100.png",
        "真實公開 Arcade 網頁預覽；課程帳號為合成資料",
        [[11, 43, 1]],
      ),
    ),
  ),
  section(
    "教學",
    "文件也有封面，閱讀更直接",
    "PDF 顯示第一頁；其他文件顯示類型與檔名",
    split(
      steps([
        ["將附件上傳到貼文", "PDF、Word、Excel、PowerPoint 等沿用原附件流程。"],
        [
          "確認文件卡片",
          "不超過 20 MB 的 PDF 產生首頁縮圖；其他文件為類型封面。",
        ],
        ["點開閱讀或下載", "PDF 繼續支援放大、翻頁與縮放；原始檔案不被改寫。"],
      ]),
      shot("board-previews-100.png", "PDF 第一頁實際縮圖，不上傳第三方轉檔", [
        [31, 43, 1],
      ]),
    ),
  ),
  section(
    "教學",
    "右下角滑桿，決定一眼看見多少欄",
    "50%～150%，每格 5%；點百分比恢復 100%",
    split(
      steps([
        ["拖曳右下角滑桿", "向左縮小、向右放大，也可按減號／加號。"],
        ["選適合教室的比例", "1920×1080 的驗證畫面，75% 可完整容納六欄。"],
        ["重新整理仍保留", "同一分頁、同一看板記住比例；不影響其他師生。"],
      ]),
      shot("board-previews-75.png", "75% 六欄；PDF 與選單不跟著縮小", [
        [90, 97, 1],
        [97, 97, 2],
      ]),
    ),
  ),
  section(
    "教學",
    "學生第一次加入，完成三個動作",
    "學生不必安裝 MyPad，使用自己的新北教育帳號",
    split(
      steps([
        ["開啟教師分享的課程", "掃正式 QR 或點連結，確認看板名稱。"],
        ["按新北教育帳號登入", "本人完成官方驗證，再回到 MyPad。"],
        [
          "輸入六位班級代碼",
          "首次加入後保存資格，日後同身分可在「我的看板」選課。",
        ],
      ]),
      '<div class="diagram"><p class="label">先做校內小規模試點</p><p>新北學生真人跨裝置測試依使用者要求略過。</p>' +
        note(
          "上課前，請用真實學生裝置確認登入、加入、投稿、重整與附件；自動測試不能代替這一步。",
        ) +
        "</div>",
    ),
  ),
  section(
    "教學",
    "第一次上課前，做一篇測試貼文",
    "用獨立測試課程，避免影響正式教材",
    steps([
      ["學生投稿", "輸入標題與內容，附上小型 PDF 或圖片。"],
      ["教師檢視", "確認作者、附件、時間與核准規則符合設定。"],
      ["雙方重新整理", "貼文、留言、表情仍在；學生無法取得教師管理功能。"],
      [
        "留下校內驗收紀錄",
        "記錄裝置、瀏覽器、網路與結果，通過後再開始正式課程。",
      ],
    ]),
  ),
  section(
    "教學",
    "功能開關，配合您的授課節奏",
    "從齒輪設定決定開放項目，再用學生檢視確認",
    '<div class="shelf"><article><span class="symbol">✎</span><h3>表達與探索</h3><p>文字、圖片、附件、影片、便利貼白板與文字雲。</p></article><article><span class="symbol">☷</span><h3>組織與互動</h3><p>分組、欄位投稿權、投票、抽籤、留言與表情。</p></article><article><span class="symbol">◷</span><h3>教學與回饋</h3><p>活動時間、同儕互評與多課程看板。</p></article></div>' +
      note(
        "Google Drive 選檔與 Classroom 匯入已移除；已匯入本機的教材、名單與課程保留。新北登入不自動取得全班名單。",
      ),
  ),
  section(
    "教學",
    "協同教師，明確授權給同一個人",
    "官方教師身分不會自動取得所有看板管理權",
    steps([
      [
        "邀請教師加入指定課程",
        "對方先以新北教育帳號完成官方驗證，使用代碼加入。",
      ],
      ["原教師開啟「協同教師」", "從已加入課程、官方驗證為教師的名單選取。"],
      [
        "核對後授予管理權",
        "以主體身分辨識，不能只憑姓名或 Email 判斷；請對方重新整理確認。",
      ],
    ]),
  ),
  section(
    "教學",
    "預覽不是每個網站都會有圖片",
    "保持原連結可用，也保留原附件內容",
    '<table class="comparison"><thead><tr><th>內容</th><th>顯示方式</th></tr></thead><tbody><tr><td>公開網頁有封面</td><td>標題、摘要、網域與縮圖；每篇最多 8 張連結卡</td></tr><tr><td>需登入／無圖片／載入失敗</td><td>網域或類型卡，不保證網站都有封面</td></tr><tr><td>PDF 大於 20 MB</td><td>保留附件入口，不繪製首頁縮圖</td></tr><tr><td>Office 文件</td><td>文件類型封面，不是實際第一頁畫面</td></tr></tbody></table>' +
      note("公開網頁縮圖需要網際網路；私人文件不送第三方轉檔。"),
  ),
  section(
    "備份",
    "分享教材與搬移整台資料，是兩件事",
    "依目的選擇，避免把學生互動一起送出",
    '<table class="comparison"><thead><tr><th>用途</th><th>課程分享包</th><th>完整備份 ZIP</th></tr></thead><tbody><tr><td>給另一位教師備課</td><td>適合；匯入為獨立新看板</td><td>不建議公開分享</td></tr><tr><td>課程、貼文與附件</td><td>包含所選課程教材</td><td>包含所有看板與資料庫</td></tr><tr><td>留言、表情、身分對應</td><td>不包含留言與按讚</td><td>完整保留，須妥善保管</td></tr><tr><td>換一台電腦</td><td>只搬教材</td><td>適合完整還原</td></tr></tbody></table>',
  ),
  section(
    "備份",
    "01　匯出完整備份 ZIP",
    "課程、附件與互動一起保存；定期留一份在其他磁碟",
    split(
      steps([
        ["開啟管理程式", "左側選「資料與備份」。"],
        ["按「匯出完整備份 ZIP」", "選擇位置，等待完成提示。"],
        ["保管備份檔", "包含學生資料與身分對應，不要公開上傳。"],
      ]),
      shot("desktop-ntpc-backup.png", "實際備份畫面；路徑與資料為教學範例", [
        [10, 24, 1],
        [35, 75, 2],
      ]),
    ),
  ),
  section(
    "備份",
    "02　安裝新電腦，選 ZIP 還原",
    "直接選 ZIP，不必先解壓縮；確認前核對內容",
    split(
      steps([
        ["新電腦安裝同版 MyPad", "先備份目的端既有課程，安排無人投稿時段。"],
        ["按「匯入備份 ZIP」", "程式檢查資料及附件；讀取摘要後再確認取代。"],
        [
          "重新啟動並登入",
          "原資料另存保留；取消不覆寫，登入狀態不隨備份搬移。",
        ],
      ]),
      shot("desktop-ntpc-backup.png", "按鈕 1 選擇備份，正式還原仍須確認", [
        [69, 72, 1],
      ]),
    ),
  ),
  section(
    "備份",
    "03　換機後，重新分享新的位址",
    "課程保留；新電腦的 IP 可能與舊電腦不同",
    steps([
      ["核對課程與權限", "登入原新北身分，確認看板數、作者與教師操作。"],
      ["開啟教材", "查看 PDF、圖片、背景及文字附件，核對留言與表情。"],
      ["更新分享網址與 QR", "從目前看板重新取得，不沿用舊電腦位址。"],
      ["用另一台裝置加入", "重新整理後仍能看到課程與教材，再恢復授課。"],
    ]),
  ),
  section(
    "排解",
    "連不到、看不到，依序找原因",
    "先確認網路及身分，避免重建同名課程造成混淆",
    '<table class="comparison"><thead><tr><th>畫面／現象</th><th>下一步</th></tr></thead><tbody><tr><td>另一台裝置開不了</td><td>確認程式、電腦喚醒、IP、43110 與 Wi-Fi 隔離</td></tr><tr><td>官方無法登入</td><td>核對新北帳號與網際網路，不傳送密碼給他人</td></tr><tr><td>找不到原課程</td><td>核對 Windows／新北身分，必要時走舊帳號轉換</td></tr><tr><td>班級代碼不正確</td><td>確認看板名稱，使用該課程目前的六位代碼</td></tr></tbody></table>',
  ),
  section(
    "維護",
    "更新之前，保留可回復的資料",
    "教學資料不應跟著安裝程式一起派送或公開",
    split(
      steps([
        [
          "匯出 ZIP 再更新",
          "使用同一 Windows 帳號及原安裝位置；勿刪除資料目錄。",
        ],
        ["新版啟動後檢查", "重新登入、查看課程與附件，確認分享位址。"],
        [
          "定期備份與校內管理",
          "依校方政策管理磁碟、Windows 帳號、授課網段與備份。",
        ],
      ]),
      '<div class="diagram"><p class="label">資料位置</p><p><code>%APPDATA%/MyPad Standalone/data</code></p>' +
        note(
          "更新與解除安裝保留資料。回復舊版需搭配該版程式與相應備份，不要直接刪除資料嘗試修復。",
        ) +
        "</div>",
    ),
  ),
  section(
    "驗證",
    "已完成與待驗收，分開記錄",
    "v1.0.10-beta.2 保留試用版標記，適合先做校內試點",
    '<div class="shelf"><article><h3>78 項自動測試通過</h3><p>權限、教學、預覽、縮放、拖曳、QR、備份及瀏覽器操作。打包啟動與 ZIP 還原／重啟通過。</p></article><article><h3>教師真人與資料保存</h3><p>beta.1 隔離驗收：新北既有綁定登入，3 看板、3 貼文及 4 附件／背景保留；beta.2 新 UI 使用合成身分。</p></article><article><h3>仍需現場驗收</h3><p>學生真人跨裝置依要求略過。首次認領、未綁定轉換為模擬；全校派送、第二台 Windows 與 250 人尚未驗收。</p></article></div>' +
      note(
        "舊 Firebase 手機結果不代表本版新北學生已通過。完整證據與限制請見 GitHub VALIDATION.md。",
      ),
  ),
  section(
    "Drive 候選功能",
    "教師選用 Drive，登入仍用新北",
    "v1.0.11 正式發布準備中；一般教師不用填 OAuth 設定",
    split(
      steps([
        ["先登入親師生平台與 Google", "再用新北帳號進 MyPad；首次按首頁「授權我的 Google Drive」並允許。"],
        ["新增貼文 → Drive 教材", "按「在 Google 選取教材」，選完回到 MyPad。"],
        ["加入這篇貼文 → 發布", "教材保存為本機副本；學生不需授權 Google。"],
      ]) + note("有效授權保留；選新教材仍有 Google 官方檔案授權確認。老師不用 Cloud 或 JSON。一般檔案上限 100 MB；原生文件轉 PDF 上限 10 MB，待真人驗收。"),
      shot("teacher-drive-import.png", "候選版實際介面；合成帳號與測試教材"),
    ),
  ),
  section(
    "Drive 候選功能",
    "完整 ZIP，自動存到 Drive／MyPad",
    "本機擁有者可用；包含全部課程，請先確認 Google 帳號",
    steps([
      ["按「匯出完整 ZIP 到 Google Drive／MyPad」", "自動在您授權的 Drive 建立並重用 MyPad 資料夾，每次新增 ZIP。"],
      ["等待校驗完成", "雲端大小及 SHA-256 一致才顯示成功；中斷不算完成。"],
      ["換機時下載 ZIP，再匯入備份", "先保留目的端資料；新北登入及 Drive 授權需重新完成。"],
    ]) + note("105 項自動測試通過；真人一般檔案匯入、ZIP 上傳下載及隔離還原已通過。正式用戶端由發布者統一設定；目前 OAuth 仍為測試模式，不能分送給一般教師。"),
  ),
  section(
    "帶走",
    "把工具與教學，一起帶回課堂",
    "公開觀看不需登入；離線包解壓縮即可開啟 HTML",
    split(
      '<div class="actions">' +
        external(RELEASE, "Windows 與派送包 ↗", "button") +
        external(
          DOWNLOAD + "MyPad-Standalone-Guide-1.0.10-beta.2.zip",
          "完整離線指南 ↓",
          "button secondary",
        ) +
        "</div><p>" +
        external(REPO + "/blob/main/docs/INSTALL.md", "安裝說明 ↗") +
        "　" +
        external(
          REPO + "/blob/main/docs/SCHOOL-DEPLOYMENT.md",
          "資訊組派送 ↗",
        ) +
        "</p><p>" +
        external(REPO + "/blob/main/docs/AI-HANDOFF.md", "AI 工作交接 ↗") +
        "　" +
        external(
          REPO + "/blob/main/docs/AI-HANDOFF-PROMPT.md",
          "AI 接手提示詞 ↗",
        ) +
        "</p>" +
        note("兩種配色內容相同；方向鍵換頁、F 全螢幕、Esc 返回。"),
      '<div class="diagram">' + qr + "</div>",
    ),
  ),
];
