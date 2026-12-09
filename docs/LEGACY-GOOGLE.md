# 舊版 Google OAuth 登入回復說明

以下只供已設定舊版 OAuth 的電腦回復使用。新安裝請依 [Firebase 安裝指南](INSTALL.md#b-google-登入firebase-authentication) 設定，不需作者的 GitHub 回跳頁。

### B. Google 登入（選用，首次設定一次）

只有選用 Google 登入或 Google 整合時，才需要教師自己的 Google OAuth 設定。Google 權限、政策與學校管理員限制必須由帳號擁有人處理。

1. 在 [Google Cloud Console](https://console.cloud.google.com/) 建立供此 Windows 版使用的專案。建議與舊線上看板分開，避免誤改舊設定。
2. 進入 **Google Auth Platform → 品牌資訊**，填寫應用程式名稱、支援與聯絡 Email。公開介紹與資料說明可參考本專案網站；教師仍需提供真實的服務負責人與校方適用政策。
3. 設定「目標對象」。若學生含 Gmail 與不同學校網域，需選外部。測試模式先加入授課教師與測試學生 Email；正式授課前依 Google 審核要求發布。學校帳號也可能需要管理員允許服務。
4. 在「資料存取權」設定基本身分範圍：`openid`、`userinfo.email`、`userinfo.profile`。不用 Drive／Classroom 的教師先不加額外範圍。
5. 在「用戶端」建立 **網頁應用程式**。已授權的重新導向 URI 必須逐字加入：

   ```text
   https://coollinyoung.github.io/mypad-standalone/oauth.html
   ```

6. 下載這個用戶端的 JSON。不要把 JSON 上傳 GitHub、放進課程包或貼到聊天；這份檔案包含密鑰。
7. 回到 Windows 程式按「匯入 OAuth JSON」，選擇剛下載的檔案；填寫**授課教師的完整 Google Email**，按儲存。
8. 回到「教學空間」按「開啟教師看板」，親自完成 Google 帳號選擇與授權。完成後會回到原瀏覽器的本機看板。

若由既有 MyPad Google 專案沿用登入用戶端，只要額外新增上方 Windows 版回跳網址；請保留原本的 Apps Script／線上入口 URI。請勿將含密鑰的 JSON 放進 GitHub 或分享包。

完整值只由本機主程序處理，使用 Windows DPAPI 加密保存；桌面畫面只顯示 client ID。Google 設定完成後不可直接更換現有資料擁有者 Email；其他教師使用自己的安裝及課程匯入，或加入指定看板的協同教師。

本版以公開 HTTPS 中繼頁將 Google 一次性授權碼送回區網伺服器。中繼頁不存看板、不持有密鑰或 MyPad session，但第一次 Google 登入依賴 GitHub Pages 可連線。Google 對發布、網域及驗證的要求以實際專案顯示為準，不能保證學校帳號免審核。
