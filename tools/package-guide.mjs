/** 建立可直接開啟的離線教學包及安裝檔校驗碼。只收錄 docs、README，不收錄憑證。 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { zipSync } from "fflate";
const files = {};
function collect(folder, prefix = "") {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) collect(path.join(folder, entry.name), name + "/");
    else if (!entry.name.startsWith("oauth."))
      files["MyPad-Standalone-Guide/" + name] = new Uint8Array(
        readFileSync(path.join(folder, entry.name)),
      );
  }
}
collect("docs");
files["MyPad-Standalone-Guide/README.md"] = new Uint8Array(
  readFileSync("README.md"),
);
const zip = "release/MyPad-Standalone-Guide-1.0.2.zip";
writeFileSync(zip, zipSync(files, { level: 9 }));
const assets = ["release/MyPad-Standalone-Setup-1.0.2-x64.exe", zip];
writeFileSync(
  "release/SHA256SUMS.txt",
  assets
    .map(
      (p) =>
        createHash("sha256").update(readFileSync(p)).digest("hex") +
        "  " +
        path.basename(p),
    )
    .join("\n") + "\n",
);
console.log("Packaged offline guide and SHA256SUMS.");
