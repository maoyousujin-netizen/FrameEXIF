const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const srcCode = fs.readFileSync(path.join(ROOT, 'app/editor.js'), 'utf8');
const lines = srcCode.split(/\r?\n/);

function sliceLines(a, b) {
  return lines.slice(a - 1, b).join('\n');
}

fs.mkdirSync(path.join(ROOT, 'src/data'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'src/core'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'src/render'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'src/ui'), { recursive: true });

// 1. Extract src/data/equipment.js
const brandsBlock = sliceLines(2, 129);
const coastLine = sliceLines(614, 614);
const filmAndBodiesBlock = sliceLines(964, 1075);
// Find glass405 line (4272)
const glassLineIdx = lines.findIndex(l => l.startsWith('const glass405='));
const glassLine = lines[glassLineIdx];
// Find FXLEGAL + FXSTOCK + FXSAMPLES line (6959)
const legalLineIdx = lines.findIndex(l => l.startsWith('const FXLEGAL='));
const legalLine = lines[legalLineIdx];

const equipmentJs = `// ============================================================================
// FrameEXIF Pro 5.0 - Equipment, Film, Lens, Coastline & Legal Databases
// 100% preserved from 4.1.0 (Lensfun CC BY-SA 3.0 + 37 film brands + cameras)
// ============================================================================
${brandsBlock}

${coastLine}

${filmAndBodiesBlock}
  return true;
}

${glassLine}

${legalLine};

// Digital Film Simulations (clearly separated from physical film stocks)
const FILM_SIMULATIONS = [
  { group: 'FUJIFILM 富士胶片模拟', brand: 'FUJIFILM', items: [
    { name: 'PROVIA / Standard', cn: '标准', color: '#4ea8de' },
    { name: 'Velvia / Vivid', cn: '鲜艳', color: '#22c55e' },
    { name: 'ASTIA / Soft', cn: '柔和', color: '#f472b6' },
    { name: 'Classic Chrome', cn: '经典正片', color: '#d97706' },
    { name: 'PRO Neg. Hi', cn: '专业负片高反差', color: '#a78bfa' },
    { name: 'PRO Neg. Std', cn: '专业负片标准', color: '#c4b5fd' },
    { name: 'Classic Neg.', cn: '经典负片', color: '#ef4444' },
    { name: 'Nostalgic Neg.', cn: '怀旧负片', color: '#f59e0b' },
    { name: 'ETERNA / Cinema', cn: '电影胶片', color: '#14b8a6' },
    { name: 'ETERNA Bleach Bypass', cn: '漂白效果', color: '#64748b' },
    { name: 'REALA ACE', cn: '真实王牌', color: '#38bdf8' },
    { name: 'ACROS', cn: '黑白模拟', color: '#e5e7eb' },
    { name: 'ACROS + Ye', cn: '黑白黄滤镜', color: '#fde047' },
    { name: 'ACROS + R', cn: '黑白红滤镜', color: '#f87171' },
    { name: 'ACROS + G', cn: '黑白绿滤镜', color: '#86efac' },
    { name: 'Sepia', cn: '复古棕褐', color: '#b45309' }
  ]},
  { group: 'RICOH 理光影像控制', brand: 'RICOH', items: [
    { name: 'Positive Film', cn: '正片', color: '#f97316' },
    { name: 'Negative Film', cn: '负片', color: '#06b6d4' },
    { name: 'Hi-Contrast B&W', cn: '高对比度黑白', color: '#d4d4d8' },
    { name: 'Hard Monotone', cn: '硬单色', color: '#a1a1aa' },
    { name: 'Retro', cn: '复古', color: '#eab308' },
    { name: 'Bleach Bypass', cn: '留银冲洗', color: '#94a3b8' },
    { name: 'Cross Processing', cn: '正负逆冲', color: '#ec4899' }
  ]},
  { group: 'LEICA 徕卡影调', brand: 'LEICA', items: [
    { name: 'Leica Looks · Classic', cn: '徕卡经典', color: '#e2001a' },
    { name: 'Leica Looks · Contemporary', cn: '徕卡当代', color: '#fb7185' },
    { name: 'Leica Looks · Eternal', cn: '徕卡永恒', color: '#f59e0b' },
    { name: 'Leica Looks · Brass', cn: '徕卡黄铜', color: '#d97706' },
    { name: 'Leica Looks · Selenium', cn: '徕卡硒调', color: '#9ca3af' },
    { name: 'Leica Monochrome HC', cn: '高反差黑白', color: '#e5e7eb' }
  ]},
  { group: 'SONY / Nikon / Canon 创意外观', brand: 'OTHER', items: [
    { name: 'Sony FL (Film)', cn: '胶片感', color: '#fb923c' },
    { name: 'Sony IN (Instant)', cn: '即时拍立得', color: '#38bdf8' },
    { name: 'Sony SH (Soft High)', cn: '柔和明亮', color: '#f9a8d4' },
    { name: 'Sony VV2', cn: '鲜明二代', color: '#4ade80' },
    { name: 'Nikon Rich Tone Portrait', cn: '丰富色调人像', color: '#facc15' },
    { name: 'Nikon Deep Tone Mono', cn: '深色调单色', color: '#d4d4d8' },
    { name: 'Hasselblad HNCS', cn: '哈苏自然色彩', color: '#f26522' }
  ]}
];

const PHONE_BRANDS = new Set(['Apple', 'Xiaomi', 'vivo', 'OPPO', 'OnePlus', 'HUAWEI', 'HONOR', 'Samsung', 'Google', 'Meizu', 'realme', 'Nothing', 'Nubia', 'ZTE', 'Motorola', 'Sharp', 'Nokia']);
const FILM_BRAND_GROUPS = (() => {
  const map = new Map();
  for (const r of rolls) {
    if (!map.has(r.make)) map.set(r.make, []);
    const meta = film407[r.title] || [[], '其他', '', ''];
    map.get(r.make).push({
      id: r.id,
      title: r.title,
      make: r.make,
      model: r.model,
      color: r.color,
      sizes: meta[0] || [],
      kind: meta[1] || '其他',
      iso: meta[2] || '',
      process: meta[3] || '',
      tag: r.tag
    });
  }
  return map;
})();

const ROLL_BY_TITLE = new Map();
const ROLL_BY_ID = new Map();
for (const list of FILM_BRAND_GROUPS.values()) {
  for (const r of list) {
    ROLL_BY_TITLE.set(r.title, r);
    ROLL_BY_ID.set(r.id, r);
  }
}

const LENS_BY_BRAND = (() => {
  const map = new Map();
  for (const row of glass405) {
    const [brand, model, mounts, kind] = row;
    if (!map.has(brand)) map.set(brand, []);
    map.get(brand).push({ brand, model, mounts, kind });
  }
  return map;
})();

function localBrandName(m) {
  const cn = {
    SONY: '索尼', FUJIFILM: '富士', LEICA: '徕卡', Canon: '佳能', Nikon: '尼康',
    HASSELBLAD: '哈苏', RICOH: '理光', PENTAX: '宾得', LUMIX: '松下',
    'OM SYSTEM': '奥之心', OLYMPUS: '奥林巴斯', SIGMA: '适马', DJI: '大疆',
    GoPro: 'GoPro', Insta360: '影石', 'Phase One': '飞思', Kodak: '柯达',
    Polaroid: '宝丽来', ZEISS: '蔡司', Apple: '苹果', Xiaomi: '小米',
    vivo: 'vivo', OPPO: 'OPPO', OnePlus: '一加', HUAWEI: '华为',
    HONOR: '荣耀', Samsung: '三星', Google: '谷歌', Mamiya: '玛米亚',
    Rolleiflex: '禄来', CONTAX: '康泰时', YASHICA: '雅西卡', Minolta: '美能达',
    Konica: '柯尼卡', Bronica: '碧浪之家', 'Voigtländer': '福伦达',
    Seagull: '海鸥', LOMO: '乐魔', Holga: '霍尔加', Linhof: '林哈夫'
  };
  return cn[m] || makers.find(x => x[0] === m)?.[1]?.match(/[\\u4e00-\\u9fa5]+/)?.[0] || m;
}
`;
fs.writeFileSync(path.join(ROOT, 'src/data/equipment.js'), equipmentJs, 'utf8');

// 2. Extract src/core/exif.js (pure binary EXIF + XMP parser)
const exifPart1 = sliceLines(1607, 1652);
const exifPart2 = sliceLines(1676, 1795);
const exifJs = `// ============================================================================
// FrameEXIF Pro 5.0 - Pure Binary EXIF + XMP Parser (JPEG / PNG / WebP)
// ============================================================================
${exifPart1}

${exifPart2}

function formatExposureInput(key, val) {
  const v = String(val || '').trim();
  if (!v) return '';
  if (!/^\\d+(?:\\.\\d+|\\/\\d+)?$/.test(v)) return v;
  if (key === 'focal') return v + 'mm';
  if (key === 'aperture') return 'F' + v;
  if (key === 'iso') return 'ISO' + v;
  if (key === 'shutter') return v + 's';
  return v;
}

async function parsePhotoMetadata(file) {
  const raw = await metadata403(file);
  const res = {
    brand: 'CUSTOM',
    badgeVariant: 'none',
    model: '',
    focal: '',
    aperture: '',
    shutter: '',
    iso: '',
    lens: '',
    date: '',
    detectedCount: 0,
    metadataError: !!raw.failed
  };
  let count = 0;
  if (raw.Make || raw.Model) {
    res.brand = matchBrandId(raw.Make || '', raw.Model || '');
    res.badgeVariant = getDefaultVariant(res.brand);
    if (raw.Model) {
      res.model = String(raw.Model).trim();
      count++;
    } else if (res.brand !== 'CUSTOM') {
      count++;
    }
  }
  const fl = raw.FocalLength35 || raw.FocalLength;
  if (fl) { res.focal = Math.round(fl) + 'mm'; count++; }
  if (raw.FNumber) { res.aperture = 'F' + Number(raw.FNumber.toFixed(1)); count++; }
  if (raw.ExposureTime) { res.shutter = formatShutter(raw.ExposureTime); count++; }
  if (raw.ISO) { res.iso = 'ISO' + Math.round(raw.ISO); count++; }
  if (raw.LensModel) { res.lens = String(raw.LensModel).trim(); count++; }
  if (raw.DateTimeOriginal) {
    const m = String(raw.DateTimeOriginal).match(/(\\d{4})[:\\/-](\\d{2})[:\\/-](\\d{2})/);
    if (m) { res.date = m[1] + '.' + m[2] + '.' + m[3]; count++; }
  }
  res.detectedCount = count;
  return res;
}
`;
fs.writeFileSync(path.join(ROOT, 'src/core/exif.js'), exifJs, 'utf8');

// 3. Extract src/core/badges.js (45+ vector brand badges)
const badgesBlock = sliceLines(1796, 2225);
const badgesJs = `// ============================================================================
// FrameEXIF Pro 5.0 - 45+ High-DPI Canvas Vector Brand Badges
// ============================================================================
${badgesBlock}

function getBrandVariants(brandId) {
  const b = BRANDS.find(x => x.id === brandId);
  return b ? b.variants : [{ id: 'none', label: '无徽标' }];
}
`;
fs.writeFileSync(path.join(ROOT, 'src/core/badges.js'), badgesJs, 'utf8');

// 4. Extract src/render/legacy_raw.js (proven canvas drawing routines for curated legacy templates + helpers)
const decorateCreativeBlock = sliceLines(204, 516);
const surfaceCutoutEditionBlock = sliceLines(540, 860);
const printDesignBlock = sliceLines(872, 956);
const filmAndBaseFrameBlock = sliceLines(2261, 2838);
const dominantAndBgBlock = sliceLines(3021, 3040) + '\n' + sliceLines(3092, 3146);

const legacyRawJs = `// ============================================================================
// FrameEXIF Pro 5.0 - Curated Legacy Canvas Engines (Isolated Adapter Scope)
// ============================================================================
const LegacyEngine = (() => {
  // Scoped adapter state synced before each legacy render call
  const state = {
    style: 'brand_bar',
    barTheme: 'white',
    barRight: 'both',
    showBadge: true,
    autoBadge: true,
    manualBadge: 'sony_alpha',
    signature: '',
    showLens: true,
    showDate: false,
    pad: 10,
    fontScale: 100,
    radius: 12,
    blur: 36,
    shadow: 55
  };
  const options = {
    ratio: '', paint: '', ink: '#f6f2e9',
    caption: '', translation: '', place: '', coords: '',
    layout: '', source: 'auto', gap: 2, tolerance: 40,
    hidden: false
  };
  const studio = {
    back: '', backColor: '#f5f1e9', backImg: null,
    calendar: '', month: '', week: 1, dateFollow: true, dateInk: '#c24333'
  };
  let queue = [];
  let activeIdx = 0;
  const strokes = new WeakMap();
  const masks = new WeakMap();

  function getParamString(item) {
    if (options.hidden || item._showParams === false) return '';
    return [item.focal, item.aperture, item.shutter, item.iso].filter(Boolean).join('  ');
  }
  function getSubString(item) {
    if (options.hidden) return '';
    const parts = [];
    if (state.showLens && item.lens) parts.push(item.lens);
    if (item._showFilm !== false && item.film) parts.push(item.film);
    if (state.showDate && item.date) parts.push(item.date);
    return parts.join('  ·  ');
  }
  function getBrandModelLabel(item) {
    if (options.hidden || item._showCamera === false) return '';
    const b = item.brand === 'CUSTOM' ? '' : (item.brand || '');
    const m = (item.model || '').trim();
    if (!b) return m;
    if (m.toUpperCase().startsWith(b.toUpperCase())) return m;
    return (b + ' ' + m).trim();
  }
  function actualBrand(item) {
    return item.brand === 'CUSTOM' ? (item.realBrand || item.brand) : item.brand;
  }

${decorateCreativeBlock}

${surfaceCutoutEditionBlock}

${printDesignBlock}

${filmAndBaseFrameBlock}

${dominantAndBgBlock}

  function syncScope(ctxObj) {
    Object.assign(state, {
      style: ctxObj.styleId,
      barTheme: ctxObj.params.theme || 'white',
      barRight: ctxObj.params.barRight || 'both',
      showBadge: ctxObj.params.showBadge !== false,
      autoBadge: !ctxObj.params.badgeVariant || ctxObj.params.badgeVariant === 'auto',
      manualBadge: ctxObj.params.badgeVariant && ctxObj.params.badgeVariant !== 'auto' ? ctxObj.params.badgeVariant : (ctxObj.item.badgeVariant || 'none'),
      signature: ctxObj.meta.signature || '',
      showLens: !!ctxObj.show.lens,
      showDate: !!ctxObj.show.date,
      pad: ctxObj.params.pad ?? 10,
      fontScale: ctxObj.params.fontScale ?? 100,
      radius: ctxObj.params.radius ?? 16,
      blur: ctxObj.params.blur ?? 36,
      shadow: ctxObj.params.shadow ?? 55
    });
    Object.assign(options, {
      ratio: ctxObj.global?.ratio || '',
      paint: ctxObj.params.paint || '',
      ink: ctxObj.params.ink || '#f6f2e9',
      caption: ctxObj.params.caption || ctxObj.meta.title || '',
      translation: ctxObj.params.translation || ctxObj.meta.subtitle || '',
      place: ctxObj.params.place || ctxObj.meta.place || '',
      coords: ctxObj.params.coords || ctxObj.meta.coords || '',
      layout: ctxObj.params.layout || '',
      source: ctxObj.params.source || 'auto',
      gap: ctxObj.params.gap ?? 2,
      tolerance: ctxObj.params.tolerance ?? 40,
      hidden: !!ctxObj.hideAllText
    });
    if (ctxObj.studio) Object.assign(studio, ctxObj.studio);
    queue = ctxObj.queue || [ctxObj.item];
    activeIdx = Math.max(0, ctxObj.activeIdx || 0);
  }

  function renderLegacy(canvas, img, styleId, ctxObj, maxEdge = 1600) {
    const legacyItem = {
      img,
      brand: ctxObj.show.camera ? (ctxObj.meta.brand || 'CUSTOM') : 'CUSTOM',
      model: ctxObj.show.camera ? (ctxObj.meta.model || '') : '',
      badgeVariant: ctxObj.params.badgeVariant && ctxObj.params.badgeVariant !== 'auto'
        ? ctxObj.params.badgeVariant
        : (ctxObj.meta.badgeVariant || getDefaultVariant(ctxObj.meta.brand || 'CUSTOM')),
      focal: ctxObj.show.params ? (ctxObj.meta.focal || '') : '',
      aperture: ctxObj.show.params ? (ctxObj.meta.aperture || '') : '',
      shutter: ctxObj.show.params ? (ctxObj.meta.shutter || '') : '',
      iso: ctxObj.show.params ? (ctxObj.meta.iso || '') : '',
      lens: ctxObj.show.lens ? (ctxObj.meta.lens || '') : '',
      film: ctxObj.show.film ? (ctxObj.meta.film || '') : '',
      date: ctxObj.show.date ? (ctxObj.meta.date || '') : '',
      _showCamera: !!ctxObj.show.camera,
      _showParams: !!ctxObj.show.params,
      _showFilm: !!ctxObj.show.film
    };

    // Map merged mount_frame material -> mount0..mount4
    let actualId = styleId;
    if (styleId === 'mount_frame') {
      const matMap = { oak: 'mount0', walnut: 'mount1', metal: 'mount2', acrylic: 'mount3', float: 'mount4' };
      actualId = matMap[ctxObj.params.material || 'oak'] || 'mount0';
    }

    syncScope({ ...ctxObj, styleId: actualId, item: legacyItem });

    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.min(1, maxEdge / Math.max(iw, ih));
    const w = Math.max(1, Math.round(iw * scale));
    const h = Math.max(1, Math.round(ih * scale));

    const c2d = canvas.getContext('2d');
    const origFillText = c2d.fillText;
    const origStrokeText = c2d.strokeText;
    if (ctxObj.hideAllText) {
      c2d.fillText = () => {};
      c2d.strokeText = () => {};
    }
    try {
      const freshIds = new Set(['instant', 'cover', 'booth', 'negative', 'journal', 'arch']);
      const creativeIds = new Set(['palette','halo','stamp','ticket','paper','finder','mat','slide','spine','story','airmail','rings','draft','deco','strip','mirror','player','stitch','sunset','peak','tape','spectrum']);
      const editionMatch = actualId.match(/^(minimal|japan|analog|movie|pro|art|korea|vision|mount|trip|retro|color)(\\d)$/);
      if (freshIds.has(actualId)) {
        printDesign(canvas, legacyItem, w, h, actualId);
      } else if (creativeIds.has(actualId)) {
        drawCreative(canvas, legacyItem, w, h);
      } else if (editionMatch) {
        drawEdition(canvas, legacyItem, w, h, editionMatch[1]);
      } else {
        baseFrame4(canvas, legacyItem, maxEdge);
      }
      // Universal film badge overlay for legacy templates that don't natively print item.film
      if (legacyItem.film && !ctxObj.hideAllText && ctxObj.show.film && !['brand_bar','brand_dual','leica','polaroid','gallery','dark_gallery','ins_card','magazine','overlay'].includes(actualId)) {
        drawUniversalFilmNote(canvas, legacyItem.film, ctxObj);
      }
    } finally {
      c2d.fillText = origFillText;
      c2d.strokeText = origStrokeText;
    }
  }

  function drawUniversalFilmNote(canvas, filmText, ctxObj) {
    if (!filmText) return;
    const ctx = canvas.getContext('2d');
    const cw = canvas.width, ch = canvas.height;
    const base = Math.min(cw, ch);
    const fs = Math.max(11, Math.round(base * 0.017 * ((ctxObj.params.fontScale ?? 100) / 100)));
    ctx.save();
    ctx.font = '600 ' + fs + 'px "SF Mono", ui-monospace, Menlo, Consolas, monospace';
    const label = (ctxObj.meta.filmIsSim ? 'SIM · ' : 'FILM · ') + filmText.toUpperCase();
    const tw = ctx.measureText(label).width;
    const padX = Math.round(fs * 0.7), padY = Math.round(fs * 0.36);
    const bw = tw + padX * 2, bh = fs + padY * 2;
    const x = cw - bw - Math.round(base * 0.028);
    const y = Math.round(base * 0.028);
    ctx.fillStyle = 'rgba(14,16,20,0.62)';
    roundRect(ctx, x, y, bw, bh, bh / 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.stroke();
    ctx.fillStyle = '#f8f6f0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + bw / 2, y + bh / 2 + 0.5);
    ctx.restore();
  }

  return {
    renderLegacy,
    surface,
    dominant,
    paintBackground,
    calendar,
    strokes,
    masks,
    setMaskStroke(img, pt) {
      if (!img) return;
      const arr = strokes.get(img) || [];
      arr.push(pt);
      strokes.set(img, arr);
      masks.delete(img);
    },
    clearMask(img) {
      if (!img) return;
      strokes.delete(img);
      masks.delete(img);
    },
    syncStudioBg(s) { Object.assign(studio, s); }
  };
})();
`;
fs.writeFileSync(path.join(ROOT, 'src/render/legacy_raw.js'), legacyRawJs, 'utf8');

// 5. Extract FrameEXIFCore22, FrameEXIFNaiwaArt16, FrameEXIFXmas16 into separate editable modules!
const startCore = lines.findIndex((l, i) => i > 4940 && l.startsWith('(function (root) {'));
const startArt = lines.findIndex((l, i) => i > startCore + 100 && l.startsWith('(function (root) {'));
const startXmas = lines.findIndex((l, i) => i > startArt + 100 && l.startsWith('(function (root) {'));
const endXmas = lines.findIndex((l, i) => i > startXmas && l.includes('root.FrameEXIFXmas16'));

fs.writeFileSync(path.join(ROOT, 'src/render/core22.js'), sliceLines(startCore + 1, startArt), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src/render/naiwa16.js'), sliceLines(startArt + 1, startXmas), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src/render/xmas16.js'), sliceLines(startXmas + 1, endXmas + 2), 'utf8');

console.log('Extracted modules successfully!');
console.log({
  equipment: fs.statSync(path.join(ROOT, 'src/data/equipment.js')).size,
  exif: fs.statSync(path.join(ROOT, 'src/core/exif.js')).size,
  badges: fs.statSync(path.join(ROOT, 'src/core/badges.js')).size,
  legacy_raw: fs.statSync(path.join(ROOT, 'src/render/legacy_raw.js')).size,
  core22: fs.statSync(path.join(ROOT, 'src/render/core22.js')).size,
  naiwa16: fs.statSync(path.join(ROOT, 'src/render/naiwa16.js')).size,
  xmas16: fs.statSync(path.join(ROOT, 'src/render/xmas16.js')).size
});
