// ============================================================================
// FrameEXIF Pro 5.0 - Unified Export, Batch Queue, Settings & Auto-Updater
// Preserves Windows desktop.*, Android Gallery.save/checkUpdate & Web fallback
// ============================================================================

const ExportUI = (() => {
  let exportCfg = {
    scope: 'current',     // 'current' | 'batch' | 'slice'
    format: 'jpg',        // 'jpg' | 'png'
    resolution: 'orig',   // '4k' | 'orig'
    socialRatio: '',      // '' | '3:4' | '4:5' | '1:1'
    sliceCount: 3,
    nameOrder: 'num',     // 'num' | 'src'
    fileStem: 'FrameEXIF',
    folder: ''
  };
  let busy = false;
  let cancelled = false;

  async function canvasToBlob(canvas, format) {
    const mime = format === 'png' ? 'image/png' : 'image/jpeg';
    return new Promise((res, rej) => {
      canvas.toBlob(b => b ? res(b) : rej(new Error('图像编码失败')), mime, format === 'png' ? undefined : 0.95);
    });
  }

  async function saveBlobToPlatform(stem, ext, blob) {
    const mime = ext === 'png' ? 'image/png' : 'image/jpeg';
    if (window.desktop?.save) {
      const res = await window.desktop.save(stem, ext, await blob.arrayBuffer());
      if (res?.error) throw new Error(res.error);
      return res?.name || `${stem}.${ext}`;
    }
    if (window.Gallery?.save) {
      const b64 = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(String(r.result).split(',')[1]);
        r.onerror = reject;
        r.readAsDataURL(blob);
      });
      const ok = window.Gallery.save(`${stem}.${ext}`, mime, b64);
      if (!ok) throw new Error('未能写入手机相册');
      return `${stem}.${ext}`;
    }
    // Browser fallback download
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${stem}.${ext}`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return `${stem}.${ext}`;
  }

  function cleanStem(name) {
    return String(name || 'photo').replace(/\.[^.]+$/, '').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim().slice(0, 80) || 'photo';
  }

  async function openExportDialog(isCollage = false) {
    const dlg = document.getElementById('exportDialog');
    const body = document.getElementById('exportBody');
    const foot = document.getElementById('exportFoot');

    if (window.desktop?.dest) {
      exportCfg.folder = await window.desktop.dest();
    }
    const curItem = getCurrentPhotoItem();
    exportCfg.fileStem = isCollage ? 'FrameEXIF_Collage' : cleanStem(curItem.fileName) + '_exif';
    if (isCollage) exportCfg.scope = 'current';

    function render() {
      body.replaceChildren();
      foot.replaceChildren();
      const mk = (p, t, c, txt) => { const n = document.createElement(t); if (c) n.className = c; if (txt !== undefined) n.textContent = txt; p.appendChild(n); return n; };

      if (!isCollage) {
        const scCard = mk(body, 'div', 'f-col');
        mk(scCard, 'label', 'f-label', '导出范围');
        const scSeg = mk(scCard, 'div', 'seg');
        const opts = [
          ['current', '当前照片'],
          ...(AppState.queue.length > 1 ? [['batch', `批量全部 (${AppState.queue.length}张)`]] : []),
          ['slice', '全景切片']
        ];
        if (!opts.some(o => o[0] === exportCfg.scope)) exportCfg.scope = 'current';
        opts.forEach(([k, l]) => {
          const b = mk(scSeg, 'button', exportCfg.scope === k ? 'active' : '', l);
          b.onclick = () => { exportCfg.scope = k; render(); };
        });
      }

      const row2 = mk(body, 'div', 'f-grid-2');
      // Format
      const fCol = mk(row2, 'div', 'f-col');
      mk(fCol, 'label', 'f-label', '图片格式');
      const fSeg = mk(fCol, 'div', 'seg');
      [['jpg', 'JPG 95%'], ['png', 'PNG 无损']].forEach(([k, l]) => {
        const b = mk(fSeg, 'button', exportCfg.format === k ? 'active' : '', l);
        b.onclick = () => { exportCfg.format = k; render(); };
      });

      // Resolution
      const rCol = mk(row2, 'div', 'f-col');
      mk(rCol, 'label', 'f-label', '分辨率');
      const rSeg = mk(rCol, 'div', 'seg');
      [['orig', '高清原分辨率'], ['4k', '4K 社交优化']].forEach(([k, l]) => {
        const b = mk(rSeg, 'button', exportCfg.resolution === k ? 'active' : '', l);
        b.onclick = () => { exportCfg.resolution = k; render(); };
      });

      if (!isCollage && exportCfg.scope === 'slice') {
        const slCol = mk(body, 'div', 'f-col');
        mk(slCol, 'label', 'f-label', '全景水平切片张数');
        const sel = mk(slCol, 'select', 'select');
        for (let i = 2; i <= 9; i++) sel.add(new Option(`${i} 张切片`, String(i)));
        sel.value = String(exportCfg.sliceCount);
        sel.onchange = () => { exportCfg.sliceCount = Number(sel.value); };
      } else if (!isCollage) {
        const soCol = mk(body, 'div', 'f-col');
        mk(soCol, 'label', 'f-label', '导出画幅比例（可选留白适配社交平台）');
        const soSeg = mk(soCol, 'div', 'seg');
        [['', '模板原比例'], ['3:4', '小红书 3:4'], ['4:5', 'IG 4:5'], ['1:1', '朋友圈 1:1']].forEach(([k, l]) => {
          const b = mk(soSeg, 'button', exportCfg.socialRatio === k ? 'active' : '', l);
          b.onclick = () => { exportCfg.socialRatio = k; render(); };
        });
      }

      // Naming
      const nCol = mk(body, 'div', 'f-col');
      if (exportCfg.scope === 'batch') {
        mk(nCol, 'label', 'f-label', '批量命名规则');
        const nSel = mk(nCol, 'select', 'select');
        nSel.add(new Option('01_原文件名_exif', 'num'));
        nSel.add(new Option('原文件名_exif', 'src'));
        nSel.value = exportCfg.nameOrder;
        nSel.onchange = () => { exportCfg.nameOrder = nSel.value; };
      } else {
        mk(nCol, 'label', 'f-label', '导出文件名');
        const stemInp = mk(nCol, 'input', 'input');
        stemInp.value = exportCfg.fileStem;
        stemInp.oninput = () => { exportCfg.fileStem = stemInp.value; };
      }

      // Windows custom export folder
      if (window.desktop?.select) {
        const dCol = mk(body, 'div', 'f-col');
        mk(dCol, 'label', 'f-label', '保存目录（Windows）');
        const dRow = mk(dCol, 'div', 'f-row');
        const dTxt = mk(dRow, 'span', 'pill pill-muted', exportCfg.folder || '尚未选择，导出时询问');
        dTxt.style.flex = '1'; dTxt.style.overflow = 'hidden'; dTxt.style.textOverflow = 'ellipsis';
        const dBtn = mk(dRow, 'button', 'btn btn-sm', '选择文件夹…');
        dBtn.onclick = async () => {
          const dir = await window.desktop.select();
          if (dir) { exportCfg.folder = dir; render(); }
        };
      }

      const statusBox = mk(body, 'div', 'f-col');
      statusBox.id = 'exportStatusBox';

      // Footer buttons
      const cancelBtn = mk(foot, 'button', 'btn', '取消');
      cancelBtn.onclick = () => { if (busy) cancelled = true; else dlg.close(); };

      if (window.desktop?.reveal && exportCfg.folder) {
        const rev = mk(foot, 'button', 'btn', '打开文件夹');
        rev.onclick = () => window.desktop.reveal();
      }

      const goBtn = mk(foot, 'button', 'btn btn-accent', busy ? '正在导出…' : '立即导出');
      goBtn.disabled = busy;
      goBtn.onclick = () => runExport(isCollage, statusBox, goBtn, cancelBtn);
    }

    render();
    if (!dlg.open) dlg.showModal();
  }

  async function runExport(isCollage, statusBox, goBtn, cancelBtn) {
    if (window.desktop?.select && !exportCfg.folder) {
      const dir = await window.desktop.select();
      if (!dir) return;
      exportCfg.folder = dir;
    }
    busy = true; cancelled = false;
    goBtn.disabled = true; goBtn.textContent = '正在导出…';
    cancelBtn.textContent = '停止';
    const maxEdge = exportCfg.resolution === '4k' ? 4096 : 0;
    const ext = exportCfg.format;
    statusBox.replaceChildren();
    const msgEl = document.createElement('div');
    msgEl.style.fontSize = '12.5px'; msgEl.style.color = 'var(--text-2)';
    const prog = document.createElement('progress');
    prog.style.width = '100%'; prog.style.accentColor = 'var(--accent)';
    statusBox.append(msgEl, prog);

    try {
      const workC = Pipeline.makeCanvas(1, 1);
      if (isCollage) {
        prog.max = 1; prog.value = 0;
        msgEl.textContent = '正在高清渲染拼图…';
        await new Promise(r => setTimeout(r, 20));
        Pipeline.renderCollage(workC, maxEdge || 3600, null);
        const blob = await canvasToBlob(workC, ext);
        const saved = await saveBlobToPlatform(cleanStem(exportCfg.fileStem), ext, blob);
        prog.value = 1;
        msgEl.textContent = `✓ 已导出拼图：${saved} (${workC.width}×${workC.height})`;
        showToast('拼图导出成功');
      } else if (exportCfg.scope === 'batch' && AppState.queue.length) {
        prog.max = AppState.queue.length;
        let done = 0;
        for (let i = 0; i < AppState.queue.length; i++) {
          if (cancelled) break;
          const item = AppState.queue[i];
          msgEl.textContent = `正在导出 (${i + 1}/${AppState.queue.length})：${item.fileName}`;
          prog.value = i;
          await new Promise(r => setTimeout(r, 16));
          Pipeline.renderPhoto(workC, item, {
            maxEdge,
            forceOutputRatio: exportCfg.socialRatio || null
          });
          const blob = await canvasToBlob(workC, ext);
          const baseName = cleanStem(item.fileName);
          const stem = exportCfg.nameOrder === 'num'
            ? `${String(i + 1).padStart(2, '0')}_${baseName}_exif`
            : `${baseName}_exif`;
          await saveBlobToPlatform(stem, ext, blob);
          done++;
          prog.value = done;
        }
        msgEl.textContent = cancelled ? `已停止，完成 ${done}/${AppState.queue.length} 张` : `✓ 批量导出完成，共 ${done} 张`;
        showToast(`已导出 ${done} 张照片`);
      } else if (exportCfg.scope === 'slice') {
        const n = Math.max(2, Math.min(9, exportCfg.sliceCount || 3));
        prog.max = n;
        const item = getCurrentPhotoItem();
        msgEl.textContent = '正在渲染全景母图…';
        await new Promise(r => setTimeout(r, 16));
        Pipeline.renderPhoto(workC, item, { maxEdge });
        const sw = Math.floor(workC.width / n);
        const tileC = Pipeline.makeCanvas(sw, workC.height);
        const tctx = tileC.getContext('2d');
        for (let i = 0; i < n; i++) {
          if (cancelled) break;
          const cw = i === n - 1 ? workC.width - sw * i : sw;
          tileC.width = cw; tileC.height = workC.height;
          tctx.drawImage(workC, sw * i, 0, cw, workC.height, 0, 0, cw, workC.height);
          const blob = await canvasToBlob(tileC, ext);
          await saveBlobToPlatform(`${cleanStem(exportCfg.fileStem)}_slice_${i + 1}`, ext, blob);
          prog.value = i + 1;
        }
        msgEl.textContent = `✓ 已导出 ${n} 张全景切片`;
        showToast(`全景 ${n} 连切片导出完成`);
      } else {
        prog.max = 1; prog.value = 0;
        const item = getCurrentPhotoItem();
        msgEl.textContent = '正在渲染高清成品…';
        await new Promise(r => setTimeout(r, 16));
        Pipeline.renderPhoto(workC, item, {
          maxEdge,
          forceOutputRatio: exportCfg.socialRatio || null
        });
        const blob = await canvasToBlob(workC, ext);
        const saved = await saveBlobToPlatform(cleanStem(exportCfg.fileStem), ext, blob);
        prog.value = 1;
        msgEl.textContent = `✓ 已保存：${saved} (${workC.width}×${workC.height})`;
        showToast(`已导出：${saved}`);
      }
    } catch (err) {
      msgEl.textContent = '导出失败：' + (err?.message || '未知错误');
      msgEl.style.color = 'var(--danger)';
    } finally {
      busy = false;
      goBtn.disabled = false; goBtn.textContent = '再次导出';
      cancelBtn.textContent = '关闭';
    }
  }

  // ==================== Auto Update Push Popup & Settings ====================
  let updateState = { busy: false, status: '', text: '', nextVer: '', manual: false };

  function openUpdatePushDialog(version, notes) {
    const dlg = document.getElementById('updatePushDialog');
    const title = document.getElementById('updPushTitle');
    const body = document.getElementById('updPushBody');
    const foot = document.getElementById('updPushFoot');
    if (!dlg || !body || !foot) return;

    title.textContent = `发现新版本 ${version}`;
    body.replaceChildren();
    foot.replaceChildren();
    const mk = (p, t, c, txt) => { const n = document.createElement(t); if (c) n.className = c; if (txt !== undefined) n.textContent = txt; p.appendChild(n); return n; };

    const verRow = mk(body, 'div', 'f-row');
    mk(verRow, 'span', 'pill pill-muted', `当前 v${APP_VERSION}`);
    mk(verRow, 'span', '', '→');
    mk(verRow, 'span', 'pill pill-ok', `最新 ${version}`);

    const notesBox = mk(body, 'div', 'p-card');
    notesBox.style.maxHeight = '220px';
    notesBox.style.overflowY = 'auto';
    const notesTxt = mk(notesBox, 'div', '', (notes || '包含交互体验优化与问题修复，建议升级。').trim());
    notesTxt.style.cssText = 'white-space:pre-wrap;line-height:1.65;font-size:12.5px;color:var(--text-2);';

    const progEl = mk(body, 'div', '');
    progEl.id = 'updPushProgress';
    progEl.style.cssText = 'font-size:12.5px;color:var(--accent);font-weight:600;';
    if (updateState.status === 'progress' || updateState.status === 'retry' || updateState.status === 'error') {
      progEl.textContent = updateState.text;
      if (updateState.status === 'error') progEl.style.color = 'var(--danger)';
    }

    // Dismiss checkboxes ("不再提示")
    const optBox = mk(body, 'div', 'f-col');
    optBox.style.gap = '6px';
    const mkChk = (labelText, checked) => {
      const lbl = mk(optBox, 'label', 'f-row');
      lbl.style.cursor = 'pointer';
      lbl.style.fontSize = '12px';
      lbl.style.color = 'var(--text-2)';
      const cb = mk(lbl, 'input');
      cb.type = 'checkbox';
      cb.checked = checked;
      cb.style.accentColor = 'var(--accent)';
      mk(lbl, 'span', '', labelText);
      return cb;
    };
    const skipVerChk = mkChk(`不再提示此版本 (${version})`, AppState.ui.dismissedVersion === version);
    const muteAllChk = mkChk('不再自动弹出更新提醒（仍可在设置中手动检查）', !AppState.ui.autoUpdate);

    const saveDismissPrefs = () => {
      if (skipVerChk.checked) AppState.ui.dismissedVersion = version;
      else if (AppState.ui.dismissedVersion === version) AppState.ui.dismissedVersion = '';
      if (muteAllChk.checked) AppState.ui.autoUpdate = false;
      persistAll();
    };

    const laterBtn = mk(foot, 'button', 'btn', '稍后再说');
    laterBtn.onclick = () => { saveDismissPrefs(); dlg.close(); };

    const dlBtn = mk(foot, 'button', 'btn btn-accent', updateState.busy ? '正在下载…' : `立即更新 ${version}`);
    dlBtn.disabled = updateState.busy;
    dlBtn.onclick = () => {
      AppState.ui.dismissedVersion = '';
      persistAll();
      requestUpdate(version, true);
    };

    const closeBtn = document.getElementById('updPushClose');
    if (closeBtn) closeBtn.onclick = () => { saveDismissPrefs(); dlg.close(); };

    if (!dlg.open) dlg.showModal();
  }

  window.updateResult = (state, text, version) => {
    updateState.busy = state === 'progress';
    updateState.status = state;
    updateState.text = text || '';
    if (version) updateState.nextVer = version;

    const box = document.getElementById('updateStatusBox');
    if (box) renderUpdateBox(box);

    const pushDlg = document.getElementById('updatePushDialog');
    const progEl = document.getElementById('updPushProgress');
    if (pushDlg && pushDlg.open && progEl) {
      progEl.textContent = updateState.text;
      progEl.style.color = state === 'error' ? 'var(--danger)' : 'var(--accent)';
      const dlBtn = pushDlg.querySelector('.btn-accent');
      if (dlBtn) {
        dlBtn.disabled = updateState.busy;
        dlBtn.textContent = updateState.busy ? '正在下载…' : (state === 'retry' ? '重新安装' : `立即更新 ${updateState.nextVer}`);
      }
    }

    // Automatically push popup when a new version is found (unless user checked "不再提示")
    if (state === 'new' && version) {
      const skippedThis = AppState.ui.dismissedVersion === version;
      const shouldShow = updateState.manual || (AppState.ui.autoUpdate && !skippedThis);
      if (shouldShow) {
        openUpdatePushDialog(version, text);
      }
    }
  };

  function requestUpdate(v = '', manual = false) {
    if (updateState.busy) return;
    updateState.manual = manual;
    window.updateResult('progress', v ? '正在下载并校验安装包…' : '正在检查 GitHub 最新正式版…', '');
    if (window.desktop?.update) {
      window.desktop.update(v).then(r => window.updateResult(...r)).catch(() => window.updateResult('error', '无法连接 GitHub 或校验失败，请稍后重试。', ''));
    } else if (window.Gallery?.checkUpdate) {
      window.Gallery.checkUpdate(v);
    } else {
      window.updateResult('ok', `当前为浏览器预览环境 · 影框 EXIF Pro v${APP_VERSION}`, '');
    }
  }

  function renderUpdateBox(box) {
    box.replaceChildren();
    const mk = (p, t, c, txt) => { const n = document.createElement(t); if (c) n.className = c; if (txt !== undefined) n.textContent = txt; p.appendChild(n); return n; };
    if (updateState.text) {
      const p = mk(box, 'div', '', updateState.text);
      p.style.cssText = 'font-size:12px;color:var(--text-2);white-space:pre-wrap;line-height:1.6;';
    }
    const row = mk(box, 'div', 'f-row');
    const chk = mk(row, 'button', 'btn btn-sm', updateState.busy ? '检查中…' : `检查更新 (当前 v${APP_VERSION})`);
    chk.disabled = updateState.busy;
    chk.onclick = () => requestUpdate('', true);
    if ((updateState.status === 'new' || updateState.status === 'retry') && updateState.nextVer) {
      const dl = mk(row, 'button', 'btn btn-sm btn-accent', `下载并安装 ${updateState.nextVer}`);
      dl.onclick = () => openUpdatePushDialog(updateState.nextVer, updateState.text);
    }
    if (AppState.ui.dismissedVersion) {
      const resetSkip = mk(row, 'button', 'btn btn-sm btn-ghost', `已忽略 ${AppState.ui.dismissedVersion} · 恢复提醒`);
      resetSkip.onclick = () => {
        AppState.ui.dismissedVersion = '';
        persistAll();
        renderUpdateBox(box);
        showToast('已恢复版本更新提醒');
      };
    }
  }

  function openSettingsDialog(onThemeApply) {
    const dlg = document.getElementById('settingsDialog');
    const body = document.getElementById('settingsBody');
    body.replaceChildren();
    const mk = (p, t, c, txt) => { const n = document.createElement(t); if (c) n.className = c; if (txt !== undefined) n.textContent = txt; p.appendChild(n); return n; };

    // Theme Mode
    const tCard = mk(body, 'div', 'p-card');
    mk(mk(tCard, 'div', 'p-card-head'), 'span', 'p-card-title', '界面主题风格');
    const seg = mk(tCard, 'div', 'seg');
    [['dark', '暗夜暗房'], ['light', '画廊浅白'], ['warm', '胶片暖暗']].forEach(([k, l]) => {
      const b = mk(seg, 'button', AppState.ui.mode === k ? 'active' : '', l);
      b.onclick = () => { AppState.ui.mode = k; persistAll(); onThemeApply(); openSettingsDialog(onThemeApply); };
    });

    // Accent Color
    const aRow = mk(tCard, 'div', 'f-row');
    mk(aRow, 'span', 'f-label', '强调色');
    ['#ff6b4a', '#e2001a', '#f26522', '#3b82f6', '#10b981', '#a855f7'].forEach(hex => {
      const sw = mk(aRow, 'button', 'btn btn-sm btn-icon');
      sw.style.background = hex;
      sw.style.borderColor = AppState.ui.accent === hex ? '#fff' : 'transparent';
      sw.onclick = () => { AppState.ui.accent = hex; persistAll(); onThemeApply(); openSettingsDialog(onThemeApply); };
    });
    const customC = mk(aRow, 'input', 'swatch-input'); customC.type = 'color'; customC.value = AppState.ui.accent;
    customC.oninput = () => { AppState.ui.accent = customC.value; persistAll(); onThemeApply(); };

    // Seasonal Holiday Archive Switch (Scheme A)
    const hCard = mk(body, 'div', 'p-card');
    mk(mk(hCard, 'div', 'p-card-head'), 'span', 'p-card-title', '节日限定相框显示策略');
    const hRow = mk(hCard, 'div', 'toggle-row');
    mk(hRow, 'span', '', '显示全部往期 / 未来节日限定框（延迟修图归档）');
    const hsw = mk(hRow, 'label', 'sw');
    const hcb = mk(hsw, 'input'); hcb.type = 'checkbox'; hcb.checked = !!AppState.ui.showAllHolidays;
    mk(hsw, 'span', 'sw-track');
    hcb.onchange = () => {
      AppState.ui.showAllHolidays = hcb.checked;
      persistAll();
      if (window.FrameEXIF?.renderPlaza) window.FrameEXIF.renderPlaza();
      showToast(hcb.checked ? '已展开全部 8 大节日限定归档' : '已恢复为仅展示当季节日限定（收藏项永久保留）');
    };
    const hHint = mk(hCard, 'small', '', '默认仅在各节日前后 15 天自动解锁并置顶；活动期内点 ♥ 收藏的限定框将永久保留。');
    hHint.style.color = 'var(--text-3)';

    // Auto Update Card
    const uCard = mk(body, 'div', 'p-card');
    mk(mk(uCard, 'div', 'p-card-head'), 'span', 'p-card-title', '软件版本与自动更新');
    const autoRow = mk(uCard, 'div', 'toggle-row');
    mk(autoRow, 'span', '', '启动时自动检查更新');
    const sw = mk(autoRow, 'label', 'sw');
    const cb = mk(sw, 'input'); cb.type = 'checkbox'; cb.checked = AppState.ui.autoUpdate;
    mk(sw, 'span', 'sw-track');
    cb.onchange = () => { AppState.ui.autoUpdate = cb.checked; persistAll(); };
    const uBox = mk(uCard, 'div', 'f-col'); uBox.id = 'updateStatusBox';
    renderUpdateBox(uBox);

    // Legal shortcut
    const lBtn = mk(body, 'button', 'btn', '查看用户许可协议与 Lensfun 数据库声明');
    lBtn.onclick = () => { dlg.close(); document.getElementById('btnPlazaLegal').click(); };

    if (!dlg.open) dlg.showModal();
  }

  return { openExportDialog, openSettingsDialog, requestUpdate };
})();
