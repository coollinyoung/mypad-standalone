/** 資訊組派送包：只收錄同版安裝檔及公開文件，絕不收集教師資料目錄。 */
import fs from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { createHash } from "node:crypto";
import yazl from "yazl";

const version = JSON.parse(fs.readFileSync("package.json", "utf8")).version;
const installer = `MyPad-Standalone-Setup-${version}-x64.exe`;
const filename = `MyPad-NTPC-IT-Deployment-${version}.zip`;
const prefix = `MyPad-NTPC-${version}/`;
const files = [
  [`release/${installer}`, installer],
  ["src/desktop/help.html", "先讀我.html"],
  ["README.md", "README.md"],
  ["tools/Deploy-MyPad.ps1", "tools/Deploy-MyPad.ps1"],
  ...[
    "INSTALL",
    "SCHOOL-DEPLOYMENT",
    "NTPC-LOGIN",
    "VALIDATION",
    "NTPC-ONLY-VALIDATION",
    "POST-PREVIEWS-ZOOM-QR",
    "ARCHITECTURE",
    "PRIVACY",
    "AI-HANDOFF",
    "AI-HANDOFF-PROMPT",
  ].map((n) => [`docs/${n}.md`, `docs/${n}.md`]),
  [`docs/releases/v${version}.md`, `docs/releases/v${version}.md`],
];
const hash = (data) => createHash("sha256").update(data).digest("hex");
const checksums =
  files
    .map(([file, name]) => hash(fs.readFileSync(file)) + "  " + name)
    .join("\n") + "\n";
const zip = new yazl.ZipFile();
zip.on("error", (error) => zip.outputStream.destroy(error));
const temporary = path.resolve(`release/${filename}.${Date.now()}.partial`);
const writing = pipeline(
  zip.outputStream,
  fs.createWriteStream(temporary, { flags: "wx" }),
);
for (const [file, relative] of files) zip.addFile(file, prefix + relative);
zip.addBuffer(Buffer.from(checksums), prefix + "SHA256SUMS.txt");
zip.end();
await writing;
fs.renameSync(temporary, path.resolve("release", filename));
console.log(
  JSON.stringify({
    file: filename,
    entries: files.length + 1,
    sha256: hash(fs.readFileSync(path.join("release", filename))),
  }),
);
