// ============================================================================
// FrameEXIF Pro 5.0 - Unified Curated Template Catalog & Per-Template Schemas
// ~96 zero-duplicate quality templates + Legacy ID Migration Map
// ============================================================================

const CATEGORIES = [
  { id: 'all',      label: '全部模板',     short: '全部' },
  { id: 'hot',      label: '热门推荐',     short: '热门' },
  { id: 'brand',    label: '品牌摄影',     short: '品牌' },
  { id: 'gallery',  label: '极简画廊',     short: '画廊' },
  { id: 'film',     label: '胶片暗房',     short: '胶片' },
  { id: 'polaroid', label: '拍立得即时',   short: '拍立得' },
  { id: 'cinema',   label: '电影与杂志',   short: '电影杂志' },
  { id: 'travel',   label: '人文与旅行',   short: '人文旅行' },
  { id: 'art',      label: '奶家抽象艺术', short: '奶家艺术' },
  { id: 'xmas',     label: '节日限定',     short: '节日' },
  { id: 'creative', label: '创意与社交',   short: '创意社交' }
];

// Reusable parameter field builders (each field renders directly in the dynamic inspector)
const P = {
  seg: (key, label, def, options, group = '外观') => ({ type: 'seg', key, label, def, options, group }),
  range: (key, label, def, min, max, unit = '', step = 1, group = '排版') => ({ type: 'range', key, label, def, min, max, unit, step, group }),
  toggle: (key, label, def, group = '元素') => ({ type: 'toggle', key, label, def, group }),
  text: (key, label, def, placeholder = '', group = '文案') => ({ type: 'text', key, label, def, placeholder, group }),
  color: (key, label, def, showWhen = null, group = '外观') => ({ type: 'color', key, label, def, showWhen, group }),
  badge: (key = 'badgeVariant', label = '品牌徽标样式', group = '品牌') => ({ type: 'badge', key, label, def: 'auto', group }),
  paint: (group = '外观') => [
    { type: 'seg', key: 'paint', label: '边框底色模式', def: '', options: [['', '默认'], ['auto', '照片取色'], ['custom', '自选底色']], group },
    { type: 'color', key: 'ink', label: '自选底色', def: '#f6f2e9', showWhen: { key: 'paint', val: 'custom' }, group }
  ]
};

const PAD = (def = 10, min = 0, max = 25, label = '边框留白') => P.range('pad', label, def, min, max, '%', 1, '排版');
const FONT = (def = 100) => P.range('fontScale', '字号缩放', def, 65, 145, '%', 1, '排版');
const RADIUS = (def = 0, max = 60) => P.range('radius', '照片圆角', def, 0, max, 'px', 1, '排版');

const NAIWA_PARAMS = [
  P.seg('palette', '艺术配色', 'orig', [['orig', '原典明黄'], ['constr', '构成红黄黑'], ['morandi', '莫兰迪'], ['noir', '暗夜黑金']], '外观'),
  P.toggle('forceDark', '暗馆深底', false, '外观'),
  P.toggle('grain', '艺术纸张肌理', true, '外观'),
  P.text('customTitle', '展签自定义标题', '', '留空使用默认馆藏编号', '文案'),
  PAD(10, 0, 22),
  RADIUS(0, 40),
  FONT(100)
];

const XMAS_PARAMS = [
  P.seg('palette', '冬日配色', 'classic', [['classic', '松红金'], ['nordic', '北欧冷松'], ['crimson', '绯红绒金'], ['midnight', '暗夜雪光']], '外观'),
  P.toggle('showDecor', '星芒与节日装饰', true, '元素'),
  P.toggle('grain', '棉纸雪纹肌理', true, '外观'),
  P.text('holidayText', '节日落款 / 祝福语', '', '如 MERRY CHRISTMAS · 2026', '文案'),
  PAD(10, 0, 22),
  RADIUS(0, 40),
  FONT(100)
];

const LEGACY_STD = (extra = [], padDef = 10) => [
  ...extra,
  ...P.paint('外观'),
  PAD(padDef, 0, 22),
  FONT(100)
];

const TEMPLATE_CATALOG = [
  // ==================== 品牌摄影 (brand) ====================
  {
    id: 'leica_classic', engine: 'core', cat: 'brand', hot: true,
    name: '徕卡经典底栏', desc: '经典白/暗夜双色 · 徽标分割线 · 人文摄影底栏',
    tags: 'leica 徕卡 白底 黑底 底栏 红标 人文',
    params: [
      P.seg('theme', '底栏配色', 'white', [['white', '经典纯白'], ['warm', '暖灰相纸'], ['dark', '暗夜纯黑']], '外观'),
      P.seg('brandPos', '信息布局', 'split', [['split', '左右经典'], ['center', '居中对称']], '外观'),
      P.toggle('showLogo', '显示品牌徽标', true, '元素'),
      P.badge('badgeVariant', '徽标样式', '元素'),
      P.toggle('showDivider', '显示竖向分割线', true, '元素'),
      P.range('barHeight', '底栏高度', 100, 75, 145, '%', 1, '排版'),
      PAD(8, 0, 22, '四边留白'),
      RADIUS(0, 40),
      FONT(100)
    ]
  },
  {
    id: 'brand_bar', engine: 'legacy', cat: 'brand', hot: true,
    name: '全品牌大师底栏', desc: '45+ 彩色矢量品牌徽标 · 署名/参数自由组合',
    tags: 'sony zeiss canon nikon fuji apple xiaomi vivo oppo 品牌 徽标 底栏',
    params: [
      P.seg('theme', '底栏配色', 'white', [['white', '经典纯白'], ['black', '暗夜纯黑']], '外观'),
      P.seg('barRight', '右侧内容', 'both', [['sig', '手写署名'], ['params', '拍摄参数'], ['both', '署名+参数']], '元素'),
      P.toggle('showBadge', '显示品牌徽标', true, '元素'),
      P.badge('badgeVariant', '同品牌徽标选择', '元素'),
      PAD(10, 4, 20, '底栏留白'),
      RADIUS(0, 40),
      FONT(100)
    ]
  },
  {
    id: 'hasselblad_master', engine: 'core', cat: 'brand', hot: true,
    name: '哈苏大师底栏', desc: '宽字距字标 · 标志性橙色强调条 · 中画幅克制留白',
    tags: 'hasselblad 哈苏 中画幅 x2d 橙标 大师',
    params: [
      P.seg('theme', '底栏配色', 'white', [['white', '纯白'], ['warm', '暖白'], ['dark', '暗夜']], '外观'),
      P.toggle('accentBar', '哈苏橙色强调条', true, '元素'),
      P.range('letterSpacing', '字标字间距', 1, 1, 3, '倍', 1, '排版'),
      PAD(10, 0, 22),
      RADIUS(0, 40),
      FONT(100)
    ]
  },
  {
    id: 'fuji_recipe', engine: 'core', cat: 'brand', hot: true,
    name: '富士胶片配方框', desc: '微暖相纸底 · 胶片模拟/真实胶卷胶囊标签',
    tags: 'fujifilm 富士 配方 胶片模拟 classic chrome nc',
    params: [
      P.seg('paper', '相纸底色', 'warm', [['warm', '微暖相纸'], ['white', '纯白'], ['dark', '炭黑']], '外观'),
      P.seg('pillTone', '标签配色', 'classic', [['classic', '极简墨色'], ['fuji_green', '富士绿'], ['red', '经典红'], ['amber', '暖琥珀']], '外观'),
      P.seg('pillStyle', '标签样式', 'outline', [['outline', '描边胶囊'], ['solid', '实心胶囊']], '外观'),
      PAD(10, 0, 22),
      RADIUS(0, 40),
      FONT(100)
    ]
  },
  {
    id: 'ricoh_gr', engine: 'core', cat: 'brand',
    name: '理光 GR 街拍框', desc: '利落细边 · GR 徽标 · 等宽极简街拍注记',
    tags: 'ricoh gr 理光 街拍 黑边 扫街',
    params: [
      P.seg('theme', '边框配色', 'dark', [['dark', '纯黑街拍'], ['white', '极简纯白']], '外观'),
      P.toggle('showLogo', '显示品牌徽标', true, '元素'),
      P.badge('badgeVariant', '徽标样式', '元素'),
      PAD(8, 0, 20),
      RADIUS(0, 30),
      FONT(100)
    ]
  },
  {
    id: 'zeiss_sony', engine: 'core', cat: 'brand',
    name: '蔡司 / 索尼专业底栏', desc: '左机身镜头 · 右蓝标/α标与曝光参数',
    tags: 'sony zeiss 索尼 蔡司 蓝标 橙标 专业',
    params: [
      P.seg('theme', '底栏配色', 'white', [['white', '经典纯白'], ['dark', '暗夜纯黑']], '外观'),
      P.toggle('showLogo', '显示品牌徽标', true, '元素'),
      P.badge('badgeVariant', '徽标样式', '元素'),
      P.toggle('showDivider', '显示竖向分割线', true, '元素'),
      PAD(8, 0, 20),
      RADIUS(0, 40),
      FONT(100)
    ]
  },
  {
    id: 'brand_gallery', engine: 'core', cat: 'brand',
    name: '居中徽标画廊', desc: '四边等宽留白 · 底部居中徽标与单行参数',
    tags: '居中 徽标 画廊 品牌 极简',
    params: [
      P.seg('theme', '画廊底色', 'white', [['white', '纯白'], ['warm', '暖纸'], ['dark', '暗黑']], '外观'),
      P.toggle('showLogo', '显示居中徽标', true, '元素'),
      P.badge('badgeVariant', '徽标样式', '元素'),
      PAD(10, 0, 24),
      RADIUS(0, 40),
      FONT(100)
    ]
  },
  {
    id: 'minimal_overlay', engine: 'core', cat: 'brand',
    name: '无框内嵌极简水印', desc: '保留完整原图构图 · 底部柔暗渐变落款',
    tags: '无框 内嵌 水印 渐变 原图',
    params: [
      P.seg('textPos', '文字排布', 'split', [['split', '左右分列'], ['center', '底部居中']], '排版'),
      P.range('gradStrength', '底部遮罩深度', 58, 0, 100, '%', 1, '外观'),
      FONT(100)
    ]
  },
  {
    id: 'pro1', engine: 'legacy', cat: 'brand',
    name: '博物馆摄影展签', desc: '画廊级作品名牌与拍摄档案排版',
    tags: '展签 博物馆 专业 摄影展',
    params: LEGACY_STD([P.text('caption', '作品标题', '', '留空显示相机型号', '文案')], 10)
  },
  {
    id: 'pro2', engine: 'legacy', cat: 'brand',
    name: '竖向参数侧栏', desc: '独特侧边竖排 EXIF 信息条',
    tags: '侧栏 竖排 参数 专业',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'pro3', engine: 'legacy', cat: 'brand',
    name: '器材档案卡', desc: '结构化表格风器材与参数记录卡',
    tags: '档案 表格 器材 专业',
    params: LEGACY_STD([], 10)
  },

  // ==================== 极简画廊 (gallery) ====================
  {
    id: 'gallery_minimal', engine: 'core', cat: 'gallery', hot: true,
    name: '美术馆极简留白', desc: '纯白/暖纸/暗黑/自选底色 · 细线与阴影可控',
    tags: '美术馆 极简 白边 暗黑 影廊 留白 gallery',
    params: [
      P.seg('theme', '展墙底色', 'white', [['white', '美术馆白'], ['warm', '暖棉纸'], ['dark', '暗黑影廊'], ['custom', '自选色']], '外观'),
      P.color('customBg', '自选展墙底色', '#f4f1ea', { key: 'theme', val: 'custom' }, '外观'),
      P.toggle('hairline', '极细画框边线', false, '元素'),
      P.range('shadow', '悬浮投影深度', 0, 0, 100, '%', 1, '外观'),
      PAD(12, 2, 25, '留白比例'),
      RADIUS(0, 48),
      FONT(100)
    ]
  },
  {
    id: 'mat_board', engine: 'core', cat: 'gallery', hot: true,
    name: '立体卡纸装裱', desc: '博物馆级内斜切卡纸 · 立体阴影层次',
    tags: '卡纸 装裱 立体 博物馆 mat',
    params: [
      P.seg('matColor', '卡纸色调', 'museum', [['museum', '暖灰原浆'], ['white', '纯白卡纸'], ['sage', '莫兰迪灰绿'], ['charcoal', '炭黑卡纸']], '外观'),
      P.range('bevelShadow', '斜切内阴影', 60, 0, 100, '%', 1, '外观'),
      PAD(10, 2, 24, '卡纸宽度'),
      FONT(100)
    ]
  },
  {
    id: 'mount_frame', engine: 'legacy', cat: 'gallery', hot: true,
    name: '实体画框装裱', desc: '实木 / 胡桃木 / 金属 / 亚克力 / 浮框 5 种材质切换',
    tags: '实木 胡桃木 金属 亚克力 浮框 实体装裱 画框',
    params: [
      P.seg('material', '画框材质', 'oak', [['oak', '自然橡木'], ['walnut', '深胡桃木'], ['metal', '拉丝金属'], ['acrylic', '透明亚克力'], ['float', '博物馆浮框']], '外观'),
      PAD(10, 4, 22, '卡纸留白'),
      FONT(100)
    ]
  },
  {
    id: 'arch', engine: 'legacy', cat: 'gallery',
    name: '拱窗画廊', desc: '经典建筑拱形画窗 · 柔和复古仪式感',
    tags: '拱窗 拱形 画廊 建筑 极简',
    params: LEGACY_STD([P.text('caption', '画窗标题', '', '如 Lumière', '文案')], 10)
  },
  {
    id: 'minimal2', engine: 'legacy', cat: 'gallery',
    name: '超细描边画框', desc: '克制极细线框 · 适合建筑与静物',
    tags: '细线 描边 极简 画廊',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'minimal4', engine: 'legacy', cat: 'gallery',
    name: '非对称艺术留白', desc: '偏置构图留白 · 独立摄影画册感',
    tags: '非对称 留白 画册 极简',
    params: LEGACY_STD([], 10)
  },

  // ==================== 胶片暗房 (film) ====================
  {
    id: 'film_135', engine: 'core', cat: 'film', hot: true,
    name: '135 真实齿孔胶片', desc: '哑光片基 · 齿孔/片边/帧号/胶卷铭文全可调',
    tags: '135 35mm 胶片 齿孔 kodak portra fuji ilford lucky 胶卷',
    params: [
      P.seg('baseTone', '片基色调', 'classic', [['classic', '经典暗黑'], ['warm', '暖褐片基'], ['slate', '冷灰片基']], '外观'),
      P.seg('inkColor', '铭文印色', 'amber', [['amber', '柯达琥珀'], ['white', '银盐纯白'], ['green', '富士胶片绿'], ['red', '电影红']], '外观'),
      P.toggle('showSprockets', '显示上下齿孔', true, '元素'),
      P.range('holeSize', '齿孔大小', 100, 60, 140, '%', 1, '排版'),
      P.range('holeDensity', '齿孔密度', 100, 70, 140, '%', 1, '排版'),
      P.range('stripWidth', '片边宽度', 100, 75, 150, '%', 1, '排版'),
      P.text('frameNum', '片边帧号', '24A', '如 24A / 36', '文案'),
      FONT(100)
    ]
  },
  {
    id: 'film_120', engine: 'core', cat: 'film', hot: true,
    name: '120 中画幅底片', desc: '6×7 / 6×6 / 6×4.5 / 6×9 中画幅片边印记',
    tags: '120 中画幅 6x7 6x6 胶片 底片 hasselblad mamiya',
    params: [
      P.seg('gateFormat', '中画幅片门', '6×7', [['6×7', '6×7'], ['6×6', '6×6'], ['6×4.5', '6×4.5'], ['6×9', '6×9']], '元素'),
      P.seg('inkColor', '铭文印色', 'amber', [['amber', '琥珀金'], ['white', '纯白'], ['green', '胶片绿']], '外观'),
      P.range('stripWidth', '片边宽度', 100, 75, 150, '%', 1, '排版'),
      P.text('frameNum', '帧号', '06', '如 06 / 12', '文案'),
      FONT(100)
    ]
  },
  {
    id: 'darkroom_contact', engine: 'core', cat: 'film',
    name: '暗房接触印相', desc: 'Contact Sheet 暗房校样 · 琥珀帧号标记',
    tags: '暗房 接触印相 contact sheet 校样 胶片',
    params: [
      P.text('proofNo', '印样编号', '#014A', '如 #014A', '文案'),
      PAD(10, 2, 22),
      FONT(100)
    ]
  },
  {
    id: 'slide_mount', engine: 'core', cat: 'film',
    name: '复古反转片夹', desc: '哑光纸质 35mm 幻灯片夹 · 立体切口',
    tags: '反转片 幻灯片 slide velvia provia e100 胶片',
    params: [
      P.seg('mountColor', '片夹材质色', 'cream', [['cream', '米白纸夹'], ['white', '纯白塑料'], ['dark', '深炭暗夹']], '外观'),
      P.toggle('grain', '纸夹肌理', true, '外观'),
      PAD(10, 2, 22),
      RADIUS(6, 30),
      FONT(100)
    ]
  },
  {
    id: 'darkroom_proof', engine: 'core', cat: 'film',
    name: '暗房校样', desc: '深炭相纸底 · 暖白衬线/等宽双行注记',
    tags: '暗房 校样 黑底 衬线 胶片',
    params: [
      P.toggle('grain', '相纸肌理', true, '外观'),
      PAD(10, 2, 24),
      RADIUS(0, 30),
      FONT(100)
    ]
  },
  {
    id: 'negative', engine: 'legacy', cat: 'film',
    name: '横走片 35mm', desc: '横向胶卷负片视窗 · 真实暗角与编号',
    tags: '横走片 35mm 负片 胶片',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'analog0', engine: 'legacy', cat: 'film',
    name: '复古撕拉片', desc: '宝丽来撕拉片化学边与手工显影质感',
    tags: '撕拉片 fp100c 宝丽来 复古 胶片',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'analog1', engine: 'legacy', cat: 'film',
    name: '漏光底片', desc: '胶片片头暖红漏光晕染效果',
    tags: '漏光 底片 复古 胶片',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'analog3', engine: 'legacy', cat: 'film',
    name: '半格相机双画幅', desc: '经典 135 半格连拍构图框',
    tags: '半格 相机 胶片 复古',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'retro0', engine: 'legacy', cat: 'film',
    name: 'CCD 复古日期戳', desc: '千禧年 CCD 经典橙红电子点阵日期',
    tags: 'ccd 日期 复古 数码 卡片机',
    params: LEGACY_STD([], 8)
  },
  {
    id: 'retro1', engine: 'legacy', cat: 'film',
    name: 'DV 录像取景', desc: '手持 DV 录制红点 · 时间码与电量图标',
    tags: 'dv 录像 rec 复古 监控',
    params: LEGACY_STD([], 6)
  },
  {
    id: 'retro2', engine: 'legacy', cat: 'film',
    name: 'VHS 磁带画面', desc: '复古 VHS 播放标识与模拟扫描质感',
    tags: 'vhs 磁带 录像 复古',
    params: LEGACY_STD([], 6)
  },
  {
    id: 'retro4', engine: 'legacy', cat: 'film',
    name: '相机数码取景屏', desc: '实时曝光标尺 · 构图三分线与对焦框',
    tags: '取景屏 数码 取景器 对焦 曝光',
    params: LEGACY_STD([], 8)
  },
  {
    id: 'finder', engine: 'legacy', cat: 'film',
    name: '光学取景器', desc: '旁轴光学亮线取景框与十字准星',
    tags: '取景器 旁轴 亮线 胶片',
    params: LEGACY_STD([], 10)
  },

  // ==================== 拍立得与即时成像 (polaroid) ====================
  {
    id: 'polaroid_classic', engine: 'core', cat: 'polaroid', hot: true,
    name: '经典拍立得相纸', desc: '多款相纸配色 · 可调底部留白 · 手写体与纸纹',
    tags: '拍立得 polaroid instax 相纸 宝丽来 即时',
    params: [
      P.seg('paper', '相纸颜色', 'warm', [['warm', '经典暖白'], ['white', '纯白'], ['cream', '奶油黄'], ['sage', '雾灰绿'], ['dark', '暗夜黑']], '外观'),
      P.range('bottomSpace', '底部留白高度', 100, 75, 145, '%', 1, '排版'),
      P.toggle('handwriting', '手写体主标题', true, '元素'),
      P.toggle('grain', '相纸纸张纹理', true, '外观'),
      P.text('caption', '手写文字 / 标题', '', '留空使用署名或机身名', '文案'),
      PAD(10, 2, 22, '边框厚度'),
      RADIUS(0, 24),
      FONT(100)
    ]
  },
  {
    id: 'instant', engine: 'legacy', cat: 'polaroid',
    name: '暮色拍立得', desc: '深邃夜景相纸 · 温柔胶片落款',
    tags: '暮色 拍立得 夜色 相纸',
    params: LEGACY_STD([P.text('caption', '相纸题字', '', '留空使用默认', '文案')], 10)
  },
  {
    id: 'korea0', engine: 'legacy', cat: 'polaroid',
    name: '奶油压花相纸', desc: '韩系温柔奶油相纸与细腻压纹框线',
    tags: '奶油 压花 韩系 相纸 拍立得',
    params: LEGACY_STD([P.text('caption', '相纸题字', '', '如 Lumière', '文案')], 10)
  },
  {
    id: 'booth', engine: 'legacy', cat: 'polaroid',
    name: '双联自拍亭', desc: '复古 Photo Booth 双格连拍相纸',
    tags: '自拍亭 双联 大头贴 拍立得',
    params: LEGACY_STD([P.text('caption', '顶部标题', '', '如 PHOTO BOOTH', '文案')], 10)
  },
  {
    id: 'korea1', engine: 'legacy', cat: 'polaroid',
    name: '四格人生拍立得', desc: '经典韩式四格人生连拍长条',
    tags: '四格 人生四格 韩系 拍立得 连拍',
    params: LEGACY_STD([
      P.seg('source', '四格来源', 'auto', [['auto', '优先用队列'], ['single', '单张切分']], '排版'),
      P.range('gap', '格子间距', 2, 0, 8, '', 1, '排版')
    ], 10)
  },

  // ==================== 电影与杂志 (cinema) ====================
  {
    id: 'cinema_239', engine: 'core', cat: 'cinema', hot: true,
    name: '电影宽银幕遮幅', desc: '2.39:1 / 2.35:1 / 1.85:1 上下黑边与居中字幕',
    tags: '电影 宽银幕 2.39 剧照 遮幅 黑边 cinema',
    params: [
      P.seg('aspect', '画幅比例', '2.39:1', [['2.39:1', '2.39:1'], ['2.35:1', '2.35:1'], ['2.00:1', '2.00:1'], ['1.85:1', '1.85:1']], '排版'),
      P.seg('barColor', '黑边色调', 'black', [['black', '纯黑遮幅'], ['charcoal', '影院深炭']], '外观'),
      P.seg('subFont', '字幕字体', 'mono', [['mono', '等宽档案'], ['serif', '经典衬线'], ['sans', '现代无衬线']], '排版'),
      P.text('subtitle', '电影字幕文字', '', '留空自动显示器材与参数', '文案'),
      PAD(8, 0, 20, '上下遮幅高度'),
      FONT(100)
    ]
  },
  {
    id: 'movie0', engine: 'legacy', cat: 'cinema', hot: true,
    name: '双语电影字幕', desc: '中英双语经典电影台词 · 沉浸剧照感',
    tags: '电影 字幕 双语 台词 剧照',
    params: [
      P.text('caption', '中文台词（第一行）', '', '如 那天黄昏的光刚好落在街角', '文案'),
      P.text('translation', '英文翻译（第二行）', '', '如 The twilight fell softly on the corner.', '文案'),
      PAD(10, 2, 20),
      FONT(100)
    ]
  },
  {
    id: 'xpan_wide', engine: 'core', cat: 'cinema',
    name: '宽幅影廊 / 取景框', desc: '65:24 宽幅全景留白 · 极细四角取景标',
    tags: 'xpan 宽幅 全景 取景框 哈苏',
    params: [
      P.seg('theme', '画廊底色', 'dark', [['dark', '暗夜影廊'], ['white', '极简纯白']], '外观'),
      P.toggle('showReticle', '显示取景器角标', true, '元素'),
      PAD(10, 2, 22),
      RADIUS(0, 30),
      FONT(100)
    ]
  },
  {
    id: 'movie1', engine: 'legacy', cat: 'cinema',
    name: '电影海报排版', desc: '大字片名 + 底部演职人员表海报风',
    tags: '电影 海报 片名 剧照',
    params: LEGACY_STD([
      P.text('caption', '电影片名', '', '输入海报主标题', '文案'),
      P.text('translation', '副标题 / 标语', '', '输入副标题或导演署名', '文案')
    ], 10)
  },
  {
    id: 'movie4', engine: 'legacy', cat: 'cinema',
    name: '电影场记板', desc: '黑白斜纹拍板头 + 场次镜号拍摄信息',
    tags: '场记板 拍板 电影 片场',
    params: LEGACY_STD([P.text('caption', '片名 / 场次', '', '如 SCENE 01 · TAKE 3', '文案')], 10)
  },
  {
    id: 'cover', engine: 'legacy', cat: 'cinema',
    name: '大字刊封杂志', desc: '时尚摄影杂志大标题封面排版',
    tags: '杂志 封面 大字 刊封 海报',
    params: LEGACY_STD([
      P.text('caption', '杂志大标题', '', '如 NO.08 AUTUMN', '文案'),
      P.text('translation', '副标题', '', '输入副标题', '文案')
    ], 10)
  },
  {
    id: 'magazine', engine: 'legacy', cat: 'cinema',
    name: '杂志悬浮画卡', desc: '柔焦暗背景 + 悬浮精装杂志内页',
    tags: '杂志 悬浮 卡片 画册',
    params: [
      PAD(10, 4, 20),
      RADIUS(16, 48),
      P.range('blur', '背景模糊度', 36, 8, 80, 'px', 1, '外观'),
      P.range('shadow', '阴影深度', 55, 0, 100, '%', 1, '外观'),
      FONT(100)
    ]
  },
  {
    id: 'spine', engine: 'legacy', cat: 'cinema',
    name: '摄影集书脊侧标', desc: '精装影集左侧书脊编号与色彩装饰带',
    tags: '书脊 摄影集 画册 侧标',
    params: LEGACY_STD([P.text('caption', '画册标题', '', '如 FOLIO 2026', '文案')], 10)
  },

  // ==================== 人文与旅行 (travel) ====================
  {
    id: 'japan0', engine: 'legacy', cat: 'travel',
    name: '日系清新写真', desc: '通透日系白边与克制细字注记',
    tags: '日系 写真 清新 文艺 人文',
    params: LEGACY_STD([P.text('caption', '写真题记', '', '输入短句', '文案')], 10)
  },
  {
    id: 'japan1', engine: 'legacy', cat: 'travel',
    name: '文库本封面', desc: '日式文库本腰封排版 · 书卷气满满',
    tags: '文库本 封面 日系 书籍 文艺',
    params: LEGACY_STD([
      P.text('caption', '书名标题', '', '输入标题', '文案'),
      P.text('translation', '腰封副题', '', '输入副标题', '文案')
    ], 10)
  },
  {
    id: 'japan2', engine: 'legacy', cat: 'travel',
    name: '日历写真卡', desc: '日式极简摄影月历卡片',
    tags: '日历 月历 日系 写真',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'japan3', engine: 'legacy', cat: 'travel',
    name: '东方竖排题记', desc: '优雅右侧竖排文字与留白诗意',
    tags: '竖排 文字 东方 日系 古风 题记',
    params: LEGACY_STD([P.text('caption', '竖排诗句/标题', '', '如 岁暮天寒，灯火可亲', '文案')], 10)
  },
  {
    id: 'japan4', engine: 'legacy', cat: 'travel',
    name: '和风明信片', desc: '复古邮编框与旅行明信片留白',
    tags: '明信片 和风 旅行 邮编',
    params: LEGACY_STD([P.text('place', '寄出地点', '', '如 Kyoto, Japan', '文案')], 10)
  },
  {
    id: 'stamp', engine: 'legacy', cat: 'travel',
    name: '旅行齿孔邮票', desc: '经典邮票锯齿花边与纪念邮戳',
    tags: '邮票 旅行 邮戳 齿孔',
    params: LEGACY_STD([P.text('place', '邮戳地点', '', '如 TOKYO / SHANGHAI', '文案')], 10)
  },
  {
    id: 'ticket', engine: 'legacy', cat: 'travel',
    name: '复古电影票根', desc: '撕口齿线票根 + 纪念编号与日期',
    tags: '票根 电影票 门票 复古 旅行',
    params: LEGACY_STD([P.text('caption', '票面主题', '', '如 ADMIT ONE', '文案')], 10)
  },
  {
    id: 'airmail', engine: 'legacy', cat: 'travel',
    name: '复古航空信封', desc: '经典红蓝斜纹航空邮简边框',
    tags: '航空 信封 邮寄 旅行 复古',
    params: LEGACY_STD([P.text('place', '寄达地', '', '如 PARIS · AIR MAIL', '文案')], 10)
  },
  {
    id: 'trip0', engine: 'legacy', cat: 'travel',
    name: '旅行登机牌', desc: '航司登机牌视觉 · 目的地与条码注记',
    tags: '登机牌 机场 旅行 航班',
    params: LEGACY_STD([
      P.text('place', '目的地 / 城市', '', '如 REYKJAVIK', '文案'),
      P.text('caption', '航班 / 备注', '', '如 BOARDING PASS', '文案')
    ], 10)
  },
  {
    id: 'trip1', engine: 'legacy', cat: 'travel',
    name: '护照印章纪念', desc: '旅行签证戳记与到达日期印章',
    tags: '护照 印章 签证 旅行',
    params: LEGACY_STD([P.text('place', '城市 / 国家', '', '如 KYOTO JAPAN', '文案')], 10)
  },
  {
    id: 'trip2', engine: 'legacy', cat: 'travel',
    name: '地理坐标纪实', desc: '经纬度坐标 + 地标名称极简纪实',
    tags: '坐标 经纬度 地理 旅行 纪实',
    params: LEGACY_STD([
      P.text('place', '拍摄地点', '', '如 富士山河口湖', '文案'),
      P.text('coords', '经纬度坐标', '', '如 35.50, 138.76', '文案')
    ], 10)
  },
  {
    id: 'trip3', engine: 'legacy', cat: 'travel',
    name: '世界海岸地图卡', desc: '内置矢量海岸线地图 + 经纬度精准落点',
    tags: '地图 海岸线 坐标 旅行',
    params: LEGACY_STD([
      P.text('place', '拍摄城市', '', '如 Tokyo, Japan', '文案'),
      P.text('coords', '纬度, 经度', '', '如 35.68,139.69', '文案')
    ], 10)
  },
  {
    id: 'journal', engine: 'legacy', cat: 'travel',
    name: '方格手帐剪贴', desc: '方格笔记纸 + 双角和纸胶带剪贴风',
    tags: '手帐 方格 笔记 剪贴 胶带',
    params: LEGACY_STD([P.text('caption', '手帐标题', '', '如 Field notes', '文案')], 10)
  },
  {
    id: 'rings', engine: 'legacy', cat: 'travel',
    name: '线圈手帐本', desc: '顶部金属装订线圈手帐相册',
    tags: '线圈 笔记本 手帐 相册',
    params: LEGACY_STD([P.text('caption', '笔记标题', '', '输入标题', '文案')], 10)
  },
  {
    id: 'tape', engine: 'legacy', cat: 'travel',
    name: '和纸胶带贴画', desc: '半透明和纸胶带随性粘贴画纸感',
    tags: '和纸 胶带 贴纸 手帐 文艺',
    params: LEGACY_STD([P.text('caption', '画纸注记', '', '输入注记', '文案')], 10)
  },

  // ==================== 奶家抽象艺术 (art - 16款) ====================
  { id: 'art_astonish',     engine: 'naiwa', cat: 'art', hot: true, name: '《错愕 · 展签》',       desc: '方画绿环裁切符号 · 墙面策展手写卡',      tags: '奶家 抽象 艺术 展签 美术馆', params: NAIWA_PARAMS },
  { id: 'art_swiss',        engine: 'naiwa', cat: 'art',            name: '《四色基因 · 瑞士网格》', desc: '黄绿赭黑四原色点阵 · 理性比例分割',      tags: '奶家 瑞士 网格 抽象 几何',   params: NAIWA_PARAMS },
  { id: 'art_monoline',     engine: 'naiwa', cat: 'art',            name: '《流动单线 · 极简廓》',   desc: '一笔极细矢量弧线 · 克制展陈留白',        tags: '奶家 单线 极简 线条 艺术',   params: NAIWA_PARAMS },
  { id: 'art_rothko',       engine: 'naiwa', cat: 'art',            name: '《凝视 · 罗斯科色域》',   desc: '暖黄与深橄榄叠层色带 · 沉静冥想感',      tags: '奶家 罗斯科 色域 抽象 艺术', params: NAIWA_PARAMS },
  { id: 'art_construct',    engine: 'naiwa', cat: 'art',            name: '《茫然 · 构成主义》',     desc: '斜角红黑构成钢梁 · 先锋俄派几何',        tags: '奶家 构成主义 先锋 几何',    params: NAIWA_PARAMS },
  { id: 'art_pop_trio',     engine: 'naiwa', cat: 'art',            name: '《三幻神 · 波普印刷》',   desc: '三联几何色块徽记 · 丝网印刷错位感',      tags: '奶家 波普 丝网 印刷 艺术',   params: NAIWA_PARAMS },
  { id: 'art_mondrian',     engine: 'naiwa', cat: 'art',            name: '《格律 · 蒙德里安》',     desc: '黑线黄金分割格 · 黄红绿三点平衡',        tags: '奶家 蒙德里安 几何 格律',    params: NAIWA_PARAMS },
  { id: 'art_cyber',        engine: 'naiwa', cat: 'art',            name: '《赛博解构 · 坐标》',     desc: '暗底技术标尺刻度 · 荧光黄绿视窗符',      tags: '奶家 赛博 解构 坐标 科技',   params: NAIWA_PARAMS },
  { id: 'art_sunflower',    engine: 'naiwa', cat: 'art',            name: '《金黄向日葵 · 厚涂》',   desc: '金黄放射笔触意象 · 印象派暖调相纸',      tags: '奶家 向日葵 印象派 梵高',    params: NAIWA_PARAMS },
  { id: 'art_starry',       engine: 'naiwa', cat: 'art',            name: '《星夜漩涡 · 靛黄》',     desc: '深靛夜空同心弧流 · 暖黄月轮呼应',        tags: '奶家 星夜 漩涡 靛黄 艺术',   params: NAIWA_PARAMS },
  { id: 'art_ink_seal',     engine: 'naiwa', cat: 'art', hot: true, name: '《水墨留白 · 朱砂章》',   desc: '生宣淡墨留白 · 竖排题跋与朱砂奶印',      tags: '奶家 水墨 朱砂 印章 东方',   params: NAIWA_PARAMS },
  { id: 'art_terracotta',   engine: 'naiwa', cat: 'art',            name: '《素陶器韵 · 暗馆》',     desc: '博物馆黑绒展柜 · 陶土暖赭器物铭牌',      tags: '奶家 素陶 暗馆 博物馆',      params: NAIWA_PARAMS },
  { id: 'art_bauhaus_wide', engine: 'naiwa', cat: 'art', wide: true, name: '《包豪斯奶谱 · 宽幅》',  desc: '横贯几何音符谱带 · 宽幅建筑感构图',      tags: '奶家 包豪斯 宽幅 几何',      params: NAIWA_PARAMS },
  { id: 'art_sigma',        engine: 'naiwa', cat: 'art',            name: '《西格玛 · 冷峻几何》',   desc: '高反差棱角切面 · 极简暗夜雕塑感',        tags: '奶家 西格玛 暗夜 几何',      params: NAIWA_PARAMS },
  { id: 'art_exhibition',   engine: 'naiwa', cat: 'art',            name: '《当代策展 · 编目卡》',   desc: 'NO.01 馆藏编目编号 · 专业双栏排印',      tags: '奶家 策展 编目卡 美术馆',    params: NAIWA_PARAMS },
  { id: 'art_cinema_gold',  engine: 'naiwa', cat: 'art', wide: true, name: '《暗金宽银幕 · 奶印》',  desc: '2.39:1 电影遮幅 · 极细明黄水平线',       tags: '奶家 宽银幕 暗金 电影',      params: NAIWA_PARAMS },

  // ==================== 节日限定 (xmas - 16款) ====================
  { id: 'xmas_pine',     engine: 'xmas', cat: 'xmas', hot: true, name: '《冬夜松针 · 暗绿底栏》', desc: '深松绿底栏 · 烫金细线与克制雪星',        tags: '圣诞 冬日 松绿 烫金 节日', params: XMAS_PARAMS },
  { id: 'xmas_velvet',   engine: 'xmas', cat: 'xmas',            name: '《绯红丝绒 · 烫金画廊》', desc: '古典酒红丝绒四边 · 博物馆金框展陈',      tags: '圣诞 丝绒 绯红 烫金 画廊', params: XMAS_PARAMS },
  { id: 'xmas_snow',     engine: 'xmas', cat: 'xmas',            name: '《初雪相纸 · 霜白留白》', desc: '冷霜白棉质相纸 · 细雪点阵与极简注记',    tags: '圣诞 初雪 霜白 相纸 冬日', params: XMAS_PARAMS },
  { id: 'xmas_stamp',    engine: 'xmas', cat: 'xmas',            name: '《圣诞邮票 · 齿孔明信片》', desc: '复古邮票齿孔边 · 极简冬日邮戳',        tags: '圣诞 邮票 明信片 齿孔',    params: XMAS_PARAMS },
  { id: 'xmas_film',     engine: 'xmas', cat: 'xmas',            name: '《平安夜 · 135 胶片卷》', desc: '暗底 135 齿孔 · DEC 25 琥珀片边编号',    tags: '圣诞 平安夜 胶片 135',     params: XMAS_PARAMS },
  { id: 'xmas_wine',     engine: 'xmas', cat: 'xmas',            name: '《热红酒 · 冬日色卡》',   desc: '松绿/酒红/肉桂/暖金冬日色块谱',          tags: '圣诞 热红酒 色卡 冬日',    params: XMAS_PARAMS },
  { id: 'xmas_polaroid', engine: 'xmas', cat: 'xmas',            name: '《冬日拍立得 · 暖金手写》', desc: '奶油相纸比例 · 烫金衬线节日落款',      tags: '圣诞 拍立得 暖金 手写',    params: XMAS_PARAMS },
  { id: 'xmas_cinema',   engine: 'xmas', cat: 'xmas', wide: true, name: '《平安夜 · 2.39:1 宽银幕》', desc: '深夜蓝黑电影遮幅 · 极细星芒居中字幕', tags: '圣诞 宽银幕 电影 平安夜',  params: XMAS_PARAMS },
  { id: 'nx_placard',    engine: 'xmas', cat: 'xmas',            name: '《错愕圣诞 · 美术馆展签》', desc: '红帽裁切明黄方画 · 圣诞限定策展卡',    tags: '圣诞 奶家 展签 美术馆',    params: XMAS_PARAMS },
  { id: 'nx_swiss',      engine: 'xmas', cat: 'xmas',            name: '《圣诞四色 · 瑞士网格》', desc: '奶黄/松绿/绯红/烫金理性网格排印',        tags: '圣诞 奶家 瑞士 网格',      params: XMAS_PARAMS },
  { id: 'nx_construct',  engine: 'xmas', cat: 'xmas',            name: '《茫然平安夜 · 构成主义》', desc: '红松斜角构成结构 · 先锋节日几何眼',    tags: '圣诞 奶家 构成主义',       params: XMAS_PARAMS },
  { id: 'nx_tree',       engine: 'xmas', cat: 'xmas',            name: '《几何蛙树 · 极简构成》', desc: '三层极简三角松树 · 顶置明黄抽象圆眸',    tags: '圣诞树 奶家 极简 几何',    params: XMAS_PARAMS },
  { id: 'nx_monoline',   engine: 'xmas', cat: 'xmas',            name: '《红帽单线 · 一笔抽象》', desc: '一笔流动线条 + 极简绯红三角尖帽',        tags: '圣诞 红帽 奶家 单线',      params: XMAS_PARAMS },
  { id: 'nx_rothko',     engine: 'xmas', cat: 'xmas',            name: '《雪夜凝视 · 罗斯科色域》', desc: '暗松与绯红叠层色带 · 暖黄凝视微条',    tags: '圣诞 罗斯科 色域 奶家',    params: XMAS_PARAMS },
  { id: 'nx_seal',       engine: 'xmas', cat: 'xmas',            name: '《岁寒奶印 · 宣纸朱砂》', desc: '冬日素宣留白 · 岁寒朱砂奶蛙方印',        tags: '圣诞 岁寒 宣纸 朱砂 奶家', params: XMAS_PARAMS },
  { id: 'nx_bauhaus',    engine: 'xmas', cat: 'xmas', wide: true, name: '《包豪斯圣诞奶谱 · 宽幅》', desc: '宽幅节日几何乐谱 · 暖金星芒标尺',      tags: '圣诞 包豪斯 宽幅 奶家',    params: XMAS_PARAMS },

  // ==================== 创意与社交 (creative) ====================
  {
    id: 'glass_blur', engine: 'core', cat: 'creative', hot: true,
    name: '毛玻璃悬浮', desc: '原图柔焦环境背景 · 可调模糊与立体投影',
    tags: '毛玻璃 悬浮 模糊 阴影 社交 glass',
    params: [
      P.range('blur', '背景模糊度', 36, 10, 80, 'px', 1, '外观'),
      P.range('shadow', '悬浮阴影深度', 60, 0, 100, '%', 1, '外观'),
      PAD(10, 2, 22),
      RADIUS(24, 60),
      FONT(100)
    ]
  },
  {
    id: 'color_palette', engine: 'core', cat: 'creative', hot: true,
    name: '影像色卡', desc: '自动提取照片主色 · 可调色块数量/形状/HEX值',
    tags: '色卡 配色 取色 hex 极简 创意 palette',
    params: [
      P.seg('theme', '底纸配色', 'warm', [['warm', '暖白相纸'], ['white', '纯白'], ['dark', '暗黑影廊']], '外观'),
      P.seg('swatchCount', '提取色块数', '5', [['4', '4 色'], ['5', '5 色'], ['6', '6 色'], ['8', '8 色']], '元素'),
      P.seg('swatchShape', '色块形状', 'rounded', [['rounded', '圆角方'], ['circle', '正圆'], ['bar', '胶囊条']], '元素'),
      P.toggle('showHex', '显示 HEX 色值', false, '元素'),
      PAD(10, 2, 22),
      RADIUS(0, 40),
      FONT(100)
    ]
  },
  {
    id: 'ins_45', engine: 'core', cat: 'creative', hot: true,
    name: '小红书 / INS 防裁切框', desc: '4:5 / 3:4 / 1:1 黄金留白 · 社交媒体不裁切',
    tags: 'ins 小红书 朋友圈 4:5 3:4 1:1 社交 白框',
    params: [
      P.seg('aspect', '社交画幅', '4:5', [['4:5', '4:5 IG'], ['3:4', '3:4 小红书'], ['1:1', '1:1 方图']], '排版'),
      P.seg('theme', '边框底色', 'white', [['white', '纯白'], ['warm', '暖纸'], ['dark', '纯黑']], '外观'),
      PAD(10, 0, 22),
      RADIUS(0, 40),
      FONT(100)
    ]
  },
  {
    id: 'vision0', engine: 'legacy', cat: 'creative', hot: true,
    name: '主体破框 3D', desc: '自动识别边缘底色 · 主体冲出相框 · 支持画笔精修',
    tags: '破框 主体破框 3d 抠图 创意 视觉',
    params: [
      P.range('tolerance', '背景抠图容差', 40, 5, 115, '', 1, '抠图'),
      { type: 'brush', key: 'brush', label: '预览涂抹修正画笔', def: '', group: '抠图' },
      ...P.paint('外观'),
      PAD(10, 2, 22),
      FONT(100)
    ]
  },
  {
    id: 'color3', engine: 'legacy', cat: 'creative',
    name: '月相拾色卡', desc: '优雅月相圆色卡 · 自动汲取画面光影色彩',
    tags: '月相 拾色 色卡 自然 色彩',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'ins_card', engine: 'legacy', cat: 'creative',
    name: '经典 INS 帖子', desc: '模拟社交动态帖子卡片 · 地点与互动图标',
    tags: 'ins 帖子 社交 卡片 朋友圈',
    params: [
      PAD(10, 4, 20),
      FONT(100)
    ]
  },
  {
    id: 'story', engine: 'legacy', cat: 'creative',
    name: '光影故事 9:16', desc: '竖屏快拍与壁纸海报构图',
    tags: '故事 9:16 竖屏 壁纸 快拍',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'vision1', engine: 'legacy', cat: 'creative',
    name: '画中画聚焦', desc: '柔和虚化全屏底图 + 居中精致画中画',
    tags: '画中画 聚焦 创意 视觉',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'vision2', engine: 'legacy', cat: 'creative',
    name: '局部细节放大', desc: '主图搭配圆形局部细节放大镜视窗',
    tags: '局部 放大 细节 放大镜 创意',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'vision3', engine: 'legacy', cat: 'creative',
    name: '错位叠影', desc: '双层胶片/画纸错位叠放艺术感',
    tags: '错位 叠影 创意 艺术',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'vision4', engine: 'legacy', cat: 'creative',
    name: '照片散落堆叠', desc: '多层次倾斜相纸堆叠立体视觉',
    tags: '堆叠 相纸 散落 创意',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'halo', engine: 'legacy', cat: 'creative',
    name: '拾色光晕氛围', desc: '自动提取主色生成柔和环境光晕背景',
    tags: '光晕 拾色 氛围 渐变',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'paper', engine: 'legacy', cat: 'creative',
    name: '手撕相纸毛边', desc: '手工撕裂不规则棉纸毛边艺术框',
    tags: '手撕 相纸 毛边 复古 艺术',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'draft', engine: 'legacy', cat: 'creative',
    name: '建筑工程蓝图', desc: '普鲁士蓝网格纸与建筑尺寸标尺',
    tags: '蓝图 建筑 工程 网格 设计',
    params: LEGACY_STD([P.text('caption', '图纸名称', '', '如 ELEVATION 01', '文案')], 10)
  },
  {
    id: 'deco', engine: 'legacy', cat: 'creative',
    name: '黑金 Art Deco', desc: '复古黑金几何装饰艺术画框',
    tags: '黑金 装饰画 art deco 复古',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'player', engine: 'legacy', cat: 'creative',
    name: '黑胶音乐封面', desc: '专辑封面质感 + 歌词/播放进度条',
    tags: '音乐 封面 唱片 播放器 专辑',
    params: LEGACY_STD([
      P.text('caption', '曲目名称', '', '输入歌名或标题', '文案'),
      P.text('translation', '歌手 / 专辑', '', '输入副标题', '文案')
    ], 10)
  },
  {
    id: 'stitch', engine: 'legacy', cat: 'creative',
    name: '丹宁牛仔缝线', desc: '蓝染牛仔布纹理与双针金线锁边',
    tags: '牛仔 缝线 丹宁 复古 创意',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'peak', engine: 'legacy', cat: 'creative',
    name: '红日山印东方', desc: '东方极简朱红日印与留白山水气韵',
    tags: '红日 山印 东方 国风 极简',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'mirror', engine: 'legacy', cat: 'creative',
    name: '镜像延展画框', desc: '边缘柔和镜像倒影延展构图',
    tags: '镜像 延展 倒影 创意',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'art0', engine: 'legacy', cat: 'creative',
    name: '水彩晕染画纸', desc: '温润水彩晕染边缘与画纸肌理',
    tags: '水彩 晕染 画纸 艺术',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'art2', engine: 'legacy', cat: 'creative',
    name: '水墨飞白边缘', desc: '粗犷东方水墨笔触飞白框',
    tags: '水墨 墨迹 飞白 国风 艺术',
    params: LEGACY_STD([], 10)
  },
  {
    id: 'art4', engine: 'legacy', cat: 'creative',
    name: '素宣纸艺术框', desc: '传统素宣纸纹与雅致落款空间',
    tags: '宣纸 素宣 东方 艺术',
    params: LEGACY_STD([], 10)
  }
];

const TEMPLATE_MAP = new Map(TEMPLATE_CATALOG.map(t => [t.id, t]));

function getTemplateDefaults(tpl) {
  const out = {};
  if (!tpl || !tpl.params) return out;
  for (const f of tpl.params) {
    if (f.key) out[f.key] = f.def;
  }
  return out;
}

// Legacy ID Migration Map (preserves 4.0.x & 4.1.0 favorites, presets, and old film/brand shell IDs!)
const LEGACY_MIGRATION = {
  leica_white:  { id: 'leica_classic', patch: { theme: 'white' } },
  leica_dark:   { id: 'leica_classic', patch: { theme: 'dark' } },
  leica:        { id: 'leica_classic', patch: { theme: 'white' } },
  brand_dual:   { id: 'brand_gallery', patch: { theme: 'white' } },
  gallery_white:{ id: 'gallery_minimal', patch: { theme: 'white' } },
  gallery_dark: { id: 'gallery_minimal', patch: { theme: 'dark' } },
  gallery:      { id: 'gallery_minimal', patch: { theme: 'white' } },
  dark_gallery: { id: 'gallery_minimal', patch: { theme: 'dark' } },
  minimal0:     { id: 'gallery_minimal', patch: { theme: 'white' } },
  minimal1:     { id: 'gallery_minimal', patch: { theme: 'dark' } },
  minimal3:     { id: 'mat_board', patch: {} },
  mat:          { id: 'mat_board', patch: {} },
  polaroid:     { id: 'polaroid_classic', patch: {} },
  cinema:       { id: 'cinema_239', patch: {} },
  glass:        { id: 'glass_blur', patch: {} },
  palette:      { id: 'color_palette', patch: {} },
  ins_square:   { id: 'ins_45', patch: { aspect: '1:1' } },
  overlay:      { id: 'minimal_overlay', patch: {} },
  slide:        { id: 'slide_mount', patch: {} },
  strip:        { id: 'darkroom_contact', patch: {} },
  analog4:      { id: 'darkroom_proof', patch: {} },
  analog2:      { id: 'polaroid_classic', patch: { paper: 'cream' } },
  film_portra:  { id: 'film_135', patch: {}, film: 'Kodak Portra 400' },
  film_fuji:    { id: 'film_135', patch: {}, film: 'FUJIFILM Superia X-TRA 400' },
  film_ilford:  { id: 'film_135', patch: { inkColor: 'white' }, film: 'ILFORD HP5 Plus 400' },
  film_800t:    { id: 'film_135', patch: { inkColor: 'red' }, film: 'CineStill 800T' },
  mount0:       { id: 'mount_frame', patch: { material: 'oak' } },
  mount1:       { id: 'mount_frame', patch: { material: 'walnut' } },
  mount2:       { id: 'mount_frame', patch: { material: 'metal' } },
  mount3:       { id: 'mount_frame', patch: { material: 'acrylic' } },
  mount4:       { id: 'mount_frame', patch: { material: 'float' } },
  pro0:         { id: 'minimal_overlay', patch: {} },
  pro4:         { id: 'gallery_minimal', patch: { theme: 'warm' } },
  korea2:       { id: 'tape', patch: {} },
  korea3:       { id: 'ins_45', patch: { radius: 24 } },
  korea4:       { id: 'retro4', patch: {} },
  retro3:       { id: 'retro2', patch: {} },
  movie2:       { id: 'cinema_239', patch: {} },
  movie3:       { id: 'cinema_239', patch: {} },
  trip4:        { id: 'journal', patch: {} },
  art1:         { id: 'art0', patch: {} },
  art3:         { id: 'art2', patch: {} },
  color0:       { id: 'halo', patch: {} },
  color1:       { id: 'color_palette', patch: {} },
  color2:       { id: 'halo', patch: {} },
  color4:       { id: 'color_palette', patch: { showHex: true } },
  sunset:       { id: 'halo', patch: {} },
  spectrum:     { id: 'color_palette', patch: { swatchCount: '6', swatchShape: 'bar' } }
};

function migrateTemplateId(oldId) {
  if (!oldId) return { id: 'leica_classic', patch: {} };
  if (TEMPLATE_MAP.has(oldId)) return { id: oldId, patch: {} };
  if (LEGACY_MIGRATION[oldId]) return LEGACY_MIGRATION[oldId];
  if (oldId.startsWith('roll_')) {
    const r = ROLL_BY_ID.get(oldId);
    return { id: 'film_135', patch: {}, film: r ? r.title : '' };
  }
  if (oldId.startsWith('sign_') || oldId.startsWith('lab_')) {
    return { id: 'brand_bar', patch: { theme: oldId.startsWith('lab_') ? 'black' : 'white' } };
  }
  return { id: 'leica_classic', patch: {} };
}
