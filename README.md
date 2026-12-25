# 影框 EXIF Pro 5.1.0

面向专业摄影师、摄影爱好者与胶片用户的本地离线照片装裱、水印与拼图工具（Windows 7/10/11 & Android 12+）。

## 5.1.0 核心特性

- **164 款零重复精选模板（全库查重精炼）**：统一模板广场（支持 **上新** / **推荐** / 品牌摄影 / 极简画廊 / 胶片暗房 / 拍立得 / 电影杂志 / 人文旅行 / **奶蛙专区** / **节日限定** / 创意社交，支持收藏、最近使用、实时搜索与货架/网格切换）。
- **全年 12 大节日限定框（每节 6 款 · 共 72 款，节前后 15 天自动解锁）**：内置 2025–2040 完全离线公农历算法，覆盖元旦、春节、元宵、情人节、春日樱花踏青、五一、端午、七夕、中秋、国庆、万圣节、圣诞节 12 大节日，每节 6 款均带明确标志节日元素；收藏或存入预设后永久可用，亦可在广场/设置中随时开启往期节日归档。
- **奶蛙专区（23 款）**：包含 1:1 精准还原的 6 款奶蛙家族高饱和撞色专属角色框（奶蛙 / 小奶蛙 / 奶鼠 / 奶蛋 / 奶猫 / 奶狗）与 10 款艺术史解构精修框。
- **10 款博物馆艺术媒介边框**：铜版画凹痕、法式鎏金油画框、19 世纪蓝晒、日式金缮、孔版 RISO、博物干花标本、清水混凝土、现代花窗、高透亚克力金属钉、宋式绫绢立轴。
- **点击模板即刻实时编辑**：无需先导入照片、不强迫弹出选图框；内置 4 种比例防盗水印示例图实时调参，支持单张/多张照片、整个文件夹以及直接拖拽多张照片导入。
- **每款模板专属动态参数面板**：仅展示当前模板真正生效的参数，支持模板独立参数记忆、单滑杆 `↺` 复位、分组复位、模板复位、复制/粘贴参数与预设保存。
- **全模板通用双语器材与胶片库**：中英文双语标注 **50 个胶片品牌 276 款真实胶卷**、**47 个镜头品牌 1,392 款镜头** 与 **70+ 相机/手机/电影机/无人机品牌**；真实胶卷与数码胶片模拟明确区分，并可在任意模板中一键启用展示。
- **自动更新推送弹窗**：检测到 GitHub 新版发布时主动弹出更新日志与下载指引，支持勾选「不再提示此版本」或关闭自动提醒。
- **自由水印图层与拼图工坊**：支持本机持久化多水印库（PNG / JPG / WebP + 安全净化 SVG）、画面拖动与磁吸辅助线、全局撤销/重做，以及打通全模板库的横拼/竖拼/网格/自由拼图工坊。

## 模块化源码结构

- `src/data/`：`equipment.js` + `equipment_extra.js`（双语器材与胶卷库）、`naiwa_sprites.js`（奶蛙家族精灵素材）。
- `src/core/`：`exif.js`（二进制 EXIF/XMP 解析）、`badges.js`（45+ 矢量品牌徽标）、`seasons.js`（2025–2040 离线公农历节日引擎）、`catalog.js`（164 款精选模板目录、专属参数 Schema 与旧版 ID 无缝迁移映射）、`state.js`（统一单状态引擎与撤销/重做）。
- `src/render/`：`core22.js`、`fineart.js`、`naiwa16.js`、`holidays.js`、`holidays_extra.js`、`xmas16.js`、`legacy_raw.js`、`pipeline.js`。
- `src/ui/`：`styles.css`、`shell.html`、`gear_picker.js`、`watermark_ui.js`、`collage_ui.js`、`export_ui.js`、`app.js`。

## 本机 Windows 一键双端构建

本机工具链安装于 `D:\DevTools`（JDK 17、Gradle 8.11.1、Android SDK 35、NSIS 3.11、Electron 22.3.27 ia32 & Electron 45.8.2 x64）。

双击运行 `build-all.bat` 或在终端执行：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\build-all.ps1
```

所有构建产物统一输出至 `dist/`：
- `FrameEXIF-5.1.0-Win10-11-x64-Setup.exe`（Windows 10/11 64 位安装程序）
- `FrameEXIF-5.1.0-Win7-x86-Setup.exe`（Windows 7 32 位兼容安装程序）
- `FrameEXIF-5.1.0.apk`（正式签名版 Android APK）
- `FrameEXIF-5.1.0-Android-Backup.zip`（安卓备用包，含正式 APK 与离线单页 HTML）
- `FrameEXIF-5.1.0-Source.zip`（完整源码包，严禁包含任何签名密钥文件）
- `SHA256SUMS.txt`（全部产物 SHA-256 摘要）

### Android 正式版签名配置

正式签名密钥存放于项目源码目录之外的 `D:\影框\FrameEXIF-Signing\`（含 `release.p12` 与 `keystore.properties`，严禁提交至 GitHub 或打入公开源码包）。运行 `build-all.bat` 时会自动读取外部签名配置并生成正式签名版 `dist/FrameEXIF-5.1.0.apk`，若缺失签名配置则会立即中止正式构建，不会使用调试密钥替代。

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
