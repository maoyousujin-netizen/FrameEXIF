# 影框 EXIF Pro

在 Android 和 Windows 上为照片添加边框、拍摄参数和胶卷标识。照片在本机处理，支持简约与专业两种模式。

## 下载 v3.1.3

| 平台 | 下载 | 使用方法 |
| --- | --- | --- |
| Android 12 及以上 | [APK](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v3.1.3/FrameEXIF-3.1.3.apk) | 同签名旧版可覆盖安装 |
| Windows 10 / 11 64 位 | [x64 便携版](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v3.1.3/FrameEXIF-3.1.3-Win10-11-x64.zip) | 完整解压，运行 FrameEXIF.exe |
| Windows 7 32 / 64 位 | [x86 兼容版](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v3.1.3/FrameEXIF-3.1.3-Win7-x86.zip) | 完整解压，运行 FrameEXIF.exe |

Windows 版未进行代码签名。Win7 兼容包使用已停止维护的 Electron 22，建议仅离线处理可信照片。当前版本已测试编辑界面与文件写入，尚未在目标系统真机上完成验证。

[更新日志](./CHANGELOG.md) · [构建说明](./BUILD.md) · [Android 工程](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v3.1.3/FrameEXIF-Source-3.1.3.zip) · [Windows 源码](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v3.1.3/FrameEXIF-Windows-Source-3.1.3.zip)

## 快速上手

1. 导入照片，选用「自动识别」读取已有的拍摄参数，或按品牌、机型、胶卷搜索边框。
2. 选择「品牌 → 胶片机」后点击「选胶卷」，也可以先选胶卷再点「配胶片机」。例如，可为哈苏 503CW 搭配 Kodak Portra 400。胶卷型号由用户指定，未选择机身时不会带入数码相机参数。
3. Android 简约模式可直接保存。Windows 版按 Ctrl+O 添加照片，方向键切换，Ctrl+S 打开导出窗口，选择单张或整批及保存位置。
4. 将多张照片合成一张请使用独立的「拼图」页面。

## 功能

- 408 个边框选项（含品牌和胶卷变体），208 个数码机型、260 条胶片机记录、150 个胶卷选项。普通胶卷与机身的实际画幅兼容性需自行核对。
- 独立画幅设置，支持 135、XPan、645、6×6 至 6×24 等 10 种规格。
- 支持裁切调直、留白、图文水印、批量导出和本机预设。摄影师署名默认留空。
- 白天、夜间、跟随系统、七种主题色、自选颜色和透明磨砂面板。

## 反馈

请通过 Issues 提供系统版本、软件版本、模板名称和复现步骤。大尺寸照片导出遇到内存不足时可尝试 4K 模式或分批处理。
