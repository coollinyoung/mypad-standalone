/** 對真正的打包程式啟動隔離測試，不使用教師的既有資料或 Google 憑證。 */
import { _electron as electron } from "playwright";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
const directory = mkdtempSync(path.join(tmpdir(), "MyPad-desktop-test-"));
const executablePath = path.resolve(
  process.argv[2] || "release/win-unpacked/MyPad Standalone.exe",
);
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;
const app = await electron.launch({
  executablePath,
  args: ["--user-data-dir=" + directory, "--test-random-port", "--manage"],
  env,
});
try {
  const page = await app.firstWindow();
  await page.locator('#setupNtpc').waitFor();
  mkdirSync("artifacts/ntpc", { recursive: true });
  await page.screenshot({ path: "artifacts/ntpc/desktop-setup.png" });
  await page.locator('[data-panel="google"]').click();
  await page.locator('#firebaseConfig').waitFor();
  assert.equal(await page.locator('#callback').isVisible(), false);
  const state = await page.evaluate(() => window.desktop.state());
  assert.equal(state.configured, false);
  assert.equal(state.dataDirectory, path.join(directory, "data"));
  assert.equal(
    (await fetch(state.localUrl + "health").then((r) => r.json())).ok,
    true,
  );
  const security = await app.evaluate(({ app, BrowserWindow, safeStorage }) => {
    const w = BrowserWindow.getAllWindows()[0],
      preferences = w.webContents.getLastWebPreferences();
    return {
      packaged: app.isPackaged,
      sqlite: process.versions.node,
      isolated: preferences.contextIsolation,
      sandbox: preferences.sandbox,
      nodeIntegration: preferences.nodeIntegration,
      encryptionAvailable: safeStorage.isEncryptionAvailable(),
      encryptionRoundtrip:
        safeStorage.decryptString(safeStorage.encryptString("test-only")) ===
        "test-only",
    };
  });
  assert.equal(security.packaged, true);
  assert.equal(security.isolated, true);
  assert.equal(security.sandbox, true);
  assert.equal(security.nodeIntegration, false);
  assert.equal(security.encryptionRoundtrip, true);
  mkdirSync("artifacts", { recursive: true });
  // 公開教學截圖僅把網路範例換成文件用 IP，不輸入任何真實 Firebase 設定。
  await page.locator('#firebaseHosts').evaluate(el => { el.textContent = 'localhost\n127.0.0.1\n192.168.10.20（範例，請以本機實際 IP 為準）'; });
  await page.screenshot({ path: "artifacts/desktop-google-setup.png" });
  await page.locator('[data-panel="classroom"]').click();
  // 公開文件不暴露執行測試電腦的真實 IP；只替換畫面文字，後端測試結果仍取真實狀態。
  await page.evaluate(() => {
    document.getElementById("shareUrl").textContent =
      "http://192.168.10.20:43110/";
    const option = document.createElement("option");
    option.textContent = "Wi-Fi · 192.168.10.20（範例）";
    document.getElementById("network").replaceChildren(option);
    document.getElementById("networkHint").textContent =
      "範例連線網址。實際使用時，請選擇與學生相同的校園網路。";
  });
  await page.screenshot({ path: "artifacts/desktop-classroom.png" });
  await page.locator('[data-panel="storage"]').click();
  await page.locator("#dataDirectory").filter({ hasText: directory }).waitFor();
  // 真正主程序的第二次啟動事件：只打開教學網站，不能重啟服務或清除資料。
  // 使用隔離資料中的虛構設定與攔截的 shell，不啟動外部 Google 登入。
  const launcher = await app.evaluate(async ({ app, shell, safeStorage }) => {
    const { DatabaseSync } = process.getBuiltinModule("node:sqlite");
    const path = process.getBuiltinModule("node:path");
    const db = new DatabaseSync(
      path.join(app.getPath("userData"), "data", "mypad.sqlite"),
    );
    const encrypted = safeStorage
      .encryptString(JSON.stringify({ teacherEmail: "test@example.invalid" }))
      .toString("base64");
    db.prepare("INSERT OR REPLACE INTO settings VALUES (?,?)").run(
      "google",
      JSON.stringify(encrypted),
    );
    db.prepare("INSERT OR REPLACE INTO settings VALUES (?,?)").run(
      "launcher-test",
      JSON.stringify("preserved"),
    );
    const opened = [],
      original = shell.openExternal;
    shell.openExternal = async (url) => {
      opened.push(url);
    };
    try {
      app.emit("second-instance", {}, [app.getPath("exe")], "");
      await new Promise((resolve) => setTimeout(resolve, 100));
      app.emit("second-instance", {}, [app.getPath("exe"), "--manage"], "");
      await new Promise((resolve) => setTimeout(resolve, 100));
      return {
        opened,
        preserved: JSON.parse(
          db
            .prepare("SELECT value FROM settings WHERE key=?")
            .get("launcher-test").value,
        ),
      };
    } finally {
      shell.openExternal = original;
      db.close();
    }
  });
  assert.deepEqual(launcher.opened, [state.shareUrl + "?view=home"]);
  assert.equal(launcher.preserved, "preserved");
  assert.equal(
    (await fetch(state.localUrl + "health").then((r) => r.json())).ok,
    true,
  );
  writeFileSync(
    "artifacts/desktop-smoke.json",
    JSON.stringify(
      { passed: true, executablePath, ...security, launcher },
      null,
      2,
    ),
  );
  console.log(JSON.stringify({ passed: true, ...security, launcher }));
} finally {
  await app.evaluate(({ app }) => {
    app.isQuitting = true;
  });
  await app.close();
}
