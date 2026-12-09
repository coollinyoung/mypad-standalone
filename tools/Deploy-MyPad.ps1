<# 資訊組派送：核對檔案後靜默全機安裝，不啟動服務、不改防火牆或資料。 #>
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
$installJob = Start-Process -FilePath $resolvedInstaller -ArgumentList @('/S','/allusers') -WindowStyle Hidden -Wait -PassThru
if ($installJob.ExitCode -notin @(0,3010)) { throw "安裝未完成，結束碼：$($installJob.ExitCode)" }
Write-Output "MyPad 安裝完成（結束碼 $($installJob.ExitCode)）。請教師從桌面開啟。"
exit $installJob.ExitCode
