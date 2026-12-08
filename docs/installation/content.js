/* 純本機的教學內容；不讀取帳號、金鑰或看板資料。兩套樣式共用此檔。 */
const RELEASE =
  "https://github.com/coollinyoung/mypad-standalone/releases/tag/v1.0.8-beta.2";
const DOWNLOAD =
  "https://github.com/coollinyoung/mypad-standalone/releases/download/v1.0.8-beta.2/";
const GUIDE = "https://coollinyoung.github.io/mypad-standalone/installation/";
const CALLBACK = "https://coollinyoung.github.io/mypad-standalone/oauth.html";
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
const consentSource = external(
  "https://developers.google.com/workspace/guides/configure-oauth-consent",
  "Google 官方：品牌、目標對象與範圍設定",
);
const oauthSource = external(
  "https://developers.google.com/identity/protocols/oauth2/web-server",
  "Google 官方：網頁應用程式 OAuth 設定",
);
const sourceCaption =
  "Google Cloud 既有實拍；畫面為範例專案，請操作自己的專案。選項以目前 Google 畫面為準。";

const SLIDES = [
  section(
    "開始",
    "讓每個想法，<br><em>在課堂相遇。</em>",
    "",
    split(
      `<p class="eyebrow">MyPad Standalone / Windows 11</p><h1>讓每個想法，<br><em>在課堂相遇。</em></h1><p class="intro">從安裝到第一堂共學課。<br>給學校教師的一份逐步操作指南。</p>${qr}<span class="edition">v1.0.8-beta.2 教師試用版　／　2026.12.08</span>`,
      `<div class="cover-art" aria-label="共學牆版型示意"><p class="label">MY TEACHING SPACE</p><div class="mini-title">今天，我們一起探索。</div><div class="mini-board"><div class="mini-column">觀察與提問<div class="mini-post">一個問題，<br>打開新的世界。<small>留下你的第一個想法</small></div></div><div class="mini-column">我們的發現<div class="mini-post">讓不同觀點<br>彼此連結。<small>傾聽・回應・一起學習</small></div></div></div><div class="stamp">Windows 電腦安裝<br>學生用瀏覽器加入</div></div>`,
    ),
    { cover: true },
  ),
  section(
    "開始",
    "今天的路線，只有四個階段。",
    "先完成一次設定，再把注意力留給教學。",
    split(
      `<div class="timeline"><div><strong>01</strong><section><b>安裝桌面程式</b><span>下載 → 安裝 → 開啟管理畫面</span></section></div><div><strong>02</strong><section><b>選擇登入方式</b><span>新北教師直接驗證，或選配 Google</span></section></div><div><strong>03</strong><section><b>開始一堂共學課</b><span>教師選課 → 學生加入 → 投稿驗收</span></section></div><div><strong>04</strong><section><b>帶走完整教學資料</b><span>匯出 ZIP → 換機還原 → 重新分享</span></section></div></div>`,
      `<div class="diagram"><p class="label">您將準備好的三件事</p><ul class="checklist"><li>一台 Windows 11 x64 教師電腦</li><li>新北教師帳號，或可設定 Google 的帳號</li><li>同一網路上的學生測試裝置</li></ul>${note("官方本人驗證與授權由帳號持有人完成。學生裝置不需要安裝 MyPad。")}</div>`,
    ),
  ),
  section(
    "開始",
    "教學資料，保存在教師電腦。",
    "SQLite、附件與背景都在本機，登入由新北或 Google 驗證",
    `<div class="flow"><div class="node"><span class="symbol">▣</span><b>教師電腦</b><p>MyPad 桌面程式<br>SQLite ＋ 附件 ＋ 背景</p></div><span class="arrow">⇄</span><div class="node"><span class="symbol">⌘</span><b>校園網路 / Wi-Fi</b><p>學生連到教師電腦<br>保持程式開啟、電腦喚醒</p></div><span class="arrow">⇄</span><div class="node"><span class="symbol">▤</span><b>學生瀏覽器</b><p>自己的新北或 Google 帳號<br>加入課程、投稿與互動</p></div></div>${note("新北與 Google 登入都需網際網路。預設為 HTTP 區網服務；若處理敏感內容，請由校方依政策配置受信任 TLS 與網路權限。")}`,
  ),
  section(
    "01 / 安裝",
    "下載 Windows 安裝程式。",
    "一般教師直接使用安裝檔，不必安裝 Node.js 或自行建立資料庫。",
    split(
      steps([
        ["開啟正式 Release", "請從本專案 GitHub 下載，確認版本為 v1.0.8-beta.2。"],
        ["選擇 x64 安裝檔", "檔名為 MyPad-Standalone-Setup-1.0.8-beta.2-x64.exe。"],
        ["保留校驗碼", "SHA256SUMS.txt 可讓資訊人員核對下載完整性。"],
      ]),
      `<div class="diagram"><p class="label">WINDOWS INSTALLER</p><h2>MyPad<br>Standalone</h2><p class="lead">Windows 11 · x64 · v1.0.8-beta.2</p><div class="actions">${external(DOWNLOAD + "MyPad-Standalone-Setup-1.0.8-beta.2-x64.exe", "下載安裝程式 ↓", "button")}${external(RELEASE, "查看版本與校驗碼 ↗", "button secondary")}</div><p class="footnote">安裝檔目前未簽章。如遇校方阻擋，交由資訊人員核對，不需關閉 Windows 防護。</p></div>`,
    ),
  ),
  section(
    "01 / 安裝",
    "安裝後，開啟桌面捷徑。",
    "首次使用會進入設定；完成設定後，捷徑會帶您到「我的看板」。",
    split(
      steps([
        ["執行下載的 .exe", "依安裝精靈選擇位置並完成安裝。"],
        [
          "點「MyPad 一鍵開啟看板」",
          "桌面程式會啟動本機服務，全新安裝預設顯示新北市教育帳號設定。",
        ],
        ["保持桌面程式開啟", "瀏覽器是教學畫面；桌面程式負責連線與保存資料。"],
      ]),
      shot(
        "desktop-ntpc-setup.png",
        "MyPad 桌面新北帳號設定實際畫面",
        [[10, 28, 1]],
        "crop",
      ),
    ),
  ),
  section(
    "02 / 新北登入",
    "新北教師，直接建立教學空間",
    "全新安裝不需要 Google Cloud，請由授課教師在自己的電腦操作",
    split(
      steps([
        ["點「新北市教育帳號」", "在桌面管理視窗左側選擇。"],
        ["按「使用新北帳號建立教學空間」", "瀏覽器開啟新北官方網站，親自登入並審閱授權。"],
        ["回到「我的看板」", "核對姓名與工作信箱，即可選課或建立看板。"],
      ]),
      shot("desktop-ntpc-setup.png", "MyPad 桌面新北帳號設定實拍", [[10,28,1],[38,40,2]]),
    ),
    { foot: "只用新北帳號可從目錄跳到「開始授課」。學生真實帳號流程仍待現場驗收。" },
  ),
  section(
    "02 / 帳號綁定",
    "已有 Google 課程，先登入原帳號",
    "驗證並綁定自己的另一個帳號，沿用原有課程與作品",
    steps([
      ["先用原 Google 帳號登入", "在「我的看板」左側開啟「登入方式與帳號綁定」。"],
      ["選擇「綁定新北市教育帳號」", "親自完成新北官方驗證，回到 MyPad 核對兩個身分。"],
      ["按「確認綁定」", "完成後兩種登入方式共用課程。按取消或 Esc 不會新增綁定。"],
    ]) + note("姓名或 Email 相同不會自動合併。另一帳號若已有課程或作品，系統會拒絕直接合併。新北使用者也可反向綁定 Google，再授權 Drive 或 Classroom。"),
  ),
  section(
    "02 / Google 設定",
    "先建立自己的 Google 專案。",
    "以下為 Google 選配路徑，僅用新北帳號可從目錄跳到「開始授課」",
    split(
      steps([
        ["進入 Google Cloud", "使用未受校方限制、可建立專案的教師帳號。"],
        ["建立專案並取名", "例如「MyPad 我的教室」，選擇學校允許的組織位置。"],
        ["確認目前專案", "後續品牌、用戶端及範圍設定都必須在同一專案。"],
      ]) +
        `<div class="actions">${external("https://console.cloud.google.com/projectcreate", "開啟新增專案 ↗", "button secondary")}</div>`,
      shot("google-new-project.png", sourceCaption, [
        [58, 51, 1],
        [8, 79, 2],
      ]),
    ),
  ),
  section(
    "02 / Google 設定",
    "完成品牌與目標對象。",
    "在 Google Auth Platform 開始設定，填寫自己的應用程式資訊。",
    `<div class="shelf"><article><span class="big-number">1</span><h3>品牌</h3><p>輸入 MyPad 應用程式名稱、支援 Email 與聯絡信箱。審閱 Google 政策後完成建立。</p></article><article><span class="big-number">2</span><h3>目標對象</h3><p>若要讓 Gmail 與學校帳號都能登入，選擇「外部」。內部模式只適用該組織。</p></article><article><span class="big-number">3</span><h3>先驗證，再授課</h3><p>若仍在「測試」模式，先把教師及學生測試 Email 加入測試使用者並儲存。</p></article></div>${note("正式開放全班前，依 Google 畫面完成發布或所需驗證；學校帳號也可能受到管理員政策限制。")}`,
    { source: consentSource },
  ),
  section(
    "02 / Google 設定",
    "基本登入，只需要三個範圍。",
    "資料存取權 → 新增或移除範圍 → 選取 → 更新 → 主頁儲存。",
    split(
      steps([
        ["選 openid", "讓 MyPad 驗證 Google 身分。"],
        [
          "選 userinfo.email 與 userinfo.profile",
          "供 MyPad 辨識 Email 與顯示姓名。",
        ],
        [
          "先完成基本登入",
          "Drive 選檔、Classroom 名單匯入為選配，可稍後再授權。",
        ],
      ]),
      `<div><p class="label">基本登入範圍</p><div class="codebox large">openid\nhttps://www.googleapis.com/auth/userinfo.email\nhttps://www.googleapis.com/auth/userinfo.profile</div>${note("更新範圍側欄後，若主頁還有「儲存 / Save」，也要按下，避免只選取但未保存。")}</div>`,
    ),
    { source: consentSource },
  ),
  section(
    "02 / Google 設定",
    "建立「網頁應用程式」用戶端。",
    "Google Auth Platform → 用戶端 → 建立用戶端。",
    split(
      steps([
        ["開啟用戶端", "在同一專案內新增 OAuth 用戶端。"],
        [
          "選網頁應用程式",
          "目前 MyPad 使用網頁回跳流程，請依本版指定類型設定。",
        ],
        [
          "輸入易辨識名稱",
          "例如「MyPad Windows Login」，接著設定下一頁的重新導向 URI。",
        ],
      ]),
      shot("google-client-web.png", sourceCaption, [
        [9, 50, 1],
        [82, 49, 2],
        [82, 57, 3],
      ]),
    ),
    { source: oauthSource },
  ),
  section(
    "02 / Google 設定",
    "把回跳網址，填在正確的欄位。",
    "要填「已授權的重新導向 URI」。下方字串請完整複製。",
    split(
      `<div class="codebox" id="callback-code">${CALLBACK}</div><button class="copy" data-copy="${CALLBACK}">複製重新導向 URI</button>${note("在下方「重新導向 URI」新增一列並貼上；保留原有網址，再按建立或儲存。圖中的 example.com 只是空白範例提示，請換成本頁提供的網址。")}`,
      shot("google-client-redirect.png", sourceCaption, [
        [82, 70, 1],
        [33, 95, 2],
      ]),
    ),
    { source: oauthSource },
  ),
  section(
    "02 / Google 設定",
    "立即下載 JSON，再匯入 MyPad。",
    "Google 建立用戶端後，先保存設定檔，再關閉結果畫面。",
    split(
      steps([
        [
          "下載用戶端 JSON",
          "包含 Client ID 與 Client Secret；檔案請存放在自己的受保護位置。",
        ],
        [
          "回到 MyPad 桌面設定",
          "選擇 OAuth JSON 檔案，填寫授課教師 Google Email。",
        ],
        [
          "儲存 Google 登入設定",
          "Email 請使用將管理本機看板的教師帳號；不要填入學生帳號。",
        ],
      ]),
      shot(
        "desktop-google-setup.png",
        "桌面設定：匯入 JSON 與授課教師 Email",
        [],
        "crop",
      ),
    ),
    {
      source: oauthSource,
      foot: "OAuth JSON 含密鑰，不放 GitHub、簡報、班級群組或完整備份 ZIP。",
    },
  ),
  section(
    "02 / Google 設定",
    "用教師帳號完成第一次登入。",
    "桌面「教學空間」→ 開啟教師看板 → 使用 Google 登入。",
    split(
      steps([
        ["按「開啟教師看板」", "MyPad 會在一般瀏覽器開啟首頁。"],
        [
          "選擇授課教師帳號",
          "由本人完成 Google 驗證；登入後核對姓名與 Email。",
        ],
        ["看見「我的看板」", "選擇既有課程，或建立新的空白看板。"],
      ]),
      shot(
        "desktop-classroom.png",
        "教學空間：開啟教師看板與選擇網卡",
        [[30, 48, 1]],
        "crop",
      ),
    ),
  ),
  section(
    "03 / 開始授課",
    "在「我的看板」，選擇這堂課。",
    "教師與學生都有自己的課程清單；每張卡片依登入身分顯示權限。",
    `<div class="shelf"><article><span class="big-number">01</span><h3>新建空白看板</h3><p>為不同班級或單元取名，獨立管理欄位、貼文、附件與背景。</p></article><article><span class="big-number">02</span><h3>複製成熟課程</h3><p>複製精心準備的看板，附件獨立保存，再依新班需求調整。</p></article><article><span class="big-number">03</span><h3>回到課程首頁</h3><p>從「我的看板」重新選課。已加入的學生保留資格，不必每次輸入代碼。</p></article></div>${note("特定課程分享連結仍會前往指定看板。登入到期後要重新驗證，但不會因此清除已加入的課程。")}`,
  ),
  section(
    "03 / 開始授課",
    "選擇學生能連到的校園網路。",
    "在桌面「教學空間」選擇實際的 Wi-Fi 或乙太網路介面。",
    split(
      steps([
        ["選同一校園網段", "依學生使用的 Wi-Fi 或有線網路選擇網卡。"],
        [
          "使用程式顯示的網址",
          "例如 http://192.168.10.20:43110/；請以自己的實際位址為準。",
        ],
        [
          "先用另一台裝置打開",
          "localhost 與 127.0.0.1 只能指向該裝置自己，不給學生使用。",
        ],
      ]),
      shot(
        "desktop-classroom.png",
        "網路介面與連線網址（範例 IP）",
        [],
        "crop",
      ),
    ),
  ),
  section(
    "03 / 開始授課",
    "分享 QR 碼與六位班級代碼。",
    "進入課程後，開啟齒輪選單中的分享／QR 碼。",
    `<div class="flow"><div class="node"><span class="symbol">01</span><b>教師分享</b><p>投影 QR 碼<br>顯示該看板六位代碼</p></div><span class="arrow">→</span><div class="node"><span class="symbol">02</span><b>學生登入</b><p>同網路掃碼或開連結<br>選自己的新北或 Google 帳號</p></div><span class="arrow">→</span><div class="node"><span class="symbol">03</span><b>首次加入</b><p>輸入六位班級代碼<br>以後從「我的看板」選課</p></div></div>${note("重新產生代碼後，舊代碼失效；已加入的有效成員保留課程資格。換電腦或網卡位址後，請重新分享連結與 QR 碼。")}`,
  ),
  section(
    "03 / 開始授課",
    "用一篇貼文，完成授課前驗收。",
    "老師與學生各一個帳號，加上另一台學生裝置。",
    split(
      `<ul class="checklist"><li>教師看到正確姓名、Email 與課程。</li><li>學生能加入指定課程並送出貼文。</li><li>老師能看見貼文；若開審核，先核准。</li><li>雙方重新整理後仍看到內容。</li><li>圖片、PDF 與下載附件都能開啟。</li></ul>`,
      `<div class="diagram"><p class="label">FIRST CLASS CHECK</p><h2>先兩人，<br>再全班。</h2><p class="lead">若學生無法連入，先確認電腦喚醒、程式運作、相同網段與校方防火牆規則。</p>${note("不需關閉整體防火牆。請由資訊人員依校園政策處理 TCP 43110 與 Wi-Fi 裝置隔離。")}</div>`,
    ),
  ),
  section(
    "03 / 開始授課",
    "把教學工具，交給課程需要。",
    "教師可在齒輪設定裡開關功能、安排活動時間與管理參與者。",
    `<div class="shelf"><article><span class="big-number">A</span><h3>分享與閱讀</h3><p>文字、附件、20 張相片集、YouTube、PDF 放大閱讀；欄位與貼文可拖曳排序。</p></article><article><span class="big-number">B</span><h3>回應與共創</h3><p>留言與回覆、四種表情反應、投票、文字雲、滿版六色便利貼白板。</p></article><article><span class="big-number">C</span><h3>課堂管理</h3><p>協同教師、學生分組、欄位投稿權限、同儕互評、審核與活動起訖時間。</p></article></div>${note("Google Drive 選檔、Classroom 名單是選配服務，另需啟用 API 與授權範圍。基本投稿可先完成，不必一次設定所有整合。")}`,
  ),
  section(
    "04 / 備份搬家",
    "先選對：分享教材，還是搬整台課程？",
    "兩種匯出各有用途，匯入方式也不同。",
    `<table><thead><tr><th>需求</th><th>課程分享包</th><th>完整備份 ZIP</th></tr></thead><tbody><tr><td>從哪裡匯出</td><td>看板齒輪 → 課程分享</td><td>桌面管理 → 資料與備份</td></tr><tr><td>主要內容</td><td>課程貼文、附件、背景</td><td>全部看板、資料庫、附件與互動</td></tr><tr><td>留言與反應</td><td>不包含</td><td>包含已保存紀錄</td></tr><tr><td>匯入結果</td><td>建立新獨立看板</td><td>取代目的電腦全部看板</td></tr><tr><td>適用對象</td><td>把教材分享給另一位老師</td><td>原教師換機、備份與還原</td></tr></tbody></table>`,
  ),
  section(
    "04 / 備份搬家",
    "舊電腦：匯出一個完整 ZIP。",
    "先暫停授課，讓要保存的內容與上傳都完成。",
    split(
      steps([
        ["開啟「資料與備份」", "在 MyPad 桌面管理視窗操作。"],
        ["按「匯出完整備份 ZIP」", "選擇資料目錄以外的位置，等待備份完成。"],
        [
          "保存到另一個安全位置",
          "例如校方核准的備份設備；不要只留在原電腦同一顆磁碟。",
        ],
      ]),
      shot("desktop-backup.png", "完整備份：資料與備份 → 匯出完整備份 ZIP", [
        [13, 34, 1],
        [38, 72, 2],
      ]),
    ),
    {
      foot: "備份包含學生資料且未加密，請妥善保管。未送出的草稿、未完成上傳與備份開始後的新資料不在本次快照內。",
    },
  ),
  section(
    "04 / 備份搬家",
    "新電腦：選 ZIP，確認後還原。",
    "先安裝 MyPad，只有使用 Google 時才須補上原教師的 Google 設定",
    split(
      steps([
        ["按「匯入備份 ZIP」", "直接選擇完整 ZIP，不需要自行解壓縮。"],
        [
          "檢查數量與完整性",
          "系統核對資料庫與附件，再列出看板、貼文及檔案數量。",
        ],
        [
          "確認「還原並重新啟動」",
          "按取消不改資料；確認後才取代全部看板，目的端原資料另存保留。",
        ],
      ]),
      shot("desktop-backup.png", "完整還原：選擇 ZIP，再閱讀確認視窗", [
        [75, 72, 1],
      ]),
    ),
    {
      foot: "這是整機還原，不合併兩台電腦的看板。若目的電腦設定為另一位教師，會拒絕匯入。",
    },
  ),
  section(
    "04 / 備份搬家",
    "重新登入，核對內容，再分享新網址。",
    "備份保留課程、加入資格與帳號綁定，目的電腦沿用自己的 Google 設定",
    `<div class="shelf"><article><span class="big-number">1</span><h3>核對教學內容</h3><p>師生登入原帳號，檢查看板、貼文、留言、反應及背景，再重新整理確認。</p></article><article><span class="big-number">2</span><h3>開啟附件</h3><p>查看圖片，測試 PDF 翻頁，下載文字或其他檔案，確認內容可讀。</p></article><article><span class="big-number">3</span><h3>重新分享入口</h3><p>新電腦可能有不同 IP，請重新選網卡並分享網址／QR 碼，原班級代碼仍保留。</p></article></div>${note("ZIP 不包含 Google 密鑰、登入 session、額外授權 token、舊網卡位址或 TLS 私鑰。請在目的電腦自行完成必要設定與登入。")}`,
  ),
  section(
    "驗證紀錄",
    "本次還原驗證，已逐項比對。",
    "2026.12.08 · v1.0.6 實際安裝版 · 真實教師與學生 Google 帳號",
    `<div class="metric-row"><article><strong>3</strong><span>還原看板</span></article><article><strong>3</strong><span>保存貼文</span></article><article><strong>4</strong><span>附件／背景檔案雜湊相符</span></article></div><div class="shelf" style="margin-top:28px"><article><h3>身分與互動</h3><p>師生角色正確；留言、回覆、貼文暖心與留言加油反應完整。</p></article><article><h3>檔案與重整</h3><p>圖片可開啟、PDF 可翻頁、文字下載相符；雙方重整後仍保留。</p></article><article><h3>原課程保護</h3><p>原資料庫邏輯資料與檔案雜湊未變；還原測試使用獨立資料目錄。</p></article></div>`,
    {
      foot: "範圍：同一台 Windows 的隔離目錄與服務埠，尚未在第二台實體電腦完成整套還原登入。本版收錄此歷史紀錄，另通過 71 項回歸測試。新北教師真人登入與重整通過，新北學生尚待真人驗收。",
      source: external(
        REPO + "/blob/main/docs/VALIDATION.md",
        "完整驗證紀錄與限制",
      ),
    },
  ),
  section(
    "疑難排解",
    "遇到問題，從對應環節檢查。",
    "先確認是哪一段失敗，再處理該段設定。",
    `<table><thead><tr><th>畫面或狀況</th><th>優先檢查</th></tr></thead><tbody><tr><td>redirect_uri_mismatch</td><td>是否填在「重新導向 URI」？完整網址與 oauth.html 是否一致並儲存？</td></tr><tr><td>Google 拒絕存取</td><td>測試使用者名單、應用程式發布／驗證狀態與學校管理員政策。</td></tr><tr><td>學生打不開網址</td><td>教師程式是否運作、網卡是否正確、同網段與 TCP 43110 規則。</td></tr><tr><td>班級代碼不正確</td><td>核對看板名稱與最新六位代碼，確認沒有開到另一門課。</td></tr><tr><td>換機後看不到課程</td><td>是否匯入完整 ZIP、重新啟動，並用原教師／已加入的學生帳號登入？</td></tr></tbody></table>`,
  ),
  section(
    "教師帳號綁定實測",
    "兩種登入，保留同一份課程。",
    "2026.12.08 · 真人教師 Google 與新北 OpenID · 兩個一般 Chrome",
    `<div class="metric-row"><article><strong>3</strong><span>相同看板</span></article><article><strong>3</strong><span>既有貼文保留</span></article><article><strong>4</strong><span>附件／背景逐檔相符</span></article></div><div class="shelf" style="margin-top:28px"><article><h3>登入與重整</h3><p>本人驗證並確認綁定。改用新北重新登入，仍為同一位教師，重整後課程不變。</p></article><article><h3>附件與互動</h3><p>PDF 翻頁、圖片開啟、文字下載均通過；留言、回覆及反應完整。</p></article><article><h3>教師權限</h3><p>管理入口與本人回覆編輯保留；學生分組成功載入既有名單。</p></article></div>`,
    {
      foot: "範圍：beta.1 打包程式的隔離環境；原正式資料未變更。beta.2 沿用相同登入程式並重新建置檢查。新北學生真人登入仍待驗收。",
      source: external(REPO + "/blob/main/docs/VALIDATION.md#ntpc-binding-20261208", "逐項驗收結果與資料比對"),
    },
  ),
  section(
    "完成",
    "把設定收好，讓下一堂課更從容。",
    "安裝教學可離線閱讀；下載程式、帳號登入與外部影片仍需網際網路。",
    split(
      `<div class="resource-list">${external(RELEASE, "下載 v1.0.8-beta.2 安裝程式與校驗碼")}${external(DOWNLOAD + "MyPad-Standalone-Guide-1.0.8-beta.2.zip", "下載完整離線說明包（含兩套簡報）")}${external(REPO + "/blob/main/docs/INSTALL.md", "查看完整安裝與選配服務說明")}${external(REPO + "/blob/main/docs/VALIDATION.md", "查看實測紀錄與適用限制")}${external(REPO, "GitHub 原始碼與問題回報")}</div>`,
      `<div>${qr}${note("本版為教師試用版。未完成 250 人同時負載驗收，也不保證全班五秒同步；請先在您的校園環境完成師生操作驗收。")}</div>`,
    ),
  ),
];
