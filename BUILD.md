# 开发构建

使用 JDK 17、Gradle 8.11.1 和 Android SDK Platform 35。设置 ANDROID_HOME 后在项目根目录运行：

    gradle assembleDebug

调试包输出到 build/outputs/apk/debug/。发布签名由维护者单独保管。调试包与正式包签名不同，请在独立设备或模拟器测试。

地图轮廓使用 Natural Earth 1:110m Land 公共领域数据，来源 https://www.naturalearthdata.com/ 。
