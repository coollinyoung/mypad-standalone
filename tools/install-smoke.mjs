/** 對此專案新建的測試目錄安裝、啟動與解除安裝；不碰既有 Google 版。 */
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const execute = promisify(execFile),
  root = path.resolve(import.meta.dirname, "..");
const target = path.join(root, "artifacts", "installed-final");
assert.ok(target.startsWith(root + path.sep));
if (existsSync(target))
  throw Error(
    "Test destination already exists; inspect it before another installation",
  );
const setup = path.join(
  root,
  "release",
  "MyPad-Standalone-Setup-1.0.1-x64.exe",
);
await execute(setup, ["/S", "/D=" + target], {
  windowsHide: true,
  timeout: 60000,
});
const executable = path.join(target, "MyPad Standalone.exe");
assert.ok(existsSync(executable));
console.log("NSIS installation succeeded.");
const result = await execute(
  process.execPath,
  ["tools/desktop-smoke.mjs", executable],
  { cwd: root, windowsHide: true, timeout: 60000 },
);
console.log(result.stdout.trim());
const uninstall = path.join(target, "Uninstall MyPad Standalone.exe");
assert.ok(uninstall.startsWith(target + path.sep));
await execute(uninstall, ["/S"], { windowsHide: true, timeout: 60000 });
for (let i = 0; i < 100 && existsSync(executable); i++)
  await new Promise((r) => setTimeout(r, 200));
assert.equal(existsSync(executable), false);
writeFileSync(
  path.join(root, "artifacts", "installer-smoke.json"),
  JSON.stringify(
    {
      installed: true,
      desktopPassed: true,
      uninstalled: true,
      originalCloudUntouched: true,
    },
    null,
    2,
  ),
);
console.log("NSIS uninstall succeeded.");
