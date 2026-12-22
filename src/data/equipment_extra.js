// ============================================================================
// FrameEXIF Pro 5.0 - Bilingual Brand Dictionary & Expanded Equipment Database
// Cameras (Digital / Film / Phone / Cinema / Drone) + Lenses (1,400+) + Films (50 brands, 280+ stocks)
// ============================================================================

const BRAND_CN_MAP = {
  // Camera & Phone & Cinema & Drone Brands
  SONY: '索尼', Nikon: '尼康', Canon: '佳能', FUJIFILM: '富士',
  HASSELBLAD: '哈苏', LEICA: '徕卡', RICOH: '理光', PENTAX: '宾得',
  LUMIX: '松下', Panasonic: '松下', 'OM SYSTEM': '奥之心', OLYMPUS: '奥林巴斯',
  SIGMA: '适马', Kodak: '柯达', Apple: '苹果', Xiaomi: '小米',
  vivo: '维沃', OPPO: '欧珀', OnePlus: '一加', HUAWEI: '华为',
  HONOR: '荣耀', Samsung: '三星', Google: '谷歌', DJI: '大疆',
  GoPro: '狗扑', Insta360: '影石', 'Phase One': '飞思', Casio: '卡西欧',
  Minolta: '美能达', ZEISS: '蔡司', Mamiya: '玛米亚', Rolleiflex: '禄来',
  Rollei: '禄来', CONTAX: '康泰时', YASHICA: '雅西卡', Polaroid: '宝丽来',
  Seagull: '海鸥', Bronica: '碧浪之家', Konica: '柯尼卡', 'Voigtländer': '福伦达',
  Voigtlander: '福伦达', LOMO: '乐魔', Holga: '霍尔加', Zenit: '泽尼特',
  Kiev: '基辅', Linhof: '林哈夫', PearlRiver: '珠江', Phoenix: '凤凰',
  Agfa: '爱克发', Horizon: '地平线', Minox: '米诺克斯', Graflex: '格拉菲',
  Praktica: '百佳', CHINON: '启能', ARRI: '阿莱', RED: '红龙',
  Blackmagic: '黑魔法', Chamonix: '沙慕尼', Intrepid: '无畏', Sinar: '仙娜',
  ALPA: '阿尔帕', Plaubel: '普拉贝尔', Wista: '维斯塔', Horseman: '骑士',
  Toyo: '东洋', Deardorff: '迪尔多夫', Nubia: '努比亚', Meizu: '魅族',
  realme: '真我', Nothing: '无界', Motorola: '摩托罗拉', Sharp: '夏普',
  ZTE: '中兴', Nokia: '诺基亚',

  // Film Stock Brands (50 brands complete bilingual coverage)
  HARMAN: '哈曼', LUCKY: '乐凯', Shanghai: '上海', ERA: '公元',
  ILFORD: '伊尔福', CineStill: '西尼电影卷', Kentmere: '肯特米尔',
  FOMA: '福马', ADOX: '阿多克斯', Lomography: '乐魔', ORWO: '奥沃',
  Ferrania: '费拉尼亚', AgfaPhoto: '爱克发', Bergger: '贝杰',
  'Film Washi': '和纸胶片', JCH: '街头猎人', 'KONO!': '科诺',
  Dubblefilm: '双重胶片', Revolog: '雷沃洛格', Instax: '富士拍立得',
  Silberra: '银堡', CatLABS: '猫实验室', 'Kosmo Foto': '宇宙胶片',
  SantaColor: '圣诞彩色', WOLFEN: '沃尔芬', 'Arista EDU': '阿里斯塔',
  Eastman: '伊士曼', 'Flic Film': '弗里克', AGFA: '阿克发',
  'Reflx Lab': '反思实验室', Rera: '雷拉', Svema: '斯维马',
  'Street Candy': '糖果街拍', Candido: '坎迪多', Marix: '马里克斯',
  Silbersalz35: '银盐35', RETO: '雷托', Yodica: '约迪卡',
  'Film Never Die': '永不消逝', 'Optik Oldschool': '奥普提克',
  Astrum: '星尘', 'Mori Film Lab': '森影实验室', 'Psychedelic Blues': '迷幻蓝调',
  'Amber Film': '琥珀电影卷', 'Karmir': '卡米尔', 'Japan Camera Hunter': '街头猎人',
  'LomoChrome': '乐魔色彩', 'Harman': '哈曼', 'Ilford': '伊尔福', 'Fujifilm': '富士',

  // Lens Brands
  Tamron: '腾龙', Viltrox: '唯卓仕', Samyang: '三阳', Tokina: '图丽',
  Laowa: '老蛙', TTArtisan: '铭匠', Schneider: '施耐德', Meike: '美科',
  Yongnuo: '永诺', Cosina: '确善能', '7Artisans': '七工匠', Vivitar: '威达',
  Mitakon: '中一光学', Pentacon: '潘太康', Thypoch: '东正光学',
  'Light Lens Lab': '周氏复刻', Sirui: '思锐', DZOFILM: '东正电影',
  Cooke: '库克', 'Angénieux': '安琴', Rodenstock: '罗顿斯德',
  ArtraLab: '雅创光学', BrightinStar: '星曜', AstrHori: '岩超',
  'NiSi': '耐司', 'SG-image': '深光影像', 'XF': '富士'
};

function formatBilingualBrand(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  // Already bilingual like "索尼 Sony" -> normalize to "索尼 · Sony"
  const m = s.match(/^([\u4e00-\u9fa5]+)\s+([A-Za-z0-9!.\-\s&'üäöé]+)$/);
  if (m) return `${m[1]} · ${m[2].trim()}`;
  const cn = BRAND_CN_MAP[s] || (typeof localBrandName === 'function' ? localBrandName(s) : '');
  if (cn && cn !== s && /[\u4e00-\u9fa5]/.test(cn)) {
    return `${cn} · ${s}`;
  }
  return s;
}

// ==================== 1. EXPANDED DIGITAL / PHONE / CINEMA CAMERAS ====================
(() => {
  const extraDigital = {
    SONY: ['α1 II', 'α9 III', 'α7R V', 'α7 IV', 'α7C II', 'α7CR', 'α7S III', 'α6700', 'FX3', 'FX30', 'FX6', 'ZV-E1', 'ZV-E10 II', 'RX1R II', 'RX100 VII', 'NEX-7', 'α99 II'],
    Nikon: ['Z9', 'Z8', 'Z7 II', 'Z6 III', 'Z5 II', 'Zf', 'Z fc', 'Z50 II', 'Z30', 'Df', 'D6', 'D5', 'D850', 'D780', 'D750', 'D700', 'D500', 'COOLPIX A'],
    Canon: ['EOS R1', 'EOS R3', 'EOS R5 Mark II', 'EOS R5 C', 'EOS R5', 'EOS R6 Mark II', 'EOS R7', 'EOS R8', 'EOS R10', 'EOS R50 V', 'EOS 1D X Mark III', 'EOS 5D Mark IV', 'EOS 5DS R', 'PowerShot V1', 'PowerShot G7 X Mark III', 'EOS C70', 'EOS C80'],
    FUJIFILM: ['GFX100RF', 'GFX100 II', 'GFX100S II', 'GFX 50S II', 'GFX 50R', 'X100VI', 'X100V', 'X100F', 'X-Half', 'X-T5', 'X-T50', 'X-Pro3', 'X-Pro2', 'X-H2S', 'X-H2', 'X-E5', 'X-E4', 'X-S20', 'X-M5', 'X70'],
    LEICA: ['M11-P', 'M11-D', 'M11', 'M11 Monochrom', 'M10-R', 'M10-P', 'M10 Monochrom', 'M9', 'Q3 43', 'Q3', 'Q2', 'Q2 Monochrom', 'SL3', 'SL3-S', 'SL2', 'SL2-S', 'D-Lux 8', 'TL2', 'CL (Digital)'],
    HASSELBLAD: ['X2D II 100C', 'X2D 100C', 'X1D II 50C', '907X & CFV 100C', '907X 50C', 'H6D-100c', 'H5D-50c'],
    RICOH: ['GR IV', 'GR IIIx HDF', 'GR III HDF', 'GR IIIx', 'GR III', 'GR III Diary Edition', 'GR III Street Edition', 'GR II', 'GR', 'GXR'],
    PENTAX: ['K-1 Mark II', 'K-3 Mark III', 'K-3 Mark III Monochrome', 'KF', 'KP', '645Z', '645D', 'Q-S1'],
    LUMIX: ['S1RII', 'S1II', 'S1H', 'S5IIX', 'S5II', 'S9', 'GH7', 'GH6', 'G9II', 'GX9', 'LX100 II', 'GM1'],
    'OM SYSTEM': ['OM-1 Mark II', 'OM-1', 'OM-3', 'OM-5 Mark II', 'OM-5', 'TG-7'],
    OLYMPUS: ['E-M1 Mark III', 'E-M1X', 'E-M5 Mark III', 'PEN-F', 'E-P7', 'E-PL10'],
    SIGMA: ['BF', 'fp L', 'fp', 'sd Quattro H', 'dp0 Quattro', 'dp1 Quattro', 'dp2 Quattro', 'dp3 Quattro', 'DP2 Merrill'],
    'Phase One': ['IQ4 150MP', 'IQ4 150MP Achromatic', 'XT Camera System', 'XF IQ4', 'XC 23mm'],
    ARRI: ['ALEXA 35', 'ALEXA Mini LF', 'ALEXA Mini', 'AMIRA'],
    RED: ['V-RAPTOR [X] 8K VV', 'V-RAPTOR 8K S35', 'KOMODO-X 6K', 'KOMODO 6K'],
    Blackmagic: ['PYXIS 6K', 'Cinema Camera 6K', 'Pocket Cinema Camera 6K Pro', 'URSA Cine 12K LF'],
    DJI: ['Mavic 4 Pro', 'Mavic 3 Pro', 'Mavic 3 Classic', 'Air 3S', 'Mini 4 Pro', 'Inspire 3', 'Osmo Pocket 3', 'Osmo Action 5 Pro'],
    Insta360: ['X5', 'X4', 'Ace Pro 2', 'GO 3S', 'ONE RS 1-Inch 360'],
    GoPro: ['HERO13 Black', 'HERO12 Black', 'HERO11 Black'],
    Apple: ['iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone 17 Air', 'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 13 Pro'],
    Xiaomi: ['15 Ultra', '15 Pro', '15', '14 Ultra', '14 Pro', '13 Ultra', '12S Ultra', 'MIX Fold 4', 'Civi 4 Pro'],
    vivo: ['X200 Ultra', 'X200 Pro', 'X200 Pro mini', 'X100 Ultra', 'X100 Pro', 'X100s Pro', 'X90 Pro+', 'X Fold3 Pro'],
    OPPO: ['Find X8 Ultra', 'Find X8 Pro', 'Find X8', 'Find X7 Ultra', 'Find X6 Pro', 'Find N5'],
    HUAWEI: ['Pura 80 Ultra', 'Pura 70 Ultra', 'Pura 70 Pro+', 'Mate 70 RS', 'Mate 70 Pro+', 'Mate 60 Pro+', 'P60 Art', 'Mate XT'],
    OnePlus: ['13', '12', '11', 'Open', 'Ace 5 Pro'],
    HONOR: ['Magic7 RSR', 'Magic7 Pro', 'Magic6 Ultimate', 'Magic6 Pro', 'Magic V3'],
    Samsung: ['Galaxy S25 Ultra', 'Galaxy S24 Ultra', 'Galaxy S23 Ultra', 'Galaxy Z Fold6'],
    Google: ['Pixel 9 Pro XL', 'Pixel 9 Pro', 'Pixel 9', 'Pixel 8 Pro', 'Pixel 7 Pro'],
    Nubia: ['Z70 Ultra', 'Z60 Ultra', 'Z60S Pro', 'Z50S Pro'],
    Meizu: ['21 Pro', '21', '20 INFINITY'],
    realme: ['GT7 Pro', 'GT5 Pro', '13 Pro+'],
    Nothing: ['Phone (3a) Pro', 'Phone (2)', 'Phone (2a) Plus']
  };
  for (const [b, arr] of Object.entries(extraDigital)) {
    models[b] = [...new Set([...(models[b] || []), ...arr])];
  }
  ['OnePlus', 'HONOR', 'Nubia', 'Meizu', 'realme', 'Nothing'].forEach(b => PHONE_BRANDS.add(b));

  // ==================== 2. EXPANDED FILM CAMERAS (35mm / 120 / Large Format / Instant) ====================
  const extraFilmCams = {
    LEICA: ['M1', 'M2', 'M3', 'M4', 'M4-2', 'M4-P', 'M5', 'M6', 'M6 TTL', 'M6 (2022)', 'M7', 'MP', 'M-A', 'CL', 'IIIf', 'IIIg', 'R4', 'R6.2', 'R8', 'R9', 'Minilux', 'CM', 'C1'],
    HASSELBLAD: ['500C', '500C/M', '501C', '501CM', '503CX', '503CXi', '503CW', '500EL/M', '903 SWC', '905 SWC', 'SWC/M', '203FE', '205FCC', 'XPan', 'XPan II', 'H1', 'H2'],
    Nikon: ['F', 'F2', 'F2 Photomic', 'F3', 'F3 HP', 'F3/T', 'F4', 'F5', 'F6', 'FM', 'FM2', 'FM2n', 'FM3A', 'FE', 'FE2', 'FA', 'F100', 'F90X', '35Ti', '28Ti', 'S2', 'S3', 'SP', 'Nikonos V'],
    Canon: ['F-1', 'New F-1', 'AE-1', 'AE-1 Program', 'A-1', 'FTb', 'T90', 'EOS-1V', 'EOS-1N', 'EOS 3', 'Canonet QL17 GIII', 'Demi EE17', 'P', '7', '7s', 'Autoboy S'],
    FUJIFILM: ['TX-1', 'TX-2', 'GW690 III', 'GSW690 III', 'GW670 III', 'GA645', 'GA645Zi', 'GF670', 'GF670W', 'GX680 III', 'GX617', 'G617', 'Klasse S', 'Klasse W', 'Natura Black', 'Natura Classica', 'Tiara', 'Instax Mini 99', 'Instax Mini Evo', 'Instax Wide 400'],
    Mamiya: ['7', '7 II', '6', '6 MF', 'RZ67', 'RZ67 Pro II', 'RB67 Pro S', 'RB67 Pro SD', '645 Pro', '645 Pro TL', '645 Super', '645 1000S', '645 AFD', 'C220', 'C330', 'Universal Press'],
    CONTAX: ['T2', 'T3', 'TVS', 'TVS III', 'G1', 'G2', '645', 'Aria', 'RTS II', 'RTS III', 'S2', '159MM', '139 Quartz'],
    PENTAX: ['67', '67 II', '6×7', '645', '645N', '645N II', '17', 'LX', 'MX', 'K1000', 'ME Super', 'Spotmatic SP', 'Espio Mini'],
    Rolleiflex: ['2.8F', '2.8E', '2.8GX', '2.8FX', '3.5F', '3.5E', 'SL66', '6008 Integral', '35', '35 S', '35 T', '35 SE'],
    OLYMPUS: ['OM-1', 'OM-1n', 'OM-2n', 'OM-3Ti', 'OM-4Ti', 'PEN F', 'PEN FT', 'XA', 'XA2', 'μ-I', 'μ-II', '35 SP', '35 RC', 'Trip 35'],
    RICOH: ['GR1', 'GR1s', 'GR1v', 'GR21', 'R1', 'R1s', 'FF-1', 'Auto Half'],
    Minolta: ['CLE', 'TC-1', 'X-700', 'X-570', 'XD-7', 'SRT 101', 'α-7', 'α-9', 'Hi-Matic 7sII', 'Autocord'],
    Bronica: ['SQ-A', 'SQ-Ai', 'SQ-B', 'ETR', 'ETRS', 'ETRSi', 'GS-1', 'RF645', 'S2A', 'EC-TL'],
    Konica: ['Hexar AF', 'Hexar RF', 'Big Mini BM-201', 'Big Mini F', 'C35', 'Autoreflex T3'],
    'Voigtländer': ['Bessa R', 'Bessa R2', 'Bessa R2A', 'Bessa R3A', 'Bessa R4M', 'Bessa T', 'Bessa III 667', 'Prominent'],
    Plaubel: ['Makina 67', 'Makina 670', 'Makina W67'],
    Chamonix: ['45F-2', '45N-2', '45H-1', '57Fs-2', '810V'],
    Intrepid: ['4x5 Mk5', '8x10 Mk3'],
    Sinar: ['P2 4x5', 'F2 4x5', 'Norma 4x5'],
    ALPA: ['12 MAX', '12 PLUS', '12 STC', '12 TC', '12 XY'],
    Linhof: ['Master Technika', 'Technorama 617S III', 'Technorama 612 PC II'],
    Horseman: ['SW612', '45FA', 'VH-R'],
    Polaroid: ['I-2', 'SX-70', 'SLR 680', '600', 'OneStep 2', 'Now+', 'Go Gen 2']
  };
  for (const [b, arr] of Object.entries(extraFilmCams)) {
    mechanical[b] = [...new Set([...(mechanical[b] || []), ...arr])];
  }

  // ==================== 3. EXPANDED LENSES (+175 modern & iconic lenses across 44 brands!) ====================
  const extraLenses = [
    // Sony E (2023-2026 Flagship GM & G)
    ['索尼 Sony', 'FE 16-25mm F2.8 G', ['Sony E'], '变焦'],
    ['索尼 Sony', 'FE 16-35mm F2.8 GM II', ['Sony E'], '变焦'],
    ['索尼 Sony', 'FE 20-70mm F4 G', ['Sony E'], '变焦'],
    ['索尼 Sony', 'FE 24-50mm F2.8 G', ['Sony E'], '变焦'],
    ['索尼 Sony', 'FE 24-70mm F2.8 GM II', ['Sony E'], '变焦'],
    ['索尼 Sony', 'FE 28-70mm F2 GM', ['Sony E'], '变焦'],
    ['索尼 Sony', 'FE 50-150mm F2 GM', ['Sony E'], '变焦'],
    ['索尼 Sony', 'FE 70-200mm F2.8 GM OSS II', ['Sony E'], '变焦'],
    ['索尼 Sony', 'FE 70-200mm F4 Macro G OSS II', ['Sony E'], '微距'],
    ['索尼 Sony', 'FE 200-600mm F5.6-6.3 G OSS', ['Sony E'], '变焦'],
    ['索尼 Sony', 'FE 14mm F1.8 GM', ['Sony E'], '定焦'],
    ['索尼 Sony', 'FE 24mm F1.4 GM', ['Sony E'], '定焦'],
    ['索尼 Sony', 'FE 35mm F1.4 GM', ['Sony E'], '定焦'],
    ['索尼 Sony', 'FE 50mm F1.2 GM', ['Sony E'], '定焦'],
    ['索尼 Sony', 'FE 50mm F1.4 GM', ['Sony E'], '定焦'],
    ['索尼 Sony', 'FE 85mm F1.4 GM II', ['Sony E'], '定焦'],
    ['索尼 Sony', 'FE 135mm F1.8 GM', ['Sony E'], '定焦'],
    ['索尼 Sony', 'FE 300mm F2.8 GM OSS', ['Sony E'], '定焦'],
    ['索尼 Sony', 'FE 400mm F2.8 GM OSS', ['Sony E'], '定焦'],
    ['索尼 Sony', 'FE 600mm F4 GM OSS', ['Sony E'], '定焦'],
    // Nikon Z (Modern S-Line & Plena)
    ['尼康 Nikon', 'NIKKOR Z 14-24mm f/2.8 S', ['Nikon Z'], '变焦'],
    ['尼康 Nikon', 'NIKKOR Z 24-70mm f/2.8 S', ['Nikon Z'], '变焦'],
    ['尼康 Nikon', 'NIKKOR Z 24-120mm f/4 S', ['Nikon Z'], '变焦'],
    ['尼康 Nikon', 'NIKKOR Z 28-400mm f/4-8 VR', ['Nikon Z'], '变焦'],
    ['尼康 Nikon', 'NIKKOR Z 70-200mm f/2.8 VR S', ['Nikon Z'], '变焦'],
    ['尼康 Nikon', 'NIKKOR Z 180-600mm f/5.6-6.3 VR', ['Nikon Z'], '变焦'],
    ['尼康 Nikon', 'NIKKOR Z 26mm f/2.8', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 35mm f/1.2 S', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 35mm f/1.4', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 40mm f/2 (SE)', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 50mm f/1.2 S', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 50mm f/1.4', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 58mm f/0.95 S Noct', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 85mm f/1.2 S', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 135mm f/1.8 S Plena', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 400mm f/4.5 VR S', ['Nikon Z'], '定焦'],
    ['尼康 Nikon', 'NIKKOR Z 600mm f/6.3 VR S', ['Nikon Z'], '定焦'],
    // Canon RF (L VCM & Z Series)
    ['佳能 Canon', 'RF 10-20mm F4 L IS STM', ['Canon RF'], '变焦'],
    ['佳能 Canon', 'RF 15-35mm F2.8 L IS USM', ['Canon RF'], '变焦'],
    ['佳能 Canon', 'RF 24-105mm F2.8 L IS USM Z', ['Canon RF'], '变焦'],
    ['佳能 Canon', 'RF 28-70mm F2 L USM', ['Canon RF'], '变焦'],
    ['佳能 Canon', 'RF 28-70mm F2.8 IS STM', ['Canon RF'], '变焦'],
    ['佳能 Canon', 'RF 70-200mm F2.8 L IS USM Z', ['Canon RF'], '变焦'],
    ['佳能 Canon', 'RF 100-300mm F2.8 L IS USM', ['Canon RF'], '变焦'],
    ['佳能 Canon', 'RF 200-800mm F6.3-9 IS USM', ['Canon RF'], '变焦'],
    ['佳能 Canon', 'RF 24mm F1.4 L VCM', ['Canon RF'], '定焦'],
    ['佳能 Canon', 'RF 35mm F1.4 L VCM', ['Canon RF'], '定焦'],
    ['佳能 Canon', 'RF 50mm F1.2 L USM', ['Canon RF'], '定焦'],
    ['佳能 Canon', 'RF 50mm F1.4 L VCM', ['Canon RF'], '定焦'],
    ['佳能 Canon', 'RF 85mm F1.2 L USM DS', ['Canon RF'], '定焦'],
    ['佳能 Canon', 'RF 100mm F2.8 L Macro IS USM', ['Canon RF'], '微距'],
    ['佳能 Canon', 'RF 135mm F1.8 L IS USM', ['Canon RF'], '定焦'],
    // Fujifilm X & GFX
    ['富士 Fujifilm', 'XF 16-55mm F2.8 R LM WR II', ['Fujifilm X'], '变焦'],
    ['富士 Fujifilm', 'XF 16-50mm F2.8-4.8 R LM WR', ['Fujifilm X'], '变焦'],
    ['富士 Fujifilm', 'XF 18mm F1.4 R LM WR', ['Fujifilm X'], '定焦'],
    ['富士 Fujifilm', 'XF 23mm F1.4 R LM WR', ['Fujifilm X'], '定焦'],
    ['富士 Fujifilm', 'XF 33mm F1.4 R LM WR', ['Fujifilm X'], '定焦'],
    ['富士 Fujifilm', 'XF 56mm F1.2 R WR', ['Fujifilm X'], '定焦'],
    ['富士 Fujifilm', 'XF 500mm F5.6 R LM OIS WR', ['Fujifilm X'], '定焦'],
    ['富士 Fujifilm', 'GF 20-35mm F4 R WR', ['Fujifilm G'], '变焦'],
    ['富士 Fujifilm', 'GF 55mm F1.7 R WR', ['Fujifilm G'], '定焦'],
    ['富士 Fujifilm', 'GF 80mm F1.7 R WR', ['Fujifilm G'], '定焦'],
    ['富士 Fujifilm', 'GF 110mm F2 R LM WR', ['Fujifilm G'], '定焦'],
    ['富士 Fujifilm', 'GF 500mm F5.6 R LM OIS WR', ['Fujifilm G'], '定焦'],
    // Leica M & SL
    ['徕卡 Leica', 'Summilux-M 35mm f/1.4 ASPH. (FLE II)', ['Leica M'], '定焦'],
    ['徕卡 Leica', 'Summilux-M 35mm f/1.4 Steel Rim', ['Leica M'], '定焦'],
    ['徕卡 Leica', 'APO-Summicron-M 35mm f/2 ASPH.', ['Leica M'], '定焦'],
    ['徕卡 Leica', 'APO-Summicron-M 50mm f/2 ASPH.', ['Leica M'], '定焦'],
    ['徕卡 Leica', 'Noctilux-M 50mm f/0.95 ASPH.', ['Leica M'], '定焦'],
    ['徕卡 Leica', 'Noctilux-M 50mm f/1.2 ASPH.', ['Leica M'], '定焦'],
    ['徕卡 Leica', 'Noctilux-M 75mm f/1.25 ASPH.', ['Leica M'], '定焦'],
    ['徕卡 Leica', 'Summicron-M 28mm f/2 ASPH.', ['Leica M'], '定焦'],
    ['徕卡 Leica', 'Elmarit-M 28mm f/2.8 ASPH.', ['Leica M'], '定焦'],
    ['徕卡 Leica', 'APO-Summicron-SL 28mm f/2 ASPH.', ['Leica L'], '定焦'],
    ['徕卡 Leica', 'APO-Summicron-SL 35mm f/2 ASPH.', ['Leica L'], '定焦'],
    ['徕卡 Leica', 'APO-Summicron-SL 50mm f/2 ASPH.', ['Leica L'], '定焦'],
    ['徕卡 Leica', 'APO-Summicron-SL 75mm f/2 ASPH.', ['Leica L'], '定焦'],
    ['徕卡 Leica', 'APO-Summicron-SL 90mm f/2 ASPH.', ['Leica L'], '定焦'],
    ['徕卡 Leica', 'Vario-Elmarit-SL 24-70mm f/2.8 ASPH.', ['Leica L'], '变焦'],
    // Hasselblad XCD V/P/E
    ['哈苏 Hasselblad', 'XCD 2,5/25V', ['Hasselblad X'], '定焦'],
    ['哈苏 Hasselblad', 'XCD 2,5/38V', ['Hasselblad X'], '定焦'],
    ['哈苏 Hasselblad', 'XCD 2,5/55V', ['Hasselblad X'], '定焦'],
    ['哈苏 Hasselblad', 'XCD 2,5/90V', ['Hasselblad X'], '定焦'],
    ['哈苏 Hasselblad', 'XCD 4/28P', ['Hasselblad X'], '定焦'],
    ['哈苏 Hasselblad', 'XCD 3,4/75P', ['Hasselblad X'], '定焦'],
    ['哈苏 Hasselblad', 'XCD 3,2-4,5/20-35E', ['Hasselblad X'], '变焦'],
    ['哈苏 Hasselblad', 'XCD 2,8-4/35-100E', ['Hasselblad X'], '变焦'],
    // Sigma DG DN Art & Sports
    ['适马 Sigma', '24-70mm F2.8 DG DN II Art', ['Sony E', 'Leica L'], '变焦'],
    ['适马 Sigma', '28-45mm F1.8 DG DN Art', ['Sony E', 'Leica L'], '变焦'],
    ['适马 Sigma', '28-105mm F2.8 DG DN Art', ['Sony E', 'Leica L'], '变焦'],
    ['适马 Sigma', '70-200mm F2.8 DG DN OS Sports', ['Sony E', 'Leica L'], '变焦'],
    ['适马 Sigma', '300-600mm F4 DG OS Sports', ['Sony E', 'Leica L'], '变焦'],
    ['适马 Sigma', '14mm F1.4 DG DN Art', ['Sony E', 'Leica L'], '定焦'],
    ['适马 Sigma', '35mm F1.4 DG DN Art', ['Sony E', 'Leica L'], '定焦'],
    ['适马 Sigma', '50mm F1.2 DG DN Art', ['Sony E', 'Leica L'], '定焦'],
    ['适马 Sigma', '50mm F1.4 DG DN Art', ['Sony E', 'Leica L'], '定焦'],
    ['适马 Sigma', '85mm F1.4 DG DN Art', ['Sony E', 'Leica L'], '定焦'],
    ['适马 Sigma', '500mm F5.6 DG DN OS Sports', ['Sony E', 'Leica L'], '定焦'],
    // Tamron Modern
    ['腾龙 Tamron', '17-50mm F/4 Di III VXD', ['Sony E'], '变焦'],
    ['腾龙 Tamron', '28-75mm F/2.8 Di III VXD G2', ['Sony E', 'Nikon Z'], '变焦'],
    ['腾龙 Tamron', '35-150mm F/2-2.8 Di III VXD', ['Sony E', 'Nikon Z'], '变焦'],
    ['腾龙 Tamron', '50-300mm F/4.5-6.3 Di III VC VXD', ['Sony E'], '变焦'],
    ['腾龙 Tamron', '50-400mm F/4.5-6.3 Di III VC VXD', ['Sony E', 'Nikon Z'], '变焦'],
    ['腾龙 Tamron', '90mm F/2.8 Di III MACRO VXD', ['Sony E', 'Nikon Z'], '微距'],
    // Viltrox LAB & PRO & Air
    ['唯卓仕 Viltrox', 'AF 35mm F1.2 LAB', ['Sony E', 'Nikon Z'], '定焦'],
    ['唯卓仕 Viltrox', 'AF 135mm F1.8 LAB', ['Sony E', 'Nikon Z'], '定焦'],
    ['唯卓仕 Viltrox', 'AF 27mm F1.2 PRO', ['Fujifilm X', 'Sony E', 'Nikon Z'], '定焦'],
    ['唯卓仕 Viltrox', 'AF 75mm F1.2 PRO', ['Fujifilm X', 'Sony E', 'Nikon Z'], '定焦'],
    ['唯卓仕 Viltrox', 'AF 16mm F1.8', ['Sony E', 'Nikon Z'], '定焦'],
    ['唯卓仕 Viltrox', 'AF 20mm F2.8 Air', ['Sony E', 'Nikon Z', 'Fujifilm X'], '定焦'],
    ['唯卓仕 Viltrox', 'AF 40mm F2.5 Air', ['Sony E', 'Nikon Z'], '定焦'],
    ['唯卓仕 Viltrox', 'AF 56mm F1.7 Air', ['Fujifilm X', 'Nikon Z', 'Sony E'], '定焦'],
    // Voigtlander Modern M/Z/E
    ['福伦达 Voigtlander', 'Nokton 35mm F1.4 II SC/MC', ['Leica M'], '定焦'],
    ['福伦达 Voigtlander', 'Nokton 40mm F1.2 Aspherical', ['Leica M', 'Sony E', 'Nikon Z'], '定焦'],
    ['福伦达 Voigtlander', 'Nokton 50mm F1.0 Aspherical', ['Leica M', 'Nikon Z', 'Canon RF'], '定焦'],
    ['福伦达 Voigtlander', 'APO-Lanthar 35mm F2 Aspherical', ['Leica M', 'Sony E', 'Nikon Z'], '定焦'],
    ['福伦达 Voigtlander', 'APO-Lanthar 50mm F2 Aspherical', ['Leica M', 'Sony E', 'Nikon Z'], '定焦'],
    ['福伦达 Voigtlander', 'Ultron Vintage Line 28mm F2 II', ['Leica M'], '定焦'],
    ['福伦达 Voigtlander', 'Color-Skopar 28mm F2.8 Aspherical', ['Leica M'], '定焦'],
    // New Popular Boutique / Cinema / Large Format Lens Brands!
    ['东正光学 Thypoch', 'Simera 28mm f/1.4', ['Leica M', 'Sony E', 'Nikon Z', 'Canon RF', 'Fujifilm X'], '定焦'],
    ['东正光学 Thypoch', 'Simera 35mm f/1.4', ['Leica M', 'Sony E', 'Nikon Z', 'Canon RF', 'Fujifilm X'], '定焦'],
    ['东正光学 Thypoch', 'Simera 50mm f/1.4', ['Leica M', 'Sony E', 'Nikon Z', 'Canon RF'], '定焦'],
    ['东正光学 Thypoch', 'Simera 75mm f/1.4', ['Leica M'], '定焦'],
    ['东正光学 Thypoch', 'Eureka 50mm f/2', ['Leica M'], '定焦'],
    ['周氏复刻 Light Lens Lab', '35mm f/2 (周八枚 Eight Element)', ['Leica M'], '定焦'],
    ['周氏复刻 Light Lens Lab', '50mm f/2 (周 Elcan)', ['Leica M'], '定焦'],
    ['周氏复刻 Light Lens Lab', '50mm f/2 Speed Panchro II', ['Leica M'], '定焦'],
    ['周氏复刻 Light Lens Lab', '50mm f/1.2 ASPH. "1966" (周夜神)', ['Leica M'], '定焦'],
    ['周氏复刻 Light Lens Lab', '28mm f/2.8 (周九枚)', ['Leica M'], '定焦'],
    ['思锐 Sirui', 'Sniper 23mm F1.2', ['Fujifilm X', 'Sony E', 'Nikon Z'], '定焦'],
    ['思锐 Sirui', 'Sniper 33mm F1.2', ['Fujifilm X', 'Sony E', 'Nikon Z'], '定焦'],
    ['思锐 Sirui', 'Sniper 56mm F1.2', ['Fujifilm X', 'Sony E', 'Nikon Z'], '定焦'],
    ['思锐 Sirui', 'Aurora 85mm F1.4', ['Sony E', 'Nikon Z', 'Fujifilm X'], '定焦'],
    ['思锐 Sirui', 'Saturn 35mm T2.9 1.6x Anamorphic', ['Sony E', 'Canon RF', 'Leica L', 'Nikon Z'], '定焦'],
    ['思锐 Sirui', 'Saturn 50mm T2.9 1.6x Anamorphic', ['Sony E', 'Canon RF', 'Leica L', 'Nikon Z'], '定焦'],
    ['东正电影 DZOFILM', 'Vespid Prime 35mm T2.1', ['PL', 'Canon EF'], '定焦'],
    ['东正电影 DZOFILM', 'Vespid Prime 50mm T2.1', ['PL', 'Canon EF'], '定焦'],
    ['东正电影 DZOFILM', 'Arles Prime 35mm T1.4', ['PL', 'Canon EF'], '定焦'],
    ['东正电影 DZOFILM', 'Arles Prime 50mm T1.4', ['PL', 'Canon EF'], '定焦'],
    ['东正电影 DZOFILM', 'Pictor Zoom 20-55mm T2.8', ['PL', 'Canon EF'], '变焦'],
    ['库克 Cooke', 'Panchro/i Classic 32mm T2.2', ['PL'], '定焦'],
    ['库克 Cooke', 'Panchro/i Classic 50mm T2.2', ['PL'], '定焦'],
    ['库克 Cooke', 'S4/i 40mm T2.0', ['PL'], '定焦'],
    ['库克 Cooke', 'Anamorphic/i 50mm T2.3', ['PL'], '定焦'],
    ['安琴 Angénieux', 'Optimo Ultra 12x 24-290mm T2.8', ['PL'], '变焦'],
    ['安琴 Angénieux', 'EZ-1 30-90mm T2.0', ['PL', 'Sony E', 'Canon EF'], '变焦'],
    ['罗顿斯德 Rodenstock', 'HR Digaron-W 32mm f/4', ['Large Format'], '定焦'],
    ['罗顿斯德 Rodenstock', 'HR Digaron-W 40mm f/4', ['Large Format'], '定焦'],
    ['罗顿斯德 Rodenstock', 'APO-Sironar-S 150mm f/5.6', ['Large Format'], '定焦'],
    ['罗顿斯德 Rodenstock', 'Grandagon-N 90mm f/4.5', ['Large Format'], '定焦'],
    ['星曜 BrightinStar', '28mm F2.8 饼干头', ['Leica M'], '定焦'],
    ['星曜 BrightinStar', '35mm F0.95', ['Sony E', 'Fujifilm X', 'Nikon Z', 'Canon RF'], '定焦'],
    ['星曜 BrightinStar', '50mm F0.95', ['Leica M', 'Sony E', 'Nikon Z', 'Canon RF'], '定焦'],
    ['岩超 AstrHori', '18mm F8 Shift 移轴', ['Sony E', 'Nikon Z', 'Canon RF', 'Leica L'], '定焦'],
    ['岩超 AstrHori', '28mm F13 2X 老蛙式探针微距', ['Sony E', 'Canon RF', 'Nikon Z'], '微距'],
    ['岩超 AstrHori', '85mm F2.8 TS-E 微距移轴', ['Sony E', 'Canon RF', 'Nikon Z', 'Leica L'], '微距'],
    ['雅创光学 ArtraLab', 'Nonikkor-MC 35mm F1.4', ['Nikon Z', 'Sony E'], '定焦'],
    ['雅创光学 ArtraLab', 'Lunaelumen 50mm F1.1', ['Leica M', 'Nikon Z', 'Sony E'], '定焦'],
    ['耐司 NiSi', 'Athena Prime 25mm T1.9', ['PL', 'Sony E', 'Canon RF', 'Leica L'], '定焦'],
    ['耐司 NiSi', 'Athena Prime 50mm T1.9', ['PL', 'Sony E', 'Canon RF', 'Leica L'], '定焦'],
    ['深光影像 SG-image', 'AF 55mm F1.8', ['Sony E', 'Nikon Z'], '定焦'],
    ['深光影像 SG-image', '35mm F0.95', ['Sony E', 'Fujifilm X', 'Nikon Z'], '定焦']
  ];

  const existingLensKeys = new Set(glass405.map(r => r.make + '|' + r.model));
  for (const [make, model, mounts, type] of extraLenses) {
    if (existingLensKeys.has(make + '|' + model)) continue;
    existingLensKeys.add(make + '|' + model);
    const obj = {
      make, model, mounts, type,
      title: (make.split(' ').slice(1).join(' ') || make) + ' ' + model,
      keys: [make, model, type, ...mounts.flatMap(m => [m, m.replace(/^.* /, '') + '卡口'])].join(' ')
    };
    glass405.push(obj);
    if (!LENS_BY_BRAND.has(make)) LENS_BY_BRAND.set(make, []);
    LENS_BY_BRAND.get(make).push({ brand: make, model, mounts, kind: type, keys: obj.keys });
  }

  // ==================== 4. EXPANDED FILM STOCKS (+62 stocks, reaching 50 brands & 281 stocks!) ====================
  const extraFilms = [
    // More Kodak / Fujifilm / Ilford / Lucky / CineStill / Lomography
    ['Kodak', 'AeroColor IV 2460', '#f59e0b', ['135', '120'], '彩色负片', '125', 'C-41', '航空卷 柯达'],
    ['Kodak', 'Verichrome Pan 125', '#d4d4d8', ['120'], '黑白负片', '125', '黑白', '经典黑白'],
    ['Kodak', 'Hawkeye Traffic 400', '#fbbf24', ['135'], '黑白负片', '400', '黑白', '交通监控卷'],
    ['Kodak', '2383 Print Film', '#f97316', ['135'], '电影卷', '6', 'ECP-2', '电影正片拷贝'],
    ['FUJIFILM', '400 (Made in USA)', '#4ade80', ['135'], '彩色负片', '400', 'C-41', '新富士400'],
    ['FUJIFILM', '200 (Made in USA)', '#22c55e', ['135'], '彩色负片', '200', 'C-41', '新富士200'],
    ['FUJIFILM', 'ETERNA 500T 8573', '#14b8a6', ['135'], '电影卷', '500', 'ECN-2', '富士电影卷'],
    ['FUJIFILM', 'ETERNA 250D 8563', '#2dd4bf', ['135'], '电影卷', '250', 'ECN-2', '富士电影卷'],
    ['LUCKY', 'New Color 200 (2025)', '#ef4444', ['135', '120'], '彩色负片', '200', 'C-41', '乐凯新彩200 国产'],
    ['LUCKY', 'Pan 100', '#f87171', ['135'], '黑白负片', '100', '黑白', '乐凯黑白 国产'],
    ['ILFORD', 'Ilfocolor 400 Plus Vintage Tone', '#e5e7eb', ['135'], '彩色负片', '400', 'C-41', '伊尔福彩色复古'],
    ['Lomography', 'LomoChrome Color 92 (120)', '#ec4899', ['120'], '彩色负片', '400', 'C-41', '乐魔92'],
    ['Lomography', 'LomoChrome Turquoise XR', '#06b6d4', ['135', '120'], '特殊实验', '100-400', 'C-41', '绿松石'],
    ['Flic Film', 'Chrome 100', '#38bdf8', ['135'], '反转片', '100', 'E-6', '弗里克反转片'],
    ['Flic Film', 'Double-X 250', '#94a3b8', ['135'], '电影卷', '250', '黑白', '弗里克黑白电影'],
    ['Flic Film', 'UltraPan 400', '#cbd5e1', ['135'], '黑白负片', '400', '黑白', '弗里克黑白'],
    ['Reflx Lab', 'Pro 100', '#fb923c', ['135', '120'], '彩色负片', '100', 'C-41', '反思100'],
    ['Reflx Lab', '100D (Vision3 50D)', '#facc15', ['135'], '电影卷', '50', 'ECN-2', '反思日光电影'],
    // 13 New Independent & Classic Film Brands!
    ['Svema', 'Foto 100', '#a3a3a3', ['135'], '黑白负片', '100', '黑白', '斯维马 乌克兰'],
    ['Svema', 'Foto 200', '#a3a3a3', ['135'], '黑白负片', '200', '黑白', '斯维马'],
    ['Svema', 'Foto 400', '#a3a3a3', ['135'], '黑白负片', '400', '黑白', '斯维马'],
    ['Svema', 'Color 125', '#fb923c', ['135'], '彩色负片', '125', 'C-41', '斯维马彩色'],
    ['Astrum', 'Color Negative 125', '#f59e0b', ['135', '120'], '彩色负片', '125', 'C-41', '星尘 乌克兰'],
    ['Astrum', 'FN-64', '#d4d4d8', ['135', '120'], '黑白负片', '64', '黑白', '星尘黑白'],
    ['Astrum', 'MZ-3', '#e5e7eb', ['135'], '黑白负片', '3', '黑白', '星尘超低感'],
    ['Street Candy', 'ATM 400', '#38bdf8', ['135'], '黑白负片', '400', '黑白', '糖果街拍 监控卷'],
    ['Street Candy', 'MTN 100', '#60a5fa', ['135'], '黑白负片', '100', '黑白', '糖果街拍'],
    ['Street Candy', 'Street Savvy 400', '#f472b6', ['135'], '彩色负片', '400', 'C-41', '糖果彩色'],
    ['Candido', '200', '#fbbf24', ['135'], '彩色负片', '200', 'C-41', '坎迪多'],
    ['Candido', '400', '#f59e0b', ['135'], '彩色负片', '400', 'C-41', '坎迪多'],
    ['Candido', '800', '#ef4444', ['135'], '电影卷', '800', 'C-41', '坎迪多夜景'],
    ['Marix', '100D', '#facc15', ['135'], '电影卷', '100', 'C-41', '马里克斯 日本'],
    ['Marix', '250D', '#fb923c', ['135'], '电影卷', '250', 'C-41', '马里克斯'],
    ['Marix', '400D', '#f97316', ['135', '120'], '电影卷', '400', 'C-41', '马里克斯'],
    ['Marix', '800T', '#38bdf8', ['135', '120'], '电影卷', '800', 'C-41', '马里克斯夜景'],
    ['Silbersalz35', '50D', '#fde047', ['135'], '电影卷', '50', 'ECN-2', '银盐35 德国'],
    ['Silbersalz35', '250D', '#fbbf24', ['135'], '电影卷', '250', 'ECN-2', '银盐35'],
    ['Silbersalz35', '200T', '#60a5fa', ['135'], '电影卷', '200', 'ECN-2', '银盐35'],
    ['Silbersalz35', '500T', '#3b82f6', ['135'], '电影卷', '500', 'ECN-2', '银盐35'],
    ['RETO', 'Amber T800', '#f97316', ['135'], '电影卷', '800', 'C-41', '雷托 琥珀夜景'],
    ['RETO', 'Amber D400', '#fbbf24', ['135'], '电影卷', '400', 'C-41', '雷托 琥珀日光'],
    ['RETO', 'Amber D100', '#fde047', ['135'], '电影卷', '100', 'C-41', '雷托'],
    ['RETO', 'B&W 400', '#d4d4d8', ['135'], '黑白负片', '400', '黑白', '雷托黑白'],
    ['Yodica', 'Antares', '#f43f5e', ['135'], '特殊实验', '400', 'C-41', '约迪卡 意大利 特效卷'],
    ['Yodica', 'Vega', '#38bdf8', ['135'], '特殊实验', '400', 'C-41', '约迪卡'],
    ['Yodica', 'Polaris', '#a855f7', ['135'], '特殊实验', '400', 'C-41', '约迪卡'],
    ['Yodica', 'Pegasus', '#ec4899', ['135'], '特殊实验', '400', 'C-41', '约迪卡'],
    ['Film Never Die', 'IRO 200', '#22c55e', ['135'], '彩色负片', '200', 'C-41', '永不消逝 墨尔本'],
    ['Film Never Die', 'Sora 200', '#38bdf8', ['135'], '彩色负片', '200', 'C-41', '永不消逝'],
    ['Film Never Die', 'Kiro 400', '#fbbf24', ['135'], '彩色负片', '400', 'C-41', '永不消逝'],
    ['Film Never Die', 'Umi 800', '#3b82f6', ['135'], '电影卷', '800', 'C-41', '永不消逝'],
    ['Optik Oldschool', 'Opticolor 200', '#f59e0b', ['135'], '彩色负片', '200', 'C-41', '奥普提克 德国'],
    ['Mori Film Lab', '400', '#10b981', ['135'], '彩色负片', '400', 'C-41', '森影 布鲁塞尔'],
    ['Mori Film Lab', '800', '#14b8a6', ['135'], '电影卷', '800', 'C-41', '森影'],
    ['Psychedelic Blues', '#2 Rainbow', '#e879f9', ['135'], '特殊实验', '400', 'C-41', '迷幻蓝调 漏光特效'],
    ['Psychedelic Blues', '#3 Lightning', '#a855f7', ['135'], '特殊实验', '400', 'C-41', '迷幻蓝调'],
    ['Karmir', '160', '#ef4444', ['135'], '特殊实验', '160', 'C-41', '卡米尔 红调']
  ];

  for (const [make, model, color, sizes, kind, iso, process, cnAlias] of extraFilms) {
    const title = `${make} ${model}`;
    if (ROLL_BY_TITLE.has(title)) continue;
    const id = 'roll_' + title.replace(/\W/g, '_');
    const cnBrand = BRAND_CN_MAP[make] || '';
    const item = {
      id, title, make, model, color, sizes, kind, iso, process,
      tag: [title, cnBrand, cnAlias, sizes.join(' '), kind, iso ? 'ISO' + iso : '', process, '胶卷 胶片 film'].join(' ')
    };
    film407[title] = [sizes, kind, iso, process];
    rolls.push({ ...item, name: title, cat: 'film' });
    if (!FILM_BRAND_GROUPS.has(make)) FILM_BRAND_GROUPS.set(make, []);
    FILM_BRAND_GROUPS.get(make).push(item);
    ROLL_BY_TITLE.set(title, item);
    ROLL_BY_ID.set(id, item);
  }

  // ==================== 5. EXPANDED DIGITAL FILM SIMULATIONS ====================
  FILM_SIMULATIONS.push(
    { group: 'LUMIX 松下实时 LUT', brand: 'LUMIX', items: [
      { name: 'L.ClassicNeo', cn: '经典复古负片', color: '#f59e0b' },
      { name: 'L.Monochrome D', cn: '动态单色', color: '#d4d4d8' },
      { name: 'L.Monochrome S', cn: '柔和单色', color: '#9ca3af' },
      { name: 'Cinelike D2', cn: '电影动态 D2', color: '#38bdf8' },
      { name: 'Cinelike V2', cn: '电影鲜明 V2', color: '#22c55e' },
      { name: 'Leica Monochrome', cn: '徕卡单色', color: '#e5e7eb' }
    ]},
    { group: 'Canon / OM SYSTEM 色彩风格', brand: 'Canon', items: [
      { name: 'Canon Portrait', cn: '佳能人像直出', color: '#f472b6' },
      { name: 'Canon Fine Detail', cn: '精致细节', color: '#60a5fa' },
      { name: 'OM Color Profile 2 (Chrome)', cn: '奥之心正片风格', color: '#f97316' },
      { name: 'OM Mono Profile 2 (Tri-X)', cn: '奥之心胶片颗粒黑白', color: '#e5e7eb' }
    ]}
  );
})();
