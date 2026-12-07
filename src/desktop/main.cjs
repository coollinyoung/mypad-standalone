/** Electron 僅提供本機管理介面；教學畫面與 Google 登入開在一般瀏覽器。 */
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
const { teachingHomeUrl } = require("./launch-url.cjs");
let window,
  service,
  pendingGoogle,
  pendingLaunch = false;
const managementOnly = process.argv.includes("--manage");
const boardUrl = () => (service ? teachingHomeUrl(service) : null);
async function openTeachingSite() {
  if (!service) {
    pendingLaunch = true;
    return;
  }
  try {
    if (!service.auth.config()) {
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
      let config = null,
        configError = "";
      try {
        config = service.auth.config();
      } catch {
        configError =
          "Google 設定無法解密，請在目前 Windows 帳號重新匯入 OAuth JSON。";
      }
      return {
        version: app.getVersion(),
        configured: !!config,
        configError,
        teacherEmail: config?.teacherEmail || "",
        clientId: config?.clientId || "",
        pickerConfigured: !!config?.pickerApiKey,
        projectNumber: config?.projectNumber || "",
        callback: "https://coollinyoung.github.io/mypad-standalone/oauth.html",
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
      const result = await dialog.showOpenDialog(window, {
        title: "選擇存放備份的資料夾",
        properties: ["openDirectory", "createDirectory"],
      });
      if (result.canceled) return null;
      const folder = path.join(
        result.filePaths[0],
        "MyPad-backup-" + new Date().toISOString().replace(/[:.]/g, "-"),
      );
      return service.store.backup(folder);
    });
    handler("restore", async () => {
      const result = await dialog.showOpenDialog(window, {
        title: "選擇含 backup.json 的 MyPad 備份資料夾",
        properties: ["openDirectory"],
      });
      if (result.canceled) return null;
      const { validateBackup } = await import("../server/backup.mjs");
      const source = result.filePaths[0];
      const relative = path.relative(directory, source);
      if (
        !relative ||
        (!relative.startsWith(".." + path.sep) && !path.isAbsolute(relative))
      )
        throw Error("請先將備份移至 MyPad 資料目錄以外，再進行還原。");
      const manifest = validateBackup(source);
      const answer = await dialog.showMessageBox(window, {
        type: "warning",
        buttons: ["取消", "還原並重新啟動"],
        defaultId: 0,
        cancelId: 0,
        title: "還原 MyPad 備份",
        message: "還原後將使用備份中的全部看板。",
        detail:
          "目前資料會另存保留；Google 設定與登入須重新完成。請先請學生停止操作。備份包含 " +
          manifest.files.length +
          " 份附件。",
      });
      if (answer.response !== 1) return null;
      await service.close();
      service = null;
      const backup = directory + "-before-restore-" + Date.now();
      fs.renameSync(directory, backup);
      try {
        fs.cpSync(source, directory, { recursive: true });
      } catch (error) {
        if (fs.existsSync(directory))
          fs.renameSync(directory, directory + "-incomplete-" + Date.now());
        fs.renameSync(backup, directory);
        dialog.showErrorBox(
          "還原未完成",
          "原資料已保留，程式將重新啟動。原因：" + error.message,
        );
      }
      app.relaunch();
      app.exit(0);
    });
    await window.loadFile(panel);
    // 桌面捷徑：服務就緒後直接進入網站；未設定 Google 時留在首次設定畫面。
    if (!managementOnly || pendingLaunch) {
      pendingLaunch = false;
      await openTeachingSite();
    }
    window.on("close", (event) => {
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
