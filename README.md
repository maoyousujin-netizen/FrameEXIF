# 影框 EXIF Pro

给数码照片和胶片扫描件加边框、器材水印和拍摄参数。Android 与 Windows 都能在本地编辑，照片无需上传。

## [下载 v4.0.10](https://github.com/maoyousujin-netizen/FrameEXIF/releases/tag/v4.0.10)

| 系统 | 文件 |
| --- | --- |
| Android 12 及以上 | [APK](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v4.0.10/FrameEXIF-4.0.10.apk) · [备用 ZIP，解压后安装](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v4.0.10/FrameEXIF-4.0.10-Android.zip) |
| Windows 10 / 11 64 位 | [x64 安装程序](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v4.0.10/FrameEXIF-4.0.10-Win10-11-x64-Setup.exe) |
| Windows 7 | [x86 兼容安装程序](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v4.0.10/FrameEXIF-4.0.10-Win7-x86-Setup.exe) |

已有用户可在应用内检查更新。Windows 安装包未做代码签名。

## 从一张照片开始

1. 导入照片。简约模式从热门推荐开始，选择「自动识别」即可读取 EXIF。Windows 也可拖入照片或导入文件夹。
2. 展开边框大类，点开想看的子分类，用当前照片对比缩略图。点击喜欢的边框就能应用。
3. 胶片扫描件缺少 EXIF 时，在专业模式「器材」中选机身、胶卷和镜头，在「水印」中补填焦距、光圈、快门和 ISO。
4. 预览后保存。Windows 批量导出时再选择目标文件夹。

## 专业模式

- **器材**　按品牌和系统找镜头，例如尼康 F / Z、哈苏 V / X / H / XPan。胶卷按品牌、类型和型号选择，支持中英文搜索。
- **调整**　画幅独立于边框，可自动适配或手动设置。各滑条可单独复位。
- **水印**　可选择自动、仅品牌、详细或无水印。署名默认留空。
- **拼图**　单独进入拼图页面，组合多张照片。

## 开发与数据

[完整工程 ZIP](https://github.com/maoyousujin-netizen/FrameEXIF/releases/download/v4.0.10/FrameEXIF-4.0.10-Source.zip) 保留双端目录结构，构建请使用该包。仓库根目录平铺展示源码，index.html 对应 Android，windows.html 对应 Windows。

[更新日志](CHANGELOG.md) · [构建说明](BUILD.md) · [器材目录](CATALOG.md) · [镜头数据来源](LENS-NOTICE.txt)

镜头库使用 Lensfun 数据，相关数据遵循 CC BY-SA 3.0。
