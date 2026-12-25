// ============================================================================
// FrameEXIF Pro 5.0 - Main Controller (Plaza ⇄ Editor Workbench ⇄ Collage)
// Zero split-brain views · Click any template -> instant live editable workbench
// ============================================================================

let _toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const mk = (p, t, c, txt) => {
    const n = document.createElement(t);
    if (c) n.className = c;
    if (txt !== undefined) n.textContent = txt;
    if (p) p.appendChild(n);
    return n;
  };

  // Thumbnail cache for Plaza & Series Strip
  const thumbCache = new Map();
  let thumbObserver = null;

  function ensureThumbObserver() {
    if (thumbObserver) thumbObserver.disconnect();
    thumbObserver = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const imgEl = e.target;
        thumbObserver.unobserve(imgEl);
        const tplId = imgEl.dataset.tpl;
        const tpl = TEMPLATE_MAP.get(tplId);
        if (!tpl) continue;
        const sample = tpl.wide ? SAMPLES[1].img : SAMPLES[0].img;
        const renderIt = () => {
          if (!imgEl.isConnected) return;
          if (!thumbCache.has(tplId)) {
            const c = Pipeline.makeCanvas(1, 1);
            Pipeline.renderThumbnail(c, tplId, sample, 360);
            thumbCache.set(tplId, c.toDataURL('image/jpeg', 0.88));
          }
          imgEl.src = thumbCache.get(tplId);
        };
        const readyList = [];
        if (!(sample.complete && sample.naturalWidth)) readyList.push(sample.decode().catch(() => {}));
        if (tpl.engine === 'naiwa' && typeof NAIWA_SPRITES !== 'undefined') {
          const spKey = tplId.startsWith('art_char_') ? tplId.replace('art_char_', '') : 'naiwa';
          const sp = NAIWA_SPRITES[spKey];
          if (sp && !(sp.complete && sp.naturalWidth)) readyList.push(sp.decode().catch(() => {}));
        }
        if (!readyList.length) renderIt();
        else Promise.all(readyList).then(renderIt);
      }
    }, { rootMargin: '140px' });
  }

  // ==================== Theme & View Navigation ====================
  function applyTheme() {
    document.body.classList.toggle('theme-light', AppState.ui.mode === 'light');
    document.body.classList.toggle('theme-warm', AppState.ui.mode === 'warm');
    document.documentElement.style.setProperty('--accent', AppState.ui.accent || '#ff6b4a');
    // Compute readable contrast text for accent buttons
    const hex = (AppState.ui.accent || '#ff6b4a').replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16) || 255;
    const g = parseInt(hex.slice(2, 4), 16) || 107;
    const b = parseInt(hex.slice(4, 6), 16) || 74;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b);
    document.documentElement.style.setProperty('--accent-contrast', lum > 155 ? '#120b08' : '#ffffff');
    document.documentElement.style.setProperty('--accent-soft', `rgba(${r},${g},${b},0.16)`);
  }

  let prevViewBeforeCollage = 'plaza';
  function setView(viewName) {
    if (viewName === 'collage' && AppState.view !== 'collage') {
      prevViewBeforeCollage = AppState.view;
    }
    AppState.view = viewName;
    $('plazaView').hidden = viewName !== 'plaza';
    $('editorView').hidden = viewName !== 'editor';
    $('collageView').hidden = viewName !== 'collage';

    if (viewName === 'plaza') renderPlaza();
    else if (viewName === 'editor') { renderEditorAll(); resetZoom(); }
    else if (viewName === 'collage') CollageUI.renderAll();
  }

  // Core UX Improvement: Clicking ANY template opens Editor immediately (no forced file dialog!)
  function openTemplateInEditor(tplId) {
    const m = migrateTemplateId(tplId);
    AppState.activeTemplateId = m.id;
    if (m.patch && Object.keys(m.patch).length && !AppState.templatePrefs[m.id]) {
      AppState.templatePrefs[m.id] = { ...m.patch };
    }
    recordRecentTemplate(m.id);
    // Auto-select wide sample if user hasn't imported photos and template is wide
    const tpl = getActiveTemplate();
    if (!hasRealPhotos()) {
      AppState.sampleIdx = tpl.wide ? 1 : 0;
    }
    setView('editor');
  }

  // ==================== 1. UNIFIED TEMPLATE PLAZA ====================
  function renderPlaza() {
    // Photo banner when user already imported photos
    const hasPhotos = hasRealPhotos();
    $('plazaPhotoBanner').hidden = !hasPhotos;
    $('btnPlazaResume').hidden = !hasPhotos && !AppState.recent.length;
    if (hasPhotos) {
      $('plazaPhotoText').textContent = `已导入 ${AppState.queue.length} 张照片 · 点击下方任意模板直接进入实时编辑`;
    }

    $('btnPlazaFavOnly').classList.toggle('btn-soft', AppState.plazaFavOnly);
    $('btnPlazaFavOnly').textContent = AppState.plazaFavOnly ? `♥ 仅看收藏 (${AppState.favorites.length})` : `♡ 仅看收藏 (${AppState.favorites.length})`;
    $('btnPlazaViewMode').textContent = AppState.plazaView === 'grid' ? '▤ 切换货架' : '⊞ 网格总览';

    // Category Pills (counts reflect Scheme A visible templates!)
    const visibleCatalog = TEMPLATE_CATALOG.filter(t => SeasonEngine.isTemplateVisible(t));
    const catNav = $('plazaCats');
    catNav.replaceChildren();
    CATEGORIES.forEach(cat => {
      const cnt = cat.id === 'all' ? visibleCatalog.length
        : cat.id === 'new' ? visibleCatalog.filter(t => t.isNew).length
        : cat.id === 'rec' ? visibleCatalog.filter(t => t.hot).length
        : visibleCatalog.filter(t => t.cat === cat.id).length;
      const b = mk(catNav, 'button', `cat-pill ${AppState.plazaCat === cat.id ? 'active' : ''}`);
      b.textContent = cat.label + ' ';
      mk(b, 'small', '', String(cnt));
      b.onclick = () => { AppState.plazaCat = cat.id; renderPlaza(); };
    });

    // Render Sections
    ensureThumbObserver();
    const body = $('plazaBody');
    body.replaceChildren();

    const activeSeasons = SeasonEngine.getActiveSeasons();
    const nextSeason = SeasonEngine.getNextUpcomingSeason();

    // Seasonal Banner (when active festivals are unlocked OR when browsing Holiday / New Arrivals category)
    if ((activeSeasons.length && (AppState.plazaCat === 'all' || AppState.plazaCat === 'xmas' || AppState.plazaCat === 'new') && !AppState.plazaSearch.trim() && !AppState.plazaFavOnly) || AppState.plazaCat === 'xmas' || AppState.plazaCat === 'new') {
      const banner = mk(body, 'div', 'p-card film-highlight');
      banner.style.marginBottom = '18px';
      const brow = mk(banner, 'div', 'f-row');
      brow.style.justifyContent = 'space-between';
      brow.style.flexWrap = 'wrap';
      const bInfo = mk(brow, 'div', 'f-col');
      bInfo.style.gap = '2px';
      if (activeSeasons.length) {
        const names = activeSeasons.map(r => `${r.season.icon} ${r.season.name}（剩 ${r.daysUntilEnd} 天）`).join('  ·  ');
        mk(bInfo, 'strong', '', `当季节日限定已解锁：${names}`);
        const sub = mk(bInfo, 'small', '', '节日前 15 天自动解锁、节后 15 天自动收纳；点击卡片右上角 ♥ 收藏即可永久保留使用。');
        sub.style.color = 'var(--text-2)';
      } else {
        mk(bInfo, 'strong', '', nextSeason ? `当前非节日窗口期 · 下一期：${nextSeason.season.icon} ${nextSeason.season.name}` : '节日限定归档');
        const sub = mk(bInfo, 'small', '', nextSeason ? `将于 ${SeasonEngine.formatDateYMD(nextSeason.unlock)} 自动解锁（还有 ${nextSeason.waitDays} 天），已收藏的节日框永久可用。` : '已收藏的节日框永久可用。');
        sub.style.color = 'var(--text-2)';
      }
      const toggleArchive = mk(brow, 'button', `btn btn-sm ${AppState.ui.showAllHolidays ? 'btn-soft' : ''}`, AppState.ui.showAllHolidays ? '✓ 正在显示全部 12 大节日归档' : '查看全部往期节日归档');
      toggleArchive.onclick = () => {
        AppState.ui.showAllHolidays = !AppState.ui.showAllHolidays;
        persistAll();
        renderPlaza();
      };
    }

    const q = AppState.plazaSearch.trim().toLowerCase();
    const filterFn = t => {
      if (!SeasonEngine.isTemplateVisible(t)) return false;
      if (AppState.plazaFavOnly && !AppState.favorites.includes(t.id)) return false;
      if (!q) return true;
      return (t.name + ' ' + t.desc + ' ' + t.tags + ' ' + t.id).toLowerCase().includes(q);
    };

    function addSection(title, list) {
      if (!list.length) return;
      const sec = mk(body, 'section', 'plaza-section');
      const head = mk(sec, 'div', 'plaza-sec-head');
      const titleWrap = mk(head, 'div', 'plaza-sec-title', title);
      mk(titleWrap, 'span', 'plaza-sec-count', `${list.length} 款`);

      const isShelf = AppState.plazaView === 'shelf' && !q && !AppState.plazaFavOnly && AppState.plazaCat === 'all';
      const container = mk(sec, 'div', isShelf ? 'tpl-shelf' : 'tpl-grid');

      if (isShelf) {
        const nav = mk(head, 'div', 'shelf-nav hide-sm');
        const prev = mk(nav, 'button', 'btn btn-sm btn-icon', '‹');
        const next = mk(nav, 'button', 'btn btn-sm btn-icon', '›');
        prev.onclick = () => container.scrollBy({ left: -container.clientWidth * 0.78, behavior: 'smooth' });
        next.onclick = () => container.scrollBy({ left: container.clientWidth * 0.78, behavior: 'smooth' });
      }

      list.forEach(t => {
        const card = mk(container, 'div', `tpl-card ${AppState.activeTemplateId === t.id ? 'current' : ''}`);
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.dataset.id = t.id;
        card.onclick = () => openTemplateInEditor(t.id);
        card.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTemplateInEditor(t.id); } };

        const tw = mk(card, 'div', 'tpl-thumb-wrap');
        if (t.isNew) {
          mk(tw, 'span', 'tpl-card-badge', 'NEW');
        }
        const im = mk(tw, 'img');
        im.alt = t.name;
        im.dataset.tpl = t.id;
        if (thumbCache.has(t.id)) im.src = thumbCache.get(t.id);
        else thumbObserver.observe(im);

        const isFav = AppState.favorites.includes(t.id);
        const favBtn = mk(tw, 'button', `tpl-card-fav ${isFav ? 'on' : ''}`, isFav ? '♥' : '♡');
        favBtn.title = isFav ? '取消收藏' : '加入收藏';
        favBtn.onclick = e => {
          e.stopPropagation();
          const nowFav = toggleFavoriteTemplate(t.id);
          favBtn.classList.toggle('on', nowFav);
          favBtn.textContent = nowFav ? '♥' : '♡';
          $('btnPlazaFavOnly').textContent = AppState.plazaFavOnly ? `♥ 仅看收藏 (${AppState.favorites.length})` : `♡ 仅看收藏 (${AppState.favorites.length})`;
          if (AppState.plazaFavOnly && !nowFav) renderPlaza();
        };

        const meta = mk(card, 'div', 'tpl-meta');
        mk(meta, 'div', 'tpl-name', t.name);
        mk(meta, 'div', 'tpl-desc', t.desc);
      });
    }

    if (AppState.plazaCat === 'all' && !q && !AppState.plazaFavOnly) {
      const recList = AppState.recent.map(id => TEMPLATE_MAP.get(id)).filter(Boolean);
      if (recList.length) addSection('最近使用', recList);
      // Feature currently unlocked seasonal holiday frames right near the top!
      if (activeSeasons.length) {
        const activeIds = new Set(activeSeasons.map(r => r.season.id));
        const liveSeasonal = visibleCatalog.filter(t => t.season && activeIds.has(t.season));
        if (liveSeasonal.length) addSection(`✨ 当季节日限定（${activeSeasons.map(r => r.season.name).join(' / ')}）`, liveSeasonal);
      }
      addSection('上新', visibleCatalog.filter(t => t.isNew));
      addSection('推荐', visibleCatalog.filter(t => t.hot));
      CATEGORIES.filter(c => c.id !== 'all' && c.id !== 'new' && c.id !== 'rec').forEach(c => {
        if (c.id === 'xmas') {
          // Group Holiday frames cleanly by festival when archive is enabled or multiple festivals visible
          for (const s of SeasonEngine.SEASONS) {
            const slist = visibleCatalog.filter(t => t.season === s.id);
            if (slist.length) addSection(`${s.icon} ${s.name}限定`, slist);
          }
        } else {
          addSection(c.label, visibleCatalog.filter(t => t.cat === c.id));
        }
      });
    } else if (AppState.plazaCat === 'new') {
      addSection('上新', visibleCatalog.filter(t => t.isNew && filterFn(t)));
    } else if (AppState.plazaCat === 'rec') {
      addSection('推荐', visibleCatalog.filter(t => t.hot && filterFn(t)));
    } else if (AppState.plazaCat === 'xmas') {
      for (const s of SeasonEngine.SEASONS) {
        const slist = TEMPLATE_CATALOG.filter(t => t.season === s.id && filterFn(t));
        if (slist.length) addSection(`${s.icon} ${s.name}限定`, slist);
      }
    } else if (AppState.plazaCat === 'all') {
      addSection(q ? `搜索「${q}」` : '我的收藏模板', TEMPLATE_CATALOG.filter(filterFn));
    } else {
      const catObj = CATEGORIES.find(c => c.id === AppState.plazaCat);
      addSection(catObj?.label || '模板', TEMPLATE_CATALOG.filter(t => t.cat === AppState.plazaCat && filterFn(t)));
    }

    if (!body.children.length) {
      const empty = mk(body, 'div', 'p-card');
      empty.style.alignItems = 'center'; empty.style.padding = '36px';
      mk(empty, 'strong', '', AppState.plazaFavOnly ? '暂无收藏模板，点击卡片右上角 ♡ 即可收藏' : '没有找到匹配的模板，换个关键词试试');
    }
  }

  // ==================== 2. LIVE PREVIEW & CANVAS ZOOM/PAN/DRAG ====================
  let zoomLevel = 1, panX = 0, panY = 0;
  let activeGuides = null;
  let previewScheduled = false;

  function applyCanvasTransform() {
    const cv = $('previewCanvas');
    if (!cv) return;
    const maxX = Math.max(0, cv.offsetWidth * (zoomLevel - 1) / 2);
    const maxY = Math.max(0, cv.offsetHeight * (zoomLevel - 1) / 2);
    panX = Math.max(-maxX, Math.min(maxX, panX));
    panY = Math.max(-maxY, Math.min(maxY, panY));
    cv.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
    if (AppState.editorTab === 'watermark' && AppState.layers.length) {
      cv.style.cursor = 'move';
    } else if (AppState.activeTemplateId === 'vision0' && AppState.maskBrush) {
      cv.style.cursor = 'crosshair';
    } else {
      cv.style.cursor = zoomLevel > 1 ? 'grab' : 'zoom-in';
    }
    $('btnZoomReset').textContent = Math.round(zoomLevel * 100) + '%';
  }

  function setZoom(next, clientX = null, clientY = null) {
    const cv = $('previewCanvas');
    const clamped = Math.max(1, Math.min(8, next));
    if (clientX !== null && cv) {
      const r = cv.getBoundingClientRect();
      const ux = clientX - r.left - r.width / 2;
      const uy = clientY - r.top - r.height / 2;
      panX += ux * (1 - clamped / zoomLevel);
      panY += uy * (1 - clamped / zoomLevel);
    } else if (clamped === 1) {
      panX = 0; panY = 0;
    }
    zoomLevel = clamped;
    applyCanvasTransform();
  }

  function resetZoom() {
    zoomLevel = 1; panX = 0; panY = 0;
    applyCanvasTransform();
  }

  function renderPreviewNow() {
    previewScheduled = false;
    if (AppState.view !== 'editor') return;
    const cv = $('previewCanvas');
    const photo = getCurrentPhotoItem();
    const isFull = $('canvasStage').classList.contains('fullscreen');
    const maxEdge = isFull ? 2800 : 1600;
    const interactive = AppState.editorTab === 'watermark'
      ? { selectedIdx: AppState.selectedLayerIdx, guides: activeGuides }
      : null;

    const ok = Pipeline.renderPhoto(cv, photo, { maxEdge, interactive });
    if (ok) {
      const meta = resolveEffectiveMeta(photo, getTemplateParams());
      const filmTag = meta.film ? ` · ${meta.film}` : '';
      const camTag = [meta.brand === 'CUSTOM' ? '' : meta.brand, meta.model].filter(Boolean).join(' ');
      $('stageInfoPill').textContent = `${photo.fileName} · ${cv.width}×${cv.height}${camTag ? ' · ' + camTag : ''}${filmTag}`;
    }
    applyCanvasTransform();
  }

  function schedulePreview() {
    if (previewScheduled) return;
    previewScheduled = true;
    requestAnimationFrame(renderPreviewNow);
  }

  function syncTopHeader() {
    const tpl = getActiveTemplate();
    $('editorTplName').textContent = tpl.name;
    const isFav = AppState.favorites.includes(tpl.id);
    $('btnEditorFav').classList.toggle('on', isFav);
    $('btnEditorFav').textContent = isFav ? '♥' : '♡';
    $('btnUndo').disabled = !AppState.history.past.length;
    $('btnRedo').disabled = !AppState.history.future.length;
    $('sampleBar').hidden = hasRealPhotos();
    document.querySelectorAll('#sampleOrientationGroup .stage-chip').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.sample) === AppState.sampleIdx);
    });
  }

  // Bottom Series Strip & Photo Queue Strip
  function renderDocks() {
    // Photo Queue Strip
    const hasPhotos = hasRealPhotos();
    $('queueDockRow').hidden = !hasPhotos;
    if (hasPhotos) {
      $('queueLabel').textContent = `队列 ${AppState.queue.length}`;
      const strip = $('queueStrip');
      strip.replaceChildren();
      let dragIdx = -1;
      AppState.queue.forEach((item, i) => {
        const el = mk(strip, 'div', `q-thumb ${AppState.activeIdx === i ? 'active' : ''}`);
        el.draggable = true;
        el.title = `${item.fileName}（点击切换，拖动排序）`;
        const im = mk(el, 'img'); im.src = item.thumbUrl;
        mk(el, 'span', `q-dot ${item.detectedCount > 0 ? 'ok' : 'warn'}`);
        const rm = mk(el, 'button', 'q-rm', '×');
        rm.onclick = e => {
          e.stopPropagation();
          URL.revokeObjectURL(item.thumbUrl);
          AppState.queue.splice(i, 1);
          if (!AppState.queue.length) AppState.activeIdx = -1;
          else AppState.activeIdx = Math.min(AppState.activeIdx, AppState.queue.length - 1);
          renderEditorAll();
        };
        el.onclick = () => { AppState.activeIdx = i; renderEditorAll(); resetZoom(); };
        el.ondragstart = () => { dragIdx = i; };
        el.ondragover = e => e.preventDefault();
        el.ondrop = e => {
          e.preventDefault();
          if (dragIdx >= 0 && dragIdx !== i) {
            const [moved] = AppState.queue.splice(dragIdx, 1);
            AppState.queue.splice(i, 0, moved);
            AppState.activeIdx = i;
            renderEditorAll();
          }
          dragIdx = -1;
        };
      });
    }

    // Sibling Series Quick-Switch Strip
    const tpl = getActiveTemplate();
    const catObj = CATEGORIES.find(c => c.id === tpl.cat);
    $('seriesLabel').textContent = catObj?.short || '同系列';
    const seriesStrip = $('seriesStrip');
    seriesStrip.replaceChildren();
    const siblings = TEMPLATE_CATALOG.filter(t => t.cat === tpl.cat && (t.id === tpl.id || SeasonEngine.isTemplateVisible(t)));
    siblings.forEach(s => {
      const btn = mk(seriesStrip, 'button', `mini-tpl ${s.id === tpl.id ? 'active' : ''}`);
      if (thumbCache.has(s.id)) {
        const im = mk(btn, 'img'); im.src = thumbCache.get(s.id); im.alt = '';
      }
      mk(btn, 'span', '', s.name);
      btn.onclick = () => {
        pushHistory(true);
        AppState.activeTemplateId = s.id;
        recordRecentTemplate(s.id);
        renderEditorAll();
      };
    });
  }

  // ==================== 3. DYNAMIC RIGHT INSPECTOR ====================
  function renderInspector() {
    document.querySelectorAll('#inspTabs .insp-tab').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === AppState.editorTab);
    });
    const body = $('inspBody');
    body.replaceChildren();

    if (AppState.editorTab === 'template') renderTemplateTab(body);
    else if (AppState.editorTab === 'gear') renderGearTab(body);
    else if (AppState.editorTab === 'tools') renderToolsTab(body);
    else if (AppState.editorTab === 'watermark') {
      WatermarkUI.renderPanel(body, (previewOnly) => {
        if (previewOnly) schedulePreview();
        else { renderInspector(); schedulePreview(); syncTopHeader(); }
      });
    }
    else if (AppState.editorTab === 'presets') renderPresetsTab(body);
  }

  // TAB 1: Per-Template Dynamic Parameters (ZERO fake/ineffective options!)
  function renderTemplateTab(body) {
    const tpl = getActiveTemplate();
    const params = getTemplateParams(tpl.id);
    const defs = getTemplateDefaults(tpl);

    // Quick Template Info & Actions Card
    const topCard = mk(body, 'div', 'p-card');
    const head = mk(topCard, 'div', 'p-card-head');
    mk(head, 'span', 'p-card-title', tpl.name);
    const resetBtn = mk(head, 'button', 'p-link', '↺ 重置本模板');
    resetBtn.onclick = () => { resetTemplateAll(tpl.id); renderEditorAll(); showToast('已恢复该模板默认参数'); };
    const desc = mk(topCard, 'div', '', tpl.desc);
    desc.style.cssText = 'font-size:11.5px;color:var(--text-3);';

    // Universal Film / Simulation Quick Bar right inside Template Tab (per user's request!)
    const filmQuick = mk(topCard, 'button', 'gear-card film-highlight');
    const fi = mk(filmQuick, 'div', 'gear-card-info');
    mk(fi, 'span', 'gear-card-k', AppState.gear.filmEnabled ? (AppState.gear.filmMode === 'sim' ? '数码胶片模拟（全局通用）' : '真实胶卷品牌（全局通用）') : '胶卷品牌 / 胶片模拟（全模板通用）');
    mk(fi, 'span', 'gear-card-v', AppState.gear.filmEnabled && AppState.gear.filmValue ? AppState.gear.filmValue : `未启用 · ${FILM_BRAND_GROUPS.size} 品牌胶卷与模拟任选`);
    mk(filmQuick, 'span', 'gear-card-arrow', '›');
    filmQuick.onclick = () => GearPicker.openFilmPicker(res => {
      pushHistory(true);
      AppState.gear.filmEnabled = res.enabled;
      AppState.gear.filmMode = res.mode;
      AppState.gear.filmValue = res.value;
      if (res.enabled) AppState.show.film = true;
      renderEditorAll();
    });

    // Group parameters by field.group
    const groups = new Map();
    for (const f of (tpl.params || [])) {
      if (f.showWhen && params[f.showWhen.key] !== f.showWhen.val) continue;
      const gName = f.group || '参数';
      if (!groups.has(gName)) groups.set(gName, []);
      groups.get(gName).push(f);
    }

    for (const [gName, fields] of groups.entries()) {
      const card = mk(body, 'div', 'p-card');
      const gh = mk(card, 'div', 'p-card-head');
      mk(gh, 'span', 'p-card-title', gName);
      const gRst = mk(gh, 'button', 'p-link', '↺ 复位本组');
      gRst.onclick = () => { resetTemplateGroup(gName, tpl.id); renderEditorAll(); };

      fields.forEach(f => {
        const val = params[f.key];
        const def = defs[f.key];

        if (f.type === 'seg') {
          const wrap = mk(card, 'div', 'f-col');
          mk(wrap, 'span', 'f-label', f.label);
          const seg = mk(wrap, 'div', 'seg');
          f.options.forEach(([ov, ol]) => {
            const b = mk(seg, 'button', String(val) === String(ov) ? 'active' : '', ol);
            b.onclick = () => {
              setTemplateParam(f.key, ov);
              renderInspector();
              schedulePreview();
              syncTopHeader();
            };
          });
        } else if (f.type === 'range') {
          const wrap = mk(card, 'div', 'slider-field');
          const sh = mk(wrap, 'div', 'slider-head');
          mk(sh, 'span', '', f.label);
          const vEl = mk(sh, 'span', 'slider-val', `${val}${f.unit || ''}`);
          const sr = mk(wrap, 'div', 'slider-row');
          const inp = mk(sr, 'input');
          inp.type = 'range'; inp.min = f.min; inp.max = f.max; inp.step = f.step || 1; inp.value = val;
          const rst = mk(sr, 'button', `reset-one ${Number(val) !== Number(def) ? 'dirty' : ''}`, '↺');
          rst.title = `重置${f.label}`;
          inp.oninput = () => {
            const n = Number(inp.value);
            setTemplateParam(f.key, n);
            vEl.textContent = `${n}${f.unit || ''}`;
            rst.classList.toggle('dirty', n !== Number(def));
            schedulePreview();
            syncTopHeader();
          };
          rst.onclick = () => {
            resetTemplateParam(f.key);
            renderInspector();
            schedulePreview();
            syncTopHeader();
          };
        } else if (f.type === 'toggle') {
          const row = mk(card, 'div', 'toggle-row');
          mk(row, 'span', '', f.label);
          const sw = mk(row, 'label', 'sw');
          const cb = mk(sw, 'input'); cb.type = 'checkbox'; cb.checked = !!val;
          mk(sw, 'span', 'sw-track');
          cb.onchange = () => {
            setTemplateParam(f.key, cb.checked);
            schedulePreview();
            syncTopHeader();
          };
        } else if (f.type === 'text') {
          const wrap = mk(card, 'div', 'f-col');
          mk(wrap, 'span', 'f-label', f.label);
          const inp = mk(wrap, 'input', 'input');
          inp.type = 'text'; inp.value = val || ''; inp.placeholder = f.placeholder || '';
          inp.oninput = () => { setTemplateParam(f.key, inp.value, tpl.id, false); schedulePreview(); };
          inp.onchange = () => { pushHistory(true); syncTopHeader(); };
        } else if (f.type === 'color') {
          const row = mk(card, 'div', 'f-row');
          mk(row, 'span', 'f-label', f.label);
          const col = mk(row, 'input', 'swatch-input'); col.type = 'color'; col.value = val || def;
          col.oninput = () => { setTemplateParam(f.key, col.value, tpl.id, false); schedulePreview(); };
          ['#ffffff', '#f6f2e9', '#eae6de', '#121316', '#1f2937'].forEach(hex => {
            const sw = mk(row, 'button', 'btn btn-sm btn-icon');
            sw.style.background = hex; sw.style.borderColor = 'var(--border-strong)';
            sw.onclick = () => { setTemplateParam(f.key, hex); col.value = hex; schedulePreview(); };
          });
        } else if (f.type === 'badge') {
          const photo = getCurrentPhotoItem();
          const meta = resolveEffectiveMeta(photo);
          const variants = getBrandVariants(meta.brand && meta.brand !== 'CUSTOM' ? meta.brand : 'LEICA');
          const wrap = mk(card, 'div', 'f-col');
          mk(wrap, 'span', 'f-label', `${f.label}（跟随当前机身品牌）`);
          const chips = mk(wrap, 'div', 'token-chips');
          const autoB = mk(chips, 'button', `token-chip ${(val || 'auto') === 'auto' ? 'btn-soft' : ''}`, '自动跟随');
          autoB.onclick = () => { setTemplateParam(f.key, 'auto'); renderInspector(); schedulePreview(); };
          variants.forEach(v => {
            const b = mk(chips, 'button', `token-chip ${val === v.id ? 'btn-soft' : ''}`, v.label);
            b.onclick = () => { setTemplateParam(f.key, v.id); renderInspector(); schedulePreview(); };
          });
        } else if (f.type === 'brush') {
          const wrap = mk(card, 'div', 'f-col');
          mk(wrap, 'span', 'f-label', f.label);
          const row = mk(wrap, 'div', 'f-row');
          const seg = mk(row, 'div', 'seg'); seg.style.flex = '1';
          [['', '停止'], ['keep', '保留主体'], ['erase', '擦除背景']].forEach(([bk, bl]) => {
            const b = mk(seg, 'button', AppState.maskBrush === bk ? 'active' : '', bl);
            b.onclick = () => { AppState.maskBrush = bk; renderInspector(); applyCanvasTransform(); };
          });
          const rst = mk(row, 'button', 'btn btn-sm', '重置抠图');
          rst.onclick = () => {
            const p = getCurrentPhotoItem();
            if (p?.img) LegacyEngine.clearMask(p.img);
            schedulePreview();
            showToast('已重置主体破框涂抹');
          };
        }
      });
    }

    // Copy / Paste / Batch Apply Bar
    const actRow = mk(body, 'div', 'f-row');
    const copyB = mk(actRow, 'button', 'btn btn-sm', '复制参数');
    copyB.style.flex = '1';
    copyB.onclick = () => {
      AppState.clipboardParams = { tplId: tpl.id, params: { ...params }, gear: { ...AppState.gear }, show: { ...AppState.show } };
      showToast('已复制当前模板参数');
      renderInspector();
    };
    const pasteB = mk(actRow, 'button', 'btn btn-sm', '粘贴参数');
    pasteB.style.flex = '1';
    pasteB.disabled = !AppState.clipboardParams;
    pasteB.onclick = () => {
      if (!AppState.clipboardParams) return;
      pushHistory(true);
      AppState.templatePrefs[tpl.id] = { ...(AppState.templatePrefs[tpl.id] || {}), ...AppState.clipboardParams.params };
      persistAll();
      renderEditorAll();
      showToast('已应用复制的参数');
    };
    const savePreB = mk(actRow, 'button', 'btn btn-sm btn-soft', '存为预设');
    savePreB.onclick = () => { AppState.editorTab = 'presets'; renderInspector(); };
  }

  // TAB 2: Decoupled Equipment, Universal Film Brand/Stock/Simulation & EXIF Metadata
  function renderGearTab(body) {
    const photo = getCurrentPhotoItem();
    const meta = resolveEffectiveMeta(photo, getTemplateParams());
    const exif = photo.exif || {};

    // EXIF Status Card
    const statusCard = mk(body, 'div', 'p-card');
    const sh = mk(statusCard, 'div', 'p-card-head');
    mk(sh, 'span', 'p-card-title', 'EXIF 自动识别状态');
    const pillCls = photo.isSample ? 'pill-muted' : photo.detectedCount > 0 ? 'pill-ok' : 'pill-warn';
    const pillTxt = photo.isSample ? '示例照片' : photo.detectedCount > 0 ? `已识别 ${photo.detectedCount} 项` : '未读取到 EXIF';
    mk(sh, 'span', `pill ${pillCls}`, pillTxt);

    if (AppState.queue.length > 1) {
      const bSeg = mk(statusCard, 'div', 'seg');
      [['per_photo', '逐张独立 EXIF'], ['unified', '本批次统一器材']].forEach(([k, l]) => {
        const b = mk(bSeg, 'button', AppState.gear.batchMode === k ? 'active' : '', l);
        b.onclick = () => { pushHistory(true); AppState.gear.batchMode = k; renderEditorAll(); };
      });
    }

    const restoreBtn = mk(statusCard, 'button', 'btn btn-sm', '↺ 恢复照片自动 EXIF 识别');
    restoreBtn.onclick = () => {
      pushHistory(true);
      AppState.gear.overrideCamera = false;
      AppState.gear.overrideLens = false;
      if (hasRealPhotos()) AppState.queue[AppState.activeIdx].manual = {};
      renderEditorAll();
      showToast('已恢复自动 EXIF 识别');
    };

    // Equipment Selectors (Camera / Lens / Universal Film Brand & Simulation)
    const gearCard = mk(body, 'div', 'p-card');
    mk(mk(gearCard, 'div', 'p-card-head'), 'span', 'p-card-title', '相机 · 镜头 · 胶片（与边框完全解耦）');

    // Camera trigger
    const camStr = [meta.brand === 'CUSTOM' ? '' : meta.brand, meta.model].filter(Boolean).join(' ');
    const camBtn = mk(gearCard, 'button', 'gear-card');
    const ci = mk(camBtn, 'div', 'gear-card-info');
    mk(ci, 'span', 'gear-card-k', AppState.gear.overrideCamera ? '相机机身（手动指定）' : '相机机身（自动 EXIF）');
    mk(ci, 'span', 'gear-card-v', camStr || '未读取到 · 点击选择相机');
    mk(camBtn, 'span', 'gear-card-arrow', '›');
    camBtn.onclick = () => GearPicker.openCameraPicker(picked => {
      pushHistory(true);
      if (!picked) {
        AppState.gear.overrideCamera = false;
        if (hasRealPhotos()) { delete AppState.queue[AppState.activeIdx].manual.brand; delete AppState.queue[AppState.activeIdx].manual.model; }
      } else {
        if (hasRealPhotos() && AppState.gear.batchMode === 'per_photo') {
          AppState.queue[AppState.activeIdx].manual.brand = picked.brand;
          AppState.queue[AppState.activeIdx].manual.model = picked.model;
          AppState.queue[AppState.activeIdx].manual.useGlobalCamera = false;
        } else {
          AppState.gear.overrideCamera = true;
          AppState.gear.brand = picked.brand;
          AppState.gear.model = picked.model;
        }
      }
      renderEditorAll();
    });

    // Lens trigger
    const lensBtn = mk(gearCard, 'button', 'gear-card');
    const li = mk(lensBtn, 'div', 'gear-card-info');
    mk(li, 'span', 'gear-card-k', `镜头型号（${LENS_BY_BRAND.size} 品牌 · ${glass405.length.toLocaleString()} 款）`);
    mk(li, 'span', 'gear-card-v', meta.lens || '未读取到 · 点击选择镜头');
    mk(lensBtn, 'span', 'gear-card-arrow', '›');
    lensBtn.onclick = () => GearPicker.openLensPicker(meta.brand, meta.model, picked => {
      pushHistory(true);
      if (picked === null) {
        AppState.gear.overrideLens = false;
        if (hasRealPhotos()) delete AppState.queue[AppState.activeIdx].manual.lens;
      } else if (hasRealPhotos() && AppState.gear.batchMode === 'per_photo') {
        AppState.queue[AppState.activeIdx].manual.lens = picked;
      } else {
        AppState.gear.overrideLens = true;
        AppState.gear.lens = picked;
      }
      renderEditorAll();
    });

    // Universal Film Stock / Digital Simulation trigger (highlighted!)
    const filmBtn = mk(gearCard, 'button', 'gear-card film-highlight');
    const fli = mk(filmBtn, 'div', 'gear-card-info');
    mk(fli, 'span', 'gear-card-k', AppState.gear.filmEnabled
      ? (AppState.gear.filmMode === 'sim' ? '数码胶片模拟（所有模板生效）' : '真实胶卷型号（所有模板生效）')
      : `胶卷品牌 / 胶片模拟（${FILM_BRAND_GROUPS.size} 品牌 · ${rolls.length} 款）`);
    mk(fli, 'span', 'gear-card-v', meta.film || '未选择 · 点击在任意模板中添加胶卷标注');
    mk(filmBtn, 'span', 'gear-card-arrow', '›');
    filmBtn.onclick = () => GearPicker.openFilmPicker(res => {
      pushHistory(true);
      AppState.gear.filmEnabled = res.enabled;
      AppState.gear.filmMode = res.mode;
      AppState.gear.filmValue = res.value;
      if (res.enabled) AppState.show.film = true;
      renderEditorAll();
    });

    // Manual EXIF & Text Fields Card
    const formCard = mk(body, 'div', 'p-card');
    mk(mk(formCard, 'div', 'p-card-head'), 'span', 'p-card-title', '拍摄参数与落款（手动修改实时生效）');

    const writeField = (key, val, isExposure = false) => {
      const formatted = isExposure ? formatExposureInput(key, val) : val;
      if (hasRealPhotos()) {
        AppState.queue[AppState.activeIdx].manual[key] = formatted;
      } else {
        if (['signature', 'title', 'subtitle', 'place', 'coords'].includes(key)) {
          AppState.gear[key] = formatted;
        } else {
          SAMPLES[AppState.sampleIdx].exif[key] = formatted;
        }
      }
      schedulePreview();
    };

    const g2 = mk(formCard, 'div', 'f-grid-2');
    [
      ['focal', '焦距', meta.focal, exif.focal ? `EXIF: ${exif.focal}` : '未读取到，如 50mm', true],
      ['aperture', '光圈', meta.aperture, exif.aperture ? `EXIF: ${exif.aperture}` : '未读取到，如 F1.8', true],
      ['shutter', '快门', meta.shutter, exif.shutter ? `EXIF: ${exif.shutter}` : '未读取到，如 1/500s', true],
      ['iso', 'ISO', meta.iso, exif.iso ? `EXIF: ${exif.iso}` : '未读取到，如 ISO100', true]
    ].forEach(([k, lbl, v, ph, isExp]) => {
      const col = mk(g2, 'div', 'f-col');
      mk(col, 'span', 'f-label', lbl);
      const inp = mk(col, 'input', 'input');
      inp.value = v; inp.placeholder = ph;
      inp.oninput = () => writeField(k, inp.value, false);
      inp.onchange = () => { writeField(k, inp.value, isExp); inp.value = formatExposureInput(k, inp.value); pushHistory(true); };
    });

    [
      ['date', '拍摄日期', meta.date, '未读取到，如 2026.12.22'],
      ['signature', '摄影师署名', meta.signature, '留空不显示署名'],
      ['place', '拍摄地点', meta.place, '如 Tokyo, Japan'],
      ['title', '自定义标题 / 备注', meta.title, '可用于展签、拍立得、电影字幕']
    ].forEach(([k, lbl, v, ph]) => {
      const col = mk(formCard, 'div', 'f-col');
      mk(col, 'span', 'f-label', lbl);
      const inp = mk(col, 'input', 'input');
      inp.value = v; inp.placeholder = ph;
      inp.oninput = () => {
        if (['signature', 'place', 'title'].includes(k)) AppState.gear[k] = inp.value;
        if (hasRealPhotos()) AppState.queue[AppState.activeIdx].manual[k] = inp.value;
        else if (k === 'date') SAMPLES[AppState.sampleIdx].exif.date = inp.value;
        schedulePreview();
      };
    });

    // Independent Field Visibility Toggles
    const visCard = mk(body, 'div', 'p-card');
    mk(mk(visCard, 'div', 'p-card-head'), 'span', 'p-card-title', '各项独立显示 / 隐藏');
    [
      ['hideAllText', '隐藏边框内全部文字（纯框模式）'],
      ['camera', '显示相机品牌与型号'],
      ['lens', '显示镜头型号'],
      ['film', '显示胶卷品牌 / 胶片模拟'],
      ['params', '显示焦距 / 光圈 / 快门 / ISO'],
      ['date', '显示拍摄日期'],
      ['signature', '显示摄影师署名']
    ].forEach(([k, lbl]) => {
      const row = mk(visCard, 'div', 'toggle-row');
      mk(row, 'span', '', lbl);
      const sw = mk(row, 'label', 'sw');
      const cb = mk(sw, 'input'); cb.type = 'checkbox'; cb.checked = !!AppState.show[k];
      mk(sw, 'span', 'sw-track');
      cb.onchange = () => { pushHistory(true); AppState.show[k] = cb.checked; schedulePreview(); syncTopHeader(); };
    });
  }

  // TAB 3: Crop, Straighten, Mat, Spread, Output Ratio, Calendar
  function renderToolsTab(body) {
    const photo = getCurrentPhotoItem();
    const crop = photo.crop;
    const tools = AppState.tools;

    const addSlider = (parent, label, val, min, max, def, unit, onSet) => {
      const wrap = mk(parent, 'div', 'slider-field');
      const sh = mk(wrap, 'div', 'slider-head');
      mk(sh, 'span', '', label);
      const vEl = mk(sh, 'span', 'slider-val', `${val}${unit}`);
      const sr = mk(wrap, 'div', 'slider-row');
      const inp = mk(sr, 'input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.value = val;
      const rst = mk(sr, 'button', `reset-one ${Number(val) !== Number(def) ? 'dirty' : ''}`, '↺');
      inp.oninput = () => { const n = Number(inp.value); vEl.textContent = `${n}${unit}`; rst.classList.toggle('dirty', n !== def); onSet(n); schedulePreview(); };
      rst.onclick = () => { pushHistory(true); onSet(def); renderInspector(); schedulePreview(); };
    };

    // 1. Crop & Straighten
    const dCrop = mk(body, 'details', 'acc'); dCrop.open = true;
    mk(dCrop, 'summary', '', '裁切、旋转与调直（当前照片）');
    const cBody = mk(dCrop, 'div', 'acc-body');
    const rotRow = mk(cBody, 'div', 'f-row');
    [
      ['↶ 90°', () => { crop.angle = (crop.angle - 90 + 360) % 360; }],
      ['↷ 90°', () => { crop.angle = (crop.angle + 90) % 360; }],
      ['水平翻转', () => { crop.flipX = !crop.flipX; }],
      ['垂直翻转', () => { crop.flipY = !crop.flipY; }]
    ].forEach(([l, fn]) => {
      const b = mk(rotRow, 'button', 'btn btn-sm', l); b.style.flex = '1';
      b.onclick = () => { pushHistory(true); fn(); schedulePreview(); syncTopHeader(); };
    });

    const crRow = mk(cBody, 'div', 'f-row');
    const crSel = mk(crRow, 'select', 'select');
    [['', '自由裁切比例'], ['3:2', '3:2 经典'], ['4:3', '4:3 中画幅'], ['4:5', '4:5 竖幅'], ['3:4', '3:4 小红书'], ['1:1', '1:1 方形'], ['16:9', '16:9 宽屏'], ['65:24', '65:24 XPan']].forEach(([v, l]) => crSel.add(new Option(l, v)));
    crSel.value = crop.ratio || '';
    crSel.onchange = () => { pushHistory(true); crop.ratio = crSel.value; schedulePreview(); };
    const crRst = mk(crRow, 'button', 'btn btn-sm', '还原裁切');
    crRst.onclick = () => { pushHistory(true); Object.assign(crop, blankCrop()); renderInspector(); schedulePreview(); };

    addSlider(cBody, '地平线调直', crop.tilt, -25, 25, 0, '°', v => crop.tilt = v);
    addSlider(cBody, '裁切宽度', crop.wide, 25, 100, 100, '%', v => crop.wide = v);
    addSlider(cBody, '裁切高度', crop.tall, 25, 100, 100, '%', v => crop.tall = v);
    addSlider(cBody, '水平偏移', crop.cx, 0, 100, 50, '%', v => crop.cx = v);
    addSlider(cBody, '垂直偏移', crop.cy, 0, 100, 50, '%', v => crop.cy = v);

    // 2. Output Ratio & Mat / Spread
    const dMat = mk(body, 'details', 'acc');
    mk(dMat, 'summary', '', '装裱外框 · 对页、留白与画布比例');
    const mBody = mk(dMat, 'div', 'acc-body');

    const ratioCol = mk(mBody, 'div', 'f-col');
    mk(ratioCol, 'span', 'f-label', '输出成品画布比例');
    const rSel = mk(ratioCol, 'select', 'select');
    [['', '跟随模板原比例'], ['3:4', '3:4 小红书竖幅'], ['4:5', '4:5 IG 竖幅'], ['1:1', '1:1 朋友圈方图'], ['3:2', '3:2 横幅'], ['16:9', '16:9 宽屏'], ['custom', '自定义比例']].forEach(([v, l]) => rSel.add(new Option(l, v)));
    rSel.value = tools.outputRatio;
    rSel.onchange = () => { pushHistory(true); tools.outputRatio = rSel.value; renderInspector(); schedulePreview(); };

    if (tools.outputRatio === 'custom') {
      const custRow = mk(mBody, 'div', 'f-row');
      const wIn = mk(custRow, 'input', 'input'); wIn.type = 'number'; wIn.min = 1; wIn.max = 100; wIn.value = tools.customW;
      mk(custRow, 'span', '', '×');
      const hIn = mk(custRow, 'input', 'input'); hIn.type = 'number'; hIn.min = 1; hIn.max = 100; hIn.value = tools.customH;
      wIn.onchange = hIn.onchange = () => { tools.customW = Number(wIn.value) || 4; tools.customH = Number(hIn.value) || 5; schedulePreview(); };
    }

    const spSeg = mk(mBody, 'div', 'seg');
    [['', '单页'], ['horizontal', '左右对页'], ['vertical', '上下对页']].forEach(([k, l]) => {
      const b = mk(spSeg, 'button', tools.spread === k ? 'active' : '', l);
      b.onclick = () => { pushHistory(true); tools.spread = k; renderInspector(); schedulePreview(); };
    });

    const matSw = mk(mBody, 'div', 'toggle-row');
    mk(matSw, 'span', '', '启用外层画廊装裱底纸');
    const sw = mk(matSw, 'label', 'sw');
    const cb = mk(sw, 'input'); cb.type = 'checkbox'; cb.checked = tools.mat.enabled;
    mk(sw, 'span', 'sw-track');
    cb.onchange = () => { pushHistory(true); tools.mat.enabled = cb.checked; if (cb.checked && !tools.mat.top) tools.mat.top = tools.mat.right = tools.mat.bottom = tools.mat.left = 6; renderInspector(); schedulePreview(); };

    if (tools.mat.enabled) {
      const bgRow = mk(mBody, 'div', 'f-row');
      const bgSel = mk(bgRow, 'select', 'select');
      [['flat', '纯色纸底'], ['fiber', '棉纸纤维'], ['cloth', '亚麻布纹'], ['photo', '自选背景图']].forEach(([v, l]) => bgSel.add(new Option(l, v)));
      bgSel.value = tools.mat.back;
      bgSel.onchange = () => { tools.mat.back = bgSel.value; renderInspector(); schedulePreview(); };
      const colIn = mk(bgRow, 'input', 'swatch-input'); colIn.type = 'color'; colIn.value = tools.mat.backColor;
      colIn.oninput = () => { tools.mat.backColor = colIn.value; schedulePreview(); };
      if (tools.mat.back === 'photo') {
        const pickBg = mk(bgRow, 'button', 'btn btn-sm', '选图');
        pickBg.onclick = () => $('fileBgInput').click();
      }

      const lkRow = mk(mBody, 'div', 'toggle-row');
      mk(lkRow, 'span', '', '四边留白联动');
      const lsw = mk(lkRow, 'label', 'sw');
      const lcb = mk(lsw, 'input'); lcb.type = 'checkbox'; lcb.checked = tools.mat.linked;
      mk(lsw, 'span', 'sw-track');
      lcb.onchange = () => { tools.mat.linked = lcb.checked; renderInspector(); };

      if (tools.mat.linked) {
        addSlider(mBody, '四边留白', tools.mat.top, 0, 28, 6, '%', v => { tools.mat.top = tools.mat.right = tools.mat.bottom = tools.mat.left = v; });
      } else {
        addSlider(mBody, '上留白', tools.mat.top, 0, 28, 6, '%', v => tools.mat.top = v);
        addSlider(mBody, '下留白', tools.mat.bottom, 0, 28, 6, '%', v => tools.mat.bottom = v);
        addSlider(mBody, '左留白', tools.mat.left, 0, 28, 6, '%', v => tools.mat.left = v);
        addSlider(mBody, '右留白', tools.mat.right, 0, 28, 6, '%', v => tools.mat.right = v);
      }
      addSlider(mBody, '外层投影深度', tools.mat.depth, 0, 100, 0, '%', v => tools.mat.depth = v);
    }

    // 3. Photography Calendar
    const dCal = mk(body, 'details', 'acc');
    mk(dCal, 'summary', '', '摄影日历 · 单月与全年历');
    const calBody = mk(dCal, 'div', 'acc-body');
    const calSeg = mk(calBody, 'div', 'seg');
    [['', '关闭日历'], ['month', '单月日历'], ['year', '全年日历']].forEach(([k, l]) => {
      const b = mk(calSeg, 'button', tools.calendar.mode === k ? 'active' : '', l);
      b.onclick = () => { pushHistory(true); tools.calendar.mode = k; renderInspector(); schedulePreview(); };
    });
    if (tools.calendar.mode) {
      const cr = mk(calBody, 'div', 'f-row');
      const mIn = mk(cr, 'input', 'input'); mIn.type = 'month'; mIn.value = tools.calendar.month;
      mIn.onchange = () => { tools.calendar.month = mIn.value; schedulePreview(); };
      const wSel = mk(cr, 'select', 'select');
      wSel.add(new Option('周一起', '1')); wSel.add(new Option('周日起', '0'));
      wSel.value = tools.calendar.weekStart;
      wSel.onchange = () => { tools.calendar.weekStart = wSel.value; schedulePreview(); };
      const cCol = mk(cr, 'input', 'swatch-input'); cCol.type = 'color'; cCol.value = tools.calendar.accent;
      cCol.oninput = () => { tools.calendar.accent = cCol.value; schedulePreview(); };
    }
  }

  // TAB 5: My Presets
  function renderPresetsTab(body) {
    const saveCard = mk(body, 'div', 'p-card');
    mk(mk(saveCard, 'div', 'p-card-head'), 'span', 'p-card-title', '保存当前配置为预设');
    const row = mk(saveCard, 'div', 'f-row');
    const nameIn = mk(row, 'input', 'input');
    nameIn.placeholder = `如 ${getActiveTemplate().name} · 我的常用`;
    nameIn.maxLength = 36;
    const saveBtn = mk(row, 'button', 'btn btn-accent', '保存');
    saveBtn.onclick = () => {
      const name = nameIn.value.trim() || `${getActiveTemplate().name} ${new Date().toLocaleDateString()}`;
      const preset = {
        id: 'pre_' + Date.now(),
        name,
        templateId: AppState.activeTemplateId,
        params: getTemplateParams(),
        gear: { ...AppState.gear },
        show: { ...AppState.show },
        layers: AppState.layers.map(l => ({ ...l }))
      };
      AppState.presets.unshift(preset);
      persistAll();
      showToast(`已保存预设「${name}」`);
      renderInspector();
    };

    const listCard = mk(body, 'div', 'p-card');
    mk(mk(listCard, 'div', 'p-card-head'), 'span', 'p-card-title', `我的预设库 (${AppState.presets.length})`);
    if (!AppState.presets.length) {
      mk(listCard, 'small', '', '保存后可一键复原模板样式、专属参数、胶卷/模拟设置及水印图层。').style.color = 'var(--text-3)';
      return;
    }
    AppState.presets.forEach((pre, idx) => {
      const rowEl = mk(listCard, 'div', 'layer-row');
      const tplName = TEMPLATE_MAP.get(pre.templateId)?.name || pre.templateId;
      const info = mk(rowEl, 'div', 'gear-card-info');
      mk(info, 'span', 'gear-card-v', pre.name);
      mk(info, 'span', 'gear-card-k', `${tplName}${pre.gear?.filmEnabled && pre.gear?.filmValue ? ' · ' + pre.gear.filmValue : ''}`);
      const appBtn = mk(rowEl, 'button', 'btn btn-sm btn-soft', '应用');
      appBtn.onclick = () => {
        pushHistory(true);
        const m = migrateTemplateId(pre.templateId);
        AppState.activeTemplateId = m.id;
        AppState.templatePrefs[m.id] = { ...(pre.params || {}), ...(m.patch || {}) };
        if (pre.gear) Object.assign(AppState.gear, pre.gear);
        if (pre.show) Object.assign(AppState.show, pre.show);
        if (pre.layers) AppState.layers = pre.layers.map(l => ({ ...l }));
        persistAll();
        renderEditorAll();
        showToast(`已应用预设「${pre.name}」`);
      };
      const delBtn = mk(rowEl, 'button', 'btn btn-sm btn-icon btn-ghost', '×');
      delBtn.onclick = () => {
        AppState.presets.splice(idx, 1);
        persistAll();
        renderInspector();
      };
    });
  }

  function renderEditorAll() {
    syncTopHeader();
    renderDocks();
    renderInspector();
    schedulePreview();
  }

  // ==================== 4. PHOTO & FOLDER IMPORT ====================
  async function importImageFiles(fileList, toCollage = false) {
    const files = Array.from(fileList || []).filter(f => f && (f.type.startsWith('image/') || /\.(jpe?g|png|webp|bmp|heic|avif)$/i.test(f.name)));
    if (!files.length) {
      showToast('未检测到支持的图片文件');
      return;
    }
    if (files.length > 3) showToast(`正在导入 ${files.length} 张照片…`);
    const added = [];
    for (let idx = 0; idx < files.length; idx++) {
      const f = files[idx];
      try {
        const thumbUrl = URL.createObjectURL(f);
        const img = await new Promise((res, rej) => {
          const im = new Image();
          im.onload = () => res(im);
          im.onerror = rej;
          im.src = thumbUrl;
        });
        const exif = await parsePhotoMetadata(f);
        added.push({
          isSample: false,
          fileName: f.name,
          thumbUrl,
          img,
          exif,
          manual: {},
          crop: blankCrop(),
          detectedCount: exif.detectedCount,
          metadataError: exif.metadataError
        });
      } catch {}
    }
    if (!added.length) {
      showToast('图片解码失败，请检查文件格式');
      return;
    }

    if (toCollage || AppState.view === 'collage') {
      CollageUI.addPhotosToCollage(added);
      showToast(`已添加 ${added.length} 张照片到拼图`);
      return;
    }

    const firstNewIdx = AppState.queue.length;
    AppState.queue.push(...added);
    AppState.activeIdx = firstNewIdx;
    showToast(`已导入 ${added.length} 张照片（队列共 ${AppState.queue.length} 张）`);
    if (AppState.view === 'plaza') renderPlaza();
    else { renderEditorAll(); resetZoom(); }
  }

  // Recursive drag-and-drop reader supporting single file, multi-file, folders, and mixed drops!
  // CRITICAL: Snapshot ALL entries & File objects SYNCHRONOUSLY before the first `await`,
  // because Chromium/Electron clears DataTransferItemList immediately after yielding!
  async function extractDroppedFiles(dataTransfer) {
    const rawFiles = Array.from(dataTransfer.files || []);
    const entries = Array.from(dataTransfer.items || [])
      .map(it => (typeof it.webkitGetAsEntry === 'function' ? it.webkitGetAsEntry() : null))
      .filter(Boolean);

    const out = [];
    async function walkEntry(entry) {
      if (entry.isFile) {
        const f = await new Promise(res => entry.file(res, () => res(null)));
        if (f) out.push(f);
      } else if (entry.isDirectory) {
        const reader = entry.createReader();
        while (true) {
          const batch = await new Promise(res => reader.readEntries(res, () => res([])));
          if (!batch.length) break;
          for (const child of batch) await walkEntry(child);
        }
      }
    }

    if (entries.length) {
      for (const ent of entries) await walkEntry(ent);
    }
    if (!out.length && rawFiles.length) return rawFiles;
    // If rawFiles had more direct files than entries resolved (edge case), include any missing ones
    if (rawFiles.length > out.length && entries.every(e => e.isFile)) {
      return rawFiles;
    }
    return out;
  }

  // ==================== 5. CANVAS INTERACTIONS (Zoom/Pan/Pinch/Watermark Drag/Mask Brush) ====================
  function bindCanvasInteractions() {
    const cv = $('previewCanvas');
    const stage = $('canvasStage');
    let pointers = new Map();
    let panDrag = null;
    let pinchStart = null;
    let layerDrag = null;
    let paintingMask = false;

    function canvasPctFromEvent(e) {
      const r = cv.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)),
        y: Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100))
      };
    }

    stage.addEventListener('wheel', e => {
      e.preventDefault();
      const factor = Math.exp(-Math.sign(e.deltaY) * 0.16);
      setZoom(zoomLevel * factor, e.clientX, e.clientY);
    }, { passive: false });

    cv.addEventListener('dblclick', e => {
      setZoom(zoomLevel > 1.05 ? 1 : 2.2, e.clientX, e.clientY);
    });

    cv.addEventListener('pointerdown', e => {
      cv.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 2) {
        const pts = Array.from(pointers.values());
        pinchStart = { dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), zoom: zoomLevel };
        panDrag = null; layerDrag = null;
        return;
      }

      // 1. Subject Pop-out Brush
      if (AppState.activeTemplateId === 'vision0' && AppState.maskBrush) {
        paintingMask = true;
        const pt = canvasPctFromEvent(e);
        const photo = getCurrentPhotoItem();
        if (photo?.img) {
          LegacyEngine.setMaskStroke(photo.img, { x: pt.x / 100, y: pt.y / 100, mode: AppState.maskBrush });
          schedulePreview();
        }
        return;
      }

      // 2. Direct Free Watermark Dragging (with magnetic snap guides!)
      if (AppState.editorTab === 'watermark' && AppState.layers.length && AppState.selectedLayerIdx >= 0) {
        const sel = AppState.layers[AppState.selectedLayerIdx];
        if (sel && !sel.locked && !sel.hidden) {
          const pct = canvasPctFromEvent(e);
          layerDrag = { layer: sel, dx: sel.x - pct.x, dy: sel.y - pct.y };
          pushHistory(true);
          return;
        }
      }

      // 3. Pan when zoomed in
      if (zoomLevel > 1) {
        panDrag = { sx: e.clientX - panX, sy: e.clientY - panY };
        cv.style.cursor = 'grabbing';
      }
    });

    cv.addEventListener('pointermove', e => {
      if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 2 && pinchStart) {
        const pts = Array.from(pointers.values());
        const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        setZoom(pinchStart.zoom * (d / Math.max(10, pinchStart.dist)));
        return;
      }

      if (paintingMask && AppState.activeTemplateId === 'vision0' && AppState.maskBrush) {
        const pt = canvasPctFromEvent(e);
        const photo = getCurrentPhotoItem();
        if (photo?.img) {
          LegacyEngine.setMaskStroke(photo.img, { x: pt.x / 100, y: pt.y / 100, mode: AppState.maskBrush });
          schedulePreview();
        }
        return;
      }

      if (layerDrag) {
        const pct = canvasPctFromEvent(e);
        let nx = Math.max(0, Math.min(100, pct.x + layerDrag.dx));
        let ny = Math.max(0, Math.min(100, pct.y + layerDrag.dy));
        // Magnetic snap to 50% center & 10%/90% safe margins
        let gv = null, gh = null;
        for (const snap of [10, 50, 90]) {
          if (Math.abs(nx - snap) < 1.8) { nx = snap; gv = snap; }
          if (Math.abs(ny - snap) < 1.8) { ny = snap; gh = snap; }
        }
        layerDrag.layer.x = Math.round(nx);
        layerDrag.layer.y = Math.round(ny);
        activeGuides = (gv !== null || gh !== null) ? { v: gv, h: gh } : null;
        schedulePreview();
        return;
      }

      if (panDrag) {
        panX = e.clientX - panDrag.sx;
        panY = e.clientY - panDrag.sy;
        applyCanvasTransform();
      }
    });

    const endPtr = e => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchStart = null;
      if (layerDrag) {
        layerDrag = null;
        activeGuides = null;
        renderInspector();
        schedulePreview();
      }
      if (panDrag) { panDrag = null; applyCanvasTransform(); }
      paintingMask = false;
    };
    cv.addEventListener('pointerup', endPtr);
    cv.addEventListener('pointercancel', endPtr);
  }

  // Mobile Draggable Preview Height Splitter
  function bindMobileSplitter(splitterId, workbenchId) {
    const sp = $(splitterId), wb = $(workbenchId);
    if (!sp || !wb) return;
    let dragging = false;
    sp.addEventListener('pointerdown', e => { dragging = true; sp.setPointerCapture(e.pointerId); });
    sp.addEventListener('pointermove', e => {
      if (!dragging) return;
      const r = wb.getBoundingClientRect();
      const pct = Math.max(24, Math.min(68, ((e.clientY - r.top) / r.height) * 100));
      wb.style.setProperty('--split-h', pct.toFixed(1) + '%');
    });
    sp.addEventListener('pointerup', () => { dragging = false; });
    sp.addEventListener('pointercancel', () => { dragging = false; });
  }

  // ==================== 6. EVENT BINDINGS & INIT ====================
  function bindEvents() {
    // Plaza buttons
    $('plazaSearch').oninput = e => { AppState.plazaSearch = e.target.value; renderPlaza(); };
    $('btnPlazaFavOnly').onclick = () => { AppState.plazaFavOnly = !AppState.plazaFavOnly; renderPlaza(); };
    $('btnPlazaViewMode').onclick = () => { AppState.plazaView = AppState.plazaView === 'grid' ? 'shelf' : 'grid'; persistAll(); renderPlaza(); };
    $('btnPlazaResume').onclick = () => setView('editor');
    $('btnPlazaGoEdit').onclick = () => setView('editor');
    $('btnPlazaClearPhotos').onclick = () => {
      AppState.queue.forEach(q => URL.revokeObjectURL(q.thumbUrl));
      AppState.queue = []; AppState.activeIdx = -1;
      renderPlaza(); showToast('已清空照片队列');
    };
    $('btnPlazaImport').onclick = () => $('filePhotoInput').click();
    $('btnPlazaFolder').onclick = () => $('fileFolderInput').click();
    $('btnPlazaCollage').onclick = () => setView('collage');
    $('btnPlazaSettings').onclick = () => ExportUI.openSettingsDialog(applyTheme);
    $('btnPlazaLegal').onclick = () => { $('legalContent').textContent = FXLEGAL; $('legalDialog').showModal(); };

    // Editor Topbar buttons
    $('btnBackPlaza').onclick = () => setView('plaza');
    $('btnEditorFav').onclick = () => {
      const nowFav = toggleFavoriteTemplate(AppState.activeTemplateId);
      syncTopHeader();
      showToast(nowFav ? '已加入我的收藏' : '已取消收藏');
    };
    $('btnUndo').onclick = () => { if (undoHistory()) { renderEditorAll(); showToast('已撤销'); } };
    $('btnRedo').onclick = () => { if (redoHistory()) { renderEditorAll(); showToast('已重做'); } };
    $('btnEditorImport').onclick = $('btnStageImportCTA').onclick = $('btnQueueAdd').onclick = () => $('filePhotoInput').click();
    $('btnEditorFolder').onclick = () => $('fileFolderInput').click();
    $('btnEditorCollage').onclick = () => setView('collage');
    $('btnEditorSettings').onclick = () => ExportUI.openSettingsDialog(applyTheme);
    $('btnOpenExport').onclick = () => ExportUI.openExportDialog(false);
    $('btnToggleInspector').onclick = () => {
      AppState.inspectorHidden = !AppState.inspectorHidden;
      $('workbench').classList.toggle('inspector-collapsed', AppState.inspectorHidden);
    };
    $('btnQueueClear').onclick = () => {
      AppState.queue.forEach(q => URL.revokeObjectURL(q.thumbUrl));
      AppState.queue = []; AppState.activeIdx = -1;
      renderEditorAll(); showToast('已清空队列，切换回示例预览');
    };

    // Sample photo orientation chips
    document.querySelectorAll('#sampleOrientationGroup .stage-chip').forEach(b => {
      b.onclick = () => {
        AppState.sampleIdx = Number(b.dataset.sample);
        syncTopHeader();
        schedulePreview();
      };
    });

    // Zoom & Fullscreen bar
    $('btnZoomOut').onclick = () => setZoom(zoomLevel / 1.3);
    $('btnZoomIn').onclick = () => setZoom(zoomLevel * 1.3);
    $('btnZoomReset').onclick = resetZoom;
    $('btnFullscreen').onclick = () => {
      const big = $('canvasStage').classList.toggle('fullscreen');
      $('btnFullscreen').textContent = big ? '✕' : '⛶';
      resetZoom();
      schedulePreview();
    };

    // Inspector Tabs
    document.querySelectorAll('#inspTabs .insp-tab').forEach(b => {
      b.onclick = () => {
        AppState.editorTab = b.dataset.tab;
        renderInspector();
        schedulePreview();
      };
    });

    // Collage buttons
    $('btnCollageBack').onclick = () => setView(prevViewBeforeCollage);
    $('btnCollageAdd').onclick = () => $('fileCollageInput').click();
    $('btnCollageExport').onclick = () => ExportUI.openExportDialog(true);

    // File Inputs
    $('filePhotoInput').onchange = e => { importImageFiles(e.target.files, false); e.target.value = ''; };
    $('fileFolderInput').onchange = e => { importImageFiles(e.target.files, false); e.target.value = ''; };
    $('fileCollageInput').onchange = e => { importImageFiles(e.target.files, true); e.target.value = ''; };
    $('fileMarkInput').onchange = e => {
      if (e.target.files.length) {
        WatermarkUI.importWatermarkFiles(Array.from(e.target.files), () => { renderInspector(); schedulePreview(); syncTopHeader(); });
      }
      e.target.value = '';
    };
    $('fileBgInput').onchange = async e => {
      const f = e.target.files[0]; e.target.value = '';
      if (!f) return;
      const url = URL.createObjectURL(f);
      const im = await Pipeline.loadImageCached(url).catch(() => null);
      if (im) {
        LegacyEngine.setBitmap(url, im);
        AppState.tools.mat.back = 'photo';
        AppState.tools.mat.backTextureKey = url;
        renderInspector(); schedulePreview();
      }
    };

    // Dialog close buttons & backdrop click-to-close
    [['gearDialog', 'gearDlgClose'], ['framePickDialog', 'framePickClose'], ['exportDialog', 'exportClose'], ['settingsDialog', 'settingsClose'], ['legalDialog', 'legalClose']].forEach(([dId, bId]) => {
      const d = $(dId);
      $(bId).onclick = () => d.close();
      d.addEventListener('click', e => { if (e.target === d) d.close(); });
    });

    // Drag & Drop files/folders anywhere on window
    let dragDepth = 0;
    window.addEventListener('dragenter', e => { e.preventDefault(); dragDepth++; $('dropOverlay').classList.add('show'); });
    window.addEventListener('dragover', e => e.preventDefault());
    window.addEventListener('dragleave', e => { e.preventDefault(); dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) $('dropOverlay').classList.remove('show'); });
    window.addEventListener('drop', async e => {
      e.preventDefault(); dragDepth = 0;
      $('dropOverlay').classList.remove('show');
      const files = await extractDroppedFiles(e.dataTransfer);
      if (files.length) importImageFiles(files, AppState.view === 'collage');
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', e => {
      const tag = document.activeElement?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (e.key === 'Escape') {
        if ($('canvasStage').classList.contains('fullscreen')) {
          $('btnFullscreen').click();
          return;
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'o') {
        e.preventDefault(); $('filePhotoInput').click(); return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (AppState.view === 'editor') ExportUI.openExportDialog(false);
        else if (AppState.view === 'collage') ExportUI.openExportDialog(true);
        return;
      }
      if (!typing && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) $('btnRedo').click();
        else $('btnUndo').click();
        return;
      }
      if (!typing && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault(); $('btnRedo').click(); return;
      }
      if (!typing && AppState.view === 'editor' && AppState.queue.length > 1) {
        if (e.key === 'ArrowLeft') { AppState.activeIdx = (AppState.activeIdx - 1 + AppState.queue.length) % AppState.queue.length; renderEditorAll(); }
        if (e.key === 'ArrowRight') { AppState.activeIdx = (AppState.activeIdx + 1) % AppState.queue.length; renderEditorAll(); }
      }
    });

    bindCanvasInteractions();
    bindMobileSplitter('mobileSplitter', 'workbench');
    bindMobileSplitter('collageSplitter', 'collageWorkbench');
  }

  async function init() {
    applyTheme();
    bindEvents();
    await WatermarkUI.refreshMarks();
    // Wait for primary sample decode so Plaza thumbnails render crisp immediately
    SAMPLES[0].img.decode().catch(() => {}).finally(() => {
      setView('plaza');
    });
    if (AppState.ui.autoUpdate && (window.desktop?.update || window.Gallery?.checkUpdate)) {
      setTimeout(() => ExportUI.requestUpdate('', false), 2200);
    }
  }

  // Expose minimal safe debug/test hook
  window.FrameEXIF = {
    version: APP_VERSION,
    state: AppState,
    catalog: TEMPLATE_CATALOG,
    openTemplate: openTemplateInEditor,
    setView,
    renderPlaza,
    renderPreview: renderPreviewNow,
    extractDroppedFiles
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
