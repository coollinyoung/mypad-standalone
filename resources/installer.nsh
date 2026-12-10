; 每次安裝均建立全新 MyPad；正常關閉／重開程式不會執行此清理。
; 清理器驗證固定產品目錄及每個路徑節點，失敗即停止，不假報成功。
!include nsDialogs.nsh

!macro customPageAfterChangeDir
  Page custom MyPadFreshInstallPage
  Function MyPadFreshInstallPage
    nsDialogs::Create 1018
    Pop $0
    ${NSD_CreateLabel} 0 0 100% 96u "這次安裝將建立全新的 MyPad。$\r$\n$\r$\n安裝、重新安裝或覆蓋安裝都會刪除本機 MyPad 課程、資料庫、附件、背景、備份暫存及登入／Drive 授權。全機安裝會清理各 Windows 使用者的 MyPad 資料。$\r$\n$\r$\n需要保留課程，請先取消安裝，匯出完整 ZIP 到其他資料夾或 Google Drive；安裝後可自行匯入。"
    Pop $0
    nsDialogs::Show
  FunctionEnd
!macroend

!macro customUnWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "解除安裝並刪除 MyPad 本機資料"
  !define MUI_WELCOMEPAGE_TEXT "解除安裝會刪除 MyPad 管理的本機資料，包括課程、資料庫、附件、背景、登入資料與內部備份。$\r$\n$\r$\n如需保留，請先取消並匯出完整 ZIP 至其他位置。自行匯出的外部 ZIP 與 Google Drive 備份不會刪除。"
  !insertmacro MUI_UNPAGE_WELCOME
!macroend

!macro MyPadCleanData
  mypad_cleanup_retry:
  StrCpy $0 "current"
  ${If} $installMode == "all"
    StrCpy $0 "all"
  ${EndIf}
  ; Node 模式不會建立 Electron 快取或開啟教師看板。
  System::Call 'Kernel32::SetEnvironmentVariableW(w "ELECTRON_RUN_AS_NODE", w "1")'
  nsExec::ExecToStack '"$INSTDIR\${APP_EXECUTABLE_FILENAME}" "$INSTDIR\resources\app.asar\src\desktop\install-cleanup.cjs" $0'
  Pop $1
  Pop $2
  System::Call 'Kernel32::SetEnvironmentVariableW(w "ELECTRON_RUN_AS_NODE", p 0)'
  DetailPrint "$2"
  ${If} $1 != 0
    ${If} $1 == 43
      ${IfNot} ${Silent}
        MessageBox MB_ICONEXCLAMATION|MB_RETRYCANCEL "MyPad 桌面程式仍在執行，尚未開始清理資料。$\r$\n$\r$\n請先關閉所有 MyPad 桌面管理視窗，再按「重試」。只關閉瀏覽器分頁不會結束 MyPad。$\r$\n$\r$\n若找不到視窗，請按 Ctrl+Shift+Esc 開啟工作管理員，確認 MyPad Standalone 已結束；也可取消安裝，重新啟動 Windows 後再安裝。全機安裝需結束其他 Windows 使用者的 MyPad。" IDRETRY mypad_cleanup_retry
      ${EndIf}
      SetErrorLevel 43
    ${Else}
      ${IfNot} ${Silent}
        MessageBox MB_ICONSTOP|MB_OK "MyPad 資料清理未完成，作業已停止（代碼 42）。$\r$\n$\r$\n請確認資料目錄的存取權、檔案占用及路徑是否正常，再重新執行安裝／移除。$\r$\n需要保留課程，請先做好外部 ZIP 備份。"
      ${EndIf}
      SetErrorLevel 42
    ${EndIf}
    Abort
  ${EndIf}
!macroend

!macro customInstall
  !insertmacro MyPadCleanData
!macroend

!macro customUnInstall
  ; 升級過程的舊移除器先只移除程式；新版本檔案安裝成功後才清資料。
  ${IfNot} ${isUpdated}
    !insertmacro MyPadCleanData
  ${EndIf}
!macroend
