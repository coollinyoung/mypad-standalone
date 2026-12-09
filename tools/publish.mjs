/**
 * 維護者發布工具。只在明確要求發布時手動執行。
 * 使用既有 Git credential helper，不記錄憑證；先草稿上傳並比對 SHA-256，最後才公開。
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const version = JSON.parse(
  readFileSync(path.join(root, "package.json"), "utf8"),
).version;
const tag = "v" + version;
// SemVer 的預發行標記決定 GitHub Release 類型，正式版不可沿用 beta 的 prerelease=true。
const prerelease = version.includes("-");
const draftOnly = process.argv.includes("--draft-only");
const names = JSON.parse(
  readFileSync(path.join(root, "release/assets.json"), "utf8"),
);
// 打包清單只接受發布檔名，不允許路徑逃逸或上傳任意資料。
if (
  !Array.isArray(names) ||
  names.some(
    (n) => !/^(MyPad-[A-Za-z0-9.-]+\.(exe|zip)|SHA256SUMS\.txt)$/.test(n),
  )
)
  throw Error("Invalid release asset manifest");
const credentials = execFileSync("git", ["credential", "fill"], {
  cwd: root,
  input: "protocol=https\nhost=github.com\n\n",
  encoding: "utf8",
  stdio: ["pipe", "pipe", "pipe"],
  env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
});
const token = credentials
  .split("\n")
  .find((l) => l.startsWith("password="))
  ?.slice(9)
  .trim();
if (!token) throw Error("Existing Git credential unavailable");
const headers = {
  Authorization: "Bearer " + token,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "MyPad-Standalone-release",
};
const base = "https://api.github.com/repos/coollinyoung/mypad-standalone";
async function json(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { ...headers, ...options.headers },
  });
  const value = await response.json();
  if (!response.ok)
    throw Error(
      "GitHub request failed " + response.status + ": " + value.message,
    );
  return value;
}
const body = (value) => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(value),
});
const commit = execFileSync("git", ["rev-parse", "HEAD"], {
  cwd: root,
  encoding: "utf8",
}).trim();
const head = await json(base + "/git/ref/heads/main");
if (head.object.sha !== commit)
  throw Error("Remote head differs from inspected local commit");
const pageResponse = await fetch(base + "/pages", { headers });
if (pageResponse.status === 404) {
  await json(
    base + "/pages",
    body({ source: { branch: "main", path: "/docs" } }),
  );
  console.log("Enabled GitHub Pages from main/docs.");
} else if (!pageResponse.ok)
  throw Error("Cannot inspect Pages " + pageResponse.status);
const existing = await fetch(base + "/releases/tags/" + tag, { headers });
let release;
if (existing.ok) {
  release = await existing.json();
  if (!release.draft)
    throw Error("Release already published; will not overwrite assets");
} else if (existing.status === 404) {
  release = await json(
    base + "/releases",
    body({
      tag_name: tag,
      target_commitish: commit,
      name: "MyPad Standalone " + tag + (prerelease ? "｜Windows 11 教師試用版" : "｜Windows 11 正式版"),
      draft: true,
      prerelease,
      body: readFileSync(
        path.join(root, "docs/releases/" + tag + ".md"),
        "utf8",
      ),
    }),
  );
} else throw Error("Cannot inspect release " + existing.status);
const assets = [];
for (const name of names) {
  const bytes = readFileSync(path.join(root, "release", name));
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  let asset = release.assets?.find((a) => a.name === name);
  if (!asset) {
    console.log("Uploading " + name + " (" + bytes.length + " bytes)");
    asset = await json(
      release.upload_url.replace(/\{.*$/, "") +
        "?name=" +
        encodeURIComponent(name),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Length": String(bytes.length),
        },
        body: bytes,
      },
    );
  }
  const back = await fetch(asset.url, {
    headers: { ...headers, Accept: "application/octet-stream" },
  });
  if (!back.ok) throw Error("Cannot verify uploaded asset " + back.status);
  const verified = createHash("sha256")
    .update(Buffer.from(await back.arrayBuffer()))
    .digest("hex");
  if (verified !== sha256)
    throw Error("Release asset checksum mismatch: " + name);
  assets.push({
    name,
    bytes: bytes.length,
    sha256,
    url: asset.browser_download_url,
  });
  console.log("Verified download SHA-256: " + name);
}
// 可先準備並核對草稿資產；Google 正式用戶端與真人驗收尚未完成時不得公開下載。
if (draftOnly) {
  writeFileSync(path.join(root, "artifacts/release-draft.json"), JSON.stringify({
    commit, tag, draft: true, assets,
  }, null, 2));
  console.log(JSON.stringify({ tag, draft: true, verifiedAssets: assets.length }));
  process.exit(0);
}
release = await json(base + "/releases/" + release.id, {
  ...body({ draft: false, prerelease, make_latest: prerelease ? "false" : "true" }),
  method: "PATCH",
});
// 草稿中的 browser_download_url 使用 untagged 臨時路徑；發布後必須採用正式標籤網址。
for (const asset of assets) {
  const published = release.assets.find((item) => item.name === asset.name);
  if (!published) throw Error("Published asset missing: " + asset.name);
  asset.url = published.browser_download_url;
  const publicResponse = await fetch(asset.url, { method: "HEAD" });
  if (
    !publicResponse.ok ||
    Number(publicResponse.headers.get("content-length")) !== asset.bytes
  )
    throw Error("Anonymous download not yet available: " + asset.name);
}
await json(base, {
  ...body({
    description:
      "Windows 11 新北教育帳號專用共學牆：SQLite、校園網路、資訊組派送與獨立安裝程式。",
    homepage: "https://coollinyoung.github.io/mypad-standalone/",
  }),
  method: "PATCH",
});
writeFileSync(
  path.join(root, "artifacts/publication.json"),
  JSON.stringify(
    {
      commit,
      release: release.html_url,
      prerelease: release.prerelease,
      assets,
    },
    null,
    2,
  ),
);
console.log(
  JSON.stringify({
    published: release.html_url,
    prerelease: release.prerelease,
    assets: assets.length,
  }),
);
