// ============================================================================
// FrameEXIF Pro 5.0 - Unified Render Pipeline & Collage Engine
// Single render path guarantees 100% Preview === Export fidelity
// ============================================================================

const Pipeline = (() => {
  const imageCache = new Map(); // src -> HTMLImageElement

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }

  function loadImageCached(src) {
    if (!src) return Promise.resolve(null);
    if (imageCache.has(src)) {
      const im = imageCache.get(src);
      if (im.complete && im.naturalWidth > 0) return Promise.resolve(im);
    }
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => { imageCache.set(src, im); resolve(im); };
      im.onerror = reject;
      im.src = src;
    });
  }

  // Apply per-photo crop, straighten (auto-trim empty corners), 90° rotate & flip
  function applyCropTransform(img, crop, maxEdge) {
    const sw = img.naturalWidth || img.width;
    const sh = img.naturalHeight || img.height;
    if (!sw || !sh) return img;
    const isIdentity = !crop || (
      !crop.angle && !crop.flipX && !crop.flipY && !crop.tilt &&
      crop.wide === 100 && crop.tall === 100 && crop.cx === 50 && crop.cy === 50 && !crop.ratio
    );
    if (isIdentity) {
      if (!maxEdge || Math.max(sw, sh) <= maxEdge) return img;
      const k = maxEdge / Math.max(sw, sh);
      const out = makeCanvas(sw * k, sh * k);
      const ctx = out.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, out.width, out.height);
      return out;
    }

    const quarter = ((crop.angle || 0) % 360 + 360) % 360;
    const rot90 = quarter === 90 || quarter === 270;
    const rw = rot90 ? sh : sw;
    const rh = rot90 ? sw : sh;
    const scale = maxEdge ? Math.min(1, maxEdge / Math.max(rw, rh)) : 1;
    const tw = Math.max(1, Math.round(rw * scale));
    const th = Math.max(1, Math.round(rh * scale));

    const stage = makeCanvas(tw, th);
    const sctx = stage.getContext('2d');
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = 'high';
    sctx.translate(tw / 2, th / 2);
    sctx.rotate((quarter * Math.PI) / 180);
    sctx.scale(crop.flipX ? -1 : 1, crop.flipY ? -1 : 1);
    const dw = rot90 ? th : tw;
    const dh = rot90 ? tw : th;
    sctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);

    // Straighten tilt (auto-scale to trim transparent corners)
    let work = stage;
    const tiltRad = ((crop.tilt || 0) * Math.PI) / 180;
    if (Math.abs(tiltRad) > 0.0005) {
      const absC = Math.abs(Math.cos(tiltRad)), absS = Math.abs(Math.sin(tiltRad));
      const zoom = Math.max(absC + absS * (th / tw), absC + absS * (tw / th));
      const tilted = makeCanvas(tw, th);
      const tctx = tilted.getContext('2d');
      tctx.translate(tw / 2, th / 2);
      tctx.rotate(tiltRad);
      tctx.scale(zoom, zoom);
      tctx.drawImage(stage, -tw / 2, -th / 2);
      work = tilted;
    }

    // Crop window + optional ratio lock
    let cw = Math.max(10, Math.round(work.width * ((crop.wide ?? 100) / 100)));
    let ch = Math.max(10, Math.round(work.height * ((crop.tall ?? 100) / 100)));
    if (crop.ratio) {
      const [a, b] = crop.ratio.split(':').map(Number);
      if (a > 0 && b > 0) {
        const target = a / b;
        if (cw / ch > target) cw = Math.round(ch * target);
        else ch = Math.round(cw / target);
      }
    }
    const maxX = Math.max(0, work.width - cw);
    const maxY = Math.max(0, work.height - ch);
    const sx = Math.round(maxX * ((crop.cx ?? 50) / 100));
    const sy = Math.round(maxY * ((crop.cy ?? 50) / 100));
    const finalC = makeCanvas(cw, ch);
    finalC.getContext('2d').drawImage(work, sx, sy, cw, ch, 0, 0, cw, ch);
    return finalC;
  }

  // Render a single template frame onto `canvas`
  function renderTemplateCore(canvas, img, tplId, params, meta, show, maxEdge, hideAllText = false, extraCtx = {}) {
    const tpl = TEMPLATE_MAP.get(tplId) || TEMPLATE_CATALOG[0];
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    let srcImg = img;
    if (maxEdge && Math.max(iw, ih) > maxEdge) {
      const k = maxEdge / Math.max(iw, ih);
      const resized = makeCanvas(iw * k, ih * k);
      const rctx = resized.getContext('2d');
      rctx.imageSmoothingEnabled = true;
      rctx.imageSmoothingQuality = 'high';
      rctx.drawImage(img, 0, 0, resized.width, resized.height);
      srcImg = resized;
    }

    const effShow = hideAllText
      ? { camera: false, lens: false, film: false, params: false, date: false }
      : {
          camera: show.camera !== false,
          lens: show.lens !== false,
          film: show.film !== false,
          params: show.params !== false,
          date: show.date !== false
        };
    const effMeta = hideAllText ? {} : {
      ...meta,
      signature: show.signature === false ? '' : (meta.signature || '')
    };

    const ctx = canvas.getContext('2d');
    const origFillText = ctx.fillText;
    const origStrokeText = ctx.strokeText;
    if (hideAllText) {
      ctx.fillText = () => {};
      ctx.strokeText = () => {};
    }

    try {
      if (tpl.engine === 'core') {
        FrameEXIFCore22.render(canvas, srcImg, tpl.id, {
          ...params,
          meta: effMeta,
          show: effShow
        });
      } else if (tpl.engine === 'naiwa') {
        FrameEXIFNaiwaArt16.render(canvas, srcImg, tpl.id, {
          ...params,
          meta: effMeta,
          show: effShow
        });
      } else if (tpl.engine === 'xmas') {
        FrameEXIFXmas16.render(canvas, srcImg, tpl.id, {
          ...params,
          meta: effMeta,
          show: effShow
        });
      } else if (tpl.engine === 'holiday') {
        const hOpts = {
          ...params,
          meta: effMeta,
          show: effShow
        };
        if (!FrameEXIFHolidays.render(canvas, srcImg, tpl.id, hOpts) && typeof FrameEXIFHolidaysExtra !== 'undefined') {
          FrameEXIFHolidaysExtra.render(canvas, srcImg, tpl.id, hOpts);
        }
      } else if (tpl.engine === 'fineart') {
        FrameEXIFFineArt.render(canvas, srcImg, tpl.id, {
          ...params,
          meta: effMeta,
          show: effShow
        });
      } else {
        LegacyEngine.renderLegacy(canvas, srcImg, tpl.id, {
          params,
          meta: effMeta,
          show: effShow,
          hideAllText,
          queue: extraCtx.queue || [],
          activeIdx: extraCtx.activeIdx || 0,
          global: { ratio: '' }
        }, maxEdge || Math.max(iw, ih));
      }
    } finally {
      ctx.fillText = origFillText;
      ctx.strokeText = origStrokeText;
    }

    // Clamp max output edge if requested (for fast preview/thumbnails)
    if (maxEdge && Math.max(canvas.width, canvas.height) > maxEdge) {
      const k = maxEdge / Math.max(canvas.width, canvas.height);
      const copy = makeCanvas(canvas.width * k, canvas.height * k);
      const c2 = copy.getContext('2d');
      c2.imageSmoothingEnabled = true;
      c2.imageSmoothingQuality = 'high';
      c2.drawImage(canvas, 0, 0, copy.width, copy.height);
      canvas.width = copy.width;
      canvas.height = copy.height;
      canvas.getContext('2d').drawImage(copy, 0, 0);
    }
  }

  // Render Spread (左右对页 / 上下对页)
  function buildSpreadCanvas(photoItem, maxEdge) {
    const sp = AppState.tools.spread;
    if (!sp) return null;
    const img1 = applyCropTransform(photoItem.img, photoItem.crop, maxEdge);
    const hasNext = hasRealPhotos() && AppState.queue.length > 1;
    const nextItem = hasNext ? AppState.queue[(AppState.activeIdx + 1) % AppState.queue.length] : null;
    const img2 = nextItem ? applyCropTransform(nextItem.img, nextItem.crop, maxEdge) : null;
    const gap = Math.round(Math.min(img1.width, img1.height) * ((AppState.tools.mat.space ?? 2) / 100));

    if (sp === 'horizontal') {
      if (img2) {
        const h = Math.min(img1.height, img2.height);
        const w1 = Math.round(img1.width * (h / img1.height));
        const w2 = Math.round(img2.width * (h / img2.height));
        const out = makeCanvas(w1 + w2 + gap, h);
        const c = out.getContext('2d');
        c.fillStyle = AppState.tools.mat.backColor || '#f5f1e9';
        c.fillRect(0, 0, out.width, out.height);
        c.drawImage(img1, 0, 0, w1, h);
        c.drawImage(img2, w1 + gap, 0, w2, h);
        return out;
      } else {
        // Split single image into left/right diptych
        const half = Math.floor(img1.width / 2);
        const out = makeCanvas(img1.width + gap, img1.height);
        const c = out.getContext('2d');
        c.fillStyle = AppState.tools.mat.backColor || '#f5f1e9';
        c.fillRect(0, 0, out.width, out.height);
        c.drawImage(img1, 0, 0, half, img1.height, 0, 0, half, img1.height);
        c.drawImage(img1, half, 0, img1.width - half, img1.height, half + gap, 0, img1.width - half, img1.height);
        return out;
      }
    } else {
      if (img2) {
        const w = Math.min(img1.width, img2.width);
        const h1 = Math.round(img1.height * (w / img1.width));
        const h2 = Math.round(img2.height * (w / img2.width));
        const out = makeCanvas(w, h1 + h2 + gap);
        const c = out.getContext('2d');
        c.fillStyle = AppState.tools.mat.backColor || '#f5f1e9';
        c.fillRect(0, 0, out.width, out.height);
        c.drawImage(img1, 0, 0, w, h1);
        c.drawImage(img2, 0, h1 + gap, w, h2);
        return out;
      } else {
        const half = Math.floor(img1.height / 2);
        const out = makeCanvas(img1.width, img1.height + gap);
        const c = out.getContext('2d');
        c.fillStyle = AppState.tools.mat.backColor || '#f5f1e9';
        c.fillRect(0, 0, out.width, out.height);
        c.drawImage(img1, 0, 0, img1.width, half, 0, 0, img1.width, half);
        c.drawImage(img1, 0, half, img1.width, img1.height - half, 0, half + gap, img1.width, img1.height - half);
        return out;
      }
    }
  }

  // Apply Mat, Custom Background, Aspect Ratio Fit & Photo Calendar
  function applyFinishing(frameCanvas, meta, photoItem, forceOutputRatio = null) {
    const mat = AppState.tools.mat;
    const cal = AppState.tools.calendar;
    const ratioStr = forceOutputRatio !== null ? forceOutputRatio : AppState.tools.outputRatio;
    const hasMat = mat.enabled && (mat.top > 0 || mat.right > 0 || mat.bottom > 0 || mat.left > 0 || mat.depth > 0 || mat.back !== 'flat');
    const hasCal = !!cal.mode;
    const hasRatio = !!ratioStr;
    if (!hasMat && !hasCal && !hasRatio) return frameCanvas;

    const fw = frameCanvas.width, fh = frameCanvas.height;
    const base = Math.min(fw, fh);
    const pt = hasMat ? Math.round(base * (mat.top / 100)) : 0;
    const pr = hasMat ? Math.round(base * (mat.right / 100)) : 0;
    const pb = hasMat ? Math.round(base * (mat.bottom / 100)) : 0;
    const pl = hasMat ? Math.round(base * (mat.left / 100)) : 0;
    const calH = hasCal ? Math.round((fw + pl + pr) * (cal.mode === 'year' ? 0.52 : 0.24)) : 0;

    let cw = fw + pl + pr;
    let ch = fh + pt + pb + calH;
    let offX = pl, offY = pt;

    if (hasRatio) {
      let rw = 0, rh = 0;
      if (ratioStr === 'custom') {
        rw = Number(AppState.tools.customW) || 4;
        rh = Number(AppState.tools.customH) || 5;
      } else {
        [rw, rh] = ratioStr.split(':').map(Number);
      }
      if (rw > 0 && rh > 0) {
        const target = rw / rh;
        if (cw / ch < target) {
          const nw = Math.round(ch * target);
          offX += Math.round((nw - cw) / 2);
          cw = nw;
        } else {
          const nh = Math.round(cw / target);
          offY += Math.round((nh - ch) / 2);
          ch = nh;
        }
      }
    }

    const out = makeCanvas(cw, ch);
    const ctx = out.getContext('2d');
    LegacyEngine.syncStudioBg({
      back: hasMat ? mat.back : 'flat',
      backColor: mat.backColor || '#f5f1e9',
      texture: mat.backTextureKey || '',
      calendarMode: cal.mode || '',
      monthPick: cal.month || new Date().toISOString().slice(0, 7),
      week: cal.weekStart || '1',
      dateFollow: !!cal.dateFollow,
      dateInk: cal.accent || '#c24333'
    });
    LegacyEngine.paintBackground(ctx, cw, ch);

    if (hasMat && mat.depth > 0) {
      ctx.save();
      ctx.shadowColor = `rgba(0,0,0,${Math.min(0.6, mat.depth / 140).toFixed(2)})`;
      ctx.shadowBlur = Math.round(base * (mat.depth / 650));
      ctx.shadowOffsetY = Math.round(base * (mat.depth / 1800));
      ctx.fillStyle = '#000';
      ctx.fillRect(offX, offY, fw, fh);
      ctx.restore();
    }
    ctx.drawImage(frameCanvas, offX, offY, fw, fh);

    if (hasCal) {
      LegacyEngine.calendar(ctx, { date: meta.date || '' }, offY + fh + pb, cw, calH);
    }
    return out;
  }

  // Format dynamic EXIF token text for watermark layers
  function expandExifTokens(text, meta) {
    const cam = [meta.brand === 'CUSTOM' ? '' : meta.brand, meta.model].filter(Boolean).join(' ');
    const params = [meta.focal, meta.aperture, meta.shutter, meta.iso].filter(Boolean).join(' ');
    return String(text || '')
      .replace(/\{camera\}|\{机身\}/gi, cam)
      .replace(/\{brand\}|\{品牌\}/gi, meta.brand === 'CUSTOM' ? '' : (meta.brand || ''))
      .replace(/\{model\}|\{型号\}/gi, meta.model || '')
      .replace(/\{lens\}|\{镜头\}/gi, meta.lens || '')
      .replace(/\{film\}|\{胶卷\}/gi, meta.film || '')
      .replace(/\{params\}|\{参数\}/gi, params)
      .replace(/\{focal\}|\{焦距\}/gi, meta.focal || '')
      .replace(/\{aperture\}|\{光圈\}/gi, meta.aperture || '')
      .replace(/\{shutter\}|\{快门\}/gi, meta.shutter || '')
      .replace(/\{iso\}/gi, meta.iso || '')
      .replace(/\{date\}|\{日期\}/gi, meta.date || '')
      .replace(/\{place\}|\{地点\}/gi, meta.place || '')
      .replace(/\{signature\}|\{署名\}/gi, meta.signature || '');
  }

  // Draw all Free Watermark Layers onto canvas (supports text, exif, line, image + blend + opacity + rotation)
  function drawWatermarkLayers(canvas, layers, meta, interactiveOpts = null) {
    if (!layers || !layers.length) return;
    const ctx = canvas.getContext('2d');
    const cw = canvas.width, ch = canvas.height;
    const base = Math.min(cw, ch);

    layers.forEach((layer, idx) => {
      if (layer.hidden) return;
      const cx = (layer.x / 100) * cw;
      const cy = (layer.y / 100) * ch;
      const rot = ((layer.rotate || 0) * Math.PI) / 180;

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, (layer.opacity ?? 100) / 100));
      if (layer.blend && layer.blend !== 'source-over') {
        ctx.globalCompositeOperation = layer.blend;
      }
      ctx.translate(cx, cy);
      ctx.rotate(rot);

      let boxW = 0, boxH = 0;
      if (layer.kind === 'text' || layer.kind === 'exif') {
        const rawText = layer.kind === 'exif' ? expandExifTokens(layer.text, meta) : (layer.text || '');
        if (rawText.trim()) {
          const fs = Math.max(10, Math.round(base * ((layer.size || 32) / 1000)));
          const fontMap = {
            sans: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei UI", sans-serif',
            serif: 'Georgia, "Songti SC", "STSong", serif',
            mono: '"SF Mono", ui-monospace, Menlo, Consolas, monospace',
            hand: '"Kaiti SC", "STKaiti", Georgia, serif'
          };
          const ff = fontMap[layer.font || 'sans'] || fontMap.sans;
          ctx.font = `${layer.bold ? 700 : 500} ${fs}px ${ff}`;
          ctx.fillStyle = layer.color || '#ffffff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          if (layer.shadow) {
            ctx.shadowColor = 'rgba(0,0,0,0.55)';
            ctx.shadowBlur = Math.max(3, fs * 0.28);
            ctx.shadowOffsetY = Math.max(1, fs * 0.08);
          }
          const lines = rawText.split('\n');
          const lh = fs * 1.32;
          let maxW = 0;
          lines.forEach((ln, li) => {
            const ly = (li - (lines.length - 1) / 2) * lh;
            ctx.fillText(ln, 0, ly);
            maxW = Math.max(maxW, ctx.measureText(ln).width);
          });
          boxW = maxW + fs * 0.6;
          boxH = lines.length * lh + fs * 0.4;
        }
      } else if (layer.kind === 'line') {
        const lw = Math.max(12, Math.round(cw * ((layer.size || 24) / 100)));
        const lh = Math.max(1.5, Math.round(base * ((layer.thickness || 3) / 1000)));
        ctx.fillStyle = layer.color || '#ffffff';
        ctx.fillRect(-lw / 2, -lh / 2, lw, lh);
        boxW = lw + 12;
        boxH = Math.max(20, lh + 14);
      } else if (layer.kind === 'image' && layer.src) {
        const im = imageCache.get(layer.src);
        if (im && im.complete && im.naturalWidth > 0) {
          const targetW = Math.max(16, Math.round(cw * ((layer.size || 22) / 100)));
          const targetH = Math.max(16, Math.round(targetW * (im.naturalHeight / im.naturalWidth)));
          if (layer.tint && layer.tint !== 'none') {
            const tmp = makeCanvas(targetW, targetH);
            const tctx = tmp.getContext('2d');
            tctx.drawImage(im, 0, 0, targetW, targetH);
            tctx.globalCompositeOperation = 'source-in';
            tctx.fillStyle = layer.tint;
            tctx.fillRect(0, 0, targetW, targetH);
            ctx.drawImage(tmp, -targetW / 2, -targetH / 2, targetW, targetH);
          } else {
            ctx.drawImage(im, -targetW / 2, -targetH / 2, targetW, targetH);
          }
          boxW = targetW;
          boxH = targetH;
        }
      }

      // Draw selection frame ONLY in interactive preview mode (never on export!)
      if (interactiveOpts && interactiveOpts.selectedIdx === idx && boxW > 0) {
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = '#ff6b4a';
        ctx.lineWidth = Math.max(2, base * 0.0028);
        ctx.setLineDash([Math.max(5, base * 0.008), Math.max(4, base * 0.006)]);
        ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
        ctx.setLineDash([]);
        // Corner scale handle
        const hr = Math.max(6, base * 0.009);
        ctx.fillStyle = '#ff6b4a';
        ctx.beginPath();
        ctx.arc(boxW / 2, boxH / 2, hr, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = Math.max(1.5, base * 0.002);
        ctx.stroke();
      }
      ctx.restore();
    });

    // Draw magnetic alignment snap guides if actively dragging a layer
    if (interactiveOpts && interactiveOpts.guides) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 107, 74, 0.85)';
      ctx.lineWidth = Math.max(1.5, base * 0.002);
      ctx.setLineDash([6, 4]);
      if (interactiveOpts.guides.v !== null) {
        const gx = (interactiveOpts.guides.v / 100) * cw;
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, ch); ctx.stroke();
      }
      if (interactiveOpts.guides.h !== null) {
        const gy = (interactiveOpts.guides.h / 100) * ch;
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(cw, gy); ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Main unified single-photo render (used by BOTH live Preview and Export!)
  function renderPhoto(canvas, photoItem, opts = {}) {
    if (!photoItem || !photoItem.img) return false;
    const img = photoItem.img;
    if (img instanceof HTMLImageElement && (!img.complete || !img.naturalWidth)) return false;

    const maxEdge = opts.maxEdge || 0; // 0 = full original resolution
    const tplId = opts.tplId || AppState.activeTemplateId;
    const params = opts.params || getTemplateParams(tplId);
    const meta = opts.meta || resolveEffectiveMeta(photoItem, params);
    const show = opts.show || AppState.show;

    const sourceImg = AppState.tools.spread
      ? buildSpreadCanvas(photoItem, maxEdge)
      : applyCropTransform(img, photoItem.crop, maxEdge);

    const frameCanvas = makeCanvas(1, 1);
    renderTemplateCore(frameCanvas, sourceImg, tplId, params, meta, show, maxEdge, !!show.hideAllText, {
      queue: hasRealPhotos() ? AppState.queue.map(q => ({ ...resolveEffectiveMeta(q), img: q.img })) : [],
      activeIdx: AppState.activeIdx
    });

    const finished = applyFinishing(frameCanvas, meta, photoItem, opts.forceOutputRatio !== undefined ? opts.forceOutputRatio : null);
    canvas.width = finished.width;
    canvas.height = finished.height;
    canvas.getContext('2d').drawImage(finished, 0, 0);

    drawWatermarkLayers(canvas, AppState.layers, meta, opts.interactive || null);
    return true;
  }

  // Fast isolated thumbnail render for Plaza (does NOT mutate state!)
  function renderThumbnail(canvas, tplId, sampleImg, maxEdge = 380) {
    const tpl = TEMPLATE_MAP.get(tplId);
    if (!tpl || !sampleImg) return false;
    const params = getTemplateDefaults(tpl);
    const meta = {
      brand: 'LEICA', badgeVariant: 'leica_red', model: 'Q3 43',
      lens: 'APO-Summicron 43mm', focal: '43mm', aperture: 'F2.0',
      shutter: '1/1000s', iso: 'ISO100', date: '2026.12.22',
      film: tpl.cat === 'film' ? 'Kodak Portra 400' : (tpl.id === 'fuji_recipe' ? 'Classic Neg.' : ''),
      signature: 'FrameEXIF', title: '', subtitle: '', place: 'Tokyo, Japan', coords: '35.68, 139.69'
    };
    const show = { camera: true, lens: true, film: true, params: true, date: true, signature: true };
    renderTemplateCore(canvas, sampleImg, tplId, params, meta, show, maxEdge, false);
    return true;
  }

  // Collage Workshop Renderer (horizontal / vertical / grid / free + per-photo or whole-collage frame!)
  // Rule: NEVER inherits Photo #1's EXIF as the whole collage's EXIF!
  function renderCollage(canvas, maxEdge = 1600, interactive = null) {
    const col = AppState.collage;
    const items = col.items;
    if (!items.length) {
      canvas.width = 900; canvas.height = 600;
      const c = canvas.getContext('2d');
      c.fillStyle = '#181a20'; c.fillRect(0, 0, 900, 600);
      c.fillStyle = '#7b8294'; c.font = '600 24px sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('点击下方「添加照片」开始拼图', 450, 300);
      return false;
    }

    const scale = maxEdge ? maxEdge / 1600 : 1.5;
    const gap = Math.round(col.gap * scale);
    const margin = Math.round(col.margin * scale);
    const rad = Math.round(col.radius * scale);

    // Prepare each tile image (optionally applying its own independent frame!)
    const tiles = items.map(it => {
      const baseImg = applyCropTransform(it.photo.img, it.photo.crop, Math.round((maxEdge || 2400) * 0.8));
      if (col.perPhotoFrame && it.frameId) {
        const fc = makeCanvas(1, 1);
        const fParams = getTemplateParams(it.frameId);
        // Each sub-photo strictly uses ITS OWN EXIF metadata!
        const fMeta = resolveEffectiveMeta(it.photo, fParams);
        renderTemplateCore(fc, baseImg, it.frameId, fParams, fMeta, AppState.show, Math.round((maxEdge || 2400) * 0.75), !!AppState.show.hideAllText);
        return { it, img: fc };
      }
      return { it, img: baseImg };
    });

    const boardC = makeCanvas(1, 1);
    const bctx = boardC.getContext('2d');
    const cellRects = [];

    function drawCoverTile(ctx, tile, rx, ry, rw, rh) {
      ctx.save();
      roundRect(ctx, rx, ry, rw, rh, rad);
      ctx.clip();
      const im = tile.img;
      const iw = im.width || im.naturalWidth, ih = im.height || im.naturalHeight;
      const zoom = tile.it.zoom || 1;
      const cover = Math.max(rw / iw, rh / ih) * zoom;
      const dw = iw * cover, dh = ih * cover;
      const ox = ((tile.it.offsetX || 0) / 100) * rw;
      const oy = ((tile.it.offsetY || 0) / 100) * rh;
      ctx.drawImage(im, rx + (rw - dw) / 2 + ox, ry + (rh - dh) / 2 + oy, dw, dh);
      ctx.restore();
      cellRects.push({ x: rx, y: ry, w: rw, h: rh });
    }

    if (col.mode === 'horizontal') {
      const targetH = Math.round(900 * scale);
      const widths = tiles.map(t => Math.round(targetH * ((t.img.width || t.img.naturalWidth) / (t.img.height || t.img.naturalHeight))));
      const totalW = widths.reduce((a, b) => a + b, 0) + gap * (tiles.length - 1) + margin * 2;
      boardC.width = totalW; boardC.height = targetH + margin * 2;
      bctx.fillStyle = col.bg; bctx.fillRect(0, 0, boardC.width, boardC.height);
      let x = margin;
      tiles.forEach((t, i) => {
        drawCoverTile(bctx, t, x, margin, widths[i], targetH);
        x += widths[i] + gap;
      });
    } else if (col.mode === 'vertical') {
      const targetW = Math.round(1080 * scale);
      const heights = tiles.map(t => Math.round(targetW * ((t.img.height || t.img.naturalHeight) / (t.img.width || t.img.naturalWidth))));
      const totalH = heights.reduce((a, b) => a + b, 0) + gap * (tiles.length - 1) + margin * 2;
      boardC.width = targetW + margin * 2; boardC.height = totalH;
      bctx.fillStyle = col.bg; bctx.fillRect(0, 0, boardC.width, boardC.height);
      let y = margin;
      tiles.forEach((t, i) => {
        drawCoverTile(bctx, t, margin, y, targetW, heights[i]);
        y += heights[i] + gap;
      });
    } else if (col.mode === 'free') {
      const cw = Math.round(1400 * scale);
      const ch = Math.round(1400 * scale);
      boardC.width = cw; boardC.height = ch;
      bctx.fillStyle = col.bg; bctx.fillRect(0, 0, cw, ch);
      tiles.forEach((t, i) => {
        const fx = (t.it.freeX ?? (8 + (i % 2) * 46)) / 100 * cw;
        const fy = (t.it.freeY ?? (8 + Math.floor(i / 2) * 46)) / 100 * ch;
        const fw = (t.it.freeW ?? 42) / 100 * cw;
        const fh = (t.it.freeH ?? 42) / 100 * ch;
        drawCoverTile(bctx, t, fx, fy, fw, fh);
      });
    } else {
      // Grid mode
      const cols = Math.max(1, Math.min(4, Number(col.cols) || 2));
      const rows = Math.ceil(tiles.length / cols);
      const cw = Math.round(1400 * scale);
      const aspectMap = { '1:1': 1, '4:5': 0.8, '3:4': 0.75, '16:9': 16 / 9, '3:2': 1.5 };
      const ch = col.aspect && aspectMap[col.aspect]
        ? Math.round(cw / aspectMap[col.aspect])
        : Math.round(((cw - margin * 2 - gap * (cols - 1)) / cols) * rows + margin * 2 + gap * (rows - 1));
      boardC.width = cw; boardC.height = ch;
      bctx.fillStyle = col.bg; bctx.fillRect(0, 0, cw, ch);
      const cellW = (cw - margin * 2 - gap * (cols - 1)) / cols;
      const cellH = (ch - margin * 2 - gap * (rows - 1)) / rows;
      tiles.forEach((t, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        const rx = margin + c * (cellW + gap);
        const ry = margin + r * (cellH + gap);
        drawCoverTile(bctx, t, rx, ry, cellW, cellH);
      });
    }

    // Highlight selected collage cell in interactive mode
    if (interactive && col.selectedCell >= 0 && cellRects[col.selectedCell]) {
      const cr = cellRects[col.selectedCell];
      bctx.save();
      bctx.strokeStyle = '#ff6b4a';
      bctx.lineWidth = Math.max(3, Math.min(boardC.width, boardC.height) * 0.004);
      roundRect(bctx, cr.x, cr.y, cr.w, cr.h, rad);
      bctx.stroke();
      bctx.restore();
    }

    // Optional whole-collage frame (strictly neutral metadata — NEVER steals Photo #1's EXIF!)
    if (col.wholeFrameId && TEMPLATE_MAP.has(col.wholeFrameId)) {
      const fParams = getTemplateParams(col.wholeFrameId);
      const neutralMeta = {
        brand: AppState.gear.overrideCamera ? AppState.gear.brand : '',
        model: AppState.gear.overrideCamera ? AppState.gear.model : '',
        badgeVariant: AppState.gear.overrideCamera ? AppState.gear.badgeVariant : 'none',
        lens: AppState.gear.overrideLens ? AppState.gear.lens : '',
        focal: '', aperture: '', shutter: '', iso: '',
        date: '',
        film: AppState.gear.filmEnabled ? AppState.gear.filmValue : '',
        filmIsSim: AppState.gear.filmMode === 'sim',
        signature: AppState.gear.signature || '',
        title: AppState.gear.title || '',
        subtitle: AppState.gear.subtitle || '',
        place: AppState.gear.place || '',
        coords: AppState.gear.coords || ''
      };
      renderTemplateCore(canvas, boardC, col.wholeFrameId, fParams, neutralMeta, AppState.show, maxEdge, !!AppState.show.hideAllText);
    } else {
      if (maxEdge && Math.max(boardC.width, boardC.height) > maxEdge) {
        const k = maxEdge / Math.max(boardC.width, boardC.height);
        canvas.width = Math.round(boardC.width * k);
        canvas.height = Math.round(boardC.height * k);
        canvas.getContext('2d').drawImage(boardC, 0, 0, canvas.width, canvas.height);
      } else {
        canvas.width = boardC.width;
        canvas.height = boardC.height;
        canvas.getContext('2d').drawImage(boardC, 0, 0);
      }
    }

    // Whole-collage watermark layers (also neutral EXIF)
    drawWatermarkLayers(canvas, AppState.layers, { signature: AppState.gear.signature || '' }, null);
    return { cellRects, boardW: boardC.width, boardH: boardC.height };
  }

  return {
    makeCanvas,
    loadImageCached,
    imageCache,
    renderPhoto,
    renderThumbnail,
    renderCollage,
    expandExifTokens
  };
})();
