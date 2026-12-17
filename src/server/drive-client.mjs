/** 由維護者在打包時提供桌面 OAuth 設定；教師不需要建立專案或匯入 JSON。
 * 這是 installed-app 設定，不是網頁伺服器憑證，不含任何教師的授權權杖。
 * 僅供 Windows loopback + PKCE 使用，絕不搭配 GitHub 中繼。 */
import fs from "node:fs";
import path from "node:path";
/** 發布者把桌面用戶端設定隨安裝包提供；網頁用戶端 JSON 絕不可分送。 */
export function loadDriveClient(resourceRoot) {
  // 本機版從自己的設定來源取得用戶端。請勿將其他學校的設定或教師的個人權杖當成預設值。
  const file = path.join(resourceRoot, "drive-desktop.json");
  if (!fs.existsSync(file)) return { clientId: "" };
  const config = JSON.parse(fs.readFileSync(file, "utf8"));
  if (
    !config.installed ||
    config.web ||
    !/^[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(
      config.installed.client_id || "",
    )
  )
    throw Error("Drive 安裝設定必須是維護者的桌面應用程式用戶端。");
  const allowed = new Set([
    "client_id",
    "client_secret",
    "project_id",
    "auth_uri",
    "token_uri",
    "auth_provider_x509_cert_url",
    "redirect_uris",
  ]);
  if (
    Object.keys(config).some((k) => k !== "installed") ||
    Object.keys(config.installed).some((k) => !allowed.has(k))
  )
    throw Error("Drive 安裝設定不可包含個人資料或登入權杖。");
  return {
    clientId: config.installed.client_id,
    clientSecret: String(config.installed.client_secret || ""),
  };
}
