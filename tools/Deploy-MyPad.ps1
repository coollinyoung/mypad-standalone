<# 資訊組派送：核對檔案後靜默全機安裝，不啟動服務、不改防火牆；每次安裝清除 MyPad 本機資料。 #>
#Requires -RunAsAdministrator
[CmdletBinding()]
param(
  [Parameter(Mandatory=$true)][string]$InstallerPath,
  [Parameter(Mandatory=$true)][ValidatePattern('^[a-fA-F0-9]{64}$')][string]$ExpectedSha256
)
$ErrorActionPreference = 'Stop'
$resolvedInstaller = (Resolve-Path -LiteralPath $InstallerPath).Path
if ([IO.Path]::GetExtension($resolvedInstaller) -ne '.exe') { throw '請提供 MyPad EXE 安裝檔。' }
$actualHash = (Get-FileHash -LiteralPath $resolvedInstaller -Algorithm SHA256).Hash
if ($actualHash -ne $ExpectedSha256) { throw 'SHA-256 不符，未執行安裝。' }
if (Get-Process -Name 'MyPad Standalone' -ErrorAction SilentlyContinue) { throw 'MyPad 使用中，請由教師結束後再派送。' }
Write-Warning '本次安裝會清除本機各使用者的 MyPad 課程、資料庫、附件及登入資料。請確認需要的課程已匯出至外部 ZIP 或 Drive。'
$installJob = Start-Process -FilePath $resolvedInstaller -ArgumentList @('/S','/allusers') -WindowStyle Hidden -Wait -PassThru
if ($installJob.ExitCode -notin @(0,3010)) { throw "安裝未完成，結束碼：$($installJob.ExitCode)" }
Write-Output "MyPad 安裝完成（結束碼 $($installJob.ExitCode)）。請教師從桌面開啟，在 HTTPS 連線核對並信任公開憑證；學生裝置信任另依校方政策派送。"
exit $installJob.ExitCode
