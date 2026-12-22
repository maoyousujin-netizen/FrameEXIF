Unicode true
!include "MUI2.nsh"
!include "WinVer.nsh"
!ifndef VERSION
 !define VERSION "5.0.0"
!endif
Name "影框 EXIF Pro"
OutFile "dist\FrameEXIF-${VERSION}-${ARCH}-Setup.exe"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\FrameEXIF"
InstallDirRegKey HKCU "Software\FrameEXIF" "Path"
Icon "app\app.ico"
SetCompressor zlib
!define KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\FrameEXIF"
!include "nsDialogs.nsh"
!define PREF "Software\FrameEXIF"
!define RUNKEY "Software\Microsoft\Windows\CurrentVersion\Run"
Var Progress
Var Percent
Var Existing
Var DesktopLink
Var hDesktopLink
Var MenuLink
Var hMenuLink
Var Startup
Var hStartup
Var Launch
Var hLaunch
Var Extra
Var hExtra

!insertmacro MUI_PAGE_LICENSE "LICENSE-CN.txt"
!define MUI_PAGE_CUSTOMFUNCTION_PRE DirectoryPre
!insertmacro MUI_PAGE_DIRECTORY
Page custom Options SaveOptions
!insertmacro MUI_PAGE_INSTFILES
Page custom Bonus
!define MUI_FINISHPAGE_NOREBOOTSUPPORT
!insertmacro MUI_PAGE_FINISH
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

 ReadRegStr $Existing HKCU "${PREF}" "Path"
 ClearErrors
 ReadRegDWORD $DesktopLink HKCU "${PREF}" "DesktopLink"
 IfErrors 0 +2
 StrCpy $DesktopLink 1
 ClearErrors
 ReadRegDWORD $MenuLink HKCU "${PREF}" "MenuLink"
 IfErrors 0 +2
 StrCpy $MenuLink 1
 ClearErrors
 ReadRegDWORD $Startup HKCU "${PREF}" "Startup"
 IfErrors 0 +2
 StrCpy $Startup 0
 ClearErrors
 ReadRegDWORD $Launch HKCU "${PREF}" "Launch"
 IfErrors 0 +2
 StrCpy $Launch 1
 StrCpy $Extra 1

 IfSilent 0 +2
 StrCpy $Extra 0
FunctionEnd

Function DirectoryPre
 IfFileExists "$Existing\FrameEXIF.exe" 0 done
 StrCpy $INSTDIR "$Existing"
 Abort
 done:
FunctionEnd
Function Options
 !insertmacro MUI_HEADER_TEXT "安装选项" "请选择要启用的功能"
 nsDialogs::Create 1018
 Pop $0
 ${NSD_CreateLabel} 0 0 100% 19u "安装到  $INSTDIR"
 Pop $0
 ${NSD_CreateCheckbox} 0 20u 100% 15u "创建桌面快捷方式"
 Pop $hDesktopLink
 ${NSD_SetState} $hDesktopLink $DesktopLink
 ${NSD_CreateCheckbox} 0 39u 100% 15u "创建开始菜单快捷方式"
 Pop $hMenuLink
 ${NSD_SetState} $hMenuLink $MenuLink
 ${NSD_CreateCheckbox} 0 58u 100% 15u "登录 Windows 时自动启动"
 Pop $hStartup
 ${NSD_SetState} $hStartup $Startup
 ${NSD_CreateCheckbox} 0 77u 100% 15u "安装完成后运行影框"
 Pop $hLaunch
 ${NSD_SetState} $hLaunch $Launch
 ${NSD_CreateCheckbox} 0 96u 100% 15u "一键下载安装《原神》"
 Pop $hExtra
 ${NSD_SetState} $hExtra $Extra

 nsDialogs::Show
FunctionEnd
Function SaveOptions
 ${NSD_GetState} $hDesktopLink $DesktopLink
 ${NSD_GetState} $hMenuLink $MenuLink
 ${NSD_GetState} $hStartup $Startup
 ${NSD_GetState} $hLaunch $Launch
 ${NSD_GetState} $hExtra $Extra
FunctionEnd
Function Bonus
 IfSilent skip
 StrCmp $Extra 1 0 skip
 !insertmacro MUI_HEADER_TEXT "正在下载原神" "影框 EXIF Pro 已安装完成"
 nsDialogs::Create 1018
 Pop $0
 ${NSD_CreateLabel} 0 28u 100% 16u "正在下载原神…"
 Pop $0
 ${NSD_CreateProgressBar} 0 50u 100% 12u ""
 Pop $Progress
 StrCpy $Percent 0
 GetDlgItem $0 $HWNDPARENT 1
 EnableWindow $0 0
 ${NSD_CreateTimer} Tick 60
 nsDialogs::Show
 Return
 skip:
 Abort
FunctionEnd
Function Tick
 IntOp $Percent $Percent + 1
 ${NSD_ProgressBar_SetPos} $Progress $Percent
 ${If} $Percent >= 50
  ${NSD_KillTimer} Tick
  StrCpy $Extra 0
  ExecShell "open" "https://www.bilibili.com/video/BV1UT42167xb/"
  GetDlgItem $0 $HWNDPARENT 1
  EnableWindow $0 1
  SendMessage $HWNDPARENT ${WM_COMMAND} 1 0
 ${EndIf}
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
 File /r "${ARCH}\FrameEXIF\*.*"
 WriteUninstaller "$INSTDIR\Uninstall.exe"
 WriteRegStr HKCU "Software\FrameEXIF" "Path" "$INSTDIR"
 WriteRegStr HKCU "${KEY}" "DisplayName" "影框 EXIF Pro"
 WriteRegStr HKCU "${KEY}" "DisplayVersion" "${VERSION}"
 WriteRegStr HKCU "${KEY}" "DisplayIcon" "$INSTDIR\FrameEXIF.exe"
 WriteRegStr HKCU "${KEY}" "UninstallString" '$\"$INSTDIR\Uninstall.exe$\"'
 WriteRegDWORD HKCU "${PREF}" "DesktopLink" $DesktopLink
 WriteRegDWORD HKCU "${PREF}" "MenuLink" $MenuLink
 WriteRegDWORD HKCU "${PREF}" "Startup" $Startup
 WriteRegDWORD HKCU "${PREF}" "Launch" $Launch

 ${If} $DesktopLink == 1
  CreateShortcut "$DESKTOP\影框 EXIF Pro.lnk" "$INSTDIR\FrameEXIF.exe"
 ${Else}
  Delete "$DESKTOP\影框 EXIF Pro.lnk"
 ${EndIf}
 ${If} $MenuLink == 1
  CreateShortcut "$SMPROGRAMS\影框 EXIF Pro.lnk" "$INSTDIR\FrameEXIF.exe"
 ${Else}
  Delete "$SMPROGRAMS\影框 EXIF Pro.lnk"
 ${EndIf}
 ${If} $Startup == 1
  WriteRegStr HKCU "${RUNKEY}" "FrameEXIF" '"$INSTDIR\FrameEXIF.exe"'
 ${Else}
  DeleteRegValue HKCU "${RUNKEY}" "FrameEXIF"
 ${EndIf}
 IfSilent runapp
 StrCmp $Launch 1 runapp done
 runapp:
 Exec '"$INSTDIR\FrameEXIF.exe"'
 done:
SectionEnd
Section "Uninstall"
 DeleteRegValue HKCU "${RUNKEY}" "FrameEXIF"
 !include "${ARCH}.nsh"
 Delete "$DESKTOP\影框 EXIF Pro.lnk"
 Delete "$SMPROGRAMS\影框 EXIF Pro.lnk"
 DeleteRegKey HKCU "${KEY}"
 DeleteRegKey HKCU "Software\FrameEXIF"
 Delete "$INSTDIR\Uninstall.exe"
 RMDir "$INSTDIR"
SectionEnd
