// Renderer 僅取得列出的操作，不能存取 Node、任意檔案、任意 URL 或執行命令。
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld(
  "desktop",
  Object.freeze({
    state: () => ipcRenderer.invoke("state"),
    setupNtpc: () => ipcRenderer.invoke("setup-ntpc"),
    importGoogle: () => ipcRenderer.invoke("import-google"),
    saveGoogle: (input) => ipcRenderer.invoke("save-google", input),
    saveFirebase: (input) => ipcRenderer.invoke("save-firebase", input),
    useLegacyGoogle: () => ipcRenderer.invoke("use-legacy-google"),
    openFirebase: () => ipcRenderer.invoke("open-firebase"),
    openBoard: () => ipcRenderer.invoke("open-board"),
    chooseNetwork: (url) => ipcRenderer.invoke("choose-network", url),
    openHelp: () => ipcRenderer.invoke("open-help"),
    openCloud: () => ipcRenderer.invoke("open-cloud"),
    openData: () => ipcRenderer.invoke("open-data"),
    backup: () => ipcRenderer.invoke("backup"),
    restore: () => ipcRenderer.invoke("restore"),
    restoreFolder: () => ipcRenderer.invoke("restore-folder"),
    onBackupProgress: (callback) => {
      if (typeof callback !== "function") return;
      ipcRenderer.on("backup-progress", (_event, message) =>
        callback(String(message)),
      );
    },
    copy: (value) => ipcRenderer.invoke("copy", value),
  }),
);
