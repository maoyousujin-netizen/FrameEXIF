// ============================================================================
// FrameEXIF Pro 5.0 - Free Watermark Layers & Local Persistent Library
// IndexedDB 'FrameMarks' (4.1.0 compatible) + Sanitized SVG + Direct Drag Snap
// ============================================================================

const WatermarkUI = (() => {
  let dbPromise = null;
  let cachedMarks = [];
  let manageMode = false;

  function openDB() {
    if (!dbPromise) {
      dbPromise = new Promise((resolve, reject) => {
        const req = indexedDB.open('FrameMarks', 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('images')) {
            db.createObjectStore('images', { keyPath: 'id', autoIncrement: true });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    return dbPromise;
  }

  async function dbOp(op, arg) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('images', op === 'getAll' ? 'readonly' : 'readwrite');
      const store = tx.objectStore('images');
      const req = op === 'getAll' ? store.getAll() : store[op](arg);
      tx.oncomplete = () => resolve(req.result);
      tx.onabort = () => reject(tx.error);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function refreshMarks() {
    try {
      const list = await dbOp('getAll');
      cachedMarks = (list || []).sort((a, b) => (b.fav ? 1 : 0) - (a.fav ? 1 : 0) || (b.id - a.id));
      for (const m of cachedMarks) Pipeline.loadImageCached(m.src).catch(() => {});
    } catch {
      cachedMarks = [];
    }
    return cachedMarks;
  }

  // Safely sanitize SVG (strip scripts, foreignObject, event handlers, external hrefs) before rasterizing to PNG
  async function rasterizeFileToPng(file) {
    let blobToDraw = file;
    if (file.type === 'image/svg+xml' || /\.svg$/i.test(file.name)) {
      const rawText = await file.text();
      const doc = new DOMParser().parseFromString(rawText, 'image/svg+xml');
      const svg = doc.documentElement;
      if (!svg || svg.nodeName.toLowerCase() !== 'svg') throw new Error('Invalid SVG');
      svg.querySelectorAll('script, foreignObject, iframe, object, embed').forEach(el => el.remove());
      svg.querySelectorAll('*').forEach(el => {
        for (const attr of Array.from(el.attributes)) {
          const n = attr.name.toLowerCase();
          if (n.startsWith('on') || ((n === 'href' || n === 'xlink:href') && !attr.value.startsWith('#'))) {
            el.removeAttribute(attr.name);
          }
        }
      });
      const cleanSvg = new XMLSerializer().serializeToString(svg);
      blobToDraw = new Blob([cleanSvg], { type: 'image/svg+xml;charset=utf-8' });
    }

    const url = URL.createObjectURL(blobToDraw);
    try {
      const img = await new Promise((res, rej) => {
        const im = new Image();
        im.onload = () => res(im);
        im.onerror = rej;
        im.src = url;
      });
      const w = img.naturalWidth || 800;
      const h = img.naturalHeight || 800;
      const k = Math.min(1, 2000 / Math.max(w, h));
      const c = Pipeline.makeCanvas(w * k, h * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL('image/png');
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function importWatermarkFiles(files, onChanged) {
    let added = 0, failed = 0, firstSrc = '';
    const existing = await refreshMarks();
    for (const f of files) {
      try {
        const src = await rasterizeFileToPng(f);
        await Pipeline.loadImageCached(src);
        if (!firstSrc) firstSrc = src;
        if (!existing.some(x => x.src === src)) {
          await dbOp('add', { src, name: f.name.replace(/\.[^.]+$/, ''), fav: false });
        }
        added++;
      } catch {
        failed++;
      }
    }
    await refreshMarks();
    if (firstSrc) {
      addLayer('image', firstSrc, onChanged);
    }
    showToast(failed ? `${added} 个水印已入库，${failed} 个解析失败` : `已保存 ${added} 个水印到本机，首张已添加为图层`);
    onChanged();
  }

  // New text layers strictly default to EMPTY string (no unwanted placeholder text baked onto photo!)
  function addLayer(kind, src = '', onChanged) {
    pushHistory(true);
    const layer = {
      id: Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      kind,
      text: kind === 'exif' ? '{camera}  ·  {params}' : '',
      src: kind === 'image' ? src : '',
      x: 50,
      y: kind === 'image' ? 85 : 88,
      size: kind === 'image' ? 20 : kind === 'line' ? 28 : 30,
      thickness: 3,
      rotate: 0,
      opacity: 90,
      color: '#ffffff',
      tint: 'none',
      font: 'sans',
      bold: false,
      shadow: true,
      blend: 'source-over',
      hidden: false,
      locked: false
    };
    AppState.layers.push(layer);
    AppState.selectedLayerIdx = AppState.layers.length - 1;
    if (onChanged) onChanged();
  }

  function renderPanel(container, onChanged) {
    container.replaceChildren();
    const mk = (p, t, c, txt) => { const n = document.createElement(t); if (c) n.className = c; if (txt !== undefined) n.textContent = txt; p.appendChild(n); return n; };

    // 1. Add Layer Card
    const addCard = mk(container, 'div', 'p-card');
    const head = mk(addCard, 'div', 'p-card-head');
    mk(head, 'span', 'p-card-title', '添加自由水印图层');
    const addRow = mk(addCard, 'div', 'f-grid-2');
    [
      ['text', '＋ 自由文字'],
      ['exif', '＋ 动态 EXIF'],
      ['line', '＋ 极简分割线'],
      ['image', '＋ 导入水印图']
    ].forEach(([k, lbl]) => {
      const b = mk(addRow, 'button', 'btn btn-sm', lbl);
      b.onclick = () => {
        if (k === 'image') document.getElementById('fileMarkInput').click();
        else addLayer(k, '', onChanged);
      };
    });

    // 2. Persistent Local Watermark Library
    const libCard = mk(container, 'div', 'p-card');
    const libHead = mk(libCard, 'div', 'p-card-head');
    mk(libHead, 'span', 'p-card-title', `本机水印素材库 (${cachedMarks.length})`);
    const libAct = mk(libHead, 'div', 'f-row');
    const btnImp = mk(libAct, 'button', 'p-link', '＋ 导入');
    btnImp.onclick = () => document.getElementById('fileMarkInput').click();
    if (cachedMarks.length) {
      const btnMgr = mk(libAct, 'button', 'p-link', manageMode ? '完成管理' : '管理');
      btnMgr.onclick = () => { manageMode = !manageMode; renderPanel(container, onChanged); };
    }

    if (!cachedMarks.length) {
      mk(libCard, 'small', '', '支持透明 PNG、JPG、WebP 与安全净化 SVG。导入后永久保存在本机，可一键复用。').style.color = 'var(--text-3)';
    } else {
      const shelf = mk(libCard, 'div', 'mark-shelf');
      cachedMarks.forEach(m => {
        const card = mk(shelf, 'div', 'mark-item');
        const im = mk(card, 'img');
        im.src = m.src; im.alt = m.name;
        mk(card, 'span', '', (m.fav ? '★ ' : '') + m.name);
        if (!manageMode) {
          card.title = '点击添加到画面';
          card.onclick = async () => {
            await Pipeline.loadImageCached(m.src);
            addLayer('image', m.src, onChanged);
          };
        } else {
          const ops = mk(card, 'div', 'f-row');
          ops.style.gap = '3px';
          const favB = mk(ops, 'button', 'btn btn-sm btn-icon', m.fav ? '★' : '☆');
          favB.style.height = '22px'; favB.style.width = '22px';
          favB.onclick = async e => { e.stopPropagation(); await dbOp('put', { ...m, fav: !m.fav }); await refreshMarks(); renderPanel(container, onChanged); };
          const renB = mk(ops, 'button', 'btn btn-sm btn-icon', '✎');
          renB.style.height = '22px'; renB.style.width = '22px';
          renB.onclick = async e => {
            e.stopPropagation();
            const nn = prompt('重命名水印：', m.name);
            if (nn && nn.trim()) { await dbOp('put', { ...m, name: nn.trim() }); await refreshMarks(); renderPanel(container, onChanged); }
          };
          const delB = mk(ops, 'button', 'btn btn-sm btn-icon btn-danger', '×');
          delB.style.height = '22px'; delB.style.width = '22px';
          delB.onclick = async e => {
            e.stopPropagation();
            await dbOp('delete', m.id);
            await refreshMarks();
            renderPanel(container, onChanged);
            showToast('已从本机水印库删除');
          };
        }
      });
    }

    // 3. Layer Stack List
    const stackCard = mk(container, 'div', 'p-card');
    mk(mk(stackCard, 'div', 'p-card-head'), 'span', 'p-card-title', `图层列表 (${AppState.layers.length})`);
    if (!AppState.layers.length) {
      mk(stackCard, 'small', '', '暂无自由图层。添加后可直接在照片预览区拖动定位，并自动磁吸居中对齐。').style.color = 'var(--text-3)';
      return;
    }

    AppState.layers.forEach((l, i) => {
      const row = mk(stackCard, 'div', `layer-row ${AppState.selectedLayerIdx === i ? 'active' : ''}`);
      row.onclick = () => { AppState.selectedLayerIdx = i; onChanged(); };
      const kindLbl = l.kind === 'image' ? '🖼 图片水印' : l.kind === 'line' ? '━ 分割线' : l.kind === 'exif' ? '⚡ EXIF' : 'T 文字';
      const titleText = l.kind === 'text' || l.kind === 'exif' ? (l.text.trim() || '（空文字，待输入）') : kindLbl;
      mk(row, 'span', 'layer-row-name', `${i + 1}. ${titleText}`);

      const btnEye = mk(row, 'button', 'btn btn-sm btn-icon btn-ghost', l.hidden ? '🙈' : '👁');
      btnEye.title = l.hidden ? '显示图层' : '隐藏图层';
      btnEye.onclick = e => { e.stopPropagation(); pushHistory(true); l.hidden = !l.hidden; onChanged(); };

      const btnLock = mk(row, 'button', 'btn btn-sm btn-icon btn-ghost', l.locked ? '🔒' : '🔓');
      btnLock.title = l.locked ? '解锁' : '锁定位置';
      btnLock.onclick = e => { e.stopPropagation(); pushHistory(true); l.locked = !l.locked; onChanged(); };

      const btnDel = mk(row, 'button', 'btn btn-sm btn-icon btn-ghost', '×');
      btnDel.title = '删除图层';
      btnDel.onclick = e => {
        e.stopPropagation();
        pushHistory(true);
        AppState.layers.splice(i, 1);
        AppState.selectedLayerIdx = Math.min(AppState.selectedLayerIdx, AppState.layers.length - 1);
        onChanged();
      };
    });

    // 4. Selected Layer Inspector
    const sel = AppState.layers[AppState.selectedLayerIdx];
    if (!sel) return;
    const editCard = mk(container, 'div', 'p-card');
    const eHead = mk(editCard, 'div', 'p-card-head');
    mk(eHead, 'span', 'p-card-title', '当前图层属性');
    const posBtns = mk(eHead, 'div', 'f-row');
    const btnCenter = mk(posBtns, 'button', 'p-link', '水平居中');
    btnCenter.onclick = () => { pushHistory(true); sel.x = 50; onChanged(); };

    if (sel.kind === 'text' || sel.kind === 'exif') {
      const ta = mk(editCard, 'textarea', 'textarea');
      ta.value = sel.text;
      ta.placeholder = sel.kind === 'exif' ? '输入文字并点击下方动态标签插入' : '输入水印文字（默认留空，不印占位字）';
      ta.oninput = () => { sel.text = ta.value; onChanged(true); };
      ta.onchange = () => pushHistory(true);

      if (sel.kind === 'exif') {
        const chips = mk(editCard, 'div', 'token-chips');
        [
          ['{camera}', '机身'], ['{lens}', '镜头'], ['{film}', '胶卷/模拟'],
          ['{params}', '曝光参数'], ['{date}', '日期'], ['{place}', '地点'], ['{signature}', '署名']
        ].forEach(([tok, name]) => {
          const ch = mk(chips, 'button', 'token-chip', `+ ${name}`);
          ch.onclick = () => { pushHistory(true); sel.text = (sel.text ? sel.text + '  ' : '') + tok; onChanged(); };
        });
      }

      const fontSeg = mk(editCard, 'div', 'seg');
      [['sans', '黑体'], ['serif', '衬线'], ['mono', '等宽'], ['hand', '手写']].forEach(([fk, fl]) => {
        const fb = mk(fontSeg, 'button', sel.font === fk ? 'active' : '', fl);
        fb.onclick = () => { pushHistory(true); sel.font = fk; onChanged(); };
      });
    }

    // Sliders helper with ↺ reset
    const addSlider = (label, key, min, max, def, unit = '') => {
      const wrap = mk(editCard, 'div', 'slider-field');
      const sh = mk(wrap, 'div', 'slider-head');
      mk(sh, 'span', '', label);
      const valEl = mk(sh, 'span', 'slider-val', `${sel[key]}${unit}`);
      const sr = mk(wrap, 'div', 'slider-row');
      const inp = mk(sr, 'input');
      inp.type = 'range'; inp.min = min; inp.max = max; inp.value = sel[key];
      inp.oninput = () => { pushHistory(); sel[key] = Number(inp.value); valEl.textContent = `${sel[key]}${unit}`; rst.classList.toggle('dirty', sel[key] !== def); onChanged(true); };
      const rst = mk(sr, 'button', `reset-one ${sel[key] !== def ? 'dirty' : ''}`, '↺');
      rst.title = `重置${label}`;
      rst.onclick = () => { pushHistory(true); sel[key] = def; onChanged(); };
    };

    addSlider('大小缩放', 'size', 5, 90, sel.kind === 'image' ? 20 : 30, sel.kind === 'image' ? '%' : '');
    addSlider('不透明度', 'opacity', 5, 100, 90, '%');
    addSlider('旋转角度', 'rotate', -180, 180, 0, '°');
    addSlider('水平位置 X', 'x', 0, 100, 50, '%');
    addSlider('垂直位置 Y', 'y', 0, 100, 88, '%');

    // Color / Tint & Blend Mode
    const styleRow = mk(editCard, 'div', 'f-row');
    if (sel.kind !== 'image') {
      mk(styleRow, 'span', 'f-label', '颜色');
      const col = mk(styleRow, 'input', 'swatch-input');
      col.type = 'color'; col.value = sel.color || '#ffffff';
      col.oninput = () => { sel.color = col.value; onChanged(true); };
    } else {
      mk(styleRow, 'span', 'f-label', '染色');
      const tintSel = mk(styleRow, 'select', 'select');
      [['none', '原色'], ['#ffffff', '纯白反色'], ['#111111', '纯黑反色'], ['#d4af37', '烫金']].forEach(([v, l]) => tintSel.add(new Option(l, v)));
      tintSel.value = sel.tint || 'none';
      tintSel.onchange = () => { pushHistory(true); sel.tint = tintSel.value; onChanged(); };
    }
    const blendSel = mk(styleRow, 'select', 'select');
    [
      ['source-over', '正常混合'], ['screen', '滤色 (去黑底)'],
      ['multiply', '正片叠底 (去白底)'], ['overlay', '叠加'], ['soft-light', '柔光']
    ].forEach(([v, l]) => blendSel.add(new Option(l, v)));
    blendSel.value = sel.blend || 'source-over';
    blendSel.onchange = () => { pushHistory(true); sel.blend = blendSel.value; onChanged(); };

    if (sel.kind === 'text' || sel.kind === 'exif') {
      const swRow = mk(editCard, 'div', 'toggle-row');
      mk(swRow, 'span', '', '文字投影（提升浅底可读性）');
      const sw = mk(swRow, 'label', 'sw');
      const cb = mk(sw, 'input'); cb.type = 'checkbox'; cb.checked = !!sel.shadow;
      mk(sw, 'span', 'sw-track');
      cb.onchange = () => { pushHistory(true); sel.shadow = cb.checked; onChanged(); };
    }
  }

  return { refreshMarks, importWatermarkFiles, addLayer, renderPanel };
})();
