# 影框 EXIF Pro 5.0.0

面向专业摄影师、摄影爱好者与胶片用户的本地离线照片装裱、水印与拼图工具（Windows 7/10/11 & Android 12+）。

## 5.0.0 核心改进

- **统一模板广场 ⇄ 专注编辑工作台**：彻底消除旧版新广场与旧工作台割裂的问题，整合为 **113 款零重复精品模板**（支持分类浏览、最近使用、收藏夹、实时搜索、货架/网格切换）。
- **点击模板即刻实时编辑**：无需先导入照片、不强迫弹出选图框；点击任意边框直接进入专属编辑台，内置横图 3:2 / 宽幅 21:9 / 竖图 3:4 / 方图 1:1 示例图实时调参，随时导入单张、多张照片或整个文件夹。
- **每款模板专属动态参数面板**：仅展示当前模板真正生效的参数（绝无无效占位项），支持模板独立参数记忆、单滑杆 `↺` 复位、分组复位、模板复位、复制/粘贴参数与预设保存。
- **全模板通用胶卷品牌与胶片模拟（中英文双语标注）**：完整覆盖 **50 个双语胶片品牌 276 款真实胶卷**、**47 个双语镜头品牌 1,392 款镜头** 与 **70+ 双语相机/手机/电影机/无人机品牌**；真实胶卷与数码胶片模拟明确区分，并可在**任意模板**中作为自定义选项启用与展示。
- **自动更新推送弹窗**：自 5.0.0 起支持启动检查更新并主动弹出更新详情弹窗，支持查看更新日志、一键下载校验安装，并允许勾选「不再提示此版本」或「不再自动弹出提醒」。
- **自由水印图层与本机素材库**：支持透明 PNG / JPG / WebP 与安全净化 SVG 导入、本机持久化多水印管理、画面直接拖动与磁吸居中辅助线、空默认文字、撤销/重做。
- **拼图工坊**：支持横拼、竖拼、网格、自由拼、拖动调序、单张独立裁切，并全面打通统一模板库（支持整体套框与单张独立套框，绝不将首张 EXIF 误用到整张拼图）。

## 模块化源码结构

- `src/data/equipment.js`：相机、镜头（Lensfun CC BY-SA 3.0）、胶卷（37 品牌 219 款）、数码胶片模拟、海岸线矢量与许可声明。
- `src/core/`：`exif.js`（原生二进制 EXIF/XMP 解析）、`badges.js`（45+ 矢量品牌徽标）、`catalog.js`（113 款统一模板目录、专属参数 Schema 与旧版 ID 迁移映射）、`state.js`（统一单状态引擎与撤销/重做）。
- `src/render/`：`core22.js`、`naiwa16.js`、`xmas16.js`、`legacy_raw.js`、`pipeline.js`（统一预览与高清导出渲染管线 + 拼图引擎）。
- `src/ui/`：`styles.css`、`shell.html`、`gear_picker.js`、`watermark_ui.js`、`collage_ui.js`、`export_ui.js`、`app.js`。

## 本机 Windows 一键双端构建

本机工具链安装于 `D:\DevTools`（JDK 17、Gradle 8.11.1、Android SDK 35、NSIS 3.11、Electron 22.3.27 ia32 & Electron 45.8.2 x64）。

双击运行 `build-all.bat` 或在终端执行：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\build-all.ps1
```

所有构建产物统一输出至 `dist/`：
- `FrameEXIF-5.0.0-Win10-11-x64-Setup.exe`（Windows 10/11 64 位安装程序）
- `FrameEXIF-5.0.0-Win7-x86-Setup.exe`（Windows 7 32 位兼容安装程序）
- `FrameEXIF-5.0.0.apk`（配置正式签名后）或 `FrameEXIF-5.0.0-debug.apk`（未配置正式签名时的可安装测试包）
- `FrameEXIF-5.0.0-Android-Backup.zip`（安卓备用包，含 APK 与离线单页 HTML）
- `FrameEXIF-5.0.0-Source.zip`（完整源码包）
- `SHA256SUMS.txt`（全部产物 SHA-256 摘要）

### Android 正式版签名配置

正式签名密钥存放于项目源码目录之外的 `D:\影框\FrameEXIF-Signing\`（含 `release.p12` 与 `keystore.properties`，严禁提交至 GitHub 或打入公开源码包）。运行 `build-all.bat` 时会自动读取外部签名配置并生成正式签名版 `dist/FrameEXIF-5.0.0.apk`，若缺失签名配置则会立即中止正式构建，不会使用调试密钥替代。

## 自动化验证

```powershell
node scripts/build-web.cjs
node tests/verify-5.0.cjs
```

## 许可协议、隐私与免责声明

- **项目源代码与界面**：采用 [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0)（详见 `LICENSE` 与 `LICENSE-CN.txt`）。允许免费自用、学习、修改与非商业性二创，**严禁倒卖、捆绑收费、付费群引流或商业分发**。
- **用户导出作品权利**：非商用限制仅约束软件本身，**不限制您通过本软件导出的照片**（可用于个人发表或商业摄影交付）。
- **镜头数据库 (`lenses.json`)**：部分整理自 [Lensfun](https://github.com/lensfun/lensfun) 项目，**单独继续遵循 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) 协议共享**，详见 `LENS-NOTICE.txt`。
- **商标声明**：软件内涉及的所有相机、镜头及胶片品牌名称与徽标归各自权利人所有，本项目为独立免费辅助工具，与上述厂商无官方关联。
