<#
.SYNOPSIS
  FrameEXIF Pro 5.0 One-Click Windows & Android Release Build Script
  Reads official Android signing config from ..\FrameEXIF-Signing\keystore.properties
  Outputs all artifacts to .\dist\
#>
param(
  [switch]$SkipTests,
  [switch]$SkipWindows,
  [switch]$SkipAndroid,
  [switch]$DebugApk
)

$ErrorActionPreference = 'Stop'
$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ROOT

# 1. Configure D:\DevTools toolchain paths (without touching C:)
$DEV = 'D:\DevTools'
if (Test-Path "$DEV\jdk-17") { $env:JAVA_HOME = "$DEV\jdk-17" }
if (Test-Path "$DEV\android-sdk") {
  $env:ANDROID_HOME = "$DEV\android-sdk"
  $env:ANDROID_SDK_ROOT = "$DEV\android-sdk"
}
if (Test-Path "$DEV\.android") { $env:ANDROID_USER_HOME = "$DEV\.android" }
if (Test-Path "$DEV\.gradle") { $env:GRADLE_USER_HOME = "$DEV\.gradle" }
$env:PATH = "$DEV\jdk-17\bin;$DEV\gradle-8.11.1\bin;$DEV\android-sdk\platform-tools;$DEV\nsis;$env:PATH"

$pkg = Get-Content "$ROOT\app\package.json" -Raw | ConvertFrom-Json
$VER = $pkg.version
$DIST = Join-Path $ROOT 'dist'
New-Item -ItemType Directory -Force -Path $DIST | Out-Null

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  FrameEXIF Pro v$VER - Dual-Platform Build Pipeline" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

# Step 1: Bundle modular src/ -> app/ and android/src/main/assets/index.html
Write-Host "`n[1/5] Bundling modular web core for Windows & Android..." -ForegroundColor Yellow
& node "$ROOT\scripts\build-web.cjs"
if ($LASTEXITCODE -ne 0) { throw "Web bundle failed" }

# Step 2: Automated Playwright dual-platform verification
if (-not $SkipTests -and (Test-Path "$DEV\node_tools\node_modules\playwright-core")) {
  Write-Host "`n[2/5] Running automated Desktop + Mobile browser verification..." -ForegroundColor Yellow
  & node "$ROOT\tests\verify-5.0.cjs"
  if ($LASTEXITCODE -ne 0) { throw "Verification tests failed" }
} else {
  Write-Host "`n[2/5] Skipping Playwright verification." -ForegroundColor DarkGray
}

# Step 3: Windows Setup Installers (Win7-x86 & Win10-11-x64)
if (-not $SkipWindows) {
  Write-Host "`n[3/5] Building Windows Installers (Win7-x86 & Win10-11-x64)..." -ForegroundColor Yellow
  & python "$ROOT\pack.py" Win7-x86
  if ($LASTEXITCODE -ne 0) { throw "Win7-x86 build failed" }
  & python "$ROOT\pack.py" Win10-11-x64
  if ($LASTEXITCODE -ne 0) { throw "Win10-11-x64 build failed" }
}

# Step 4: Android APK + Android Backup ZIP
if (-not $SkipAndroid) {
  Write-Host "`n[4/5] Building Android APK..." -ForegroundColor Yellow
  $extSignDir = if ($env:FRAMEEXIF_SIGNING_DIR) { $env:FRAMEEXIF_SIGNING_DIR } else { Join-Path (Split-Path -Parent $ROOT) 'FrameEXIF-Signing' }
  $extProps = Join-Path $extSignDir 'keystore.properties'
  $extP12 = Join-Path $extSignDir 'release.p12'
  $hasReleaseSigning = (Test-Path $extProps) -and (Test-Path $extP12)

  Push-Location "$ROOT\android"
  if ($DebugApk) {
    Write-Host "  -> Building Debug APK (-DebugApk requested)..." -ForegroundColor DarkYellow
    & gradle assembleDebug --no-daemon
    if ($LASTEXITCODE -ne 0) { Pop-Location; throw "Gradle assembleDebug failed" }
    $apkSrc = (Get-ChildItem "$ROOT\android\build\outputs\apk\debug\*.apk" | Select-Object -First 1).FullName
    $apkOut = "$DIST\FrameEXIF-$VER-debug.apk"
  } else {
    if (-not $hasReleaseSigning) {
      Pop-Location
      throw "Official release signing config missing! Expected $extProps and $extP12. Aborting release build (will NOT substitute debug key)."
    }
    Write-Host "  -> External official release signing detected ($extSignDir). Building signed Release APK..." -ForegroundColor Green
    & gradle assembleRelease --no-daemon
    if ($LASTEXITCODE -ne 0) { Pop-Location; throw "Gradle assembleRelease failed" }
    $apkSrc = (Get-ChildItem "$ROOT\android\build\outputs\apk\release\*.apk" | Where-Object { $_.Name -notmatch 'unsigned' } | Select-Object -First 1).FullName
    if (-not $apkSrc) { Pop-Location; throw "Signed release APK not found in build outputs!" }
    $apkOut = "$DIST\FrameEXIF-$VER.apk"
    # Clean any stale debug apk from dist
    Remove-Item -Force "$DIST\FrameEXIF-$VER-debug.apk" -ErrorAction SilentlyContinue
  }
  Pop-Location

  Copy-Item -Force $apkSrc $apkOut
  Write-Host "[OK] Built $apkOut" -ForegroundColor Green

  # Verify APK signature with Android SDK apksigner
  $apksigner = Join-Path $DEV 'android-sdk\build-tools\35.0.0\apksigner.bat'
  if (Test-Path $apksigner) {
    Write-Host "  -> Verifying APK signature via apksigner..." -ForegroundColor Cyan
    & $apksigner verify --verbose --print-certs $apkOut
    if ($LASTEXITCODE -ne 0) { throw "apksigner verification failed!" }
  }

  # Android Backup ZIP (Official APK + standalone offline HTML + licenses)
  $backupZip = "$DIST\FrameEXIF-$VER-Android-Backup.zip"
  if (Test-Path $backupZip) { Remove-Item -Force $backupZip }
  $stageBak = Join-Path $DIST '_stage_android_bak'
  if (Test-Path $stageBak) { Remove-Item -Recurse -Force $stageBak }
  New-Item -ItemType Directory -Force -Path $stageBak | Out-Null
  Copy-Item $apkOut $stageBak
  Copy-Item "$ROOT\android\src\main\assets\index.html" (Join-Path $stageBak "FrameEXIF-$VER-Offline.html")
  Copy-Item "$ROOT\LICENSE", "$ROOT\LICENSE-CN.txt", "$ROOT\LENS-NOTICE.txt" $stageBak
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  [System.IO.Compression.ZipFile]::CreateFromDirectory($stageBak, $backupZip)
  Remove-Item -Recurse -Force $stageBak
  Write-Host "[OK] Built $backupZip" -ForegroundColor Green
}

# Step 5: Complete Source Archive (strictly excluding ALL signing keys & configs!) + SHA-256 Checksums
Write-Host "`n[5/5] Creating complete Source ZIP (signing files strictly excluded) and SHA-256 checksums..." -ForegroundColor Yellow
$srcZip = "$DIST\FrameEXIF-$VER-Source.zip"
if (Test-Path $srcZip) { Remove-Item -Force $srcZip }
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open($srcZip, 'Create')
$excludeRegex = '^(dist|Win7-x86|Win10-11-x64|FrameEXIF-Signing|android\\\.gradle|android\\build|node_modules|\.git)(\\|$)|\.(nsh|apk|exe|p12|pfx|jks|keystore)$|(^|\\)keystore\.properties$'
Get-ChildItem -Path $ROOT -Recurse -File | ForEach-Object {
  $rel = $_.FullName.Substring($ROOT.Length + 1)
  if ($rel -notmatch $excludeRegex) {
    $entryName = $rel.Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $entryName, 'Optimal') | Out-Null
  }
}
$zip.Dispose()

# Generate SHA256SUMS.txt
$sums = Get-ChildItem -Path $DIST -File | Where-Object { $_.Name -ne 'SHA256SUMS.txt' } | Sort-Object Name | ForEach-Object {
  $h = (Get-FileHash -Path $_.FullName -Algorithm SHA256).Hash.ToLower()
  "$h  $($_.Name)"
}
$sums | Set-Content -Encoding UTF8 "$DIST\SHA256SUMS.txt"

Write-Host "`n==================== BUILD COMPLETE ====================" -ForegroundColor Green
Get-ChildItem -Path $DIST -File | Sort-Object Name | Select-Object Name, @{N='SizeMB';E={[math]::Round($_.Length/1MB,2)}} | Format-Table -AutoSize
