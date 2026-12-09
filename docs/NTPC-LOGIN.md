# 新北教育帳號專用登入

v1.0.11 正式版僅使用新北 OpenID 2.0 登入，教師免建用戶端、免填密鑰。Google/Firebase 登入與 Classroom 不提供；教師可另行授權 Google Drive 教材與備份，不變更 MyPad 登入身分。

[安裝與轉換](INSTALL.md) · [資訊組派送](SCHOOL-DEPLOYMENT.md) · [驗證紀錄](NTPC-ONLY-VALIDATION.md)

官方來源：[新北 OpenID](https://openid.ntpc.edu.tw/)及[教育局介接服務](https://mis.ntpc.edu.tw/p/412-1001-337.php)。目前使用校端 OpenID 2.0，不將局端 SSO、OIDC 或 OAuth 混為同一協定。

服務端核對官方 endpoint、claimed-ID discovery、簽章、return_to、nonce、單次 state、瀏覽器 verifier，通過後建立 session。Email 為顯示資料，不自動承接舊邀請；教師職稱只用於初始認領及可邀請教師資格，不授予所有看板管理權。

舊主體 ID 保持不變，保留作者、組別、課程與附件權限。已有綁定直接沿用，未綁定者需要短期單次連結、本人新北驗證、本機管理員核對及備份。禁止同名／Email 自動合併；已有課程的新北身分不能直接併入另一身分。

舊帳號轉換是本機管理員資料復原能力，不代表重新驗證舊 Google 身分。原資料管理人須核實本人。應保護原 Windows 帳號及磁碟；轉換管理能力不暴露網路 API。
