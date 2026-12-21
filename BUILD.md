# 开发构建

## Android

请下载并解压 [FrameEXIF-Source-3.1.3.zip](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v3.1.3/FrameEXIF-Source-3.1.3.zip)。仓库首页为方便浏览采用平铺结构，GitHub 自动生成的 Source code 压缩包也采用平铺结构。

使用 JDK 17、Gradle 8.11.1 和 Android SDK Platform 35。设置 ANDROID_HOME 后在项目根目录运行：

    gradle assembleDebug

调试包输出到 build/outputs/apk/debug/。发布签名由维护者单独保管。调试包与正式包签名不同，请在独立设备或模拟器测试。

地图轮廓使用 Natural Earth 1:110m Land 公共领域数据，来源 https://www.naturalearthdata.com/ 。

## Windows

下载 [Windows 工程 ZIP](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v3.1.3/FrameEXIF-Windows-Source-3.1.3.zip)，解压后进入含 package.json 的目录。使用对应 Windows Electron 运行包，开发时通过 electron . 启动。发行版使用的 Electron 版本为 Win7 x86 的 22.3.27 和 Win10/11 x64 的 45.8.2。

手动打包时将工程目录内七个文件复制到 Electron 的 resources/app 下，移除默认示例 resources/default_app.asar，保留其他组件和许可证。可将 electron.exe 改名为 FrameEXIF.exe。应用图标和文件版本信息可通过资源编辑工具设置。

仓库首页为平铺结构，Windows 入口 windows.html 在工程内名为 index.html。其余 Windows 文件为 main.js、preload.js、editor.js、write.js、app.ico、package.json。根目录的 index.html 供 Android 使用。
