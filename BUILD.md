# 开发构建

请下载并解压 [FrameEXIF-Source-3.1.2.zip](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v3.1.2/FrameEXIF-Source-3.1.2.zip)。仓库首页为方便浏览采用平铺结构，GitHub 自动生成的 Source code 压缩包也采用平铺结构。

使用 JDK 17、Gradle 8.11.1 和 Android SDK Platform 35。设置 ANDROID_HOME 后在项目根目录运行：

    gradle assembleDebug

调试包输出到 build/outputs/apk/debug/。发布签名由维护者单独保管。调试包与正式包签名不同，请在独立设备或模拟器测试。

地图轮廓使用 Natural Earth 1:110m Land 公共领域数据，来源 https://www.naturalearthdata.com/ 。
