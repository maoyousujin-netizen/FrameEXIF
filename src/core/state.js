// ============================================================================
// FrameEXIF Pro 5.0 - Unified State Engine, History, Presets & Persistence
// Single source of truth (no split quick/state engines!)
// ============================================================================

const APP_VERSION = '5.1.0';

function safeReadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

function safeWriteLS(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

// Create procedural high-res sample canvases for Portrait (3:4) & Square (1:1)
// alongside the two real built-in photographic samples (3:2 scenic & 2.33:1 wide)
function createSampleCatalog() {
  const list = [
    { id: 'scenic_32', label: '横图 3:2', src: FXSAMPLES[0], img: null,
      exif: { brand: 'LEICA', badgeVariant: 'leica_red', model: 'Q3 43', lens: 'APO-Summicron 43mm f/2 ASPH.', focal: '43mm', aperture: 'F2.0', shutter: '1/1000s', iso: 'ISO100', date: '2026.10.18', film: 'Kodak Portra 400' } },
    { id: 'wide_233', label: '宽幅 21:9', src: FXSAMPLES[1], img: null,
      exif: { brand: 'HASSELBLAD', badgeVariant: 'hassel_h', model: 'XPan II', lens: 'Hasselblad 45mm f/4', focal: '45mm', aperture: 'F5.6', shutter: '1/250s', iso: 'ISO400', date: '2026.11.02', film: 'CineStill 800T' } }
  ];
  list.forEach(s => { const im = new Image(); im.src = s.src; s.img = im; });

  // Derive 3:4 portrait & 1:1 square cleanly from photographic sample once decoded
  const makeCroppedSample = (id, label, ratioW, ratioH, exif) => {
    const entry = { id, label, img: null, exif, ready: false };
    list[0].img.decode().then(() => {
      const src = list[0].img;
      const sw = src.naturalWidth, sh = src.naturalHeight;
      let cw = sw, ch = sh;
      if (sw / sh > ratioW / ratioH) { cw = Math.round(sh * ratioW / ratioH); }
      else { ch = Math.round(sw * ratioH / ratioW); }
      const c = document.createElement('canvas');
      c.width = cw; c.height = ch;
      c.getContext('2d').drawImage(src, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 0, 0, cw, ch);
      entry.img = c;
      entry.ready = true;
    }).catch(() => {});
    return entry;
  };
  list.push(makeCroppedSample('portrait_34', '竖图 3:4', 3, 4, {
    brand: 'FUJIFILM', badgeVariant: 'fuji_film', model: 'X100VI', lens: 'FUJINON 23mm F2', focal: '35mm', aperture: 'F2.0', shutter: '1/500s', iso: 'ISO160', date: '2026.11.15', film: 'Classic Neg.'
  }));
  list.push(makeCroppedSample('square_11', '方图 1:1', 1, 1, {
    brand: 'HASSELBLAD', badgeVariant: 'hassel_h', model: '503CW', lens: 'Carl Zeiss Planar 80mm f/2.8', focal: '80mm', aperture: 'F2.8', shutter: '1/125s', iso: 'ISO400', date: '2026.12.01', film: 'ILFORD HP5 Plus 400'
  }));
  return list;
}

const SAMPLES = createSampleCatalog();

function blankCrop() {
  return { angle: 0, flipX: false, flipY: false, tilt: 0, wide: 100, tall: 100, cx: 50, cy: 50, ratio: '' };
}

function createInitialState() {
  // Migrate old favorites & recent templates cleanly
  const oldFavs = safeReadLS('fx5_favorites', null) || safeReadLS('frameFavs', []) || [];
  const favSet = new Set();
  for (const id of oldFavs) {
    const m = migrateTemplateId(id);
    if (m.id) favSet.add(m.id);
  }
  const oldRecent = safeReadLS('fx5_recent', null) || safeReadLS('fxRecent', []) || [];
  const recentList = [];
  for (const id of oldRecent) {
    const m = migrateTemplateId(id);
    if (m.id && !recentList.includes(m.id)) recentList.push(m.id);
  }

  const savedTheme = safeReadLS('fx5_ui', {});
  const savedTemplatePrefs = safeReadLS('fx5_tpl_prefs', {});
  const savedPresets = safeReadLS('fx5_presets', []);
  const savedGearMem = safeReadLS('fx5_gear_mem', { recentCameras: [], recentLenses: [], recentFilms: [] });

  return {
    view: 'plaza',          // 'plaza' | 'editor' | 'collage'
    plazaCat: 'all',
    plazaView: safeReadLS('fx5_plaza_grid', false) ? 'grid' : 'shelf',
    plazaFavOnly: false,
    plazaSearch: '',
    editorTab: 'template',  // 'template' | 'gear' | 'tools' | 'watermark' | 'presets'
    inspectorHidden: false,

    ui: {
      mode: savedTheme.mode || 'dark',     // 'dark' | 'light' | 'warm'
      accent: savedTheme.accent || '#ff6b4a',
      autoUpdate: savedTheme.autoUpdate !== false,
      dismissedVersion: savedTheme.dismissedVersion || '',
      showAllHolidays: !!savedTheme.showAllHolidays
    },

    activeTemplateId: recentList[0] || 'leica_classic',
    templatePrefs: savedTemplatePrefs,     // { [templateId]: { ...paramOverrides } }
    favorites: Array.from(favSet),
    recent: recentList.slice(0, 12),
    presets: savedPresets,

    // Sample photo state (when queue is empty)
    sampleIdx: 0,

    // Real imported photos queue
    queue: [],
    activeIdx: -1,

    // Unified Photography Metadata & Equipment Override
    // Rules: When real photo is loaded, EXIF auto-populates; manual overrides apply cleanly;
    // Film Brand/Stock/Simulation works in ANY template!
    gear: {
      batchMode: 'per_photo', // 'per_photo' | 'unified'
      overrideCamera: false,
      brand: '',
      model: '',
      badgeVariant: 'auto',
      overrideLens: false,
      lens: '',
      // Universal Film / Digital Simulation custom option usable in ANY template!
      filmEnabled: false,
      filmMode: 'film',       // 'film' (physical stock) | 'sim' (digital simulation) | 'custom'
      filmValue: '',          // e.g. 'Kodak Portra 400' or 'Classic Chrome'
      signature: '',
      title: '',
      subtitle: '',
      place: '',
      coords: ''
    },

    show: {
      camera: true,
      lens: true,
      film: true,
      params: true,
      date: true,
      signature: true,
      hideAllText: false
    },

    // Canvas & Frame Global Tools (Tab: 调整)
    tools: {
      outputRatio: '',        // '' | '3:4' | '4:5' | '1:1' | '16:9' | '3:2' | 'custom'
      customW: 4,
      customH: 5,
      spread: '',             // '' | 'horizontal' | 'vertical'
      mat: {
        enabled: false,
        back: 'flat',         // 'flat' | 'fiber' | 'cloth' | 'photo'
        backColor: '#f5f1e9',
        backTextureKey: '',
        linked: true,
        top: 0, right: 0, bottom: 0, left: 0,
        depth: 0, space: 2
      },
      calendar: {
        mode: '',             // '' | 'month' | 'year'
        month: new Date().toISOString().slice(0, 7),
        weekStart: '1',
        dateFollow: true,
        accent: '#c24333'
      }
    },

    // Free Watermark Layers (Tab: 水印)
    layers: [],
    selectedLayerIdx: -1,

    // Subject Pop-out Brush
    maskBrush: '',            // '' | 'keep' | 'erase'

    // Collage Workshop state
    collage: {
      mode: 'grid',           // 'horizontal' | 'vertical' | 'grid' | 'free'
      cols: 2,
      gap: 14,
      margin: 24,
      radius: 8,
      bg: '#ffffff',
      aspect: 'auto',         // 'auto' | '1:1' | '4:5' | '3:4' | '16:9' | '3:2'
      wholeFrameId: '',       // '' or any unified template ID
      perPhotoFrame: false,
      items: [],              // { photo, offsetX, offsetY, zoom, freeX, freeY, freeW, freeH, frameId }
      selectedCell: -1
    },

    gearMem: savedGearMem,
    clipboardParams: null,

    // Undo / Redo History
    history: { past: [], future: [] }
  };
}

const AppState = createInitialState();

function persistAll() {
  safeWriteLS('fx5_favorites', AppState.favorites);
  safeWriteLS('fx5_recent', AppState.recent);
  safeWriteLS('fx5_tpl_prefs', AppState.templatePrefs);
  safeWriteLS('fx5_presets', AppState.presets);
  safeWriteLS('fx5_ui', AppState.ui);
  safeWriteLS('fx5_gear_mem', AppState.gearMem);
  safeWriteLS('fx5_plaza_grid', AppState.plazaView === 'grid');
}

function getActiveTemplate() {
  return TEMPLATE_MAP.get(AppState.activeTemplateId) || TEMPLATE_CATALOG[0];
}

function getTemplateParams(tplId = AppState.activeTemplateId) {
  const tpl = TEMPLATE_MAP.get(tplId) || TEMPLATE_CATALOG[0];
  const defs = getTemplateDefaults(tpl);
  const saved = AppState.templatePrefs[tpl.id] || {};
  return { ...defs, ...saved };
}

function setTemplateParam(key, value, tplId = AppState.activeTemplateId, recordUndo = true) {
  if (recordUndo) pushHistory();
  if (!AppState.templatePrefs[tplId]) AppState.templatePrefs[tplId] = {};
  AppState.templatePrefs[tplId][key] = value;
  persistAll();
}

function resetTemplateParam(key, tplId = AppState.activeTemplateId) {
  pushHistory();
  if (AppState.templatePrefs[tplId]) {
    delete AppState.templatePrefs[tplId][key];
    persistAll();
  }
}

function resetTemplateGroup(groupName, tplId = AppState.activeTemplateId) {
  pushHistory();
  const tpl = TEMPLATE_MAP.get(tplId);
  if (!tpl || !AppState.templatePrefs[tplId]) return;
  for (const f of tpl.params) {
    if (f.group === groupName && f.key) delete AppState.templatePrefs[tplId][f.key];
  }
  persistAll();
}

function resetTemplateAll(tplId = AppState.activeTemplateId) {
  pushHistory();
  delete AppState.templatePrefs[tplId];
  persistAll();
}

function hasRealPhotos() {
  return AppState.queue.length > 0 && AppState.activeIdx >= 0;
}

function getCurrentPhotoItem() {
  if (hasRealPhotos()) return AppState.queue[AppState.activeIdx];
  const s = SAMPLES[AppState.sampleIdx] || SAMPLES[0];
  return {
    isSample: true,
    fileName: `示例图 · ${s.label}`,
    img: s.img || SAMPLES[0].img,
    exif: { ...s.exif },
    manual: {},
    crop: blankCrop(),
    detectedCount: -1
  };
}

// Compute effective photography metadata for any photo item (never leaks sample EXIF to real photos!)
function resolveEffectiveMeta(photoItem, overrideParams = null) {
  const isSample = !!photoItem?.isSample;
  const exif = photoItem?.exif || {};
  const manual = photoItem?.manual || {};
  const g = AppState.gear;
  const unified = !isSample && g.batchMode === 'unified';

  // Camera Brand & Model
  let brand = '';
  let model = '';
  let badgeVariant = 'none';
  if (g.overrideCamera && (isSample || unified || manual.useGlobalCamera !== false)) {
    brand = g.brand || 'CUSTOM';
    model = g.model || '';
    badgeVariant = g.badgeVariant && g.badgeVariant !== 'auto' ? g.badgeVariant : getDefaultVariant(brand);
  } else if (manual.brand !== undefined || manual.model !== undefined) {
    brand = manual.brand !== undefined ? manual.brand : (exif.brand || 'CUSTOM');
    model = manual.model !== undefined ? manual.model : (exif.model || '');
    badgeVariant = manual.badgeVariant && manual.badgeVariant !== 'auto' ? manual.badgeVariant : getDefaultVariant(brand);
  } else {
    brand = exif.brand || 'CUSTOM';
    model = exif.model || '';
    badgeVariant = exif.badgeVariant || getDefaultVariant(brand);
  }

  // Template badge override takes precedence if explicitly selected
  if (overrideParams && overrideParams.badgeVariant && overrideParams.badgeVariant !== 'auto') {
    badgeVariant = overrideParams.badgeVariant;
  }

  // Lens
  let lens = '';
  if (g.overrideLens && (isSample || unified)) lens = g.lens;
  else if (manual.lens !== undefined) lens = manual.lens;
  else lens = exif.lens || '';

  // Exposure parameters (per-photo manual edits take precedence over EXIF, never leak sample EXIF!)
  const focal = manual.focal !== undefined ? manual.focal : (exif.focal || '');
  const aperture = manual.aperture !== undefined ? manual.aperture : (exif.aperture || '');
  const shutter = manual.shutter !== undefined ? manual.shutter : (exif.shutter || '');
  const iso = manual.iso !== undefined ? manual.iso : (exif.iso || '');
  const date = manual.date !== undefined ? manual.date : (exif.date || '');

  // Film Brand / Stock / Digital Simulation — works in ANY template!
  let film = '';
  let filmIsSim = false;
  if (g.filmEnabled && g.filmValue) {
    film = g.filmValue;
    filmIsSim = g.filmMode === 'sim';
  } else if (manual.film !== undefined) {
    film = manual.film;
    filmIsSim = !!manual.filmIsSim;
  } else if (isSample) {
    film = exif.film || '';
    filmIsSim = FILM_SIMULATIONS.some(gr => gr.items.some(i => i.name === film));
  }

  return {
    brand,
    model,
    badgeVariant,
    lens,
    focal,
    aperture,
    shutter,
    iso,
    date,
    film,
    filmIsSim,
    signature: (manual.signature !== undefined ? manual.signature : g.signature) || '',
    title: (manual.title !== undefined ? manual.title : g.title) || '',
    subtitle: (manual.subtitle !== undefined ? manual.subtitle : g.subtitle) || '',
    place: (manual.place !== undefined ? manual.place : g.place) || '',
    coords: (manual.coords !== undefined ? manual.coords : g.coords) || ''
  };
}

// Unified Undo / Redo Snapshot
function takeSnapshot() {
  return JSON.stringify({
    activeTemplateId: AppState.activeTemplateId,
    templatePrefs: AppState.templatePrefs,
    gear: AppState.gear,
    show: AppState.show,
    tools: AppState.tools,
    layers: AppState.layers,
    manual: hasRealPhotos() ? AppState.queue[AppState.activeIdx].manual : null,
    crop: hasRealPhotos() ? AppState.queue[AppState.activeIdx].crop : null
  });
}

function restoreSnapshot(str) {
  try {
    const snap = JSON.parse(str);
    AppState.activeTemplateId = snap.activeTemplateId;
    AppState.templatePrefs = snap.templatePrefs;
    AppState.gear = snap.gear;
    AppState.show = snap.show;
    AppState.tools = snap.tools;
    AppState.layers = snap.layers;
    if (hasRealPhotos() && snap.manual) AppState.queue[AppState.activeIdx].manual = snap.manual;
    if (hasRealPhotos() && snap.crop) AppState.queue[AppState.activeIdx].crop = snap.crop;
    persistAll();
  } catch {}
}

let _lastSnapTimer = 0;
function pushHistory(immediate = false) {
  const now = Date.now();
  const snap = takeSnapshot();
  if (!immediate && now - _lastSnapTimer < 450 && AppState.history.past.length) {
    // Coalesce rapid slider drags into one undo step
    return;
  }
  _lastSnapTimer = now;
  if (AppState.history.past.at(-1) === snap) return;
  AppState.history.past.push(snap);
  if (AppState.history.past.length > 40) AppState.history.past.shift();
  AppState.history.future = [];
}

function undoHistory() {
  if (!AppState.history.past.length) return false;
  AppState.history.future.push(takeSnapshot());
  const prev = AppState.history.past.pop();
  restoreSnapshot(prev);
  return true;
}

function redoHistory() {
  if (!AppState.history.future.length) return false;
  AppState.history.past.push(takeSnapshot());
  const next = AppState.history.future.pop();
  restoreSnapshot(next);
  return true;
}

function recordRecentTemplate(id) {
  if (!TEMPLATE_MAP.has(id)) return;
  AppState.recent = [id, ...AppState.recent.filter(x => x !== id)].slice(0, 12);
  persistAll();
}

function toggleFavoriteTemplate(id) {
  const i = AppState.favorites.indexOf(id);
  if (i >= 0) AppState.favorites.splice(i, 1);
  else AppState.favorites.unshift(id);
  persistAll();
  return i < 0;
}

function recordRecentGear(bucket, value) {
  if (!value) return;
  const arr = AppState.gearMem[bucket] || [];
  AppState.gearMem[bucket] = [value, ...arr.filter(x => JSON.stringify(x) !== JSON.stringify(value))].slice(0, 10);
  persistAll();
}
