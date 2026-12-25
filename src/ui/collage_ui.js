// ============================================================================
// FrameEXIF Pro 5.0 - Collage Workshop UI
// Supports horizontal / vertical / grid / free, drag-reorder, per-cell crop,
// whole-collage frame OR per-photo frame bridged to the unified template catalog!
// ============================================================================

const CollageUI = (() => {
  let dragFromIdx = -1;
  let lastRenderMeta = null;

  function ensureCollageSeeded() {
    const col = AppState.collage;
    if (!col.items.length) {
      if (hasRealPhotos()) {
        col.items = AppState.queue.slice(0, 9).map((p, i) => makeCell(p, i));
      } else {
        // Seed with 2 built-in samples so Collage works immediately even before importing!
        col.items = [
          makeCell({ isSample: true, fileName: '示例图 1', img: SAMPLES[0].img, exif: SAMPLES[0].exif, manual: {}, crop: blankCrop() }, 0),
          makeCell({ isSample: true, fileName: '示例图 2', img: SAMPLES[1].img, exif: SAMPLES[1].exif, manual: {}, crop: blankCrop() }, 1)
        ];
      }
      col.selectedCell = 0;
    }
  }

  function makeCell(photo, idx) {
    return {
      photo,
      offsetX: 0,
      offsetY: 0,
      zoom: 1,
      freeX: 6 + (idx % 2) * 46,
      freeY: 6 + Math.floor(idx / 2) * 46,
      freeW: 44,
      freeH: 44,
      frameId: ''
    };
  }

  function addPhotosToCollage(photoItems) {
    const col = AppState.collage;
    // Remove sample seeds if user imports real photos
    if (col.items.length && col.items.every(x => x.photo.isSample)) {
      col.items = [];
    }
    photoItems.forEach(p => col.items.push(makeCell(p, col.items.length)));
    if (col.selectedCell < 0 && col.items.length) col.selectedCell = 0;
    renderAll();
  }

  function openFramePicker(titleText, currentId, onSelect) {
    const dlg = document.getElementById('framePickDialog');
    document.getElementById('framePickTitle').textContent = titleText;
    const body = document.getElementById('framePickBody');
    body.replaceChildren();

    let q = '';
    const top = document.createElement('div'); top.className = 'f-row';
    const inp = document.createElement('input'); inp.className = 'input'; inp.type = 'search'; inp.placeholder = '搜索边框模板…';
    const clearBtn = document.createElement('button'); clearBtn.className = 'btn btn-danger'; clearBtn.textContent = '不使用边框';
    clearBtn.onclick = () => { onSelect(''); dlg.close(); };
    top.append(inp, clearBtn);
    body.appendChild(top);

    const grid = document.createElement('div'); grid.className = 'picker-list';
    body.appendChild(grid);

    function paint() {
      grid.replaceChildren();
      const qq = q.trim().toLowerCase();
      TEMPLATE_CATALOG.filter(t => SeasonEngine.isTemplateVisible(t) && (!qq || (t.name + t.desc + t.tags).toLowerCase().includes(qq))).forEach(t => {
        const b = document.createElement('button');
        b.className = `picker-item ${currentId === t.id ? 'active' : ''}`;
        const st = document.createElement('strong'); st.textContent = t.name;
        const sm = document.createElement('small'); sm.textContent = t.desc;
        b.append(st, sm);
        b.onclick = () => { onSelect(t.id); dlg.close(); };
        grid.appendChild(b);
      });
    }
    inp.oninput = () => { q = inp.value; paint(); };
    paint();
    if (!dlg.open) dlg.showModal();
  }

  function renderPreview() {
    const canvas = document.getElementById('collageCanvas');
    if (!canvas) return;
    lastRenderMeta = Pipeline.renderCollage(canvas, 1400, true);
  }

  function renderStrip() {
    const strip = document.getElementById('collagePhotoStrip');
    if (!strip) return;
    strip.replaceChildren();
    const col = AppState.collage;
    col.items.forEach((cell, i) => {
      const el = document.createElement('div');
      el.className = `q-thumb ${col.selectedCell === i ? 'active' : ''}`;
      el.draggable = true;
      el.title = `拖动调序 · 点击调整第 ${i + 1} 张裁切`;
      const im = document.createElement('img');
      im.src = cell.photo.thumbUrl || cell.photo.img?.src || '';
      const rm = document.createElement('button');
      rm.className = 'q-rm'; rm.textContent = '×';
      rm.onclick = e => {
        e.stopPropagation();
        col.items.splice(i, 1);
        col.selectedCell = Math.min(col.selectedCell, col.items.length - 1);
        renderAll();
      };
      el.onclick = () => { col.selectedCell = i; renderAll(); };
      el.ondragstart = () => { dragFromIdx = i; };
      el.ondragover = e => e.preventDefault();
      el.ondrop = e => {
        e.preventDefault();
        if (dragFromIdx >= 0 && dragFromIdx !== i) {
          const [moved] = col.items.splice(dragFromIdx, 1);
          col.items.splice(i, 0, moved);
          col.selectedCell = i;
          renderAll();
        }
        dragFromIdx = -1;
      };
      el.append(im, rm);
      strip.appendChild(el);
    });
  }

  function renderInspector() {
    const body = document.getElementById('collageInspector');
    if (!body) return;
    body.replaceChildren();
    const col = AppState.collage;
    const mk = (p, t, c, txt) => { const n = document.createElement(t); if (c) n.className = c; if (txt !== undefined) n.textContent = txt; p.appendChild(n); return n; };

    const addSlider = (parent, label, val, min, max, def, unit, onSet) => {
      const wrap = mk(parent, 'div', 'slider-field');
      const sh = mk(wrap, 'div', 'slider-head');
      mk(sh, 'span', '', label);
      const vEl = mk(sh, 'span', 'slider-val', `${val}${unit}`);
      const sr = mk(wrap, 'div', 'slider-row');
      const inp = mk(sr, 'input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.value = val;
      inp.oninput = () => { const n = Number(inp.value); vEl.textContent = `${n}${unit}`; rst.classList.toggle('dirty', n !== def); onSet(n); renderPreview(); };
      const rst = mk(sr, 'button', `reset-one ${val !== def ? 'dirty' : ''}`, '↺');
      rst.onclick = () => { onSet(def); renderAll(); };
    };

    // 1. Layout Card
    const layoutCard = mk(body, 'div', 'p-card');
    mk(mk(layoutCard, 'div', 'p-card-head'), 'span', 'p-card-title', '拼图布局');
    const modeSeg = mk(layoutCard, 'div', 'seg');
    [['grid', '网格'], ['horizontal', '横拼'], ['vertical', '竖拼'], ['free', '自由拼']].forEach(([k, l]) => {
      const b = mk(modeSeg, 'button', col.mode === k ? 'active' : '', l);
      b.onclick = () => { col.mode = k; renderAll(); };
    });

    if (col.mode === 'grid') {
      const cSeg = mk(layoutCard, 'div', 'seg');
      [1, 2, 3, 4].forEach(n => {
        const b = mk(cSeg, 'button', col.cols === n ? 'active' : '', `${n} 列`);
        b.onclick = () => { col.cols = n; renderAll(); };
      });
      const aSeg = mk(layoutCard, 'div', 'seg');
      [['auto', '自动'], ['1:1', '1:1'], ['4:5', '4:5'], ['3:4', '3:4'], ['16:9', '16:9']].forEach(([k, l]) => {
        const b = mk(aSeg, 'button', col.aspect === k ? 'active' : '', l);
        b.onclick = () => { col.aspect = k; renderAll(); };
      });
    }

    addSlider(layoutCard, '图片间距', col.gap, 0, 60, 14, 'px', v => col.gap = v);
    addSlider(layoutCard, '外边距', col.margin, 0, 80, 24, 'px', v => col.margin = v);
    addSlider(layoutCard, '图片圆角', col.radius, 0, 48, 8, 'px', v => col.radius = v);

    const bgRow = mk(layoutCard, 'div', 'f-row');
    mk(bgRow, 'span', 'f-label', '画布底色');
    const colInp = mk(bgRow, 'input', 'swatch-input'); colInp.type = 'color'; colInp.value = col.bg;
    colInp.oninput = () => { col.bg = colInp.value; renderPreview(); };
    ['#ffffff', '#f6f3eb', '#111215', '#1b2420'].forEach(hex => {
      const sw = mk(bgRow, 'button', 'btn btn-sm btn-icon');
      sw.style.background = hex; sw.style.borderColor = 'var(--border-strong)';
      sw.onclick = () => { col.bg = hex; colInp.value = hex; renderPreview(); };
    });

    // 2. Unified Template Integration Card
    const frameCard = mk(body, 'div', 'p-card');
    mk(mk(frameCard, 'div', 'p-card-head'), 'span', 'p-card-title', '边框套用（打通全模板库）');
    const wholeTpl = TEMPLATE_MAP.get(col.wholeFrameId);
    const wholeTrigger = mk(frameCard, 'button', 'gear-card');
    const wi = mk(wholeTrigger, 'div', 'gear-card-info');
    mk(wi, 'span', 'gear-card-k', '整体拼图边框（不错误继承首张 EXIF）');
    mk(wi, 'span', 'gear-card-v', wholeTpl ? wholeTpl.name : '未套用整体边框');
    mk(wholeTrigger, 'span', 'gear-card-arrow', '›');
    wholeTrigger.onclick = () => openFramePicker('选择整体拼图边框', col.wholeFrameId, id => { col.wholeFrameId = id; renderAll(); });

    const swRow = mk(frameCard, 'div', 'toggle-row');
    mk(swRow, 'span', '', '允许每张子照片独立套用边框');
    const sw = mk(swRow, 'label', 'sw');
    const cb = mk(sw, 'input'); cb.type = 'checkbox'; cb.checked = col.perPhotoFrame;
    mk(sw, 'span', 'sw-track');
    cb.onchange = () => { col.perPhotoFrame = cb.checked; renderAll(); };

    // 3. Selected Cell Independent Adjustment Card
    const sel = col.items[col.selectedCell];
    if (sel) {
      const cellCard = mk(body, 'div', 'p-card');
      const ch = mk(cellCard, 'div', 'p-card-head');
      mk(ch, 'span', 'p-card-title', `第 ${col.selectedCell + 1} 张照片独立微调`);
      const moveRow = mk(ch, 'div', 'f-row');
      const mvL = mk(moveRow, 'button', 'p-link', '← 前移');
      mvL.onclick = () => {
        if (col.selectedCell > 0) {
          const i = col.selectedCell;
          [col.items[i - 1], col.items[i]] = [col.items[i], col.items[i - 1]];
          col.selectedCell = i - 1; renderAll();
        }
      };
      const mvR = mk(moveRow, 'button', 'p-link', '后移 →');
      mvR.onclick = () => {
        if (col.selectedCell < col.items.length - 1) {
          const i = col.selectedCell;
          [col.items[i + 1], col.items[i]] = [col.items[i], col.items[i + 1]];
          col.selectedCell = i + 1; renderAll();
        }
      };

      addSlider(cellCard, '局部缩放', Math.round((sel.zoom || 1) * 100), 100, 260, 100, '%', v => sel.zoom = v / 100);
      addSlider(cellCard, '水平偏移', sel.offsetX || 0, -50, 50, 0, '%', v => sel.offsetX = v);
      addSlider(cellCard, '垂直偏移', sel.offsetY || 0, -50, 50, 0, '%', v => sel.offsetY = v);

      if (col.mode === 'free') {
        addSlider(cellCard, '自由位置 X', sel.freeX ?? 10, 0, 80, 10, '%', v => sel.freeX = v);
        addSlider(cellCard, '自由位置 Y', sel.freeY ?? 10, 0, 80, 10, '%', v => sel.freeY = v);
        addSlider(cellCard, '画框宽度', sel.freeW ?? 44, 18, 92, 44, '%', v => sel.freeW = v);
        addSlider(cellCard, '画框高度', sel.freeH ?? 44, 18, 92, 44, '%', v => sel.freeH = v);
      }

      if (col.perPhotoFrame) {
        const subTpl = TEMPLATE_MAP.get(sel.frameId);
        const subTrigger = mk(cellCard, 'button', 'gear-card');
        const si = mk(subTrigger, 'div', 'gear-card-info');
        mk(si, 'span', 'gear-card-k', `第 ${col.selectedCell + 1} 张专属边框（独立读取该图 EXIF）`);
        mk(si, 'span', 'gear-card-v', subTpl ? subTpl.name : '未设置（点此选择）');
        mk(subTrigger, 'span', 'gear-card-arrow', '›');
        subTrigger.onclick = () => openFramePicker(`第 ${col.selectedCell + 1} 张照片边框`, sel.frameId, id => { sel.frameId = id; renderAll(); });
      }
    }
  }

  function renderAll() {
    ensureCollageSeeded();
    renderPreview();
    renderStrip();
    renderInspector();
  }

  return { renderAll, addPhotosToCollage, renderPreview };
})();
