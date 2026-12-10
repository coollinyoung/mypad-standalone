# 新北教育帳號專用登入

v1.0.13 正式版僅使用新北 OpenID 2.0 登入，教師免建用戶端、免填密鑰。Google/Firebase 登入與 Classroom 不提供；教師可另行授權 Google Drive 教材與備份，不變更 MyPad 登入身分。

[安裝與轉換](INSTALL.md) · [資訊組派送](SCHOOL-DEPLOYMENT.md) · [驗證紀錄](NTPC-ONLY-VALIDATION.md)

官方來源：[新北 OpenID](https://openid.ntpc.edu.tw/)及[教育局介接服務](https://mis.ntpc.edu.tw/p/412-1001-337.php)。目前使用校端 OpenID 2.0，不將局端 SSO、OIDC 或 OAuth 混為同一協定。

服務端核對官方 endpoint、claimed-ID discovery、簽章、return_to、nonce、單次 state、瀏覽器 verifier，通過後建立 session。Email 為顯示資料，不自動承接舊邀請；教師職稱只用於初始認領及可邀請教師資格，不授予所有看板管理權。

舊主體 ID 保持不變，保留作者、組別、課程與附件權限。已有綁定直接沿用，未綁定者需要短期單次連結、本人新北驗證、本機管理員核對及備份。禁止同名／Email 自動合併；已有課程的新北身分不能直接併入另一身分。

舊帳號轉換是本機管理員資料復原能力，不代表重新驗證舊 Google 身分。原資料管理人須核實本人。應保護原 Windows 帳號及磁碟；轉換管理能力不暴露網路 API。

## 首次登入返回後出現「登入交接已過期」

2026-12-10：家中 rc.2 診斷確認官方驗證通過、交接存在且看板一致，持有證明不符（NTPC-H03）；使用者未再次操作。[v1.0.14-rc.3 候選版](LOGIN-DIAGNOSTICS.md)改用 HttpOnly Cookie 及每次請求專用綁定，JS 不再保存／計算登入持有證明。保留簽章、state、nonce、return_to、看板及一次性使用檢查；舊 verifier API 不可兌換新 Cookie 交接。獨立合成登入通過，家中真人仍待確認，不能宣稱已完全修復。

先確認使用 v1.0.13 或更新版本。舊版在同一瀏覽器重複開啟建立教學空間時，分頁會共用並覆寫待登入資料；新版已隔離各分頁。

1. 關閉先前失敗的 MyPad 與新北登入分頁。
2. 回到桌面 MyPad，重新按「使用新北帳號建立教學空間」，在新開的同一分頁完成官方驗證。
3. 不要複製帶有 `#` 登入資料的網址到其他分頁；不要在登入中途把區網 IP 改成 localhost 或改換連接埠。
4. 若停留超過 10 分鐘，從桌面重新開始；若提示無法保存登入資料，檢查瀏覽器是否允許此 MyPad 網址儲存網站資料。

家中與校內都使用桌面程式顯示的 `http://主機IP:43110/`，不需要網域或修改新北平台。安裝新版仍會重設資料；已有課程必須先匯出外部 ZIP，再安裝並匯入。

## 登入交接的分頁隔離

`src/web/login-storage.js` 專用 sessionStorage 保存 verifier，按 origin／分頁／看板隔離，導向官方頁面再返回及重新整理仍可使用。不得改回共用 localStorage 或讀入舊版待登入資料；不可用放寬伺服器驗證補救。儲存寫入失敗時不得繼續發起官方授權。

保留官方簽章、claimed-ID、state、nonce、return_to、看板及 verifier 驗證和一次性交接碼；清除或遺失儲存區需重新登入，不跨分頁搬移登入密鑰。
