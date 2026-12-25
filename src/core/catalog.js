// ============================================================================
// FrameEXIF Pro 5.0 - Unified Curated Template Catalog & Per-Template Schemas
// ~96 zero-duplicate quality templates + Legacy ID Migration Map
// ============================================================================

const CATEGORIES = [
  { id: 'all',      label: '全部模板',     short: '全部' },
  { id: 'new',      label: '上新',         short: '上新' },
  { id: 'rec',      label: '推荐',         short: '推荐' },
  { id: 'brand',    label: '品牌摄影',     short: '品牌' },
  { id: 'gallery',  label: '极简画廊',     short: '画廊' },
  { id: 'film',     label: '胶片暗房',     short: '胶片' },
  { id: 'polaroid', label: '拍立得即时',   short: '拍立得' },
  { id: 'cinema',   label: '电影与杂志',   short: '电影杂志' },
  { id: 'travel',   label: '人文与旅行',   short: '人文旅行' },
  { id: 'art',      label: '奶蛙专区',     short: '奶蛙专区' },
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

const HOLIDAY_STD = (decorLabel, placeholder = '自定义节日祝福语') => [
  P.toggle('showDecor', decorLabel, true, '元素'),
  P.toggle('grain', '纸张肌理', true, '外观'),
  P.text('holidayText', '节日题词', '', placeholder, '文案'),
  PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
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
    id: 'pro2', engine: 'legacy', cat: 'brand',
    name: '竖向参数侧栏', desc: '独特侧边竖排 EXIF 信息条',
    tags: '侧栏 竖排 参数 专业',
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
  // 全新 10 款博物馆与经典艺术媒介边框 (engine: fineart)
  {
    id: 'fa_giclee', engine: 'fineart', cat: 'gallery', isNew: true, hot: true,
    name: '《版画印签 · 限量编号》', desc: '铜版凹痕压纹棉纸 · 铅笔手写限量版号与暗印',
    tags: '版画 限量 编号 艺术微喷 凹痕 博物馆 画廊',
    params: [
      P.seg('theme', '版画纸色', 'cotton', [['cotton', '无酸棉白'], ['warm', '暖宣棉纸'], ['slate', '深灰蚀刻']], '外观'),
      P.toggle('showDecor', '右下角盲压暗印', true, '元素'),
      P.toggle('grain', '棉纸纤维肌理', true, '外观'),
      P.text('edition', '左下版号', '12 / 50  ·  A.P.', '如 12 / 50 · A.P.', '文案'),
      P.text('artText', '作品题名', '', '留空使用器材/胶片信息', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  {
    id: 'fa_baroque', engine: 'fineart', cat: 'gallery', isNew: true, hot: true,
    name: '《法式鎏金 · 古典油画框》', desc: '卢浮宫多层线脚鎏金画框 · 铆钉黄铜展厅铭牌',
    tags: '法式 古典 鎏金 油画 卢浮宫 复古 画框',
    params: [
      P.seg('theme', '画框材质', 'gold', [['gold', '卢浮鎏金'], ['bronze', '复古古铜'], ['forest', '法式墨绿金']], '外观'),
      P.toggle('showDecor', '四角古典几何花饰', true, '元素'),
      P.text('artText', '黄铜铭牌标题', '', '如 SALON CLASSIQUE', '文案'),
      PAD(10, 2, 20), FONT(100)
    ]
  },
  {
    id: 'fa_cyanotype', engine: 'fineart', cat: 'gallery', isNew: true,
    name: '《蓝晒工艺 · 普鲁士蓝印》', desc: '19 世纪手工显影刷边 · 普鲁士蓝艺术微喷质感',
    tags: '蓝晒 普鲁士蓝 工艺 手工 水彩纸 复古 艺术',
    params: [
      P.toggle('grain', '水彩纸肌理', true, '外观'),
      P.text('artText', '作品题名', '', '留空使用默认信息', '文案'),
      PAD(10, 2, 22), FONT(100)
    ]
  },
  {
    id: 'fa_kintsugi', engine: 'fineart', cat: 'gallery', isNew: true, hot: true,
    name: '《金缮器韵 · 暗陶裂金》', desc: '哑光陶土青瓷画框 · 流动鎏金修补裂纹美学',
    tags: '金缮 陶瓷 东方 侘寂 暗陶 鎏金 艺术',
    params: [
      P.seg('theme', '陶土底色', 'dark', [['dark', '暗黑粗陶'], ['celadon', '天青冷瓷']], '外观'),
      P.toggle('showDecor', '流动金缮裂纹', true, '元素'),
      P.toggle('grain', '陶土颗粒', true, '外观'),
      P.text('artText', '作品题记', '', '如 金繕 · KINTSUGI', '文案'),
      PAD(10, 2, 22), RADIUS(0, 20), FONT(100)
    ]
  },
  {
    id: 'fa_risograph', engine: 'fineart', cat: 'gallery', isNew: true,
    name: '《孔版印刷 · RISO 双色》', desc: '荧光粉与钴蓝套印错位 · 独立出版十字对位标',
    tags: 'risograph 孔版 印刷 套印 独立出版 zine 艺术',
    params: [
      P.toggle('showDecor', '印刷十字对位靶标', true, '元素'),
      P.toggle('grain', '粗面印纸纹理', true, '外观'),
      P.text('artText', '印厂 / 作品名', '', '如 RISO STUDIO EDITION', '文案'),
      PAD(10, 2, 20), FONT(100)
    ]
  },
  {
    id: 'fa_botanical', engine: 'fineart', cat: 'gallery', isNew: true,
    name: '《博物标本 · 干花档案》', desc: '自然史博物馆标本纸 · 亚麻贴条与分类铭牌格',
    tags: '博物 标本 植物 档案 复古 干花 文艺',
    params: [
      P.toggle('showDecor', '四角亚麻贴条与叶脉线描', true, '元素'),
      P.toggle('grain', '档案纸纹', true, '外观'),
      P.text('artText', '标本学名 / 标题', '', '如 Flora Photographica', '文案'),
      PAD(10, 2, 22), FONT(100)
    ]
  },
  {
    id: 'fa_brutalist', engine: 'fineart', cat: 'gallery', isNew: true,
    name: '《粗野主义 · 清水混凝土》', desc: '建筑师清水模分缝与圆孔 · 冷静现代主义展墙',
    tags: '清水混凝土 建筑 安藤忠雄 粗野主义 工业 极简',
    params: [
      P.seg('theme', '水泥色调', 'light', [['light', '浅灰清水模'], ['dark', '深炭混凝土']], '外观'),
      P.toggle('showDecor', '标志性拉杆圆孔', true, '元素'),
      P.toggle('grain', '水泥肌理', true, '外观'),
      P.text('artText', '建筑编号 / 标题', '', '如 CONCRETE PAVILION', '文案'),
      PAD(10, 2, 22), FONT(100)
    ]
  },
  {
    id: 'fa_stainedglass', engine: 'fineart', cat: 'gallery', isNew: true,
    name: '《建筑彩铅 · 现代花窗》', desc: '哑光铅条格栅框架 · 琥珀/钴蓝/祖母绿/宝石红角玻',
    tags: '彩窗 玻璃 花窗 建筑 赖特 几何 艺术',
    params: [
      P.toggle('showDecor', '彩玻折射高光', true, '元素'),
      P.text('artText', '花窗题名', '', '如 ARCHITECTURAL GLASS', '文案'),
      PAD(10, 2, 20), FONT(100)
    ]
  },
  {
    id: 'fa_acrylic_clip', engine: 'fineart', cat: 'gallery', isNew: true, hot: true,
    name: '《高透亚克力 · 金属钉框》', desc: '小红书爆款无框亚克力夹画 · 玻璃高光与四角金属钉',
    tags: '亚克力 透明 金属钉 悬浮 画廊 现代 极简',
    params: [
      P.seg('theme', '展墙底色', 'light', [['light', '极简浅灰墙'], ['dark', '暗馆炭黑墙']], '外观'),
      P.toggle('showDecor', '玻璃高光与四角金属钉', true, '元素'),
      P.text('artText', '展品铭文', '', '留空使用器材信息', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  {
    id: 'fa_silk_scroll', engine: 'fineart', cat: 'gallery', isNew: true,
    name: '《宋式装裱 · 绫绢立轴》', desc: '宋代美学天头地脚比例 · 天青绫绢与极细玉色锦眉',
    tags: '宋式 装裱 绫绢 立轴 东方 古画 极简 国风',
    params: [
      P.seg('theme', '绫绢底色', 'celadon', [['celadon', '宋瓷天青'], ['ivory', '素雅米绢'], ['ink', '墨韵暗绢']], '外观'),
      P.toggle('showDecor', '上下卷轴阴影边', true, '元素'),
      P.text('artText', '雅集落款', '', '如 清 雅 宋 韵', '文案'),
      PAD(10, 2, 22), FONT(100)
    ]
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
    id: 'japan1', engine: 'legacy', cat: 'travel',
    name: '文库本封面', desc: '日式文库本腰封排版 · 书卷气满满',
    tags: '文库本 封面 日系 书籍 文艺',
    params: LEGACY_STD([
      P.text('caption', '书名标题', '', '输入标题', '文案'),
      P.text('translation', '腰封副题', '', '输入副标题', '文案')
    ], 10)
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

  // ==================== 奶蛙专区 (art - 34款：6大角色专属 + 12款艺术史解构 + 原16款) ====================
  { id: 'art_char_naiwa',     engine: 'naiwa', cat: 'art', isNew: true, hot: true, name: '《初代奶蛙 · 标本图鉴》', desc: '经典摸肚初代奶蛙 · 明黄深蛙绿撞色标尺框',   tags: '奶蛙 奶家 角色 本尊 初代 摸肚 抽象', params: NAIWA_PARAMS },
  { id: 'art_char_babynaiwa', engine: 'naiwa', cat: 'art', isNew: true, hot: true, name: '《小奶蛙 · 开心蹦迪签》', desc: '张臂踢腿张嘴大笑幼体小奶蛙 · 点阵手帐框',   tags: '小奶蛙 奶蛙 奶家 幼体 蹦迪 手帐 抽象', params: NAIWA_PARAMS },
  { id: 'art_char_naishu',    engine: 'naiwa', cat: 'art', isNew: true,            name: '《奶鼠 · 招手叉腰框》',   desc: '大圆立耳招手叉腰长尾奶鼠 · 芝士波点画框',   tags: '奶鼠 奶蛙 奶家 老鼠 招手 叉腰 抽象', params: NAIWA_PARAMS },
  { id: 'art_char_naidan',    engine: 'naiwa', cat: 'art', isNew: true,            name: '《原味奶蛋 · 已老实框》', desc: '无四肢光滑直立大眼奶蛋 · 极简禅意蛋窗框',   tags: '奶蛋 奶蛙 奶家 光滑 已老实 蛋 抽象', params: NAIWA_PARAMS },
  { id: 'art_char_naimao',    engine: 'naiwa', cat: 'art', isNew: true,            name: '《奶猫 · 乖巧端坐框》',   desc: '无鼻无须肉团端坐大橘奶猫 · 暗咖撞色展廊',   tags: '奶猫 奶蛙 奶家 猫咪 端坐 大橘 抽象', params: NAIWA_PARAMS },
  { id: 'art_char_naigou',    engine: 'naiwa', cat: 'art', isNew: true,            name: '《奶狗 · 狂笑露齿框》',   desc: '棕耳眯眼露大白牙狂笑奶狗 · 复古皮质缝线框', tags: '奶狗 奶蛙 奶家 狗狗 狂笑 露齿 抽象', params: NAIWA_PARAMS },
  { id: 'art_picasso',      engine: 'naiwa', cat: 'art', isNew: true, hot: true, name: '《立体解构 · 毕加索奶蛙》', desc: '多面体错位双眸解构 · 立体主义美术馆',    tags: '奶蛙 奶家 毕加索 立体主义 抽象 艺术', params: NAIWA_PARAMS },
  { id: 'art_ukiyoe',       engine: 'naiwa', cat: 'art', isNew: true, hot: true, name: '《浮世巨浪 · 神奈川蛙》',   desc: '江户和纸普鲁士蓝浪花 · 浪尖淡定初代奶蛙',  tags: '奶蛙 奶家 浮世绘 巨浪 神奈川 抽象',   params: NAIWA_PARAMS },
  { id: 'art_kandinsky',    engine: 'naiwa', cat: 'art', isNew: true,            name: '《点线狂想 · 康定斯基》',   desc: '几何交响斜线与双眸同心环 · 热抽象画框',    tags: '奶蛙 奶家 康定斯基 点线面 热抽象',    params: NAIWA_PARAMS },
  { id: 'art_kusama',       engine: 'naiwa', cat: 'art', isNew: true, hot: true, name: '《无限波点 · 草间黄黑》',   desc: '明黄画纸渐进墨黑波点 · 前卫波普美术馆',    tags: '奶蛙 奶家 草间弥生 波点 黄黑 抽象',   params: NAIWA_PARAMS },
  { id: 'art_vermeer',      engine: 'naiwa', cat: 'art', isNew: true,            name: '《珍珠凝视 · 维米尔暗光》', desc: '暗黑天鹅绒与群青头巾 · 戴珍珠耳环的奶蛙',  tags: '奶蛙 奶家 维米尔 珍珠耳环 古典 暗光', params: NAIWA_PARAMS },
  { id: 'art_glitch',       engine: 'naiwa', cat: 'art', isNew: true,            name: '《AI 崩坏 · 故障档案》',    desc: '致敬奶蛙起源 · RGB 色差故障切片奶蛙',      tags: '奶蛙 奶家 故障 glitch ai 赛博 抽象',  params: NAIWA_PARAMS },
  { id: 'art_matisse',      engine: 'naiwa', cat: 'art', isNew: true,            name: '《野兽剪纸 · 马蒂斯蓝黄》', desc: '钴蓝明黄手工水粉剪纸 · 剪纸奶蛙画廊风',    tags: '奶蛙 奶家 马蒂斯 剪纸 野兽派 抽象',   params: NAIWA_PARAMS },
  { id: 'art_warhol',       engine: 'naiwa', cat: 'art', isNew: true, hot: true, name: '《四联波普 · 沃霍尔丝印》', desc: '四色高饱和丝网印奶蛙阵列 · 现代波普展',    tags: '奶蛙 奶家 沃霍尔 波普 丝印 抽象',     params: NAIWA_PARAMS },
  { id: 'art_memphis',      engine: 'naiwa', cat: 'art', isNew: true,            name: '《孟菲斯狂欢 · 80s 几何》', desc: '80年代锯齿波纹撞色 · 复古奶蛙徽章投影框',  tags: '奶蛙 奶家 孟菲斯 80s 几何 复古 潮流', params: NAIWA_PARAMS },
  { id: 'art_dali',         engine: 'naiwa', cat: 'art', isNew: true,            name: '《融化时刻 · 超现实达利》', desc: '暮蓝荒漠地平线 · 挂在相框边缘的融化奶蛙钟', tags: '奶蛙 奶家 达利 超现实 融化时钟 抽象', params: NAIWA_PARAMS },
  { id: 'art_rothko',       engine: 'naiwa', cat: 'art',            name: '《凝视 · 罗斯科色域》',   desc: '暖黄与深橄榄叠层色带 · 沉静冥想感',      tags: '奶蛙 奶家 罗斯科 色域 抽象 艺术', params: NAIWA_PARAMS },
  { id: 'art_construct',    engine: 'naiwa', cat: 'art',            name: '《茫然 · 构成主义》',     desc: '斜角红黑构成钢梁 · 先锋俄派几何',        tags: '奶蛙 奶家 构成主义 先锋 几何',    params: NAIWA_PARAMS },
  { id: 'art_mondrian',     engine: 'naiwa', cat: 'art',            name: '《格律 · 蒙德里安》',     desc: '黑线黄金分割格 · 黄红绿三点平衡',        tags: '奶蛙 奶家 蒙德里安 几何 格律',    params: NAIWA_PARAMS },
  { id: 'art_cyber',        engine: 'naiwa', cat: 'art',            name: '《赛博解构 · 坐标》',     desc: '暗底技术标尺刻度 · 荧光黄绿视窗符',      tags: '奶蛙 奶家 赛博 解构 坐标 科技',   params: NAIWA_PARAMS },
  { id: 'art_sunflower',    engine: 'naiwa', cat: 'art',            name: '《金黄向日葵 · 厚涂》',   desc: '金黄放射笔触意象 · 印象派暖调相纸',      tags: '奶蛙 奶家 向日葵 印象派 梵高',    params: NAIWA_PARAMS },
  { id: 'art_starry',       engine: 'naiwa', cat: 'art',            name: '《星夜漩涡 · 靛黄》',     desc: '深靛夜空同心弧流 · 暖黄月轮呼应',        tags: '奶蛙 奶家 星夜 漩涡 靛黄 艺术',   params: NAIWA_PARAMS },
  { id: 'art_ink_seal',     engine: 'naiwa', cat: 'art', hot: true, name: '《水墨留白 · 朱砂章》',   desc: '生宣淡墨留白 · 竖排题跋与朱砂奶印',      tags: '奶蛙 奶家 水墨 朱砂 印章 东方',   params: NAIWA_PARAMS },

  // ==================== 节日限定 (xmas + 7大全新季节限定 - 共 39 款，按节日前后15天自动解锁) ====================
  // 1. 元旦 / 新年限定 (公历 1.1 · 12.17 ~ 1.16 解锁)
  {
    id: 'ny_chapter', engine: 'holiday', cat: 'xmas', season: 'newyear', isNew: true, hot: true,
    name: '《新年刊封 · CHAPTER》', desc: '时尚杂志跨年大字刊封 · 自动匹配新年年份',
    tags: '元旦 新年 跨年 杂志 刊封 chapter 节日',
    params: [
      P.seg('theme', '刊封配色', 'ivory', [['ivory', '象牙白'], ['noir', '暗夜黑金'], ['champ', '香槟棕金']], '外观'),
      P.toggle('grain', '杂志纸纹肌理', true, '外观'),
      P.text('holidayText', '刊封主标题', '', '留空自动显示 CHAPTER 新年年份', '文案'),
      PAD(10, 2, 22), RADIUS(0, 32), FONT(100)
    ]
  },
  {
    id: 'ny_ticket', engine: 'holiday', cat: 'xmas', season: 'newyear', isNew: true,
    name: '《跨年入场券 · 00:00》', desc: '锯齿撕口跨年门票 · 零点时刻与条码票根',
    tags: '元旦 新年 跨年 门票 票根 倒计时 节日',
    params: [
      P.seg('theme', '票面配色', 'gold', [['gold', '暗黑烫金'], ['crimson', '绯红金'], ['paper', '复古米纸']], '外观'),
      P.toggle('showDecor', '显示票根条形码', true, '元素'),
      P.toggle('grain', '票纸纹理', true, '外观'),
      P.text('holidayText', '入场券主题文字', '', '如 HELLO 2027 · 新岁启封', '文案'),
      PAD(10, 2, 22), RADIUS(4, 28), FONT(100)
    ]
  },
  {
    id: 'ny_y2k_ccd', engine: 'holiday', cat: 'xmas', season: 'newyear', isNew: true,
    name: '《千禧跨年 · CCD 时刻》', desc: '复古数码相机荧光点阵零点时间戳 · 派对街拍感',
    tags: '元旦 新年 ccd 复古 数码 跨年 y2k 时间戳',
    params: [
      P.seg('ledColor', '点阵灯色', 'amber', [['amber', '经典荧光橙'], ['neon', '霓虹绿'], ['cyan', '赛博冰蓝']], '外观'),
      P.toggle('showDecor', '取景角标与点阵时间', true, '元素'),
      P.text('holidayText', '自定义时间戳', '', "如 '27 01 01  00:00", '文案'),
      PAD(8, 2, 20), RADIUS(6, 28), FONT(100)
    ]
  },
  {
    id: 'ny_memo', engine: 'holiday', cat: 'xmas', season: 'newyear', isNew: true,
    name: '《新年手帐 · 心愿签》', desc: '奶油横线手帐纸 · 装订孔与手写新年心愿',
    tags: '元旦 新年 手帐 心愿 备忘录 拍立得',
    params: [
      P.toggle('showDecor', '顶部装订孔装饰', true, '元素'),
      P.toggle('grain', '纸张纹理', true, '外观'),
      P.text('holidayText', '新年心愿寄语', '', '输入你的新年愿望', '文案'),
      PAD(10, 2, 22), RADIUS(0, 28), FONT(100)
    ]
  },
  { id: 'ny_champagne', engine: 'holiday', cat: 'xmas', season: 'newyear', isNew: true, hot: true, name: '《香槟气泡 · 跨年干杯》', desc: '暗夜金粉香槟碰杯 · 彩带与气泡跨年庆典', tags: '元旦 新年 香槟 干杯 跨年 派对 节日', params: HOLIDAY_STD('香槟杯与彩带气泡', '如 举杯新岁 · 新年快乐') },
  { id: 'ny_clock',     engine: 'holiday', cat: 'xmas', season: 'newyear', isNew: true,            name: '《零点钟声 · 新年烟花》', desc: '午夜十二点罗马表盘 · 双角金红跨年烟花', tags: '元旦 新年 零点 钟声 烟花 跨年 节日', params: HOLIDAY_STD('双角跨年烟花', '如 零点钟声 · HAPPY NEW YEAR') },

  // 2. 春节 / 农历新年限定 (正月初一 · 腊月十六 ~ 正月十六解锁)
  {
    id: 'cny_scroll', engine: 'holiday', cat: 'xmas', season: 'cny', isNew: true, hot: true,
    name: '《岁朝宣纸 · 古画长卷》', desc: '新中式生宣纤维 · 双层烫金内框与竖排题跋朱印',
    tags: '春节 过年 新中式 宣纸 烫金 印章 古画 长卷 农历新年',
    params: [
      P.seg('theme', '宣纸底色', 'xuan', [['xuan', '温润生宣'], ['palace', '故宫朱红'], ['inkdark', '暗墨鎏金']], '外观'),
      P.toggle('showDecor', '朱砂「迎春」篆刻章', true, '元素'),
      P.toggle('grain', '宣纸纤维肌理', true, '外观'),
      P.text('holidayText', '右侧竖排题跋', '', '如 岁朝清供新正吉', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  {
    id: 'cny_moongate', engine: 'holiday', cat: 'xmas', season: 'cny', isNew: true,
    name: '《月洞门窗 · 新中式画境》', desc: '古典园林圆月洞窗构图 · 烫金双环与朱红福印',
    tags: '春节 新中式 月洞门 圆窗 园林 故宫红 过年',
    params: [
      P.seg('theme', '画墙配色', 'palace', [['palace', '故宫暗红'], ['xuan', '月白宣纸'], ['jade', '墨翠古绿']], '外观'),
      P.toggle('showDecor', '朱砂「福满」闲章', true, '元素'),
      P.toggle('grain', '纸张肌理', true, '外观'),
      P.text('holidayText', '底部祝福题字', '', '如 花好月圆 · 岁岁平安', '文案'),
      PAD(10, 2, 22), FONT(100)
    ]
  },
  {
    id: 'cny_couplet', engine: 'holiday', cat: 'xmas', season: 'cny', isNew: true,
    name: '《烫金门贴 · 对联画框》', desc: '左右竖排四字春联吉语 · 顶置菱形烫金「春」斗方',
    tags: '春节 对联 门贴 福字 春字 烫金 过年 新年',
    params: [
      P.seg('theme', '门贴底色', 'red', [['red', '故宫红金'], ['ivory', '素宣朱字']], '外观'),
      P.toggle('showDecor', '顶部菱形「春」斗方', true, '元素'),
      P.toggle('grain', '红宣肌理', true, '外观'),
      P.text('holidayText', '左右对联（空格分隔）', '', '如 岁时平安 山海可期', '文案'),
      PAD(10, 2, 20), RADIUS(0, 20), FONT(100)
    ]
  },
  {
    id: 'cny_lantern', engine: 'holiday', cat: 'xmas', season: 'cny', isNew: true, wide: true,
    name: '《灯火除夕 · 暗金宽幅》', desc: '深夜电影遮幅 · 暖琥珀灯火微晕与除夕字幕',
    tags: '春节 除夕 灯火 宽银幕 电影 烟花 年夜饭',
    params: [
      P.toggle('showDecor', '角落暖琥珀灯火光晕', true, '元素'),
      P.text('holidayText', '除夕电影字幕', '', '如 灯火可亲 · 岁岁年年', '文案'),
      PAD(10, 2, 22), FONT(100)
    ]
  },
  { id: 'cny_redpacket',   engine: 'holiday', cat: 'xmas', season: 'cny', isNew: true, hot: true, name: '《岁岁红包 · 烫金锦袋》', desc: '压岁红包封口金「福」扣 · 祥云与金元宝', tags: '春节 红包 压岁钱 福字 元宝 过年 节日', params: HOLIDAY_STD('祥云与金元宝装饰', '如 恭喜发财 · 岁岁红火') },
  { id: 'cny_firecracker', engine: 'holiday', cat: 'xmas', season: 'cny', isNew: true,            name: '《爆竹迎春 · 剪纸窗花》', desc: '四角传统红窗花回纹 · 左右双串爆竹火花', tags: '春节 爆竹 鞭炮 窗花 剪纸 过年 节日', params: HOLIDAY_STD('红窗花与双串爆竹', '如 爆竹声中一岁除 · 新春大吉') },

  // 3. 情人节限定 (公历 2.14 · 1.30 ~ 3.1 解锁)
  {
    id: 'val_letter', engine: 'holiday', cat: 'xmas', season: 'valentine', isNew: true, hot: true,
    name: '《时光信笺 · 火漆封缄》', desc: '泛黄复古棉纸信笺 · 立体暗红火漆蜡印与情书短句',
    tags: '情人节 信笺 火漆 蜡印 复古 浪漫 情侣',
    params: [
      P.seg('theme', '信纸质感', 'kraft', [['kraft', '复古米纸'], ['blush', '淡蔷薇粉'], ['velvet', '酒红丝绒']], '外观'),
      P.toggle('showDecor', '立体暗红火漆印章', true, '元素'),
      P.toggle('grain', '信纸肌理', true, '外观'),
      P.text('holidayText', '情书短句', '', '如 From the moment I met you...', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  {
    id: 'val_filmstrip', engine: 'holiday', cat: 'xmas', season: 'valentine', isNew: true,
    name: '《浪漫胶片 · FEB 14》', desc: '暗玫瑰色 135 齿孔胶片 · 边缘柔红漏光与纪念印字',
    tags: '情人节 胶片 齿孔 漏光 feb14 浪漫',
    params: [
      P.toggle('showDecor', '胶片暖红柔光漏光', true, '元素'),
      P.text('holidayText', '片边印记', '', '如 LOVE STORY', '文案'),
      PAD(10, 2, 20), FONT(100)
    ]
  },
  {
    id: 'val_postage', engine: 'holiday', cat: 'xmas', season: 'valentine', isNew: true,
    name: '《情书航空邮简》', desc: '锯齿花边邮票相框 · 圆形 2.14 浪漫纪念邮戳',
    tags: '情人节 邮票 邮戳 情书 明信片 浪漫',
    params: [
      P.toggle('showDecor', 'FEB 14 纪念邮戳', true, '元素'),
      P.toggle('grain', '邮票纸纹', true, '外观'),
      P.text('holidayText', '邮简题字', '', '如 见字如晤 · 浪漫邮递', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  { id: 'val_rose',      engine: 'holiday', cat: 'xmas', season: 'valentine', isNew: true, hot: true, name: '《红玫瑰笺 · 丝绒花束》', desc: '酒红线框丝绸棉纸 · 对角盛放红玫瑰与爱心', tags: '情人节 玫瑰 花束 浪漫 情书 2.14 节日', params: HOLIDAY_STD('对角红玫瑰花束', '如 红玫瑰与情书 · BE MY VALENTINE') },
  { id: 'val_chocolate', engine: 'holiday', cat: 'xmas', season: 'valentine', isNew: true,            name: '《可可情书 · 礼盒丝带》', desc: '浓醇黑巧礼盒底 · 草莓粉蝴蝶结与心形松露', tags: '情人节 巧克力 礼盒 丝带 蝴蝶结 浪漫 节日', params: HOLIDAY_STD('粉丝带蝴蝶结与心形巧克力', '如 SWEET FEB 14 · 甜蜜可可礼盒') },
  { id: 'val_cupid',     engine: 'holiday', cat: 'xmas', season: 'valentine', isNew: true,            name: '《丘比特箭 · 双心环印》', desc: '柔粉光斑爱心底 · 鎏金爱神之箭穿透双心',   tags: '情人节 丘比特 爱心 双心 浪漫 粉色 节日', params: HOLIDAY_STD('爱神之箭与漂浮爱心', '如 丘比特之箭 · LOVE · 02.14') },

  // 4. 端午限定 (农历五月初五 · 前后 15 天解锁)
  {
    id: 'db_fan', engine: 'holiday', cat: 'xmas', season: 'dragonboat', isNew: true, hot: true,
    name: '《青绿折扇 · 东方扇面》', desc: '古典折扇扇面裁切画境 · 隐现竹骨细线与安康朱印',
    tags: '端午 折扇 扇面 青绿 东方 新中式 艾草',
    params: [
      P.seg('theme', '扇纸底色', 'light', [['light', '艾草青宣'], ['dark', '深黛墨绿']], '外观'),
      P.toggle('showDecor', '扇骨细线与「安康」章', true, '元素'),
      P.toggle('grain', '宣纸肌理', true, '外观'),
      P.text('holidayText', '扇面题字', '', '如 青绿端阳 · 岁月安康', '文案'),
      PAD(10, 2, 22), FONT(100)
    ]
  },
  {
    id: 'db_river', engine: 'holiday', cat: 'xmas', season: 'dragonboat', isNew: true,
    name: '《江畔长卷 · 水墨波纹》', desc: '淡雅青绿生宣留白 · 极简江水细纹与仲夏题记',
    tags: '端午 江水 水墨 长卷 青绿 东方',
    params: [
      P.toggle('showDecor', '东方水波纹细线', true, '元素'),
      P.toggle('grain', '生宣肌理', true, '外观'),
      P.text('holidayText', '江畔题记', '', '如 端午清风 · 仲夏江畔', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  {
    id: 'db_sachet', engine: 'holiday', cat: 'xmas', season: 'dragonboat', isNew: true,
    name: '《素笺艾草 · 文人展签》', desc: '竹青与原浆米纸双色拼接 · 克制现代东方画廊感',
    tags: '端午 艾草 竹青 展签 画廊 东方',
    params: [
      P.text('holidayText', '展签落款', '', '如 艾草青 · 端阳', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  { id: 'db_zongzi',   engine: 'holiday', cat: 'xmas', season: 'dragonboat', isNew: true, hot: true, name: '《竹叶青粽 · 彩绳端阳》', desc: '顶部编织五彩丝绳 · 左下麻绳绑扎竹叶青粽', tags: '端午 粽子 五彩绳 竹叶 安康 传统 节日', params: HOLIDAY_STD('竹叶青粽图标', '如 竹叶青粽 · 五彩丝绳祈安康') },
  { id: 'db_boatrace', engine: 'holiday', cat: 'xmas', season: 'dragonboat', isNew: true,            name: '《龙舟竞渡 · 鼓浪端阳》', desc: '翡翠江浪双层波纹 · 红金昂首龙舟与齐划桨影', tags: '端午 龙舟 赛龙舟 江水 鼓浪 传统 节日', params: HOLIDAY_STD('红金龙舟与波浪', '如 龙舟竞渡 · 鼓浪端阳') },
  { id: 'db_mugwort',  engine: 'holiday', cat: 'xmas', season: 'dragonboat', isNew: true,            name: '《艾叶香囊 · 挂门祈福》', desc: '青灰宣纸双线框 · 垂穗刺绣五角艾草香囊',   tags: '端午 香囊 艾草 挂门 祈福 传统 节日', params: HOLIDAY_STD('刺绣垂穗香囊', '如 艾叶香囊 · 挂门祈福安康') },

  // 5. 七夕限定 (农历七月初七 · 前后 15 天解锁)
  {
    id: 'qx_milkyway', engine: 'holiday', cat: 'xmas', season: 'qixi', isNew: true, hot: true,
    name: '《暗夜星河 · 鹊桥微光》', desc: '深靛夜空星轨弧线 · 四芒星点阵与暖金题词',
    tags: '七夕 星河 星空 鹊桥 浪漫 东方',
    params: [
      P.toggle('showDecor', '星轨弧线与星芒', true, '元素'),
      P.text('holidayText', '七夕寄语', '', '如 星河滚烫 · 七夕佳期', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  {
    id: 'qx_silk', engine: 'holiday', cat: 'xmas', season: 'qixi', isNew: true,
    name: '《月白绢本 · 乞巧书签》', desc: '柔雅月白绢布肌理 · 朱红极细框线与诗词题跋',
    tags: '七夕 绢本 书签 诗词 东方 月白',
    params: [
      P.toggle('grain', '绢布肌理', true, '外观'),
      P.text('holidayText', '诗词题跋', '', '如 金风玉露一相逢 · 便胜却人间无数', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  {
    id: 'qx_polaroid', engine: 'holiday', cat: 'xmas', season: 'qixi', isNew: true,
    name: '《星夜拍立得 · 暗蓝金》', desc: '深蓝夜色丝绒拍立得 · 烫金衬线浪漫落款',
    tags: '七夕 拍立得 星夜 蓝金 浪漫',
    params: [
      P.toggle('grain', '相纸肌理', true, '外观'),
      P.text('holidayText', '手写落款', '', '如 Under the Same Starry Sky', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  { id: 'qx_magpie',    engine: 'holiday', cat: 'xmas', season: 'qixi', isNew: true, hot: true, name: '《鹊桥仙 · 银汉相逢》',   desc: '弯月星辰暗夜空 · 鎏金弧桥与双鹊对望剪影', tags: '七夕 鹊桥 喜鹊 星空 浪漫 传统 节日', params: HOLIDAY_STD('弯月星辰与鹊桥双鹊', '如 纤云弄巧 · 银汉鹊桥相逢') },
  { id: 'qx_lotuslamp', engine: 'holiday', cat: 'xmas', season: 'qixi', isNew: true,            name: '《乞巧河灯 · 祈愿莲盏》', desc: '深邃夜河蓝底 · 泛光粉莲河灯与水面涟漪',   tags: '七夕 河灯 莲花灯 祈愿 夜景 浪漫 节日', params: HOLIDAY_STD('发光粉莲河灯', '如 河灯许愿 · 七夕莲盏映星河') },
  { id: 'qx_redthread', engine: 'holiday', cat: 'xmas', season: 'qixi', isNew: true,            name: '《红线同心 · 乞巧丝结》', desc: '暖白宣纸朱红框 · 传统盘长同心结吉饰',     tags: '七夕 红线 同心结 姻缘 国风 浪漫 节日', params: HOLIDAY_STD('朱红盘长同心结', '如 红线同心 · 七夕良缘乞巧结') },

  // 6. 中秋限定 (农历八月十五 · 前后 15 天解锁)
  {
    id: 'ma_moonphase', engine: 'holiday', cat: 'xmas', season: 'midautumn', isNew: true, hot: true,
    name: '《盈亏月相 · 清辉长卷》', desc: '七阶矢量月相盈亏轨迹 · 远山黛蓝与月白宣纸双色',
    tags: '中秋 月相 满月 东方 长卷 诗意',
    params: [
      P.seg('theme', '画纸色调', 'indigo', [['indigo', '远山黛蓝'], ['ivory', '月白宣纸']], '外观'),
      P.toggle('showDecor', '顶部七阶月相轨迹', true, '元素'),
      P.toggle('grain', '纸张肌理', true, '外观'),
      P.text('holidayText', '中秋题字', '', '如 清辉满月 · 中秋佳节', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  {
    id: 'ma_roundmoon', engine: 'holiday', cat: 'xmas', season: 'midautumn', isNew: true,
    name: '《满月圆窗 · 桂影留白》', desc: '照片化作柔和满月圆窗 · 暖金月晕与「月圆」朱砂章',
    tags: '中秋 满月 圆窗 团圆 印章 东方',
    params: [
      P.seg('theme', '夜色底纸', 'dark', [['dark', '暗夜清辉'], ['light', '素宣月白']], '外观'),
      P.toggle('showDecor', '月晕光环与朱砂章', true, '元素'),
      P.toggle('grain', '纸张肌理', true, '外观'),
      P.text('holidayText', '中秋诗词', '', '如 但愿人长久 · 千里共婵娟', '文案'),
      PAD(10, 2, 22), FONT(100)
    ]
  },
  {
    id: 'ma_osmanthus', engine: 'holiday', cat: 'xmas', season: 'midautumn', isNew: true,
    name: '《金桂暖纸 · 秋夕画廊》', desc: '暖杏桂花棉纸底 · 细腻散落金桂暗纹与极简排印',
    tags: '中秋 桂花 暖纸 秋夕 画廊',
    params: [
      P.toggle('showDecor', '散落金桂点缀', true, '元素'),
      P.toggle('grain', '棉纸肌理', true, '外观'),
      P.text('holidayText', '秋夕落款', '', '如 桂香满庭 · 秋夕集', '文案'),
      PAD(10, 2, 22), RADIUS(0, 24), FONT(100)
    ]
  },
  { id: 'ma_rabbit',   engine: 'holiday', cat: 'xmas', season: 'midautumn', isNew: true, hot: true, name: '《玉兔望月 · 广寒清辉》', desc: '顶部鎏金满月玉兔剪影 · 祥云环绕清辉夜框', tags: '中秋 玉兔 满月 广寒 祥云 团圆 节日', params: HOLIDAY_STD('满月玉兔与祥云', '如 玉兔望月 · 广寒清辉共团圆') },
  { id: 'ma_mooncake', engine: 'holiday', cat: 'xmas', season: 'midautumn', isNew: true,            name: '《花好月圆 · 冰皮饼纹》', desc: '暖杏月饼雕花模框 · 花瓣边「中秋」饼印章', tags: '中秋 月饼 花好月圆 团圆 传统 节日', params: HOLIDAY_STD('广式花边中秋月饼章', '如 花好月圆 · 中秋饼香团圆夜') },
  { id: 'ma_lantern',  engine: 'holiday', cat: 'xmas', season: 'midautumn', isNew: true,            name: '《提灯赏月 · 玉兔花灯》', desc: '暖褐秋夜金框 · 暖橘花灯与散落金桂花星',   tags: '中秋 花灯 提灯 桂花 赏月 暖夜 节日', params: HOLIDAY_STD('暖橘花灯与金桂', '如 提灯赏月 · 秋夕桂香花灯') },

  // 7. 万圣节限定 (公历 10.31 · 10.16 ~ 11.15 解锁)
  {
    id: 'hl_poster', engine: 'holiday', cat: 'xmas', season: 'halloween', isNew: true, hot: true,
    name: '《午夜放映 · 复古悬疑海报》', desc: '70 年代经典午夜电影海报 · 粗衬线大字与演职表排版',
    tags: '万圣节 复古 海报 电影 午夜 oct31 halloween',
    params: [
      P.seg('theme', '海报纸底', 'dark', [['dark', '暗夜胶片'], ['paper', '做旧黄纸']], '外观'),
      P.toggle('grain', '做旧纸纹', true, '外观'),
      P.text('holidayText', '海报片名', '', '如 HALLOWEEN NIGHT', '文案'),
      PAD(10, 2, 22), RADIUS(0, 20), FONT(100)
    ]
  },
  {
    id: 'hl_darkroom', engine: 'holiday', cat: 'xmas', season: 'halloween', isNew: true,
    name: '《暗房漏光 · 猩红药水边》', desc: '手工暗房黑边 · 南瓜橙与暗红戏剧漏光效果',
    tags: '万圣节 暗房 漏光 胶片 南瓜橙 halloween',
    params: [
      P.toggle('showDecor', '南瓜橙/暗红边缘漏光', true, '元素'),
      P.text('holidayText', '暗房编号标题', '', '如 OCT 31 // DARKROOM PROOF #31', '文案'),
      PAD(10, 2, 22), FONT(100)
    ]
  },
  {
    id: 'hl_zine', engine: 'holiday', cat: 'xmas', season: 'halloween', isNew: true,
    name: '《哥特档案 · 复古剪报》', desc: '暗黑维多利亚双线框 · 弦月版画符号与复古 Zine 排版',
    tags: '万圣节 哥特 剪报 复古 档案 月牙 halloween',
    params: [
      P.toggle('showDecor', '弦月版画徽标', true, '元素'),
      P.toggle('grain', '纸张颗粒', true, '外观'),
      P.text('holidayText', '档案标题', '', '如 ALL HALLOWS ARCHIVE', '文案'),
      PAD(10, 2, 22), RADIUS(0, 20), FONT(100)
    ]
  },
  { id: 'hl_pumpkin', engine: 'holiday', cat: 'xmas', season: 'halloween', isNew: true, hot: true, name: '《南瓜灯夜 · 蝙蝠狂欢》', desc: '暗紫蛛网双角 · 飞翔蝙蝠与双盏发光南瓜灯', tags: '万圣节 南瓜灯 蝙蝠 蛛网 暗紫 halloween 节日', params: HOLIDAY_STD('发光南瓜灯与蝙蝠蛛网', '如 南瓜灯夜 · HAPPY HALLOWEEN') },
  { id: 'hl_ghost',   engine: 'holiday', cat: 'xmas', season: 'halloween', isNew: true,            name: '《捣蛋幽灵 · 糖果派对》', desc: '紫橙斜条万圣派对框 · 萌系小幽灵与玉米糖', tags: '万圣节 幽灵 捣蛋 糖果 派对 halloween 节日', params: HOLIDAY_STD('捣蛋小幽灵与玉米糖', '如 TRICK OR TREAT · 捣蛋幽灵派对') },
  { id: 'hl_witch',   engine: 'holiday', cat: 'xmas', season: 'halloween', isNew: true,            name: '《女巫秘境 · 魔法星月》', desc: '深紫炼金烫金框 · 尖顶女巫帽与魔法星芒',   tags: '万圣节 女巫 魔法 星月 尖帽 halloween 节日', params: HOLIDAY_STD('尖顶女巫帽与魔法星芒', '如 女巫秘境 · 午夜魔法星月夜') },

  // 8. 元宵花灯限定 (农历正月十五 · 前后 15 天解锁)
  {
    id: 'ln_riddle', engine: 'holiday', cat: 'xmas', season: 'lantern', isNew: true, hot: true,
    name: '《上元灯谜 · 宫灯长卷》', desc: '朱红宫灯双悬垂穗 · 右侧竖排上元灯谜签',
    tags: '元宵 灯谜 花灯 宫灯 上元 农历 正月十五 节日',
    params: [
      P.toggle('showDecor', '朱红宫灯与灯谜签', true, '元素'),
      P.toggle('grain', '宣纸肌理', true, '外观'),
      P.text('holidayText', '元宵题词', '', '如 花市灯如昼 · 元宵喜乐', '文案'),
      PAD(10, 2, 20), RADIUS(0, 20), FONT(100)
    ]
  },
  {
    id: 'ln_tangyuan', engine: 'holiday', cat: 'xmas', season: 'lantern', isNew: true,
    name: '《元宵团圆 · 暖汤花月》', desc: '暖白宣纸朱红框 · 瓷碗汤圆袅袅热气徽章',
    tags: '元宵 汤圆 团圆 正月十五 暖色 节日',
    params: [
      P.toggle('showDecor', '瓷碗汤圆徽章', true, '元素'),
      P.toggle('grain', '纸张纹理', true, '外观'),
      P.text('holidayText', '元宵祝福', '', '如 元宵团圆 · 岁岁甜暖', '文案'),
      PAD(10, 2, 22), RADIUS(4, 24), FONT(100)
    ]
  },
  {
    id: 'ln_fireworks', engine: 'holiday', cat: 'xmas', season: 'lantern', isNew: true,
    name: '《火树银花 · 上元夜宴》', desc: '深靛夜空满城烟花绽放 · 烫金上元夜框',
    tags: '元宵 烟花 火树银花 上元 夜景 节日',
    params: [
      P.toggle('showDecor', '满城烟花星火', true, '元素'),
      P.text('holidayText', '上元诗句', '', '如 东风夜放花千树 · 满城灯火', '文案'),
      PAD(10, 2, 20), RADIUS(0, 20), FONT(100)
    ]
  },
  { id: 'ln_koilantern',       engine: 'holiday', cat: 'xmas', season: 'lantern', isNew: true, hot: true, name: '《鱼龙夜舞 · 非遗鱼灯》', desc: '深青夜幕金框 · 发光红金非遗鱼灯巡游',   tags: '元宵 鱼灯 非遗 鱼龙夜舞 花灯 上元 节日', params: HOLIDAY_STD('发光非遗红金鱼灯', '如 凤箫声动 · 玉壶光转 · 元宵喜乐') },
  { id: 'ln_skyfloating',      engine: 'holiday', cat: 'xmas', season: 'lantern', isNew: true,            name: '《天灯祈愿 · 孔明灯海》', desc: '暮色夜空放飞盏盏发光孔明灯 · 祈愿天灯框', tags: '元宵 孔明灯 天灯 祈愿 花灯 夜景 节日', params: HOLIDAY_STD('漫天发光孔明灯', '如 天灯祈愿 · 万盏孔明灯海') },
  { id: 'ln_fullmoon_pavilion',engine: 'holiday', cat: 'xmas', season: 'lantern', isNew: true,            name: '《花市灯昼 · 上元满月》', desc: '顶部连串垂挂红灯笼与暖金满月 · 上元灯市', tags: '元宵 灯笼 满月 花市 上元 正月十五 节日', params: HOLIDAY_STD('满月与连串小红灯笼', '如 花市灯如昼 · 上元月正圆') },

  // 9. 春日踏青 · 樱花季限定 (公历 4.4 · 3.20 ~ 4.19 解锁)
  {
    id: 'qm_sakura', engine: 'holiday', cat: 'xmas', season: 'qingming', isNew: true, hot: true,
    name: '《樱吹雪 · 春日花笺》', desc: '樱粉棉纸底 · 四角盛放五瓣樱花簇与花见落款',
    tags: '樱花 春日 清明 踏青 粉色 花见 节日',
    params: [
      P.toggle('showDecor', '五瓣樱花簇装饰', true, '元素'),
      P.toggle('grain', '棉纸肌理', true, '外观'),
      P.text('holidayText', '春日花见文案', '', '如 樱吹雪 · 春日花见', '文案'),
      PAD(10, 2, 22), RADIUS(4, 24), FONT(100)
    ]
  },
  {
    id: 'qm_kite', engine: 'holiday', cat: 'xmas', season: 'qingming', isNew: true,
    name: '《纸鸢春风 · 踏青画框》', desc: '垂柳绿意春风底 · 飞扬菱形纸鸢与踏青题记',
    tags: '清明 踏青 纸鸢 风筝 垂柳 春天 节日',
    params: [
      P.toggle('showDecor', '垂柳枝条与菱形纸鸢', true, '元素'),
      P.text('holidayText', '踏青落款', '', '如 纸鸢春风 · 清明踏青', '文案'),
      PAD(10, 2, 22), RADIUS(4, 24), FONT(100)
    ]
  },
  {
    id: 'qm_tea', engine: 'holiday', cat: 'xmas', season: 'qingming', isNew: true,
    name: '《明前春茶 · 江南烟雨》', desc: '淡雅青绿远山烟雨 · 「清明」朱砂方印',
    tags: '清明 春茶 江南 烟雨 国风 东方 节日',
    params: [
      P.toggle('showDecor', '江南远山与清明朱印', true, '元素'),
      P.toggle('grain', '宣纸肌理', true, '外观'),
      P.text('holidayText', '春茶题词', '', '如 明前春茶 · 江南烟雨', '文案'),
      PAD(10, 2, 22), RADIUS(0, 20), FONT(100)
    ]
  },
  { id: 'qm_picnic',   engine: 'holiday', cat: 'xmas', season: 'qingming', isNew: true, hot: true, name: '《春日野餐 · 格纹雏菊》', desc: '清新草绿格纹野餐布 · 盛开小白雏菊花簇', tags: '春日 踏青 野餐 格纹 雏菊 清明 节日', params: HOLIDAY_STD('春日白雏菊装饰', '如 春日野餐 · 雏菊与青草香') },
  { id: 'qm_swallow',  engine: 'holiday', cat: 'xmas', season: 'qingming', isNew: true,            name: '《春燕衔泥 · 柳丝花枝》', desc: '青绿宣纸垂柳丝条 · 双燕展翅掠过春日空', tags: '春日 踏青 燕子 垂柳 清明 诗意 节日', params: HOLIDAY_STD('垂柳丝与双春燕', '如 几处早莺争暖树 · 谁家新燕啄春泥') },
  { id: 'qm_umbrella', engine: 'holiday', cat: 'xmas', season: 'qingming', isNew: true,            name: '《烟雨油纸 · 春山花见》', desc: '江南青灰微雨斜丝 · 绯红古典油纸伞徽章', tags: '清明 烟雨 油纸伞 江南 踏青 春雨 节日', params: HOLIDAY_STD('斜飞春雨与油纸伞', '如 杏花微雨 · 烟雨油纸伞') },

  // 10. 五一假期 · 初夏漫游限定 (公历 5.1 · 4.16 ~ 5.16 解锁)
  {
    id: 'md_roadtrip', engine: 'holiday', cat: 'xmas', season: 'mayday', isNew: true, hot: true,
    name: '《黄金周 · 公路自驾志》', desc: '落日橙与海松蓝复古公路海报 · 黄金周落日徽标',
    tags: '五一 劳动节 黄金周 公路 自驾 旅行 假日 节日',
    params: [
      P.toggle('showDecor', '复古公路落日徽标', true, '元素'),
      P.text('holidayText', '自驾旅程标题', '', '如 五一黄金周 · 山海公路漫游', '文案'),
      PAD(10, 2, 20), RADIUS(4, 24), FONT(100)
    ]
  },
  {
    id: 'md_camping', engine: 'holiday', cat: 'xmas', season: 'mayday', isNew: true,
    name: '《初夏露营 · 山野营地》', desc: '森系深橄榄与琥珀金线 · 三角帐篷与松林徽记',
    tags: '五一 露营 帐篷 山野 户外 初夏 假日 节日',
    params: [
      P.toggle('showDecor', '三角帐篷与松林剪影', true, '元素'),
      P.toggle('grain', '帆布肌理', true, '外观'),
      P.text('holidayText', '营地注记', '', '如 初夏露营 · 五一山野计划', '文案'),
      PAD(10, 2, 22), RADIUS(0, 20), FONT(100)
    ]
  },
  {
    id: 'md_soda', engine: 'holiday', cat: 'xmas', season: 'mayday', isNew: true,
    name: '《海盐汽水 · 假日明信片》', desc: '晴空海浪花边与柠檬切面 · 清爽五一海边风',
    tags: '五一 海边 汽水 柠檬 夏日 明信片 假日 节日',
    params: [
      P.toggle('showDecor', '海浪波边与柠檬徽标', true, '元素'),
      P.text('holidayText', '假日文案', '', '如 HELLO MAY · 海盐汽水假日', '文案'),
      PAD(10, 2, 22), RADIUS(6, 24), FONT(100)
    ]
  },
  { id: 'md_railway',    engine: 'holiday', cat: 'xmas', season: 'mayday', isNew: true, hot: true, name: '《山海列车 · 假日车票》', desc: '墨绿复古火车票撕口 · 经典铁道列车头徽章', tags: '五一 火车 列车 车票 旅行 黄金周 节日', params: HOLIDAY_STD('复古列车图标', '如 山海列车 · 五一假日车票') },
  { id: 'md_lighthouse', engine: 'holiday', cat: 'xmas', season: 'mayday', isNew: true,            name: '《蔚蓝海岸 · 灯塔假日》', desc: '海军蓝白条纹海岸风 · 红白灯塔与飞翔海鸥', tags: '五一 海边 灯塔 海鸥 海岸 假日 节日', params: HOLIDAY_STD('红白灯塔与海鸥', '如 蔚蓝海岸 · 五一灯塔假日') },
  { id: 'md_musicfest',  engine: 'holiday', cat: 'xmas', season: 'mayday', isNew: true,            name: '《初夏草坪 · 音乐节腕带》', desc: '暖黄珊瑚红 VIP 腕带 · 复古黑胶唱片徽标', tags: '五一 音乐节 草坪 现场 黑胶 假日 节日', params: HOLIDAY_STD('复古黑胶唱片徽标', '如 初夏草坪音乐节 · 假日限定现场') },

  // 11. 国庆盛典 · 金秋假日限定 (公历 10.1 · 9.16 ~ 10.16 解锁)
  {
    id: 'nd_fireworks', engine: 'holiday', cat: 'xmas', season: 'nationalday', isNew: true, hot: true,
    name: '《盛世烟火 · 金秋夜空》', desc: '礼赞深绯红底 · 多层璀璨金红烟花与十月盛典头',
    tags: '国庆 十一 烟花 金秋 盛典 红色 节日',
    params: [
      P.toggle('showDecor', '璀璨金红礼花', true, '元素'),
      P.toggle('grain', '礼纸肌理', true, '外观'),
      P.text('holidayText', '盛典题字', '', '如 山河锦绣 · 盛世烟火', '文案'),
      PAD(10, 2, 20), RADIUS(0, 20), FONT(100)
    ]
  },
  {
    id: 'nd_ginkgo', engine: 'holiday', cat: 'xmas', season: 'nationalday', isNew: true,
    name: '《十月金秋 · 银杏长廊》', desc: '暖白秋纸烫金线 · 四角飘落金黄银杏叶簇',
    tags: '国庆 金秋 十月 银杏 秋天 落叶 节日',
    params: [
      P.toggle('showDecor', '金黄银杏叶装饰', true, '元素'),
      P.toggle('grain', '棉纸纹理', true, '外观'),
      P.text('holidayText', '秋日寄语', '', '如 十月金秋 · 银杏长廊', '文案'),
      PAD(10, 2, 22), RADIUS(4, 24), FONT(100)
    ]
  },
  {
    id: 'nd_journey', engine: 'holiday', cat: 'xmas', season: 'nationalday', isNew: true,
    name: '《山河远阔 · 假日纪念票》', desc: '红金锯齿撕口假日旅行纪念票 · 朱砂「山河」印',
    tags: '国庆 十一 旅行 纪念票 票根 山河 节日',
    params: [
      P.toggle('showDecor', '朱砂「山河」方印', true, '元素'),
      P.toggle('grain', '票纸肌理', true, '外观'),
      P.text('holidayText', '旅行主题', '', '如 山河远阔 · 国庆假日纪念', '文案'),
      PAD(10, 2, 20), RADIUS(0, 20), FONT(100)
    ]
  },
  { id: 'nd_maple',   engine: 'holiday', cat: 'xmas', season: 'nationalday', isNew: true, hot: true, name: '《红叶满山 · 金秋赏枫》', desc: '暖白秋宣朱红框 · 四角飘落炽烈红枫叶簇', tags: '国庆 金秋 红叶 枫叶 秋天 十月 节日', params: HOLIDAY_STD('炽烈红枫叶装饰', '如 红叶满山 · 十月金秋赏枫') },
  { id: 'nd_ribbon',  engine: 'holiday', cat: 'xmas', season: 'nationalday', isNew: true,            name: '《红绸礼赞 · 华灯璀璨》', desc: '故宫绯红礼赞底 · 飞舞鎏金丝绸飘带与五星', tags: '国庆 红绸 五星 盛典 华灯 红色 节日', params: HOLIDAY_STD('金绸飘带与五角星', '如 红绸礼赞 · 华灯璀璨国庆节') },
  { id: 'nd_harvest', engine: 'holiday', cat: 'xmas', season: 'nationalday', isNew: true,            name: '《金秋麦浪 · 锦绣山河》', desc: '醇厚暗红金框 · 左右对称金黄丰收麦穗',     tags: '国庆 金秋 麦穗 丰收 山河 十月 节日', params: HOLIDAY_STD('对称金黄麦穗', '如 金秋麦浪 · 锦绣山河十月天') },

  // 12. 圣诞节限定 (公历 12.25 · 12.10 ~ 1.9 解锁 · 6 款浓郁圣诞元素神作，彻底剔除凑数克隆)
  { id: 'xmas_pine',      engine: 'holiday', cat: 'xmas', season: 'xmas', isNew: true, hot: true, name: '《圣诞松环 · 冬青红果》', desc: '深松绿鎏金框 · 三角冬青绿叶红果与飘雪', tags: '圣诞 冬青 红果 松绿 雪花 冬日 节日', params: HOLIDAY_STD('冬青红果与雪花', '如 MERRY CHRISTMAS · 冬青红果松环') },
  { id: 'xmas_velvet',    engine: 'holiday', cat: 'xmas', season: 'xmas', isNew: true, hot: true, name: '《圣诞礼盒 · 丝绒蝴蝶结》', desc: '酒红丝绒包装盒 · 顶部立体金缎礼盒蝴蝶结', tags: '圣诞 礼盒 丝绒 蝴蝶结 礼物 红金 节日', params: HOLIDAY_STD('金色立体蝴蝶结', '如 圣诞丝绒礼盒 · SEASON’S GREETINGS') },
  { id: 'xmas_stamp',     engine: 'holiday', cat: 'xmas', season: 'xmas', isNew: true,            name: '《圣诞邮票 · 北极雪夜》', desc: '复古锯齿邮票花边 · DEC 25 北极邮戳与雪花', tags: '圣诞 邮票 北极 邮戳 雪花 明信片 节日', params: HOLIDAY_STD('DEC 25 北极邮戳与雪花', '如 圣诞北极邮票 · XMAS AIRMAIL') },
  { id: 'xmas_tree',      engine: 'holiday', cat: 'xmas', season: 'xmas', isNew: true, hot: true, name: '《挂满彩球 · 圣诞树夜》', desc: '平安夜深蓝星空 · 悬挂圣诞彩球与顶星圣诞树', tags: '圣诞 圣诞树 彩球 平安夜 星星 雪花 节日', params: HOLIDAY_STD('圣诞树与悬挂彩球', '如 挂满彩球的圣诞树 · SILENT NIGHT') },
  { id: 'xmas_candycane', engine: 'holiday', cat: 'xmas', season: 'xmas', isNew: true,            name: '《拐杖糖屋 · 姜饼手帐》', desc: '红白斜纹拐杖糖边 · 呆萌糖霜姜饼人手帐框', tags: '圣诞 拐杖糖 姜饼人 红白 条纹 甜美 节日', params: HOLIDAY_STD('糖霜姜饼人图标', '如 拐杖糖与姜饼屋 · SWEET XMAS') },
  { id: 'xmas_stocking',  engine: 'holiday', cat: 'xmas', season: 'xmas', isNew: true,            name: '《暖炉圣诞袜 · 平安夜星》', desc: '北欧针织毛衣锯齿纹 · 暖炉挂袜与平安夜星芒', tags: '圣诞 圣诞袜 暖炉 毛衣 北欧 平安夜 节日', params: HOLIDAY_STD('暖炉红白圣诞袜', '如 暖炉圣诞袜 · 平安夜的愿望清单') },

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
    id: 'vision4', engine: 'legacy', cat: 'creative',
    name: '照片散落堆叠', desc: '多层次倾斜相纸堆叠立体视觉',
    tags: '堆叠 相纸 散落 创意',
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
  analog4:      { id: 'darkroom_contact', patch: {} },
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
  korea2:       { id: 'journal', patch: {} },
  korea3:       { id: 'ins_45', patch: { radius: 24 } },
  korea4:       { id: 'finder', patch: {} },
  retro3:       { id: 'retro2', patch: {} },
  movie2:       { id: 'cinema_239', patch: {} },
  movie3:       { id: 'cinema_239', patch: {} },
  trip4:        { id: 'journal', patch: {} },
  art1:         { id: 'art0', patch: {} },
  art3:         { id: 'art2', patch: {} },
  color0:       { id: 'glass_blur', patch: {} },
  color1:       { id: 'color_palette', patch: {} },
  color2:       { id: 'glass_blur', patch: {} },
  color4:       { id: 'color_palette', patch: { showHex: true } },
  sunset:       { id: 'glass_blur', patch: {} },
  spectrum:     { id: 'color_palette', patch: { swatchCount: '6', swatchShape: 'bar' } },
  // v5.1.0 Deduplication Migrations (preserve saved favorites & presets seamlessly)
  zeiss_sony:   { id: 'leica_classic', patch: {} },
  pro1:         { id: 'gallery_minimal', patch: {} },
  pro3:         { id: 'ricoh_gr', patch: {} },
  minimal2:     { id: 'gallery_minimal', patch: { hairline: true } },
  minimal4:     { id: 'gallery_minimal', patch: {} },
  darkroom_proof: { id: 'darkroom_contact', patch: {} },
  negative:     { id: 'film_135', patch: {} },
  analog3:      { id: 'film_135', patch: {} },
  retro4:       { id: 'finder', patch: {} },
  instant:      { id: 'polaroid_classic', patch: { paper: 'dark' } },
  movie1:       { id: 'movie0', patch: {} },
  japan0:       { id: 'gallery_minimal', patch: { theme: 'white' } },
  japan2:       { id: 'gallery_minimal', patch: { theme: 'white' } },
  trip1:        { id: 'stamp', patch: {} },
  trip2:        { id: 'trip3', patch: {} },
  tape:         { id: 'journal', patch: {} },
  halo:         { id: 'glass_blur', patch: {} },
  art4:         { id: 'gallery_minimal', patch: { theme: 'warm' } },
  vision3:      { id: 'vision4', patch: {} },
  stitch:       { id: 'deco', patch: {} },
  peak:         { id: 'fa_silk_scroll', patch: {} },
  mirror:       { id: 'glass_blur', patch: {} },
  art_scream:   { id: 'art_picasso', patch: {} },
  art_pixel8bit:{ id: 'art_glitch', patch: {} },
  art_astonish: { id: 'art_char_naiwa', patch: {} },
  art_swiss:    { id: 'art_mondrian', patch: {} },
  art_monoline: { id: 'art_matisse', patch: {} },
  art_pop_trio: { id: 'art_warhol', patch: {} },
  art_terracotta:{ id: 'art_vermeer', patch: {} },
  art_bauhaus_wide:{ id: 'art_kandinsky', patch: {} },
  art_sigma:    { id: 'art_cyber', patch: {} },
  art_exhibition:{ id: 'art_memphis', patch: {} },
  art_cinema_gold:{ id: 'art_dali', patch: {} },
  xmas_snow:    { id: 'xmas_stamp', patch: {} },
  xmas_film:    { id: 'xmas_tree', patch: {} },
  xmas_wine:    { id: 'xmas_velvet', patch: {} },
  xmas_polaroid:{ id: 'xmas_candycane', patch: {} },
  xmas_cinema:  { id: 'xmas_stocking', patch: {} },
  nx_placard:   { id: 'xmas_pine', patch: {} },
  nx_swiss:     { id: 'xmas_velvet', patch: {} },
  nx_construct: { id: 'xmas_tree', patch: {} },
  nx_tree:      { id: 'xmas_tree', patch: {} },
  nx_monoline:  { id: 'xmas_candycane', patch: {} },
  nx_rothko:    { id: 'xmas_stocking', patch: {} },
  nx_seal:      { id: 'xmas_stamp', patch: {} },
  nx_bauhaus:   { id: 'xmas_pine', patch: {} }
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
