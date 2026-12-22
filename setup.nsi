Unicode true
!include "MUI2.nsh"
!include "WinVer.nsh"
Name "影框 EXIF Pro"
OutFile "/mnt/data/FrameEXIF-4.0.10-${ARCH}-Setup.exe"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\FrameEXIF"
InstallDirRegKey HKCU "Software\FrameEXIF" "Path"
Icon "app/app.ico"
SetCompressor zlib
!define KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\FrameEXIF"
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "SimpChinese"
Function .onInit
!ifdef MODERN
 ${IfNot} ${AtLeastWin10}
 MessageBox MB_OK "请使用 Win7 x86 兼容包。"
 Abort
 ${EndIf}
!endif
FunctionEnd
Section
 SetOutPath "$INSTDIR"
 StrCpy $0 0
 waitapp:
 IfFileExists "$INSTDIR\FrameEXIF.exe" 0 copyapp
 ClearErrors
 FileOpen $1 "$INSTDIR\FrameEXIF.exe" a
 IfErrors locked
 FileClose $1
 Goto copyapp
 locked:
 Sleep 500
 IntOp $0 $0 + 1
 IntCmp $0 30 warn waitapp warn
 warn:
 MessageBox MB_RETRYCANCEL "请关闭影框再重试。" IDRETRY waitapp
 Abort
 copyapp:
 File /r "${ARCH}/FrameEXIF/*.*"
 WriteUninstaller "$INSTDIR\Uninstall.exe"
 WriteRegStr HKCU "Software\FrameEXIF" "Path" "$INSTDIR"
 WriteRegStr HKCU "${KEY}" "DisplayName" "影框 EXIF Pro"
 WriteRegStr HKCU "${KEY}" "DisplayVersion" "4.0.10"
 WriteRegStr HKCU "${KEY}" "DisplayIcon" "$INSTDIR\FrameEXIF.exe"
 WriteRegStr HKCU "${KEY}" "UninstallString" '$\"$INSTDIR\Uninstall.exe$\"'
 CreateShortcut "$DESKTOP\影框 EXIF Pro.lnk" "$INSTDIR\FrameEXIF.exe"
 CreateShortcut "$SMPROGRAMS\影框 EXIF Pro.lnk" "$INSTDIR\FrameEXIF.exe"
 Exec '"$INSTDIR\FrameEXIF.exe"'
SectionEnd
Section "Uninstall"
 !include "${ARCH}.nsh"
 Delete "$DESKTOP\影框 EXIF Pro.lnk"
 Delete "$SMPROGRAMS\影框 EXIF Pro.lnk"
 DeleteRegKey HKCU "${KEY}"
 DeleteRegKey HKCU "Software\FrameEXIF"
 Delete "$INSTDIR\Uninstall.exe"
 RMDir "$INSTDIR"
SectionEnd
