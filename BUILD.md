# 构建 v4.0.0

请使用 [完整工程](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v4.0.0/FrameEXIF-4.0.0-Source.zip)，包含 Android 和 Windows 两个目录及测试脚本。仓库根目录方便浏览，采用平铺结构，其中 windows.html 对应 app/index.html，index.html 对应安卓资源。GitHub 自动生成的源码包同样是平铺结构。


Android 工程位于 android，JDK 17、Gradle 8.11.1、SDK 35。构建发行版须自行配置签名。没有附带私钥。
Windows 工程位于 app。可使用 Electron 启动。将 Electron 22.3.27 Win32 ia32 或 45.8.2 Win32 x64 解压到 Win7-x86/FrameEXIF 或 Win10-11-x64/FrameEXIF，移除 resources/default_app.asar 并将 electron.exe 改为 FrameEXIF.exe，保留其余文件及许可证。需 Linux、Python3、NSIS 3.11 和可写的 /mnt/data 目录，分别运行 python pack.py Win7-x86 和 python pack.py Win10-11-x64。
双端器材和模板逻辑在 app/editor.js 和 android/src/main/assets/index.html。运行 node check.cjs 测试界面，先安装 playwright-core，并在 CHROMIUM 中指定可运行的 Chromium 路径。node update-test.cjs 可测试版本与摘要判断。
发布源为 maoyousujin-netizen/FrameEXIF 的 GitHub Latest 正式版。标签 vX.Y.Z，附件 FrameEXIF-X.Y.Z.apk、FrameEXIF-X.Y.Z-Win7-x86-Setup.exe、FrameEXIF-X.Y.Z-Win10-11-x64-Setup.exe，需提供 GitHub sha256 摘要。
