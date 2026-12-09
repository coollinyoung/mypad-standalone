/** Electron 僅提供本機管理介面；教學畫面與 Google／新北登入開在一般瀏覽器。 */
const {
  app,
  BrowserWindow,
  ipcMain,
  shell,
  dialog,
  clipboard,
  safeStorage,
} = require("electron");
const path = require("node:path");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");
const { Worker } = require("node:worker_threads");
const { teachingHomeUrl } = require("./launch-url.cjs");
let window,
  service,
  pendingGoogle,
  pendingLaunch = false;
const managementOnly = process.argv.includes("--manage");
let backupBusy = false;
function backupJob(input) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(path.join(__dirname, "backup-worker.mjs"), {
      workerData: input,
    });
    let settled = false;
    worker.on("message", (message) => {
      if (message.progress && window && !window.isDestroyed())
        window.webContents.send("backup-progress", message.progress);
      if (message.error) {
        settled = true;
        reject(Error(message.error));
      }
      if (message.result) {
        settled = true;
        resolve(message.result);
      }
    });
    worker.on("error", reject);
    worker.on("exit", (code) => {
      if (!settled)
        reject(Error("備份工作未完成（" + code + "），目前資料未變更。"));
    });
  });
}
const boardUrl = () => (service ? teachingHomeUrl(service) : null);
async function openTeachingSite() {
  if (!service) {
    pendingLaunch = true;
    return;
  }
  try {
    if (!service.auth.ready()) {
      if (window) {
        if (window.isMinimized()) window.restore();
        window.show();
        window.focus();
      }
      return;
    }
    // 已有服務時直接開網站；不重啟伺服器，不中斷正在上課的學生。
    await shell.openExternal(boardUrl());
  } catch (error) {
    if (window) {
      if (window.isMinimized()) window.restore();
      window.show();
      window.focus();
    }
    dialog.showErrorBox("無法開啟 MyPad 看板", error.message);
  }
}
app.setName("MyPad Standalone");
// 標準 Chromium --user-data-dir 也適用於桌面管理資料，供資訊人員與隔離測試使用。
const customData = app.commandLine.getSwitchValue("user-data-dir");
if (customData) {
  fs.mkdirSync(path.resolve(customData), { recursive: true });
  app.setPath("userData", path.resolve(customData));
}
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", (_event, argv) => {
    if (!argv.includes("--manage")) {
      void openTeachingSite();
      return;
    }
    if (window) {
      if (window.isMinimized()) window.restore();
      window.show();
      window.focus();
    }
  });
  app.whenReady().then(async () => {
    const directory = path.join(app.getPath("userData"), "data");
    const { startServer } = await import("../server/server.mjs");
    const vault = {
      encrypt: (value) => {
        if (!safeStorage.isEncryptionAvailable())
          throw Error("Windows 憑證保護目前無法使用，請稍後再試。");
        return safeStorage.encryptString(value).toString("base64");
      },
      decrypt: (value) =>
        safeStorage.decryptString(Buffer.from(value, "base64")),
    };
    let tls = null;
    const cert = path.join(app.getPath("userData"), "tls-cert.pem"),
      key = path.join(app.getPath("userData"), "tls-key.pem");
    if (fs.existsSync(cert) && fs.existsSync(key))
      tls = { cert: fs.readFileSync(cert), key: fs.readFileSync(key) };
    try {
      service = await startServer({
        directory,
        // 隔離資料目錄可搭配隨機連接埠，打包測試不會占用教師正式的 43110。
        port:
          customData && process.argv.includes("--test-random-port") ? 0 : 43110,
        dist: path.join(app.getAppPath(), "dist"),
        vault,
        tls,
      });
    } catch (error) {
      dialog.showErrorBox(
        "MyPad 無法啟動",
        error.code === "EADDRINUSE"
          ? "連接埠 43110 已被其他程式使用。請關閉另一個 MyPad 後再試。"
          : error.message,
      );
      app.quit();
      return;
    }
    if (
      !service.store.setting("shareOrigin") ||
      !service
        .lanUrls()
        .some((url) => url === service.store.setting("shareOrigin"))
    )
      service.store.setSetting(
        "shareOrigin",
        service.lanUrls()[0] || service.localUrl,
      );
    const panel = path.join(__dirname, "panel.html");
    window = new BrowserWindow({
      width: 1120,
      height: 850,
      minWidth: 820,
      minHeight: 620,
      title: "MyPad Standalone",
      backgroundColor: "#eef3fa",
      autoHideMenuBar: true,
      webPreferences: {
        preload: path.join(__dirname, "preload.cjs"),
        nodeIntegration: false,
        contextIsolation: true,
        sandbox: true,
      },
    });
    window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    window.webContents.on("will-navigate", (event) => event.preventDefault());
    const handler = (name, work) =>
      ipcMain.handle(name, async (event, ...args) => {
        if (
          event.sender !== window.webContents ||
          event.senderFrame.url !== pathToFileURL(panel).href
        )
          throw Error("無法執行這個本機操作");
        if (backupBusy && !["state", "copy", "open-help"].includes(name))
          throw Error("備份或還原正在進行，請等待完成。");
        return work(...args);
      });
    function state() {
      const networks = service.lanNetworks();
      if (
        ![service.localUrl, ...networks.map((n) => n.url)].includes(
          service.store.setting("shareOrigin"),
        )
      )
        service.store.setSetting(
          "shareOrigin",
          networks[0]?.url || service.localUrl,
        );
      let config = null, firebase = null,
        configError = "";
      try {
        config = service.auth.config();
      } catch {
        configError =
          "Google 設定無法解密，請在目前 Windows 帳號重新匯入 OAuth JSON。";
      }
      try { firebase = service.auth.firebaseConfig(); }
      catch { configError = 'Firebase 設定無法解密，請在目前 Windows 帳號重新匯入 Web 設定。'; }
      return {
        version: app.getVersion(),
        configured: !!config,
        ready: service.auth.ready(),
        owner: service.store.setting("owner"),
        configError,
        teacherEmail: firebase?.teacherEmail || config?.teacherEmail || "",
        clientId: config?.clientId || "",
        pickerConfigured: !!config?.pickerApiKey,
        projectNumber: config?.projectNumber || "",
        callback: "https://coollinyoung.github.io/mypad-standalone/oauth.html",
        firebase: firebase ? { projectId: firebase.web.projectId, teacherEmail: firebase.teacherEmail, authDomain: firebase.web.authDomain } : null,
        authHosts: [...new Set(['localhost', '127.0.0.1', ...networks.map(n => new URL(n.url).hostname)])],
        localUrl: service.localUrl,
        lanUrls: service.lanUrls(),
        networks,
        shareUrl: service.store.setting("shareOrigin"),
        dataDirectory: directory,
        boards: service.store.boards().filter((b) => b.meta.status === "ready")
          .length,
      };
    }
    handler("state", state);
    handler("setup-ntpc", async () => {
      if (service.auth.ready()) {
        await shell.openExternal(boardUrl());
        return { existing: true };
      }
      // 能力網址只從本機受限 IPC 產生；任何 LAN API 都不能指定第一位擁有者。
      const url = service.auth.prepareNtpcOwner(new URL(boardUrl()).origin);
      await shell.openExternal(url);
      return { existing: false };
    });
    handler("import-google", async () => {
      const result = await dialog.showOpenDialog(window, {
        title: "選擇 Google OAuth 網頁應用程式 JSON",
        properties: ["openFile"],
        filters: [{ name: "Google OAuth JSON", extensions: ["json"] }],
      });
      if (result.canceled) return null;
      const file = result.filePaths[0];
      if (fs.statSync(file).size > 100000) throw Error("JSON 檔案過大");
      const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
      if (!parsed.web?.client_id || !parsed.web?.client_secret)
        throw Error("請選擇網頁應用程式類型的 OAuth JSON");
      pendingGoogle = parsed;
      return { clientId: parsed.web.client_id };
    });
    handler("save-google", (input) => {
      if (!input || typeof input.teacherEmail !== "string")
        throw Error("請輸入教師 Email");
      const existing = service.auth.config();
      const raw = pendingGoogle || {
        web: {
          client_id: existing?.clientId,
          client_secret: existing?.clientSecret,
        },
      };
      const result = service.auth.configure({
        ...raw,
        teacherEmail: input.teacherEmail,
        pickerApiKey: input.pickerApiKey || existing?.pickerApiKey || "",
        projectNumber: input.projectNumber || existing?.projectNumber || "",
      });
      pendingGoogle = null;
      return result;
    });
    handler('save-firebase', (input) => {
      if (typeof input?.configText !== 'string' || input.configText.length > 10000) throw Error('請填入 Firebase Web 設定。');
      // 支援 Console 提供的 firebaseConfig 程式片段，但絕不執行使用者貼上的 JavaScript。
      let config;
      try { config = JSON.parse(input.configText); }
      catch {
        config = {};
        for (const name of ['apiKey', 'authDomain', 'projectId', 'appId']) {
          const match = input.configText.match(new RegExp('(?:^|[,{\\s])' + name + '\\s*:\\s*["\x27]([^"\x27\\r\\n]+)["\x27]'));
          if (match) config[name] = match[1];
        }
      }
      return service.auth.configureFirebase({ firebaseConfig: config.firebaseConfig || config, teacherEmail: input.teacherEmail });
    });
    handler('use-legacy-google', () => service.auth.useLegacyGoogle());
    handler('open-firebase', () => shell.openExternal('https://console.firebase.google.com/'));
    handler("choose-network", (url) => {
      if (![service.localUrl, ...service.lanUrls()].includes(url))
        throw Error("請選擇此電腦的網路位址");
      service.store.setSetting("shareOrigin", url);
      return state();
    });
    handler("open-board", openTeachingSite);
    handler("open-help", () =>
      shell.openExternal("https://coollinyoung.github.io/mypad-standalone/"),
    );
    handler("open-cloud", () =>
      shell.openExternal("https://console.cloud.google.com/auth/clients"),
    );
    handler("open-data", () => shell.openPath(directory));
    handler("copy", (value) => {
      if (typeof value !== "string" || value.length > 4096)
        throw Error("內容過長");
      clipboard.writeText(value);
    });
    handler("backup", async () => {
      backupBusy = true;
      try {
        const result = await dialog.showSaveDialog(window, {
          title: "匯出完整備份 ZIP",
          defaultPath: path.join(
            app.getPath("documents"),
            "MyPad-backup-" +
              new Date().toISOString().replace(/[:.]/g, "-") +
              ".zip",
          ),
          filters: [{ name: "MyPad 完整備份", extensions: ["zip"] }],
        });
        if (result.canceled) return null;
        return await backupJob({
          action: "export",
          directory,
          destination: result.filePath,
        });
      } finally {
        backupBusy = false;
      }
    });
    async function restoreBackup(folder = false) {
      backupBusy = true;
      let prepared;
      const { discardStage, preserveLocalConfiguration, activateBackup } =
        await import("../server/backup-archive.mjs");
      try {
        const result = await dialog.showOpenDialog(window, {
          title: folder ? "選擇舊版備份資料夾" : "匯入備份 ZIP",
          properties: [folder ? "openDirectory" : "openFile"],
          ...(folder
            ? {}
            : { filters: [{ name: "MyPad 完整備份", extensions: ["zip"] }] }),
        });
        if (result.canceled) return null;
        const source = result.filePaths[0];
        prepared = await backupJob({
          action: folder ? "folder" : "import",
          source,
          parent: path.dirname(directory),
        });
        const teacherEmail = service.auth.firebaseConfig()?.teacherEmail || service.auth.config()?.teacherEmail;
        if (
          teacherEmail &&
          teacherEmail.toLowerCase() !== prepared.ownerEmail?.toLowerCase()
        )
          throw Error(
            "此備份屬於另一位教師。請在原授課教師帳號設定的電腦還原；分享教材請用課程分享包。",
          );
        const answer = await dialog.showMessageBox(window, {
          type: "warning",
          buttons: ["取消", "還原並重新啟動"],
          defaultId: 0,
          cancelId: 0,
          title: "還原 MyPad 備份",
          message: "要以備份取代目前所有看板嗎？",
          detail: `備份包含 ${prepared.boards} 個看板、${prepared.posts} 篇貼文、${prepared.files} 份附件／背景。\n目前資料會另存保留，取消不會改動任何資料。\n帳號綁定會隨備份還原；登入狀態不會移植。Google 使用者須保留或重新設定 Google 登入，新北帳號可直接重新登入。\n請先請學生停止操作。`,
        });
        if (answer.response !== 1) return null;
        const localSettings = Object.fromEntries(
          ["google", "firebase", "googleLoginMode", "vaultKey", "shareOrigin"].map((key) => [
            key,
            service.store.setting(key),
          ]),
        );
        preserveLocalConfiguration(
          prepared.stage,
          localSettings,
          teacherEmail,
          prepared.ownerEmail,
        );
        await service.close();
        service = null;
        try {
          const previous = activateBackup(prepared.stage, directory);
          prepared = null;
          await dialog.showMessageBox(window, {
            type: "info",
            buttons: ["重新啟動 MyPad"],
            title: "還原完成",
            message: "所有看板已還原。",
            detail:
              "原資料另存於：\n" +
              previous +
              "\n重新啟動後請使用原帳號登入。新電腦的學生連線網址請重新分享。",
          });
        } catch (error) {
          dialog.showErrorBox(
            "還原未完成",
            "原資料已保留，程式將重新啟動。原因：" + error.message,
          );
        }
        if (prepared) {
          discardStage(prepared.stage, path.dirname(directory));
          prepared = null;
        }
        backupBusy = false;
        app.relaunch();
        app.exit(0);
      } finally {
        if (prepared) discardStage(prepared.stage, path.dirname(directory));
        backupBusy = false;
      }
    }
    handler("restore", () => restoreBackup());
    handler("restore-folder", () => restoreBackup(true));
    await window.loadFile(panel);
    // 桌面捷徑：服務就緒後直接進入網站；尚未設定任何登入方式時留在首次設定畫面。
    if (!managementOnly || pendingLaunch) {
      pendingLaunch = false;
      await openTeachingSite();
    }
    window.on("close", (event) => {
      if (backupBusy) {
        event.preventDefault();
        dialog.showMessageBox(window, {
          type: "info",
          message: "正在處理備份或還原，請等待完成後再結束 MyPad。",
        });
        return;
      }
      if (service && !app.isQuitting) {
        event.preventDefault();
        dialog
          .showMessageBox(window, {
            type: "question",
            buttons: ["繼續授課", "結束 MyPad"],
            defaultId: 0,
            cancelId: 0,
            message: "結束程式會中斷學生連線。",
            detail: "看板資料已保存在這台電腦，下次開啟可繼續使用。",
          })
          .then((r) => {
            if (r.response === 1) {
              app.isQuitting = true;
              app.quit();
            }
          });
      }
    });
  });
  app.on("before-quit", (event) => {
    if (backupBusy) {
      event.preventDefault();
      return;
    }
    if (service) {
      event.preventDefault();
      const current = service;
      service = null;
      current.close().finally(() => {
        app.isQuitting = true;
        app.quit();
      });
    }
  });
  app.on("window-all-closed", () => app.quit());
}
