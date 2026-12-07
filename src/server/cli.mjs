/** 開發／學校資訊人員用的命令列入口。一般教師請使用已安裝的桌面程式。
 * CLI 不讀取 Google 密鑰；首次設定仍須透過桌面程式，以 Windows DPAPI 保護。
 * 僅供沒有 Google 設定的本機開發，避免讓命令列密鑰落入 shell 歷史。
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startServer } from "./server.mjs";
const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const unavailable = () => {
  throw Error("Google 設定請使用 MyPad 桌面程式。");
};
const service = await startServer({
  directory: path.join(root, "data"),
  dist: path.join(root, "dist"),
  host: "127.0.0.1",
  vault: { encrypt: unavailable, decrypt: unavailable },
});
console.log("MyPad 開發入口：" + service.localUrl);
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, async () => {
    await service.close();
    process.exit(0);
  });
