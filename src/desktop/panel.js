/* 桌面畫面不保存任何密鑰；所有系統操作由受限 preload → main IPC 執行。 */
const $ = (id) => document.getElementById(id);
let state;
function tell(message, error = false) {
  $("message").textContent = message;
  $("message").classList.toggle("error", error);
}
function selectPanel(id) {
  document.querySelectorAll(".panel").forEach((p) => (p.hidden = p.id !== id));
  document
    .querySelectorAll("[data-panel]")
    .forEach((b) => b.classList.toggle("selected", b.dataset.panel === id));
}
async function reload() {
  state = await window.desktop.state();
  $("version").textContent = "v" + state.version + " · Windows 11";
  $("teacherLabel").textContent = state.configured
    ? state.teacherEmail
    : "完成 Google 設定後，即可開始教學。";
  $("boardCount").textContent = state.boards;
  $("teacherEmail").value = state.teacherEmail;
  $("clientInfo").textContent = state.clientId
    ? "已保存：" + state.clientId
    : "尚未匯入";
  $("projectNumber").value = state.projectNumber;
  $("callback").textContent = state.callback;
  $("dataDirectory").textContent = state.dataDirectory;
  $("shareUrl").textContent = state.shareUrl;
  $("network").replaceChildren();
  for (const url of state.lanUrls.length ? state.lanUrls : [state.localUrl]) {
    const option = document.createElement("option");
    option.value = url;
    option.textContent =
      (state.networks.find((n) => n.url === url)?.name || "本機") + " · " + url;
    option.selected = url === state.shareUrl;
    $("network").append(option);
  }
  $("networkHint").textContent = state.lanUrls.length
    ? "首次連線時，Windows 可能要求允許私人網路連線。校園 Wi-Fi 須允許裝置互相連線。"
    : "尚未偵測到校園網路。請先連接 Wi-Fi 或網路線；127.0.0.1 僅供本機使用。";
  if (
    !/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|127\.)/.test(
      new URL(state.shareUrl).hostname,
    )
  )
    $("networkHint").textContent +=
      " 此網卡使用公有 IPv4，請由校方將 43110 連入範圍限制於授課網段。";
  if (state.configError) tell(state.configError, true);
}
async function run(button, fn) {
  button.disabled = true;
  try {
    await fn();
  } catch (error) {
    tell(error.message || "操作未完成", true);
  } finally {
    button.disabled = false;
  }
}
document
  .querySelectorAll("[data-panel]")
  .forEach((b) =>
    b.addEventListener("click", () => selectPanel(b.dataset.panel)),
  );
$("openBoard").onclick = () =>
  run($("openBoard"), async () => {
    if (!state.configured) {
      selectPanel("google");
      tell("先完成 Google 登入設定，再開啟看板。");
      return;
    }
    await window.desktop.openBoard();
  });
for (const id of ["help", "guide"])
  $(id).onclick = () => window.desktop.openHelp();
$("cloud").onclick = () => window.desktop.openCloud();
$("openData").onclick = () => window.desktop.openData();
$("importGoogle").onclick = () =>
  run($("importGoogle"), async () => {
    const result = await window.desktop.importGoogle();
    if (result) {
      $("clientInfo").textContent = "待儲存：" + result.clientId;
      tell("JSON 已讀取，請填寫授課教師 Email 後儲存。");
    }
  });
$("saveGoogle").onclick = () =>
  run($("saveGoogle"), async () => {
    await window.desktop.saveGoogle({
      teacherEmail: $("teacherEmail").value,
      pickerApiKey: $("pickerKey").value,
      projectNumber: $("projectNumber").value,
    });
    $("pickerKey").value = "";
    await reload();
    tell("設定已加密保存。可回到教學空間開啟教師看板。");
  });
$("network").onchange = () =>
  run($("network"), async () => {
    await window.desktop.chooseNetwork($("network").value);
    await reload();
    tell("分享與 QR 碼將使用選定的網路位址。");
  });
$("refreshNetwork").onclick = () => run($("refreshNetwork"), reload);
$("copyShare").onclick = async () => {
  await window.desktop.copy(state.shareUrl);
  tell("已複製學生連線網址。");
};
$("copyCallback").onclick = async () => {
  await window.desktop.copy(state.callback);
  tell("已複製 Google 重新導向 URI。");
};
$("backup").onclick = () =>
  storageRun($("backup"), async () => {
    tell("正在建立並核對備份…");
    const result = await window.desktop.backup();
    tell(
      result
        ? `備份完成：${result.boards} 個看板、${result.posts} 篇貼文、${result.files} 份附件／背景。ZIP：${result.file}`
        : "已取消備份。",
    );
  });
async function storageRun(button, fn) {
  for (const id of ["backup", "restore", "restoreFolder"])
    $(id).disabled = true;
  try {
    await run(button, fn);
  } finally {
    for (const id of ["backup", "restore", "restoreFolder"])
      $(id).disabled = false;
  }
}
window.desktop.onBackupProgress((message) => tell(message));
for (const id of ["restore", "restoreFolder"])
  $(id).onclick = () =>
    storageRun($(id), async () => {
      tell("請選擇完整備份，檢查通過後會顯示還原確認視窗…");
      await window.desktop[id]();
      tell("已取消還原，目前資料未變更。");
    });
reload()
  .then(() => {
    if (!state.configured) selectPanel("google");
  })
  .catch((e) => tell(e.message, true));
