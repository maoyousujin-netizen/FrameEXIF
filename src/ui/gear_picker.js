// ============================================================================
// FrameEXIF Pro 5.0 - Hierarchical Camera, Lens & Universal Film/Sim Picker
// Preserves 100% of 35-brand 1245-lens & 37-brand 219-film databases
// ============================================================================

const GearPicker = (() => {
  const norm = s => String(s || '').normalize('NFKC').toLowerCase().replace(/[\s_·+\-×*./()]/g, '');

  // Infer preferred lens mount from current camera brand & model
  function inferMount(brand, model) {
    const b = String(brand || '').toUpperCase();
    const m = String(model || '').toUpperCase();
    if (b === 'SONY') return /A\d{2,3}$|SLT|DYNAX/.test(m) ? 'Sony A' : 'Sony E';
    if (b === 'NIKON') return /^Z\b|^Z\d|^ZF|^Z FC/.test(m) ? 'Nikon Z' : 'Nikon F';
    if (b === 'CANON') {
      if (/EOS R|^R\d/.test(m)) return 'Canon RF';
      if (/EOS M/.test(m)) return 'Canon EF-M';
      if (/AE-1|A-1|F-1|FTB|AV-1|T70|T90/.test(m)) return 'Canon FD';
      return 'Canon EF';
    }
    if (b === 'FUJIFILM') return /GFX/.test(m) ? 'Fujifilm G' : 'Fujifilm X';
    if (b === 'LEICA') return /^SL/.test(m) ? 'Leica L' : /^R\d/.test(m) ? 'Leica R' : 'Leica M';
    if (b === 'HASSELBLAD') return /^X[12]D|907X/.test(m) ? 'Hasselblad X' : /^H\d/.test(m) ? 'Hasselblad H' : /XPAN/.test(m) ? 'XPan' : 'Hasselblad V';
    if (b === 'LUMIX' || b === 'PANASONIC') return /^S\d/.test(m) ? 'Leica L' : 'M4/3';
    if (b === 'OM SYSTEM' || b === 'OLYMPUS') return /^OM-\d$|OM-2|OM-3|OM-4/.test(m) ? 'Olympus OM' : 'M4/3';
    if (b === 'PENTAX') return /645/.test(m) ? 'Pentax 645' : /67|6×7/.test(m) ? 'Pentax 67' : 'Pentax K';
    if (b === 'MAMIYA') return /RZ67/.test(m) ? 'RZ67' : /RB67/.test(m) ? 'RB67' : /645/.test(m) ? 'Mamiya 645' : 'Mamiya 7';
    if (b === 'CONTAX') return /^G[12]/.test(m) ? 'Contax G' : /645/.test(m) ? 'Contax 645' : 'Contax/Yashica';
    return '';
  }

  function makeEl(parent, tag, cls, txt) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined) n.textContent = txt;
    if (parent) parent.appendChild(n);
    return n;
  }

  function openCameraPicker(onPicked) {
    const dlg = document.getElementById('gearDialog');
    const title = document.getElementById('gearDlgTitle');
    const body = document.getElementById('gearDlgBody');
    title.textContent = '选择相机机身';

    let cat = AppState.gearMem.camCat || 'digital'; // 'digital' | 'film' | 'phone'
    let selectedBrand = '';
    let query = '';

    // Build unified camera lists
    const digitalBrands = Object.keys(models).filter(b => !PHONE_BRANDS.has(b));
    const phoneBrands = Object.keys(models).filter(b => PHONE_BRANDS.has(b));
    const filmBrands = Object.keys(mechanical);

    function render() {
      body.replaceChildren();
      // Top controls: Restore auto EXIF + search
      const topRow = makeEl(body, 'div', 'f-row');
      const search = makeEl(topRow, 'input', 'input');
      search.type = 'search';
      search.placeholder = '中英文搜索品牌或机型（如 徕卡 M6、索尼 A7M4、哈苏 503CW）';
      search.value = query;
      search.oninput = () => { query = search.value; renderResults(); };
      const btnAuto = makeEl(topRow, 'button', 'btn btn-soft', '↺ 恢复自动 EXIF');
      btnAuto.onclick = () => {
        onPicked(null); // null means restore auto
        dlg.close();
      };

      const seg = makeEl(body, 'div', 'seg');
      [['digital', '数码相机'], ['film', '胶片相机'], ['phone', '手机影像']].forEach(([k, lbl]) => {
        const b = makeEl(seg, 'button', cat === k ? 'active' : '', lbl);
        b.onclick = () => { cat = k; selectedBrand = ''; AppState.gearMem.camCat = k; persistAll(); render(); };
      });

      const content = makeEl(body, 'div', 'f-col');
      content.style.gap = '10px';

      function renderResults() {
        content.replaceChildren();
        const q = norm(query);
        if (q) {
          const hits = [];
          const pushMatches = (dict, typeLabel) => {
            for (const [b, arr] of Object.entries(dict)) {
              const cn = localBrandName(b);
              for (const m of arr) {
                if (norm(b + ' ' + cn + ' ' + m).includes(q)) {
                  hits.push({ brand: b, model: m, sub: `${cn} · ${typeLabel}` });
                }
              }
            }
          };
          pushMatches(models, '数码/手机');
          pushMatches(mechanical, '胶片机');
          if (!hits.length) {
            makeEl(content, 'div', 'pill pill-muted', '未找到匹配机型，可直接手动输入自定义型号');
          } else {
            const list = makeEl(content, 'div', 'picker-list');
            hits.slice(0, 60).forEach(h => {
              const btn = makeEl(list, 'button', 'picker-item');
              makeEl(btn, 'strong', '', `${h.brand} ${h.model}`);
              makeEl(btn, 'small', '', h.sub);
              btn.onclick = () => {
                recordRecentGear('recentCameras', { brand: h.brand, model: h.model });
                onPicked({ brand: h.brand, model: h.model });
                dlg.close();
              };
            });
          }
          return;
        }

        // Recent cameras
        const rec = AppState.gearMem.recentCameras || [];
        if (rec.length && !selectedBrand) {
          makeEl(content, 'div', 'f-label', '最近使用');
          const rRow = makeEl(content, 'div', 'token-chips');
          rec.slice(0, 8).forEach(rc => {
            const c = makeEl(rRow, 'button', 'token-chip', `${rc.brand} ${rc.model}`);
            c.onclick = () => { onPicked(rc); dlg.close(); };
          });
        }

        const brandList = cat === 'digital' ? digitalBrands : cat === 'film' ? filmBrands : phoneBrands;
        const dict = cat === 'film' ? mechanical : models;

        if (!selectedBrand) {
          makeEl(content, 'div', 'f-label', `选择品牌 (${brandList.length} 个品牌)`);
          const grid = makeEl(content, 'div', 'picker-list');
          brandList.forEach(b => {
            const btn = makeEl(grid, 'button', 'picker-item');
            makeEl(btn, 'strong', '', formatBilingualBrand(b));
            makeEl(btn, 'small', '', `${(dict[b] || []).length} 款机型`);
            btn.onclick = () => { selectedBrand = b; renderResults(); };
          });
        } else {
          const head = makeEl(content, 'div', 'f-row');
          const back = makeEl(head, 'button', 'btn btn-sm', '← 返回品牌');
          back.onclick = () => { selectedBrand = ''; renderResults(); };
          makeEl(head, 'strong', '', formatBilingualBrand(selectedBrand));

          const grid = makeEl(content, 'div', 'picker-list');
          (dict[selectedBrand] || []).forEach(m => {
            const btn = makeEl(grid, 'button', 'picker-item');
            makeEl(btn, 'strong', '', m);
            makeEl(btn, 'small', '', cat === 'film' ? '胶片机身' : cat === 'phone' ? '手机' : '数码机身');
            btn.onclick = () => {
              recordRecentGear('recentCameras', { brand: selectedBrand, model: m });
              onPicked({ brand: selectedBrand, model: m });
              dlg.close();
            };
          });
        }
      }
      renderResults();
      search.focus();
    }

    render();
    if (!dlg.open) dlg.showModal();
  }

  function openLensPicker(currentBrand, currentModel, onPicked) {
    const dlg = document.getElementById('gearDialog');
    const title = document.getElementById('gearDlgTitle');
    const body = document.getElementById('gearDlgBody');
    title.textContent = `选择镜头型号（${LENS_BY_BRAND.size} 品牌 · ${glass405.length.toLocaleString()} 款镜头库）`;

    const suggestedMount = inferMount(currentBrand, currentModel);
    let selectedBrand = '';
    let selectedMount = '';
    let selectedKind = '全部';
    let query = '';

    const allBrands = Array.from(LENS_BY_BRAND.keys());

    function render() {
      body.replaceChildren();
      const topRow = makeEl(body, 'div', 'f-row');
      const search = makeEl(topRow, 'input', 'input');
      search.type = 'search';
      search.placeholder = '中英文搜索镜头品牌、卡口或焦段（如 尼康 Z 50 1.2、哈苏 CF、35mm）';
      search.value = query;
      search.oninput = () => { query = search.value; renderResults(); };
      const btnAuto = makeEl(topRow, 'button', 'btn btn-soft', '↺ 恢复 EXIF');
      btnAuto.onclick = () => { onPicked(null); dlg.close(); };

      if (suggestedMount) {
        const hint = makeEl(body, 'div', 'f-row');
        makeEl(hint, 'span', 'pill pill-ok', `当前机身推荐卡口：${suggestedMount}`);
        const btnMountQuick = makeEl(hint, 'button', 'btn btn-sm', `直接看 ${suggestedMount} 镜头`);
        btnMountQuick.onclick = () => { selectedBrand = '__ALL__'; selectedMount = suggestedMount; renderResults(); };
      }

      const content = makeEl(body, 'div', 'f-col');
      content.style.gap = '10px';

      function renderResults() {
        content.replaceChildren();
        const q = norm(query);
        if (q) {
          const tokens = q.split(/\s+/).filter(Boolean);
          const hits = [];
          for (const row of glass405) {
            const hay = norm(row.keys || (row.make + ' ' + row.model + ' ' + (row.mounts || []).join(' ') + ' ' + row.type));
            if (tokens.every(t => hay.includes(t))) {
              hits.push({ brand: row.make, model: row.model, mounts: row.mounts || [], kind: row.type || '其他' });
              if (hits.length >= 80) break;
            }
          }
          if (!hits.length) {
            makeEl(content, 'div', 'pill pill-muted', '未找到匹配镜头');
          } else {
            const list = makeEl(content, 'div', 'picker-list');
            hits.forEach(h => {
              const btn = makeEl(list, 'button', 'picker-item');
              makeEl(btn, 'strong', '', h.model);
              makeEl(btn, 'small', '', `${h.brand.split(' ')[0]} · ${h.mounts.slice(0, 2).join('/')} · ${h.kind}`);
              btn.onclick = () => {
                recordRecentGear('recentLenses', h.model);
                onPicked(h.model);
                dlg.close();
              };
            });
          }
          return;
        }

        const rec = AppState.gearMem.recentLenses || [];
        if (rec.length && !selectedBrand) {
          makeEl(content, 'div', 'f-label', '最近使用镜头');
          const rRow = makeEl(content, 'div', 'token-chips');
          rec.slice(0, 8).forEach(rl => {
            const c = makeEl(rRow, 'button', 'token-chip', rl);
            c.onclick = () => { onPicked(rl); dlg.close(); };
          });
        }

        if (!selectedBrand) {
          makeEl(content, 'div', 'f-label', `全部镜头品牌 (${allBrands.length} 个品牌 · ${glass405.length.toLocaleString()} 款)`);
          const grid = makeEl(content, 'div', 'picker-list');
          allBrands.forEach(b => {
            const items = LENS_BY_BRAND.get(b);
            const btn = makeEl(grid, 'button', 'picker-item');
            makeEl(btn, 'strong', '', formatBilingualBrand(b));
            makeEl(btn, 'small', '', `${items.length} 款镜头`);
            btn.onclick = () => {
              selectedBrand = b;
              const mounts = [...new Set(items.flatMap(x => x.mounts))];
              selectedMount = mounts.includes(suggestedMount) ? suggestedMount : '';
              selectedKind = '全部';
              renderResults();
            };
          });
        } else {
          const items = selectedBrand === '__ALL__'
            ? glass405.map(r => ({ brand: r.make, model: r.model, mounts: r.mounts || [], kind: r.type || '其他' }))
            : (LENS_BY_BRAND.get(selectedBrand) || []);

          const head = makeEl(content, 'div', 'f-row');
          const back = makeEl(head, 'button', 'btn btn-sm', '← 返回品牌');
          back.onclick = () => { selectedBrand = ''; selectedMount = ''; selectedKind = '全部'; renderResults(); };
          makeEl(head, 'strong', '', selectedBrand === '__ALL__' ? `${selectedMount} 卡口全部镜头` : formatBilingualBrand(selectedBrand));

          // Mount pills
          if (selectedBrand !== '__ALL__') {
            const mounts = [...new Set(items.flatMap(x => x.mounts))];
            if (mounts.length > 1) {
              const mRow = makeEl(content, 'div', 'token-chips');
              const allBtn = makeEl(mRow, 'button', `token-chip ${!selectedMount ? 'btn-soft' : ''}`, '全部卡口');
              allBtn.onclick = () => { selectedMount = ''; renderResults(); };
              mounts.forEach(mt => {
                const mb = makeEl(mRow, 'button', `token-chip ${selectedMount === mt ? 'btn-soft' : ''}`, mt + (mt === suggestedMount ? ' ★' : ''));
                mb.onclick = () => { selectedMount = mt; renderResults(); };
              });
            }
          }

          // Type filter: 全部 / 变焦 / 定焦 / 微距 / 其他
          const filteredByMount = selectedMount ? items.filter(x => x.mounts.includes(selectedMount)) : items;
          const kinds = ['全部', ...new Set(filteredByMount.map(x => x.kind))];
          if (kinds.length > 2) {
            const kSeg = makeEl(content, 'div', 'seg');
            kinds.forEach(k => {
              const kb = makeEl(kSeg, 'button', selectedKind === k ? 'active' : '', k);
              kb.onclick = () => { selectedKind = k; renderResults(); };
            });
          }

          const finalList = selectedKind === '全部' ? filteredByMount : filteredByMount.filter(x => x.kind === selectedKind);
          const grid = makeEl(content, 'div', 'picker-list');
          finalList.forEach(it => {
            const btn = makeEl(grid, 'button', 'picker-item');
            makeEl(btn, 'strong', '', it.model);
            makeEl(btn, 'small', '', `${it.kind} · ${it.mounts.slice(0, 2).join('/')}`);
            btn.onclick = () => {
              recordRecentGear('recentLenses', it.model);
              onPicked(it.model);
              dlg.close();
            };
          });
        }
      }
      renderResults();
      search.focus();
    }

    render();
    if (!dlg.open) dlg.showModal();
  }

  // Universal Film Brand / Stock (37 brands 219 stocks) & Digital Film Simulation Picker!
  // Usable on ANY template in the entire app!
  function openFilmPicker(onPicked) {
    const dlg = document.getElementById('gearDialog');
    const title = document.getElementById('gearDlgTitle');
    const body = document.getElementById('gearDlgBody');
    title.textContent = '选择胶卷品牌 / 数码胶片模拟（通用全模板）';

    let mode = AppState.gear.filmMode === 'sim' ? 'sim' : 'film'; // 'film' | 'sim'
    let selectedBrand = '';
    let selectedKind = '全部';
    let query = '';

    const filmBrands = Array.from(FILM_BRAND_GROUPS.keys());

    function render() {
      body.replaceChildren();
      const topRow = makeEl(body, 'div', 'f-row');
      const search = makeEl(topRow, 'input', 'input');
      search.type = 'search';
      search.placeholder = '搜索胶卷或胶片模拟（如 柯达 Portra、乐凯 C200、伊尔福 HP5、Classic Neg）';
      search.value = query;
      search.oninput = () => { query = search.value; renderResults(); };
      const btnClear = makeEl(topRow, 'button', 'btn btn-danger', '关闭/清空');
      btnClear.onclick = () => { onPicked({ enabled: false, mode: 'film', value: '' }); dlg.close(); };

      const seg = makeEl(body, 'div', 'seg');
      const totalStocks = Array.from(FILM_BRAND_GROUPS.values()).reduce((a, b) => a + b.length, 0);
      const bFilm = makeEl(seg, 'button', mode === 'film' ? 'active' : '', `真实胶卷 (${filmBrands.length}品牌 · ${totalStocks}款)`);
      const bSim = makeEl(seg, 'button', mode === 'sim' ? 'active' : '', '数码胶片模拟 (明确区分)');
      bFilm.onclick = () => { mode = 'film'; selectedBrand = ''; selectedKind = '全部'; render(); };
      bSim.onclick = () => { mode = 'sim'; selectedBrand = ''; render(); };

      const content = makeEl(body, 'div', 'f-col');
      content.style.gap = '10px';

      function renderResults() {
        content.replaceChildren();
        const q = norm(query);

        if (q) {
          const hits = [];
          for (const list of FILM_BRAND_GROUPS.values()) {
            for (const r of list) {
              if (norm(r.title + ' ' + formatBilingualBrand(r.make) + ' ' + r.tag).includes(q)) {
                hits.push({ mode: 'film', value: r.title, sub: `${formatBilingualBrand(r.make)} · ${r.kind}${r.iso ? ' · ISO ' + r.iso : ''}${r.sizes.length ? ' · ' + r.sizes.join('/') : ''}`, color: r.color });
              }
            }
          }
          for (const gr of FILM_SIMULATIONS) {
            for (const it of gr.items) {
              if (norm(gr.group + ' ' + it.name + ' ' + it.cn).includes(q)) {
                hits.push({ mode: 'sim', value: it.name, sub: `数码模拟 · ${gr.brand} · ${it.cn}`, color: it.color });
              }
            }
          }
          if (!hits.length) {
            const customRow = makeEl(content, 'div', 'f-row');
            makeEl(customRow, 'span', 'pill pill-muted', `未找到「${query}」`);
            const useCustom = makeEl(customRow, 'button', 'btn btn-sm btn-accent', `使用自定义文字「${query.trim()}」`);
            useCustom.onclick = () => {
              onPicked({ enabled: true, mode, value: query.trim() });
              dlg.close();
            };
          } else {
            const grid = makeEl(content, 'div', 'picker-list');
            hits.slice(0, 70).forEach(h => {
              const btn = makeEl(grid, 'button', 'picker-item');
              btn.style.borderLeft = `3px solid ${h.color || 'var(--accent)'}`;
              makeEl(btn, 'strong', '', h.value);
              makeEl(btn, 'small', '', h.sub);
              btn.onclick = () => {
                recordRecentGear('recentFilms', { mode: h.mode, value: h.value });
                onPicked({ enabled: true, mode: h.mode, value: h.value });
                dlg.close();
              };
            });
          }
          return;
        }

        // Recent films/sims
        const rec = AppState.gearMem.recentFilms || [];
        if (rec.length && !selectedBrand) {
          makeEl(content, 'div', 'f-label', '最近使用');
          const rRow = makeEl(content, 'div', 'token-chips');
          rec.slice(0, 8).forEach(rf => {
            const c = makeEl(rRow, 'button', 'token-chip', `${rf.mode === 'sim' ? '模拟: ' : ''}${rf.value}`);
            c.onclick = () => { onPicked({ enabled: true, mode: rf.mode, value: rf.value }); dlg.close(); };
          });
        }

        if (mode === 'sim') {
          FILM_SIMULATIONS.forEach(gr => {
            makeEl(content, 'div', 'f-label', gr.group);
            const grid = makeEl(content, 'div', 'picker-list');
            gr.items.forEach(it => {
              const btn = makeEl(grid, 'button', `picker-item ${AppState.gear.filmValue === it.name ? 'active' : ''}`);
              btn.style.borderLeft = `3px solid ${it.color}`;
              makeEl(btn, 'strong', '', it.name);
              makeEl(btn, 'small', '', it.cn);
              btn.onclick = () => {
                recordRecentGear('recentFilms', { mode: 'sim', value: it.name });
                onPicked({ enabled: true, mode: 'sim', value: it.name });
                dlg.close();
              };
            });
          });
          return;
        }

        // Physical film stocks: Brand -> Kind -> Stock
        if (!selectedBrand) {
          makeEl(content, 'div', 'f-label', `全部胶卷品牌 (${filmBrands.length} 个品牌 · 中英文双语标注)`);
          const grid = makeEl(content, 'div', 'picker-list');
          filmBrands.forEach(b => {
            const list = FILM_BRAND_GROUPS.get(b);
            const btn = makeEl(grid, 'button', 'picker-item');
            btn.style.borderLeft = `3px solid ${list[0]?.color || 'var(--accent)'}`;
            makeEl(btn, 'strong', '', formatBilingualBrand(b));
            makeEl(btn, 'small', '', `${list.length} 款胶卷`);
            btn.onclick = () => { selectedBrand = b; selectedKind = '全部'; renderResults(); };
          });
        } else {
          const list = FILM_BRAND_GROUPS.get(selectedBrand) || [];
          const head = makeEl(content, 'div', 'f-row');
          const back = makeEl(head, 'button', 'btn btn-sm', '← 返回品牌');
          back.onclick = () => { selectedBrand = ''; selectedKind = '全部'; renderResults(); };
          makeEl(head, 'strong', '', formatBilingualBrand(selectedBrand));

          const kinds = ['全部', ...new Set(list.map(x => x.kind))];
          if (kinds.length > 2) {
            const kSeg = makeEl(content, 'div', 'seg');
            kinds.forEach(k => {
              const kb = makeEl(kSeg, 'button', selectedKind === k ? 'active' : '', k);
              kb.onclick = () => { selectedKind = k; renderResults(); };
            });
          }

          const filtered = selectedKind === '全部' ? list : list.filter(x => x.kind === selectedKind);
          const grid = makeEl(content, 'div', 'picker-list');
          filtered.forEach(r => {
            const btn = makeEl(grid, 'button', `picker-item ${AppState.gear.filmValue === r.title ? 'active' : ''}`);
            btn.style.borderLeft = `3px solid ${r.color}`;
            makeEl(btn, 'strong', '', r.model);
            const metaParts = [r.kind, r.iso ? 'ISO ' + r.iso : '', r.sizes.join('/'), r.process].filter(Boolean);
            makeEl(btn, 'small', '', metaParts.join(' · '));
            btn.onclick = () => {
              recordRecentGear('recentFilms', { mode: 'film', value: r.title });
              onPicked({ enabled: true, mode: 'film', value: r.title });
              dlg.close();
            };
          });
        }
      }
      renderResults();
      search.focus();
    }

    render();
    if (!dlg.open) dlg.showModal();
  }

  return { openCameraPicker, openLensPicker, openFilmPicker };
})();
