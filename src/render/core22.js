/**
 * FrameEXIF Pro 5.0 — Upgraded Core Photography Frames Renderer
 * Supports true per-template parameters, 45+ vector brand badges, and universal film/simulation display.
 */
(function (root) {
  'use strict';

  const paletteCache = new WeakMap();

  function extractPalette(img, count = 5) {
    const key = count;
    let map = paletteCache.get(img);
    if (!map) { map = new Map(); paletteCache.set(img, map); }
    if (map.has(key)) return map.get(key);
    try {
      const c = document.createElement('canvas');
      c.width = 48; c.height = 48;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, 48, 48);
      const data = ctx.getImageData(0, 0, 48, 48).data;
      const buckets = new Map();
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const qr = (r >> 4) << 4, qg = (g >> 4) << 4, qb = (b >> 4) << 4;
        const bk = (qr << 16) | (qg << 8) | qb;
        buckets.set(bk, (buckets.get(bk) || 0) + 1);
      }
      const sorted = Array.from(buckets.entries()).sort((a, b) => b[1] - a[1]);
      const chosen = [];
      for (const [bk] of sorted) {
        const r = (bk >> 16) & 255, g = (bk >> 8) & 255, b = bk & 255;
        const far = chosen.every(([cr, cg, cb]) => Math.hypot(r - cr, g - cg, b - cb) > (count > 5 ? 36 : 52));
        if (far) {
          chosen.push([r, g, b]);
          if (chosen.length >= count) break;
        }
      }
      while (chosen.length < count) {
        const idx = chosen.length * 42;
        chosen.push([60 + idx % 160, 66 + idx % 150, 74 + idx % 140]);
      }
      const hexes = chosen.map(([r, g, b]) => '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase());
      map.set(key, hexes);
      return hexes;
    } catch {
      return ['#2C3E50', '#7F8C8D', '#D35400', '#BDC3C7', '#1F2937', '#8E44AD', '#16A085', '#C0392B'].slice(0, count);
    }
  }

  function rrect(ctx, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawImgRounded(ctx, img, x, y, w, h, r) {
    if (r > 0) {
      ctx.save();
      rrect(ctx, x, y, w, h, r);
      ctx.clip();
      ctx.drawImage(img, x, y, w, h);
      ctx.restore();
    } else {
      ctx.drawImage(img, x, y, w, h);
    }
  }

  function drawGrain(ctx, w, h, dark) {
    ctx.save();
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.032)' : 'rgba(20,16,12,0.028)';
    let seed = 1954;
    const step = Math.max(8, Math.round(Math.min(w, h) / 68));
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        seed = (seed * 16807) % 2147483647;
        if ((seed & 3) === 0) ctx.fillRect(x + (seed % step), y + ((seed >> 4) % step), 1.5, 1.5);
      }
    }
    ctx.restore();
  }

  function drawSoftBackdrop(ctx, img, cw, ch, blurAmt = 36) {
    const dim = Math.max(8, Math.round(64 - (blurAmt / 80) * 48));
    const tiny = document.createElement('canvas');
    tiny.width = dim; tiny.height = dim;
    const tctx = tiny.getContext('2d');
    tctx.drawImage(img, 0, 0, dim, dim);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(tiny, -cw * 0.12, -ch * 0.12, cw * 1.24, ch * 1.24);
    ctx.fillStyle = 'rgba(12, 14, 18, 0.38)';
    ctx.fillRect(0, 0, cw, ch);
    ctx.restore();
  }

  function drawVectorBrand(ctx, meta, fallbackBrand, cx, cy, h, darkBg) {
    const variant = meta.badgeVariant && meta.badgeVariant !== 'none'
      ? meta.badgeVariant
      : (typeof getDefaultVariant === 'function' ? getDefaultVariant(meta.brand && meta.brand !== 'CUSTOM' ? meta.brand : fallbackBrand) : 'none');
    if (typeof drawBadgeVariant === 'function' && typeof measureBadgeWidth === 'function' && variant && variant !== 'none') {
      const bw = measureBadgeWidth(variant, h);
      drawBadgeVariant(ctx, variant, cx - bw / 2, cy - h / 2, h, darkBg);
      return bw;
    }
    const b = (meta.brand && meta.brand !== 'CUSTOM' ? meta.brand : fallbackBrand || 'LEICA').toUpperCase();
    ctx.save();
    if (b === 'LEICA') {
      ctx.fillStyle = '#E2001A';
      ctx.beginPath(); ctx.arc(cx, cy, h * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `italic 700 ${Math.round(h * 0.42)}px Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Leica', cx, cy + h * 0.03);
    } else {
      ctx.fillStyle = darkBg ? '#FFFFFF' : '#111111';
      ctx.font = `700 ${Math.round(h * 0.46)}px -apple-system, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(b.slice(0, 8), cx, cy);
    }
    ctx.restore();
    return h;
  }

  function renderCoreFrame(canvas, img, frameId, opts) {
    const { meta = {}, show = {}, pad = 10, fontScale = 100, radius = 0 } = opts;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const base = Math.min(iw, ih);
    const fS = fontScale / 100;
    const pR = pad / 100;
    const rPx = Math.round(base * (radius / 1000));
    const ctx = canvas.getContext('2d');

    const camStr = show.camera ? ((meta.brand && meta.brand !== 'CUSTOM' && meta.model && meta.model.toUpperCase().startsWith(meta.brand.toUpperCase())) ? meta.model : [meta.brand === 'CUSTOM' ? '' : meta.brand, meta.model].filter(Boolean).join(' ')) : '';
    const paramStr = show.params ? [meta.focal, meta.aperture, meta.shutter, meta.iso].filter(Boolean).join('  ') : '';
    const filmStr = (show.film && meta.film) ? meta.film : '';
    const lensStr = (show.lens && meta.lens) ? meta.lens : '';
    const dateSig = show.date ? [meta.date, meta.signature].filter(Boolean).join('  ·  ') : '';
    const subAll = [lensStr, filmStr, dateSig].filter(Boolean).join('  ·  ');
    const sans = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei UI", sans-serif';
    const mono = '"SF Mono", ui-monospace, Menlo, Consolas, monospace';

    // 1. 徕卡经典底栏 (unified white / dark / warm + barHeight + showLogo + showDivider + brandPos)
    if (frameId === 'leica_classic' || frameId === 'leica_white' || frameId === 'leica_dark') {
      const theme = opts.theme || (frameId === 'leica_dark' ? 'dark' : 'white');
      const isDark = theme === 'dark';
      const bgCol = theme === 'dark' ? '#0e0f12' : theme === 'warm' ? '#f6f3ec' : '#ffffff';
      const barScale = (opts.barHeight ?? 100) / 100;
      const barH = Math.round(base * (0.125 + pR * 0.22) * barScale);
      const side = Math.round(base * (pR * 0.22));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + barH;
      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const mx = side + Math.round(iw * 0.036);
      const cy = side + ih + barH * 0.5;
      const tMain = Math.round(base * 0.029 * fS);
      const tSub = Math.round(base * 0.019 * fS);
      const showLogo = opts.showLogo !== false;
      const showDivider = opts.showDivider !== false;
      const brandPos = opts.brandPos || 'split';

      if (brandPos === 'center') {
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        let topY = cy - barH * 0.14;
        if (showLogo) {
          const ms = Math.round(barH * 0.3);
          drawVectorBrand(ctx, meta, 'LEICA', canvas.width / 2, cy - barH * 0.22, ms, isDark);
          topY = cy + barH * 0.1;
        }
        ctx.fillStyle = isDark ? '#f4f4f6' : '#111114';
        ctx.font = `700 ${Math.round(tMain * 0.88)}px ${sans}`;
        ctx.fillText([camStr, paramStr].filter(Boolean).join('   |   ') || 'PHOTOGRAPH', canvas.width / 2, topY, iw * 0.9);
        if (subAll) {
          ctx.fillStyle = isDark ? '#8b8d94' : '#7a7d85';
          ctx.font = `400 ${tSub}px ${sans}`;
          ctx.fillText(subAll, canvas.width / 2, topY + tMain * 0.95, iw * 0.9);
        }
      } else {
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = isDark ? '#f4f4f6' : '#111114';
        ctx.font = `700 ${tMain}px ${sans}`;
        ctx.fillText(camStr || filmStr || 'PHOTOGRAPH', mx, subAll ? cy - tMain * 0.36 : cy, iw * 0.48);
        if (subAll) {
          ctx.fillStyle = isDark ? '#8b8d94' : '#7a7d85';
          ctx.font = `400 ${tSub}px ${sans}`;
          ctx.fillText(subAll, mx, cy + tMain * 0.52, iw * 0.48);
        }
        const rx = canvas.width - mx;
        ctx.textAlign = 'right';
        ctx.fillStyle = isDark ? '#e4e4e7' : '#18181b';
        ctx.font = `600 ${Math.round(tMain * 0.86)}px ${mono}`;
        if (paramStr) ctx.fillText(paramStr, rx, cy, iw * 0.36);
        const pW = paramStr ? Math.min(ctx.measureText(paramStr).width, iw * 0.36) : 0;
        const divX = rx - pW - Math.round(base * 0.024);
        if (showDivider && (paramStr || showLogo)) {
          ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.14)';
          ctx.lineWidth = Math.max(1, base * 0.0022);
          ctx.beginPath(); ctx.moveTo(divX, cy - barH * 0.24); ctx.lineTo(divX, cy + barH * 0.24); ctx.stroke();
        }
        if (showLogo) {
          const ms = Math.round(barH * 0.4);
          const badgeCX = divX - Math.round(base * 0.024) - ms * 0.7;
          drawVectorBrand(ctx, meta, 'LEICA', badgeCX, cy, ms, isDark);
        }
      }
      return true;
    }

    // 2. 哈苏大师底栏
    if (frameId === 'hasselblad_master') {
      const theme = opts.theme || 'white';
      const isDark = theme === 'dark';
      const bg = theme === 'dark' ? '#0f1013' : theme === 'warm' ? '#f7f5ef' : '#ffffff';
      const side = Math.round(base * (0.025 + pR * 0.3));
      const barH = Math.round(base * (0.14 + pR * 0.2));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + barH;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + barH * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#f3f4f6' : '#111111';
      ctx.font = `600 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      const rawBrand = (show.camera && meta.brand && meta.brand !== 'CUSTOM' ? meta.brand : 'HASSELBLAD').toUpperCase();
      const sp = ' '.repeat(Math.max(1, Math.min(3, Math.round(opts.letterSpacing ?? 1))));
      const word = rawBrand.split('').join(sp);
      ctx.fillText(word, canvas.width / 2, cy - barH * 0.16, iw * 0.9);
      if (opts.accentBar !== false) {
        ctx.fillStyle = '#F26522';
        ctx.fillRect(canvas.width / 2 - base * 0.024, cy + barH * 0.03, base * 0.048, Math.max(2, base * 0.0042));
      }
      const line2 = [show.camera && meta.model ? meta.model : '', lensStr, filmStr, paramStr, dateSig].filter(Boolean).join('   |   ');
      if (line2) {
        ctx.fillStyle = isDark ? '#9ca3af' : '#6b7280';
        ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
        ctx.fillText(line2, canvas.width / 2, cy + barH * 0.26, iw * 0.92);
      }
      return true;
    }

    // 3. 富士胶片配方框
    if (frameId === 'fuji_recipe') {
      const paper = opts.paper || 'warm';
      const isDark = paper === 'dark';
      const bg = paper === 'dark' ? '#141518' : paper === 'white' ? '#ffffff' : '#f8f6f1';
      const pillTone = opts.pillTone || 'classic';
      const toneColors = {
        classic: isDark ? '#e5e7eb' : '#272622',
        fuji_green: '#008c45',
        red: '#d62828',
        amber: '#c77d1b'
      };
      const accent = toneColors[pillTone] || toneColors.classic;
      const side = Math.round(base * (0.04 + pR * 0.45));
      const barH = Math.round(base * (0.15 + pR * 0.25));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + barH;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + barH * 0.5;
      const lx = side + Math.round(iw * 0.015);
      const rx = canvas.width - lx;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#f4f4f6' : '#1c1b18';
      ctx.font = `700 ${Math.round(base * 0.028 * fS)}px ${sans}`;
      ctx.fillText(camStr || 'FUJIFILM', lx, cy - barH * 0.14, iw * 0.52);
      const leftSub = [lensStr, dateSig].filter(Boolean).join('  ·  ');
      if (leftSub) {
        ctx.fillStyle = isDark ? '#9ca3af' : '#78756e';
        ctx.font = `400 ${Math.round(base * 0.018 * fS)}px ${sans}`;
        ctx.fillText(leftSub, lx, cy + barH * 0.17, iw * 0.52);
      }
      if (show.film && filmStr) {
        const pillText = filmStr.toUpperCase();
        ctx.font = `600 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
        const pw = Math.min(iw * 0.42, ctx.measureText(pillText).width + base * 0.032);
        const ph = Math.round(base * 0.038 * fS);
        const px = rx - pw, py = cy - barH * 0.14 - ph / 2;
        if (opts.pillStyle === 'solid') {
          ctx.fillStyle = accent;
          rrect(ctx, px, py, pw, ph, ph * 0.24);
          ctx.fill();
          ctx.fillStyle = (accent === '#e5e7eb') ? '#141518' : '#ffffff';
        } else {
          ctx.strokeStyle = accent;
          ctx.lineWidth = Math.max(1.2, base * 0.0025);
          rrect(ctx, px, py, pw, ph, ph * 0.24);
          ctx.stroke();
          ctx.fillStyle = accent;
        }
        ctx.textAlign = 'center';
        ctx.fillText(pillText, rx - pw / 2, cy - barH * 0.14 + 0.5, pw - base * 0.012);
      }
      if (paramStr) {
        ctx.textAlign = 'right';
        ctx.fillStyle = isDark ? '#a1a1aa' : '#57534e';
        ctx.font = `500 ${Math.round(base * 0.018 * fS)}px ${mono}`;
        ctx.fillText(paramStr, rx, cy + barH * 0.18, iw * 0.44);
      }
      return true;
    }

    // 4. 理光 GR 街拍框
    if (frameId === 'ricoh_gr') {
      const isDark = (opts.theme || 'dark') === 'dark';
      const side = Math.round(base * (0.022 + pR * 0.25));
      const barH = Math.round(base * (0.105 + pR * 0.16));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + barH;
      ctx.fillStyle = isDark ? '#0a0a0c' : '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + barH * 0.5;
      const lx = side + Math.round(iw * 0.025);
      let textStart = lx;
      if (opts.showLogo !== false) {
        const bw = drawVectorBrand(ctx, meta, 'RICOH', lx + barH * 0.36, cy, barH * 0.42, isDark);
        textStart = lx + Math.max(barH * 0.78, bw + base * 0.02);
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#e4e4e7' : '#18181b';
      ctx.font = `600 ${Math.round(base * 0.021 * fS)}px ${mono}`;
      ctx.fillText(camStr || '', textStart, cy, iw * 0.38);
      const rightTxt = [paramStr, filmStr, dateSig].filter(Boolean).join('  /  ');
      if (rightTxt) {
        ctx.textAlign = 'right';
        ctx.fillStyle = isDark ? '#8b8d94' : '#71717a';
        ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
        ctx.fillText(rightTxt, canvas.width - lx, cy, iw * 0.52);
      }
      return true;
    }

    // 5. 蔡司 / 索尼专业底栏
    if (frameId === 'zeiss_sony') {
      const isDark = (opts.theme || 'white') === 'dark';
      const side = Math.round(base * (pR * 0.2));
      const barH = Math.round(base * (0.125 + pR * 0.2));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + barH;
      ctx.fillStyle = isDark ? '#0f1116' : '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + barH * 0.5;
      const mx = side + Math.round(iw * 0.036);
      const tMain = Math.round(base * 0.028 * fS);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#f4f4f6' : '#111114';
      ctx.font = `700 ${tMain}px ${sans}`;
      ctx.fillText(camStr || '', mx, subAll ? cy - tMain * 0.34 : cy, iw * 0.48);
      if (subAll) {
        ctx.fillStyle = isDark ? '#9ca3af' : '#71717a';
        ctx.font = `400 ${Math.round(base * 0.018 * fS)}px ${sans}`;
        ctx.fillText(subAll, mx, cy + tMain * 0.52, iw * 0.48);
      }
      const rx = canvas.width - mx;
      ctx.textAlign = 'right';
      ctx.fillStyle = isDark ? '#e4e4e7' : '#18181b';
      ctx.font = `600 ${Math.round(tMain * 0.85)}px ${mono}`;
      if (paramStr) ctx.fillText(paramStr, rx, cy, iw * 0.36);
      const pW = paramStr ? Math.min(ctx.measureText(paramStr).width, iw * 0.36) : 0;
      const divX = rx - pW - base * 0.022;
      if (opts.showDivider !== false) {
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.14)';
        ctx.lineWidth = Math.max(1, base * 0.002);
        ctx.beginPath(); ctx.moveTo(divX, cy - barH * 0.24); ctx.lineTo(divX, cy + barH * 0.24); ctx.stroke();
      }
      if (opts.showLogo !== false) {
        const ms = Math.round(barH * 0.42);
        drawVectorBrand(ctx, meta, 'ZEISS', divX - base * 0.024 - ms * 0.65, cy, ms, isDark);
      }
      return true;
    }

    // 6. 居中徽标画廊
    if (frameId === 'brand_gallery') {
      const theme = opts.theme || 'white';
      const isDark = theme === 'dark';
      const bg = theme === 'dark' ? '#101216' : theme === 'warm' ? '#f7f4ec' : '#ffffff';
      const side = Math.round(base * (0.055 + pR * 0.45));
      const bot = Math.round(base * (0.165 + pR * 0.3));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + bot;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.5;
      const showLogo = opts.showLogo !== false;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (showLogo) {
        drawVectorBrand(ctx, meta, 'LEICA', canvas.width / 2, cy - bot * 0.24, Math.round(bot * 0.24), isDark);
      }
      ctx.fillStyle = isDark ? '#f4f4f6' : '#18181b';
      ctx.font = `700 ${Math.round(base * 0.025 * fS)}px ${sans}`;
      ctx.fillText((camStr || 'PHOTOGRAPHY').toUpperCase(), canvas.width / 2, showLogo ? cy + bot * 0.04 : cy - bot * 0.14, iw * 0.9);
      const line2 = [paramStr, lensStr, filmStr, dateSig].filter(Boolean).join('   ·   ');
      if (line2) {
        ctx.fillStyle = isDark ? '#9ca3af' : '#71717a';
        ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
        ctx.fillText(line2, canvas.width / 2, showLogo ? cy + bot * 0.28 : cy + bot * 0.16, iw * 0.92);
      }
      return true;
    }

    // 7. 无框内嵌极简水印
    if (frameId === 'minimal_overlay') {
      canvas.width = iw; canvas.height = ih;
      ctx.drawImage(img, 0, 0, iw, ih);
      const strength = Math.max(0, Math.min(100, opts.gradStrength ?? 58)) / 100;
      if (strength > 0) {
        const gh = Math.round(ih * 0.24);
        const grad = ctx.createLinearGradient(0, ih - gh, 0, ih);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, `rgba(0,0,0,${(strength * 0.85).toFixed(2)})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, ih - gh, iw, gh);
      }
      const mx = Math.round(iw * 0.035);
      const by = ih - Math.round(base * 0.042);
      if (opts.textPos === 'center') {
        ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = 'rgba(255,255,255,0.94)';
        ctx.font = `600 ${Math.round(base * 0.025 * fS)}px ${sans}`;
        ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  '), iw / 2, by - base * 0.024, iw * 0.86);
        ctx.fillStyle = 'rgba(255,255,255,0.74)';
        ctx.font = `400 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
        ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), iw / 2, by, iw * 0.88);
      } else {
        ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.font = `600 ${Math.round(base * 0.025 * fS)}px ${sans}`;
        ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  '), mx, by - base * 0.024, iw * 0.58);
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.font = `400 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
        ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), mx, by, iw * 0.58);
        if (paramStr) {
          ctx.textAlign = 'right';
          ctx.fillStyle = 'rgba(255,255,255,0.88)';
          ctx.font = `500 ${Math.round(base * 0.02 * fS)}px ${mono}`;
          ctx.fillText(paramStr, iw - mx, by - base * 0.008, iw * 0.36);
        }
      }
      return true;
    }

    // 8. 135 真实齿孔胶片 (rich film controls: baseTone, showSprockets, holeSize, holeDensity, stripWidth, frameNum, inkColor)
    if (frameId === 'film_135') {
      const sw = (opts.stripWidth ?? 100) / 100;
      const stripH = Math.round(base * (0.125 + pR * 0.16) * sw);
      const side = Math.round(base * 0.032);
      canvas.width = iw + side * 2;
      canvas.height = ih + stripH * 2;
      const baseColors = { classic: '#11100f', warm: '#1a1410', slate: '#111419' };
      const inkColors = { amber: 'rgba(226,170,92,0.82)', white: 'rgba(240,240,242,0.78)', green: 'rgba(116,216,144,0.8)', red: 'rgba(235,104,92,0.82)' };
      ctx.fillStyle = baseColors[opts.baseTone || 'classic'] || '#11100f';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, side, stripH, iw, ih);

      if (opts.showSprockets !== false) {
        const hSize = (opts.holeSize ?? 100) / 100;
        const hDens = (opts.holeDensity ?? 100) / 100;
        const holeW = Math.max(4, Math.round(base * 0.032 * hSize));
        const holeH = Math.max(4, Math.round(stripH * 0.36 * Math.min(1.25, hSize)));
        const gap = Math.max(holeW + 4, Math.round((holeW * 1.9) / hDens));
        ctx.fillStyle = '#242321';
        for (let x = side; x < canvas.width - side; x += gap) {
          rrect(ctx, x, Math.round(stripH * 0.18), holeW, holeH, Math.max(2, holeW * 0.14)); ctx.fill();
          rrect(ctx, x, canvas.height - stripH + Math.round(stripH * 0.46), holeW, holeH, Math.max(2, holeW * 0.14)); ctx.fill();
        }
      }
      const ink = inkColors[opts.inkColor || 'amber'] || inkColors.amber;
      const fNum = (opts.frameNum || '24A').trim();
      ctx.fillStyle = ink;
      ctx.font = `600 ${Math.round(stripH * 0.19 * fS)}px ${mono}`;
      ctx.textBaseline = 'middle';
      const stockLabel = (filmStr || 'SAFETY FILM 400').toUpperCase();
      ctx.textAlign = 'left';
      ctx.fillText(`◀ ${fNum}   ${stockLabel}`, side, stripH * 0.78, iw * 0.56);
      ctx.textAlign = 'right';
      ctx.fillText(`${camStr || '35MM FILM'}   ${fNum} ▶`, canvas.width - side, stripH * 0.78, iw * 0.42);
      const botTxt = [lensStr, paramStr, dateSig].filter(Boolean).join('   ·   ');
      ctx.textAlign = 'center';
      ctx.globalAlpha = 0.88;
      ctx.fillText(botTxt || `${stockLabel}  ·  SAFETY FILM 5063`, canvas.width / 2, canvas.height - stripH * 0.76, iw * 0.92);
      ctx.globalAlpha = 1;
      return true;
    }

    // 9. 120 中画幅底片
    if (frameId === 'film_120') {
      const sw = (opts.stripWidth ?? 100) / 100;
      const barH = Math.round(base * (0.095 + pR * 0.15) * sw);
      const side = Math.round(base * 0.025);
      canvas.width = iw + side * 2;
      canvas.height = ih + barH * 2;
      ctx.fillStyle = '#0d0d0e';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, side, barH, iw, ih);

      const inkColors = { amber: 'rgba(220,198,148,0.82)', white: 'rgba(240,240,242,0.8)', green: 'rgba(120,214,150,0.8)' };
      ctx.fillStyle = inkColors[opts.inkColor || 'amber'] || inkColors.amber;
      ctx.font = `600 ${Math.round(barH * 0.24 * fS)}px ${mono}`;
      ctx.textBaseline = 'middle';
      const stock = (filmStr || 'MEDIUM FORMAT').toUpperCase();
      const gate = opts.gateFormat || '6×7';
      const fNum = (opts.frameNum || '06').trim();
      ctx.textAlign = 'left';
      ctx.fillText(`▸ 120  ${gate}   ${stock}`, side + iw * 0.01, barH * 0.5, iw * 0.68);
      ctx.textAlign = 'right';
      ctx.fillText(`FRAME ${fNum}`, canvas.width - side - iw * 0.01, barH * 0.5, iw * 0.28);
      const bot = [camStr, lensStr, paramStr, dateSig].filter(Boolean).join('   ·   ');
      ctx.textAlign = 'center';
      ctx.fillText(bot || stock, canvas.width / 2, canvas.height - barH * 0.5, iw * 0.92);
      return true;
    }

    // 10. 暗房接触印相
    if (frameId === 'darkroom_contact') {
      const padS = Math.round(base * (0.06 + pR * 0.35));
      const bot = Math.round(base * (0.12 + pR * 0.2));
      canvas.width = iw + padS * 2;
      canvas.height = ih + padS + bot;
      ctx.fillStyle = '#151413';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = Math.max(1, base * 0.002);
      ctx.strokeRect(padS - 4, padS - 4, iw + 8, ih + 8);
      ctx.drawImage(img, padS, padS, iw, ih);

      const proofNo = (opts.proofNo || '#014A').trim();
      ctx.fillStyle = 'rgba(228,176,102,0.78)';
      ctx.font = `500 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(`PROOF SHEET // ${proofNo}`, padS, padS * 0.5);
      ctx.textAlign = 'right';
      ctx.fillText((filmStr || 'SILVER GELATIN').toUpperCase(), canvas.width - padS, padS * 0.5);
      const cy = padS + ih + bot * 0.5;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#e5e0d8';
      ctx.font = `600 ${Math.round(base * 0.022 * fS)}px ${mono}`;
      ctx.fillText(camStr || 'CONTACT PRINT', padS, cy - bot * 0.12, iw * 0.5);
      ctx.fillStyle = '#9b958c';
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), padS, cy + bot * 0.16, iw * 0.55);
      if (paramStr) {
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(228,176,102,0.88)';
        ctx.fillText(paramStr, canvas.width - padS, cy, iw * 0.4);
      }
      return true;
    }

    // 11. 复古反转片夹
    if (frameId === 'slide_mount') {
      const mountColors = { cream: '#eae6de', white: '#f5f5f3', dark: '#232325' };
      const isDark = opts.mountColor === 'dark';
      const padS = Math.round(base * (0.095 + pR * 0.4));
      const bot = Math.round(base * (0.145 + pR * 0.3));
      canvas.width = iw + padS * 2;
      canvas.height = ih + padS + bot;
      ctx.fillStyle = mountColors[opts.mountColor || 'cream'] || '#eae6de';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (opts.grain !== false) drawGrain(ctx, canvas.width, canvas.height, isDark);
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)';
      ctx.lineWidth = Math.max(2, base * 0.004);
      ctx.strokeRect(padS - 1, padS - 1, iw + 2, ih + 2);
      drawImgRounded(ctx, img, padS, padS, iw, ih, Math.max(3, rPx));

      ctx.fillStyle = isDark ? '#a1a1aa' : '#8a847a';
      ctx.font = `600 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText((filmStr || 'REVERSAL SLIDE').toUpperCase(), padS, padS * 0.52);
      ctx.textAlign = 'right';
      ctx.fillText('35MM SLIDE MOUNT', canvas.width - padS, padS * 0.52);
      const cy = padS + ih + bot * 0.5;
      ctx.textAlign = 'center';
      ctx.fillStyle = isDark ? '#f4f4f6' : '#2d2b28';
      ctx.font = `600 ${Math.round(base * 0.023 * fS)}px ${mono}`;
      ctx.fillText([camStr, paramStr].filter(Boolean).join('   —   '), canvas.width / 2, cy - bot * 0.1, iw * 0.9);
      if (lensStr || dateSig) {
        ctx.fillStyle = isDark ? '#9ca3af' : '#757067';
        ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
        ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.18, iw * 0.9);
      }
      return true;
    }

    // 12. 暗房校样
    if (frameId === 'darkroom_proof') {
      const padS = Math.round(base * (0.055 + pR * 0.45));
      const bot = Math.round(base * (0.145 + pR * 0.3));
      canvas.width = iw + padS * 2;
      canvas.height = ih + padS + bot;
      ctx.fillStyle = '#141416';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (opts.grain !== false) drawGrain(ctx, canvas.width, canvas.height, true);
      drawImgRounded(ctx, img, padS, padS, iw, ih, rPx);

      const cy = padS + ih + bot * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ece5d8';
      ctx.font = `600 ${Math.round(base * 0.025 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'DARKROOM PROOF', canvas.width / 2, cy - bot * 0.12, iw * 0.9);
      ctx.fillStyle = '#8e8a82';
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  |  '), canvas.width / 2, cy + bot * 0.16, iw * 0.92);
      return true;
    }

    // 13. 极简画廊 (unified gallery_white + gallery_dark + warm + custom color + hairline + shadow)
    if (frameId === 'gallery_minimal' || frameId === 'gallery_white' || frameId === 'gallery_dark') {
      const theme = opts.theme || (frameId === 'gallery_dark' ? 'dark' : 'white');
      const bgMap = { white: '#ffffff', warm: '#f6f3eb', dark: '#0e0f12', custom: opts.customBg || '#f4f1ea' };
      const bg = bgMap[theme] || '#ffffff';
      const isDark = theme === 'dark' || (theme === 'custom' && parseInt(bg.slice(1, 3), 16) * 0.3 + parseInt(bg.slice(3, 5), 16) * 0.6 + parseInt(bg.slice(5, 7), 16) * 0.1 < 110);
      const side = Math.round(base * (0.075 + pR * 0.55));
      const bot = Math.round(base * (0.155 + pR * 0.35));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + bot;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const sh = Math.max(0, Math.min(100, opts.shadow ?? 0)) / 100;
      if (sh > 0) {
        ctx.save();
        ctx.shadowColor = isDark ? `rgba(0,0,0,${(sh * 0.7).toFixed(2)})` : `rgba(0,0,0,${(sh * 0.28).toFixed(2)})`;
        ctx.shadowBlur = Math.round(base * 0.05 * sh);
        ctx.shadowOffsetY = Math.round(base * 0.018 * sh);
        ctx.fillStyle = bg;
        rrect(ctx, side, side, iw, ih, rPx); ctx.fill();
        ctx.restore();
      }
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);
      if (opts.hairline) {
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.14)';
        ctx.lineWidth = Math.max(1, base * 0.0018);
        rrect(ctx, side, side, iw, ih, rPx); ctx.stroke();
      }

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#e4e4e7' : '#18181b';
      ctx.font = `600 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  '), canvas.width / 2, cy - bot * 0.12, iw * 0.9);
      ctx.fillStyle = isDark ? '#8b8d94' : '#71717a';
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('   ·   '), canvas.width / 2, cy + bot * 0.16, iw * 0.92);
      return true;
    }

    // 14. 立体卡纸装裱
    if (frameId === 'mat_board') {
      const matCols = { museum: '#ece9e2', white: '#f7f7f5', charcoal: '#25262a', sage: '#dde2dc' };
      const isDark = opts.matColor === 'charcoal';
      const side = Math.round(base * (0.095 + pR * 0.5));
      const bot = Math.round(base * (0.165 + pR * 0.3));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + bot;
      ctx.fillStyle = matCols[opts.matColor || 'museum'] || '#ece9e2';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const bev = Math.max(0, Math.min(100, opts.bevelShadow ?? 60)) / 100;
      ctx.save();
      ctx.shadowColor = `rgba(0,0,0,${(0.36 * bev).toFixed(2)})`;
      ctx.shadowBlur = Math.max(2, base * 0.016 * bev);
      ctx.shadowOffsetY = Math.max(1, base * 0.005 * bev);
      ctx.fillStyle = isDark ? '#3a3b40' : '#ffffff';
      ctx.fillRect(side - 3, side - 3, iw + 6, ih + 6);
      ctx.restore();
      ctx.drawImage(img, side, side, iw, ih);

      const cy = side + ih + bot * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#f2f1ed' : '#272522';
      ctx.font = `600 ${Math.round(base * 0.022 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  —  '), canvas.width / 2, cy - bot * 0.1, iw * 0.88);
      ctx.fillStyle = isDark ? '#a1a1aa' : '#75716a';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.15, iw * 0.9);
      return true;
    }

    // 15. 拍立得相纸
    if (frameId === 'polaroid_classic') {
      const papers = { warm: '#faf8f3', white: '#ffffff', cream: '#f4ecdc', dark: '#17171a', sage: '#eaece7' };
      const isDark = opts.paper === 'dark';
      const botScale = (opts.bottomSpace ?? 100) / 100;
      const side = Math.round(base * (0.055 + pR * 0.35));
      const bot = Math.round(base * (0.24 + pR * 0.25) * botScale);
      canvas.width = iw + side * 2;
      canvas.height = ih + side + bot;
      ctx.fillStyle = papers[opts.paper || 'warm'] || '#faf8f3';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (opts.grain !== false) drawGrain(ctx, canvas.width, canvas.height, isDark);
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
      ctx.lineWidth = Math.max(1, base * 0.002);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);
      rrect(ctx, side, side, iw, ih, rPx); ctx.stroke();

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#f4f4f6' : '#232220';
      const note = (opts.caption || meta.signature || meta.title || camStr || 'Instant Memory').trim();
      const hand = opts.handwriting !== false;
      ctx.font = hand ? `italic 600 ${Math.round(base * 0.03 * fS)}px Georgia, "Kaiti SC", "STKaiti", serif` : `600 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      ctx.fillText(note, canvas.width / 2, cy - bot * 0.12, iw * 0.9);
      ctx.fillStyle = isDark ? '#9ca3af' : '#7a7770';
      ctx.font = `400 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, show.date ? meta.date : ''].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.16, iw * 0.92);
      return true;
    }

    // 16. 电影宽银幕
    if (frameId === 'cinema_239') {
      const aspect = opts.aspect || '2.39:1';
      const ratioMap = { '2.39:1': 0.145, '2.35:1': 0.13, '2.00:1': 0.105, '1.85:1': 0.085 };
      const barH = Math.round(base * ((ratioMap[aspect] || 0.145) + pR * 0.18));
      canvas.width = iw;
      canvas.height = ih + barH * 2;
      ctx.fillStyle = opts.barColor === 'charcoal' ? '#141519' : '#050507';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, barH, iw, ih);

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      const subFontMap = { mono, serif: 'Georgia, "Songti SC", serif', sans };
      const ff = subFontMap[opts.subFont || 'mono'] || mono;
      ctx.font = `500 ${Math.round(base * 0.024 * fS)}px ${ff}`;
      const customSub = (opts.subtitle || meta.title || '').trim();
      const line = customSub || [camStr, lensStr, filmStr, paramStr].filter(Boolean).join('   |   ');
      ctx.fillText(line || `CINEMASCOPE  ${aspect}`, iw / 2, ih + barH * 1.5, iw * 0.92);
      return true;
    }

    // 17. 毛玻璃悬浮
    if (frameId === 'glass_blur') {
      const side = Math.round(base * (0.075 + pR * 0.45));
      const bot = Math.round(base * (0.165 + pR * 0.25));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + bot;
      drawSoftBackdrop(ctx, img, canvas.width, canvas.height, opts.blur ?? 36);

      const cardR = Math.max(Math.round(base * 0.012), rPx);
      const sh = Math.max(0, Math.min(100, opts.shadow ?? 60)) / 100;
      if (sh > 0) {
        ctx.save();
        ctx.shadowColor = `rgba(0,0,0,${(0.75 * sh).toFixed(2)})`;
        ctx.shadowBlur = Math.round(base * 0.08 * sh);
        ctx.shadowOffsetY = Math.round(base * 0.026 * sh);
        ctx.fillStyle = '#000';
        rrect(ctx, side, side, iw, ih, cardR); ctx.fill();
        ctx.restore();
      }
      drawImgRounded(ctx, img, side, side, iw, ih, cardR);

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.font = `600 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  '), canvas.width / 2, cy - bot * 0.13, iw * 0.9);
      ctx.fillStyle = 'rgba(255,255,255,0.74)';
      ctx.font = `400 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.16, iw * 0.92);
      return true;
    }

    // 18. 影像色卡
    if (frameId === 'color_palette') {
      const theme = opts.theme || 'warm';
      const isDark = theme === 'dark';
      const bg = theme === 'dark' ? '#121316' : theme === 'white' ? '#ffffff' : '#fafaf8';
      const swCount = Math.max(4, Math.min(8, Number(opts.swatchCount) || 5));
      const shape = opts.swatchShape || 'rounded';
      const showHex = !!opts.showHex;
      const side = Math.round(base * (0.055 + pR * 0.4));
      const bot = Math.round(base * ((showHex ? 0.225 : 0.195) + pR * 0.25));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + bot;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const colors = extractPalette(img, swCount);
      const swY = side + ih + Math.round(bot * (showHex ? 0.27 : 0.30));
      const swSize = Math.round(base * (swCount > 6 ? 0.030 : 0.036));
      const swW = shape === 'bar' ? Math.round(swSize * 1.45) : swSize;
      const swH = shape === 'bar' ? Math.round(swSize * 0.52) : swSize;
      const swGap = Math.round(swSize * (swCount > 6 ? 0.42 : 0.55));
      const totalW = colors.length * swW + (colors.length - 1) * swGap;
      let sx = (canvas.width - totalW) / 2;
      colors.forEach(hex => {
        ctx.fillStyle = hex;
        if (shape === 'circle') {
          ctx.beginPath(); ctx.arc(sx + swW / 2, swY, swW / 2, 0, Math.PI * 2); ctx.fill();
        } else {
          rrect(ctx, sx, swY - swH / 2, swW, swH, shape === 'bar' ? swH / 2 : swSize * 0.22); ctx.fill();
        }
        if (showHex) {
          ctx.fillStyle = isDark ? '#9ca3af' : '#71717a';
          ctx.font = `500 ${Math.round(base * 0.0125 * fS)}px ${mono}`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'top';
          ctx.fillText(hex, sx + swW / 2, swY + swH / 2 + Math.round(base * 0.01));
        }
        sx += swW + swGap;
      });
      const ty = side + ih + Math.round(bot * (showHex ? 0.78 : 0.72));
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#e4e4e7' : '#27272a';
      ctx.font = `600 ${Math.round(base * 0.021 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr, paramStr].filter(Boolean).join('   ·   '), canvas.width / 2, ty, iw * 0.92);
      return true;
    }

    // 19. INS 4:5 / 3:4 / 1:1 社交白框
    if (frameId === 'ins_45') {
      const theme = opts.theme || 'white';
      const isDark = theme === 'dark';
      const bg = theme === 'dark' ? '#111215' : theme === 'warm' ? '#f7f4ec' : '#ffffff';
      const aspect = opts.aspect || '4:5';
      const ratioMap = { '4:5': 1.25, '3:4': 1.333, '1:1': 1.0 };
      const targetH = ratioMap[aspect] || 1.25;
      const padX = Math.round(iw * (0.065 + pR * 0.25));
      const cw = iw + padX * 2;
      const ch = Math.max(Math.round(cw * targetH), ih + padX * 3);
      canvas.width = cw; canvas.height = ch;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cw, ch);
      const iy = Math.round((ch - ih) * 0.44);
      drawImgRounded(ctx, img, padX, iy, iw, ih, rPx);

      const ty = iy + ih + Math.round((ch - (iy + ih)) * 0.48);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#f4f4f6' : '#18181b';
      ctx.font = `600 ${Math.round(base * 0.025 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  '), cw / 2, ty - base * 0.018, iw * 0.92);
      ctx.fillStyle = isDark ? '#9ca3af' : '#71717a';
      ctx.font = `400 ${Math.round(base * 0.018 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), cw / 2, ty + base * 0.022, iw * 0.92);
      return true;
    }

    // 20. 宽幅影廊 / 取景框
    if (frameId === 'xpan_wide') {
      const isDark = (opts.theme || 'dark') === 'dark';
      const side = Math.round(base * (0.075 + pR * 0.4));
      const bot = Math.round(base * (0.17 + pR * 0.25));
      canvas.width = iw + side * 2;
      canvas.height = ih + side + bot;
      ctx.fillStyle = isDark ? '#111215' : '#f8f7f3';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      if (opts.showReticle !== false) {
        const tk = Math.round(base * 0.032), off = Math.round(base * 0.02);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.34)' : 'rgba(20,20,24,0.28)';
        ctx.lineWidth = Math.max(1, base * 0.0022);
        [
          [side - off, side - off, 1, 1],
          [side + iw + off, side - off, -1, 1],
          [side - off, side + ih + off, 1, -1],
          [side + iw + off, side + ih + off, -1, -1]
        ].forEach(([cx, cy, dx, dy]) => {
          ctx.beginPath();
          ctx.moveTo(cx + dx * tk, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + dy * tk);
          ctx.stroke();
        });
      }
      const cy = side + ih + bot * 0.54;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#f4f4f6' : '#18181b';
      ctx.font = `600 ${Math.round(base * 0.025 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  /  ') || 'PANORAMIC 65:24', side, cy, iw * 0.54);
      ctx.textAlign = 'right';
      ctx.fillStyle = isDark ? '#a1a1aa' : '#6b7280';
      ctx.font = `400 ${Math.round(base * 0.021 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('   ·   '), side + iw, cy, iw * 0.44);
      return true;
    }

    return false;
  }

  root.FrameEXIFCore22 = { render: renderCoreFrame };
})(typeof window !== 'undefined' ? window : globalThis);
