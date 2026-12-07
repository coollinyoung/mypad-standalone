/** 還原前只讀驗證：避免套用不完整或含路徑穿越的備份。 */
import { readFileSync, lstatSync, readdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { hash } from "./database.mjs";
export function validateBackup(directory) {
  for (const name of readdirSync(directory)) {
    if (!["mypad.sqlite", "backup.json", "files"].includes(name))
      throw Error("備份含有不支援的檔案");
    if (lstatSync(path.join(directory, name)).isSymbolicLink())
      throw Error("備份不能包含符號連結");
  }
  const manifest = JSON.parse(
    readFileSync(path.join(directory, "backup.json"), "utf8"),
  );
  if (
    manifest.format !== "mypad-standalone-backup" ||
    manifest.version !== 1 ||
    !Array.isArray(manifest.files) ||
    manifest.files.length > 100000
  )
    throw Error("備份格式不正確");
  const dbPath = path.join(directory, "mypad.sqlite");
  if (hash(readFileSync(dbPath)) !== manifest.databaseSha256)
    throw Error("備份資料庫校驗失敗");
  const db = new DatabaseSync(dbPath, { readOnly: true });
  try {
    if (db.prepare("PRAGMA user_version").get().user_version !== 1)
      throw Error("備份資料庫版本不相容，請使用相符版本的 MyPad。");
    if (db.prepare("PRAGMA integrity_check").get().integrity_check !== "ok")
      throw Error("資料庫完整性檢查失敗");
    const files = db.prepare("SELECT * FROM files").all();
    if (JSON.stringify(files) !== JSON.stringify(manifest.files))
      throw Error("附件索引與資料庫不一致");
    for (const row of files) {
      if (!/^[a-f0-9]{64}$/.test(row.id)) throw Error("附件識別碼不正確");
      const file = path.join(directory, "files", row.id + ".bin");
      if (lstatSync(file).isSymbolicLink()) throw Error("附件不能是符號連結");
      const bytes = readFileSync(file);
      if (bytes.length !== row.size || hash(bytes) !== row.sha256)
        throw Error("附件校驗失敗");
    }
    const allowed = new Set(files.map((f) => f.id + ".bin"));
    for (const name of readdirSync(path.join(directory, "files")))
      if (!allowed.has(name)) throw Error("備份有未知附件");
  } finally {
    db.close();
  }
  return manifest;
}
