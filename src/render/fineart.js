// ============================================================================
// FrameEXIF Pro 5.1 - 10 Original Museum & Fine-Art Medium Frames
// Zero duplication with existing gallery/film/holiday/Naiwa frames.
// Pure procedural Canvas 2D (no external assets, safe across Electron & WebView)
// ============================================================================

const FrameEXIFFineArt = (() => {
  'use strict';

  function rrect(ctx, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function drawImgRounded(ctx, img, x, y, w, h, r) {
    ctx.save();
    if (r > 0) { rrect(ctx, x, y, w, h, r); ctx.clip(); }
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
  }

  function drawPaperGrain(ctx, w, h, isDark, strength = 1) {
    ctx.save();
    ctx.fillStyle = isDark ? `rgba(255,255,255,${0.028 * strength})` : `rgba(22,18,14,${0.026 * strength})`;
    let seed = 4099;
    const step = Math.max(10, Math.round(Math.min(w, h) / 56));
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        seed = (seed * 16807) % 2147483647;
        if ((seed & 3) === 0) {
          ctx.fillRect(x + (seed % step), y + ((seed >> 4) % step), 1.5, 1.5);
        }
      }
    }
    ctx.restore();
  }

  function render(canvas, img, frameId, opts) {
    const { meta, show, pad = 10, fontScale = 100, radius = 0, grain = true, showDecor = true } = opts;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const base = Math.min(iw, ih);
    const fS = fontScale / 100;
    const pR = pad / 100;
    const rPx = Math.round(base * (radius / 1000));
    const ctx = canvas.getContext('2d');

    const cleanBrand = meta.brand === 'CUSTOM' ? '' : (meta.brand || '');
    const camStr = show.camera ? ((cleanBrand && meta.model && meta.model.toUpperCase().startsWith(cleanBrand.toUpperCase())) ? meta.model : [cleanBrand, meta.model].filter(Boolean).join(' ')) : '';
    const paramStr = show.params ? [meta.focal, meta.aperture, meta.shutter, meta.iso].filter(Boolean).join('  ') : '';
    const filmStr = (show.film && meta.film) ? meta.film : '';
    const lensStr = (show.lens && meta.lens) ? meta.lens : '';
    const customTxt = (opts.artText || meta.title || '').trim();
    const dateSig = show.date ? [meta.date, meta.signature].filter(Boolean).join('  ·  ') : (meta.signature || '');

    const sans = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei", sans-serif';
    const serif = 'Georgia, "Songti SC", "STSong", "Noto Serif SC", serif';
    const mono = '"SF Mono", ui-monospace, Menlo, Consolas, monospace';
    const italic = 'italic 500';

    // 1. 版画印签 · 限量编号 (Copperplate Blind-Embossed Plate-Mark + Pencil Signed Edition)
    if (frameId === 'fa_giclee') {
      const palMap = {
        cotton: { bg: '#F6F4EE', hi: '#FFFFFF', sh: '#D8D3C7', ink: '#3B3935', mut: '#807C74' },
        warm:   { bg: '#EFE8D8', hi: '#FAF6EC', sh: '#CFC5B0', ink: '#3D352B', mut: '#847868' },
        slate:  { bg: '#232528', hi: '#32353A', sh: '#141518', ink: '#DDD8CE', mut: '#8C8982' }
      };
      const pal = palMap[opts.theme || 'cotton'] || palMap.cotton;
      const isDark = (opts.theme || 'cotton') === 'slate';
      const side = Math.round(base * (0.14 + pR * 0.45));
      const topH = Math.round(base * (0.13 + pR * 0.4));
      const botH = Math.round(base * (0.24 + pR * 0.35));
      canvas.width = iw + side * 2;
      canvas.height = ih + topH + botH;
      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDark, 1.3);

      // Authentic Debossed Intaglio Plate-Mark Indentation around the print!
      const pm = Math.round(base * 0.048);
      const px = side - pm, py = topH - pm, pw = iw + pm * 2, ph = ih + pm * 2;
      ctx.save();
      ctx.lineWidth = Math.max(2, base * 0.0036);
      // Top & left recessed shadow inside plate-mark
      ctx.strokeStyle = pal.sh;
      ctx.beginPath(); ctx.moveTo(px, py + ph); ctx.lineTo(px, py); ctx.lineTo(px + pw, py); ctx.stroke();
      // Bottom & right catch-light bevel
      ctx.strokeStyle = pal.hi;
      ctx.beginPath(); ctx.moveTo(px + pw, py); ctx.lineTo(px + pw, py + ph); ctx.lineTo(px, py + ph); ctx.stroke();
      ctx.restore();

      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      // Authentic graphite-pencil edition mark bottom-left + title center + signature bottom-right (right below plate-mark!)
      const ty = py + ph + Math.round(base * 0.052);
      ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink; ctx.globalAlpha = 0.82;
      ctx.textAlign = 'left';
      ctx.font = `${italic} ${Math.round(base * 0.023 * fS)}px ${serif}`;
      ctx.fillText(opts.edition || '12 / 50  ·  A.P.', side, ty, iw * 0.32);

      ctx.textAlign = 'center';
      ctx.font = `400 ${Math.round(base * 0.021 * fS)}px ${serif}`;
      ctx.fillText(customTxt || [camStr, filmStr].filter(Boolean).join(' · ') || 'Archival Pigment Print', canvas.width / 2, ty, iw * 0.42);

      ctx.textAlign = 'right';
      ctx.font = `${italic} ${Math.round(base * 0.023 * fS)}px ${serif}`;
      ctx.fillText(meta.signature || (dateSig || 'Archive Studio'), side + iw, ty, iw * 0.32);

      // Tiny dry-emboss chop seal bottom-right corner
      ctx.globalAlpha = 0.55;
      if (showDecor) {
        const sr = Math.round(base * 0.018);
        ctx.strokeStyle = pal.sh; ctx.lineWidth = Math.max(1.2, base * 0.002);
        ctx.beginPath(); ctx.arc(px + pw - sr, ty + base * 0.055, sr, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = pal.hi;
        ctx.beginPath(); ctx.arc(px + pw - sr + 1, ty + base * 0.055 + 1, sr, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.textAlign = 'center'; ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0145 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr].filter(Boolean).join('  ·  '), canvas.width / 2, ty + base * 0.052, iw * 0.85);
      return true;
    }

    // 2. 法式鎏金 · 古典油画框 (Louvre Multi-Stepped Gilded Wood Molding + Brass Plaque)
    if (frameId === 'fa_baroque') {
      const palMap = {
        gold:   { outer: '#2B2114', mid: '#8C6C32', hi: '#DFC178', velvet: '#1C1814', plaque: '#C9A452' },
        bronze: { outer: '#1C1714', mid: '#5B4634', hi: '#A68868', velvet: '#151312', plaque: '#A68868' },
        forest: { outer: '#12211A', mid: '#264436', hi: '#D4B46A', velvet: '#0F1A15', plaque: '#D4B46A' }
      };
      const pal = palMap[opts.theme || 'gold'] || palMap.gold;
      const frameW = Math.round(base * (0.115 + pR * 0.32));
      const botExtra = Math.round(base * 0.045);
      canvas.width = iw + frameW * 2;
      canvas.height = ih + frameW * 2 + botExtra;

      // Multi-layered stepped classical wood & gold-leaf molding
      ctx.fillStyle = pal.outer; ctx.fillRect(0, 0, canvas.width, canvas.height);

      const drawStep = (inset, color, lineW) => {
        ctx.strokeStyle = color; ctx.lineWidth = lineW;
        ctx.strokeRect(inset, inset, canvas.width - inset * 2, canvas.height - botExtra - inset * 2);
      };
      // Outer metallic gold ridge
      const gOuter = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gOuter.addColorStop(0, pal.hi); gOuter.addColorStop(0.5, pal.mid); gOuter.addColorStop(1, pal.outer);
      ctx.fillStyle = gOuter;
      ctx.fillRect(Math.round(frameW * 0.14), Math.round(frameW * 0.14), canvas.width - Math.round(frameW * 0.28), canvas.height - Math.round(frameW * 0.28));

      // Recessed dark velvet mat inset
      const vIn = Math.round(frameW * 0.56);
      ctx.fillStyle = pal.velvet;
      ctx.fillRect(vIn, vIn, canvas.width - vIn * 2, canvas.height - vIn * 2);

      // Stepped inner gold fillet beads
      ctx.strokeStyle = pal.hi; ctx.lineWidth = Math.max(2, base * 0.004);
      ctx.strokeRect(Math.round(frameW * 0.22), Math.round(frameW * 0.22), canvas.width - Math.round(frameW * 0.44), canvas.height - Math.round(frameW * 0.44));
      ctx.strokeStyle = pal.outer; ctx.lineWidth = Math.max(2, base * 0.0045);
      ctx.strokeRect(vIn, vIn, canvas.width - vIn * 2, canvas.height - vIn * 2);

      // Classical geometric corner rosettes
      if (showDecor) {
        const cr = Math.round(frameW * 0.16);
        const off = Math.round(frameW * 0.36);
        [
          [off, off], [canvas.width - off, off],
          [off, canvas.height - off], [canvas.width - off, canvas.height - off]
        ].forEach(([cx, cy]) => {
          ctx.strokeStyle = pal.hi; ctx.lineWidth = Math.max(1.4, base * 0.0024);
          ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = pal.hi; ctx.beginPath(); ctx.arc(cx, cy, cr * 0.32, 0, Math.PI * 2); ctx.fill();
        });
      }

      // Inner gold slip right around photo
      ctx.strokeStyle = pal.hi; ctx.lineWidth = Math.max(2.2, base * 0.0042);
      ctx.strokeRect(frameW - 3, frameW - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, frameW, frameW, iw, ih, 0);

      // Museum Brass Nameplate riveted onto bottom frame rail!
      const pw = Math.min(iw * 0.62, Math.round(base * 0.52));
      const ph = Math.round((frameW + botExtra) * 0.52);
      const px = (canvas.width - pw) / 2;
      const py = frameW + ih + Math.round((frameW + botExtra - ph) * 0.5);
      const pg = ctx.createLinearGradient(px, py, px + pw, py + ph);
      pg.addColorStop(0, '#E3C77C'); pg.addColorStop(0.5, pal.plaque); pg.addColorStop(1, '#9A7835');
      ctx.fillStyle = pg; ctx.fillRect(px, py, pw, ph);
      ctx.strokeStyle = '#332510'; ctx.lineWidth = Math.max(1.2, base * 0.002); ctx.strokeRect(px, py, pw, ph);
      // Tiny brass rivets
      ctx.fillStyle = '#4A3618';
      const rv = Math.max(1.8, ph * 0.06);
      ctx.beginPath(); ctx.arc(px + ph * 0.25, py + ph / 2, rv, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(px + pw - ph * 0.25, py + ph / 2, rv, 0, Math.PI * 2); ctx.fill();

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#1E150A';
      ctx.font = `700 ${Math.round(base * 0.02 * fS)}px ${serif}`;
      ctx.fillText(customTxt || [camStr, filmStr].filter(Boolean).join(' · ') || 'SALON CLASSIQUE', canvas.width / 2, py + ph * 0.36, pw * 0.78);
      ctx.font = `500 ${Math.round(base * 0.0135 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join(' · '), canvas.width / 2, py + ph * 0.72, pw * 0.78);
      return true;
    }

    // 3. 蓝晒工艺 · 普鲁士蓝印 (19th-Century Hand-Coated Prussian-Blue Cyanotype Brush Margins)
    if (frameId === 'fa_cyanotype') {
      const side = Math.round(base * (0.11 + pR * 0.36));
      const bot = Math.round(base * 0.23);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#F5F1E6'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false, 1.4);

      // Authentic organic hand-coated Prussian-blue emulsion brush strokes extending past photo edges!
      const bleed = Math.round(base * 0.036);
      ctx.save();
      ctx.fillStyle = '#143C6E';
      ctx.fillRect(side - bleed * 0.55, side - bleed * 0.55, iw + bleed * 1.1, ih + bleed * 1.1);
      // Irregular horizontal brush bristles along left/right & top/bottom edges
      let s = 1843;
      const rand = () => { s = (s * 16807) % 2147483647; return (s % 1000) / 1000; };
      for (let i = 0; i < 48; i++) {
        const y = side - bleed * 0.4 + (ih + bleed * 0.8) * (i / 48);
        const h = Math.max(3, (ih / 48) * (0.65 + rand() * 0.8));
        const extL = bleed * (0.3 + rand() * 0.95);
        const extR = bleed * (0.3 + rand() * 0.95);
        ctx.fillStyle = `rgba(20, 60, 110, ${0.42 + rand() * 0.45})`;
        ctx.fillRect(side - extL, y, extL + 4, h);
        ctx.fillRect(side + iw - 4, y, extR + 4, h);
      }
      for (let i = 0; i < 36; i++) {
        const x = side - bleed * 0.3 + (iw + bleed * 0.6) * (i / 36);
        const w = Math.max(4, (iw / 36) * (0.7 + rand() * 0.8));
        const extT = bleed * (0.25 + rand() * 0.7);
        const extB = bleed * (0.25 + rand() * 0.7);
        ctx.fillStyle = `rgba(28, 76, 134, ${0.35 + rand() * 0.4})`;
        ctx.fillRect(x, side - extT, w, extT + 4);
        ctx.fillRect(x, side + ih - 4, w, extB + 4);
      }
      ctx.restore();

      drawImgRounded(ctx, img, side, side, iw, ih, 0);

      // Subtle cyanotype chemical wash tint frame line
      ctx.strokeStyle = 'rgba(245,241,230,0.45)'; ctx.lineWidth = Math.max(1, base * 0.0018);
      ctx.strokeRect(side, side, iw, ih);

      const cy = side + ih + bleed + Math.round((bot - bleed) * 0.52);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#143C6E';
      ctx.font = `700 ${Math.round(base * 0.023 * fS)}px ${serif}`;
      ctx.fillText(customTxt || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'PRUSSIAN BLUE CYANOTYPE', side, cy - bot * 0.1, iw * 0.62);
      ctx.fillStyle = '#4C6B8F';
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.16, iw * 0.62);
      ctx.textAlign = 'right'; ctx.fillStyle = '#143C6E';
      ctx.font = `600 ${Math.round(base * 0.015 * fS)}px ${mono}`;
      ctx.fillText('CYANOTYPE // UV PROCESS', side + iw, cy, iw * 0.36);
      return true;
    }

    // 4. 金缮器韵 · 暗陶裂金 (Japanese Kintsugi Matte Stoneware + Organic Gold-Lacquer Veins)
    if (frameId === 'fa_kintsugi') {
      const isLight = (opts.theme || 'dark') === 'celadon';
      const bg = isLight ? '#D7D5CD' : '#1A1B1D';
      const ink = isLight ? '#232422' : '#ECE7DA';
      const mut = isLight ? '#666862' : '#8F8B80';
      const gold = isLight ? '#B88A2E' : '#E2BA63';
      const side = Math.round(base * (0.095 + pR * 0.36));
      const bot = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, !isLight, 1.5);

      // Organic Kintsugi gold-lacquer repair veins meandering across the stoneware mat!
      if (showDecor) {
        ctx.save();
        const drawVein = (pts, w) => {
          ctx.strokeStyle = isLight ? 'rgba(90,65,20,0.35)' : 'rgba(0,0,0,0.55)';
          ctx.lineWidth = w * 1.9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
          ctx.strokeStyle = gold; ctx.lineWidth = w;
          ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
        };
        const lw = Math.max(1.8, base * 0.0032);
        // Top-left gold crack flowing toward photo corner
        drawVein([[0, side * 0.65], [side * 0.38, side * 0.52], [side * 0.68, side * 0.84], [side, side * 0.96]], lw);
        drawVein([[side * 0.38, side * 0.52], [side * 0.58, side * 0.16], [side * 0.72, 0]], lw * 0.7);
        // Right-bottom gold crack
        const rx = side + iw, by = side + ih;
        drawVein([[canvas.width, by - ih * 0.22], [rx + side * 0.45, by - ih * 0.14], [rx + side * 0.22, by + bot * 0.12], [rx + side * 0.62, by + bot * 0.65], [canvas.width - side * 0.18, canvas.height]], lw);
        drawVein([[rx + side * 0.22, by + bot * 0.12], [rx - iw * 0.06, by + bot * 0.32]], lw * 0.65);
        ctx.restore();
      }

      // Ultra-thin gold lacquer seam lining the photo inset
      ctx.strokeStyle = gold; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = ink;
      ctx.font = `600 ${Math.round(base * 0.025 * fS)}px ${serif}`;
      ctx.fillText(customTxt || [camStr, filmStr].filter(Boolean).join('  ·  ') || '金繕 · KINTSUGI', side, cy - bot * 0.11, iw * 0.62);
      ctx.fillStyle = mut;
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.17, iw * 0.66);
      ctx.textAlign = 'right'; ctx.fillStyle = gold;
      ctx.font = `600 ${Math.round(base * 0.017 * fS)}px ${serif}`;
      ctx.fillText('金 繕 器 韻', side + iw, cy);
      return true;
    }

    // 5. 孔版印刷 · RISO 双色 (Risograph 2-Color Overprint Misregistration + Crop Targets)
    if (frameId === 'fa_risograph') {
      const side = Math.round(base * (0.085 + pR * 0.32));
      const topH = Math.round(base * 0.095);
      const bot = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + topH + bot;
      ctx.fillStyle = '#F7F4EC'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false, 1.4);

      // Misregistered RISO fluorescent pink & cobalt blue offset frames!
      const off = Math.max(4, Math.round(base * 0.008));
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 72, 108, 0.78)'; ctx.lineWidth = Math.max(2, base * 0.0036);
      ctx.strokeRect(side - off, topH - off * 0.6, iw + off * 0.8, ih + off * 0.8);
      ctx.strokeStyle = 'rgba(22, 82, 240, 0.76)'; ctx.lineWidth = Math.max(2, base * 0.0036);
      ctx.strokeRect(side + off * 0.6, topH + off * 0.6, iw + off * 0.6, ih + off * 0.6);

      // Authentic printing registration crosshairs at 4 outer corners
      if (showDecor) {
        const cr = Math.round(base * 0.016);
        const mx = side * 0.45, my = topH * 0.5;
        [[mx, my], [canvas.width - mx, my], [mx, canvas.height - bot * 0.35], [canvas.width - mx, canvas.height - bot * 0.35]].forEach(([cx, cy]) => {
          ctx.strokeStyle = '#1652F0'; ctx.lineWidth = Math.max(1.1, base * 0.0018);
          ctx.beginPath(); ctx.arc(cx, cy, cr * 0.55, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx - cr, cy); ctx.lineTo(cx + cr, cy); ctx.moveTo(cx, cy - cr); ctx.lineTo(cx, cy + cr); ctx.stroke();
        });
        // Two-color soy-ink calibration swatches top-right
        ctx.fillStyle = '#FF486C'; ctx.fillRect(side + iw - base * 0.068, topH * 0.32, base * 0.028, base * 0.022);
        ctx.fillStyle = '#1652F0'; ctx.fillRect(side + iw - base * 0.032, topH * 0.32, base * 0.028, base * 0.022);
      }
      ctx.restore();

      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#1652F0';
      ctx.font = `700 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText('RISOGRAPH // 2-DRUM SOY INK PRINT', side, topH * 0.48);

      drawImgRounded(ctx, img, side, topH, iw, ih, 0);

      const cy = topH + ih + bot * 0.54;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#1652F0';
      ctx.font = `800 ${Math.round(base * 0.025 * fS)}px ${sans}`;
      ctx.fillText(customTxt || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'RISO STUDIO EDITION', side, cy - bot * 0.12, iw * 0.65);
      ctx.fillStyle = '#FF486C';
      ctx.font = `600 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  //  '), side, cy + bot * 0.18, iw * 0.72);
      return true;
    }

    // 6. 博物标本 · 干花档案 (Natural History Museum Herbarium Sheet + Linen Tape + Taxonomy Box)
    if (frameId === 'fa_botanical') {
      const side = Math.round(base * (0.095 + pR * 0.35));
      const bot = Math.round(base * 0.25);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#F0E9D8'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false, 1.4);

      // Archival double botanical sheet border
      const m = Math.round(base * 0.026);
      ctx.strokeStyle = 'rgba(68, 76, 58, 0.55)'; ctx.lineWidth = Math.max(1.4, base * 0.0022);
      ctx.strokeRect(m, m, canvas.width - m * 2, canvas.height - m * 2);
      ctx.strokeStyle = 'rgba(68, 76, 58, 0.28)'; ctx.lineWidth = Math.max(1, base * 0.0014);
      ctx.strokeRect(m + 5, m + 5, canvas.width - (m + 5) * 2, canvas.height - (m + 5) * 2);

      drawImgRounded(ctx, img, side, side, iw, ih, 0);

      // Archival linen mounting tape strips securing the print corners
      if (showDecor) {
        ctx.save();
        ctx.fillStyle = 'rgba(232, 222, 198, 0.82)';
        ctx.strokeStyle = 'rgba(130, 120, 96, 0.32)'; ctx.lineWidth = 1;
        const tw = Math.round(base * 0.075), th = Math.round(base * 0.022);
        [
          [side, side, -0.55], [side + iw, side, 0.55],
          [side, side + ih, 0.55], [side + iw, side + ih, -0.55]
        ].forEach(([tx, ty, ang]) => {
          ctx.save(); ctx.translate(tx, ty); ctx.rotate(ang);
          ctx.fillRect(-tw / 2, -th / 2, tw, th); ctx.strokeRect(-tw / 2, -th / 2, tw, th);
          ctx.restore();
        });
        // Minimalist botanical line-art leaf sprig bottom-left
        const lx = side + base * 0.055, ly = side + ih + bot * 0.54, ls = base * 0.055;
        ctx.strokeStyle = '#4B5B42'; ctx.lineWidth = Math.max(1.3, base * 0.0022); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(lx - ls * 0.6, ly + ls * 0.65); ctx.quadraticCurveTo(lx - ls * 0.1, ly, lx + ls * 0.45, ly - ls * 0.55); ctx.stroke();
        [[-0.25, 0.25, -0.8], [0.05, -0.05, -0.7], [0.22, -0.26, -0.6], [-0.15, 0.18, 0.7], [0.12, -0.1, 0.65]].forEach(([dx, dy, a]) => {
          ctx.beginPath(); ctx.ellipse(lx + ls * dx, ly + ls * dy, ls * 0.22, ls * 0.08, a, 0, Math.PI * 2); ctx.stroke();
        });
        ctx.restore();
      }

      // Structured Museum Herbarium Taxonomy Box bottom-right!
      const bxW = Math.round(iw * 0.58), bxH = Math.round(bot * 0.62);
      const bxX = side + iw - bxW, bxY = side + ih + Math.round((bot - bxH) * 0.52);
      ctx.fillStyle = '#F7F2E6'; ctx.fillRect(bxX, bxY, bxW, bxH);
      ctx.strokeStyle = '#4B5B42'; ctx.lineWidth = Math.max(1.3, base * 0.002); ctx.strokeRect(bxX, bxY, bxW, bxH);
      ctx.beginPath(); ctx.moveTo(bxX, bxY + bxH * 0.34); ctx.lineTo(bxX + bxW, bxY + bxH * 0.34); ctx.stroke();

      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#4B5B42';
      ctx.font = `700 ${Math.round(base * 0.0145 * fS)}px ${mono}`;
      ctx.fillText('HERBARIUM ARCHIVE  ·  SPECIMEN FIG. 01', bxX + bxH * 0.14, bxY + bxH * 0.17, bxW * 0.9);
      ctx.fillStyle = '#262B22';
      ctx.font = `${italic} ${Math.round(base * 0.022 * fS)}px ${serif}`;
      ctx.fillText(customTxt || [camStr, filmStr].filter(Boolean).join(' · ') || 'Flora Photographica', bxX + bxH * 0.14, bxY + bxH * 0.56, bxW * 0.9);
      ctx.fillStyle = '#6C7362';
      ctx.font = `400 ${Math.round(base * 0.0145 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join(' · '), bxX + bxH * 0.14, bxY + bxH * 0.82, bxW * 0.9);
      return true;
    }

    // 7. 粗野主义 · 清水混凝土 (Tadao Ando Architectural Cast Concrete Panels + Formwork Tie Holes)
    if (frameId === 'fa_brutalist') {
      const isDark = (opts.theme || 'light') === 'dark';
      const bg = isDark ? '#383A39' : '#C2C1BC';
      const seam = isDark ? 'rgba(12,13,13,0.45)' : 'rgba(60,60,56,0.22)';
      const hole = isDark ? '#232524' : '#8A8984';
      const ink = isDark ? '#EAE9E4' : '#1E1F1E';
      const mut = isDark ? '#9B9C97' : '#585955';
      const side = Math.round(base * (0.105 + pR * 0.34));
      const bot = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDark, 1.8);

      // Architectural formwork panel seam lines & iconic Tadao Ando circular tie-rod cone holes!
      ctx.save();
      ctx.strokeStyle = seam; ctx.lineWidth = Math.max(1.2, base * 0.002);
      const midX = canvas.width / 2, midY = side + ih / 2;
      ctx.beginPath();
      ctx.moveTo(midX, 0); ctx.lineTo(midX, canvas.height);
      ctx.moveTo(0, midY); ctx.lineTo(canvas.width, midY);
      ctx.stroke();

      if (showDecor) {
        const hr = Math.max(4, Math.round(base * 0.01));
        const off = Math.round(side * 0.48);
        const holes = [
          [off, off], [canvas.width - off, off],
          [off, side + ih - off * 0.5], [canvas.width - off, side + ih - off * 0.5],
          [off, canvas.height - bot * 0.42], [canvas.width - off, canvas.height - bot * 0.42]
        ];
        holes.forEach(([hx, hy]) => {
          ctx.fillStyle = hole; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.45)';
          ctx.lineWidth = Math.max(1, hr * 0.18);
          ctx.beginPath(); ctx.arc(hx, hy, hr, 0.2, Math.PI * 0.9); ctx.stroke();
        });
      }
      ctx.restore();

      // Deep recessed concrete window shadow around photo
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.34)'; ctx.shadowBlur = Math.round(base * 0.025); ctx.shadowOffsetY = Math.round(base * 0.008);
      ctx.fillStyle = '#111'; ctx.fillRect(side, side, iw, ih);
      ctx.restore();
      drawImgRounded(ctx, img, side, side, iw, ih, 0);

      const cy = side + ih + bot * 0.54;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = ink;
      ctx.font = `800 ${Math.round(base * 0.024 * fS)}px ${sans}`;
      ctx.fillText((customTxt || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'CONCRETE PAVILION').toUpperCase(), side, cy - bot * 0.12, iw * 0.65);
      ctx.fillStyle = mut;
      ctx.font = `500 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  //  '), side, cy + bot * 0.18, iw * 0.72);
      ctx.textAlign = 'right'; ctx.fillStyle = mut;
      ctx.font = `700 ${Math.round(base * 0.015 * fS)}px ${mono}`;
      ctx.fillText('ELEV. 01', side + iw, cy);
      return true;
    }

    // 8. 建筑彩铅花窗 · 现代玻璃 (Modernist Architectural Lead-Camed Prairie Stained Glass)
    if (frameId === 'fa_stainedglass') {
      const side = Math.round(base * (0.095 + pR * 0.3));
      const bot = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#181A1E'; ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Lead-came translucent architectural glass strips & jewel-toned corner panes!
      const lead = Math.max(4, Math.round(base * 0.009));
      const paneW = side - lead * 2;
      // Outer frosted glass neutral segments
      ctx.fillStyle = '#252932';
      ctx.fillRect(lead, side, paneW, ih);
      ctx.fillRect(canvas.width - side + lead, side, paneW, ih);
      ctx.fillRect(side, lead, iw, paneW);

      // Architectural jewel-toned glass corner squares (Amber, Cobalt, Emerald, Ruby)
      const cSize = side - lead * 2;
      ctx.fillStyle = '#D98A2B'; ctx.fillRect(lead, lead, cSize, cSize); // Amber top-left
      ctx.fillStyle = '#255CA8'; ctx.fillRect(canvas.width - side + lead, lead, cSize, cSize); // Cobalt top-right
      ctx.fillStyle = '#2E7D5E'; ctx.fillRect(lead, side + ih + lead, cSize, bot - lead * 2); // Emerald bot-left
      ctx.fillStyle = '#B5383B'; ctx.fillRect(canvas.width - side + lead, side + ih + lead, cSize, bot - lead * 2); // Ruby bot-right

      // Subtle glass bevel sheen inside corner jewel panes
      if (showDecor) {
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.fillRect(lead + 3, lead + 3, cSize * 0.45, cSize * 0.45);
        ctx.fillRect(canvas.width - side + lead + 3, lead + 3, cSize * 0.45, cSize * 0.45);
      }

      // Frosted bottom center glass plaque
      ctx.fillStyle = '#1F2229';
      ctx.fillRect(side, side + ih + lead, iw, bot - lead * 2);

      drawImgRounded(ctx, img, side, side, iw, ih, 0);

      const cy = side + ih + lead + (bot - lead * 2) * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F2EFE6';
      ctx.font = `600 ${Math.round(base * 0.025 * fS)}px ${serif}`;
      ctx.fillText(customTxt || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'ARCHITECTURAL GLASS', canvas.width / 2, cy - bot * 0.13, iw * 0.9);
      ctx.fillStyle = '#9BA4B5';
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.18, iw * 0.92);
      return true;
    }

    // 9. 高透亚克力 · 四角金属钉 (Gallery Frameless Acrylic Block with Corner Standoff Bolts)
    if (frameId === 'fa_acrylic_clip') {
      const isDark = (opts.theme || 'light') === 'dark';
      const wall = isDark ? '#1A1C22' : '#E7E9EE';
      const outer = Math.round(base * (0.065 + pR * 0.25));
      const glassPad = Math.round(base * 0.078);
      const botGlass = Math.round(base * 0.165);
      canvas.width = iw + (outer + glassPad) * 2;
      canvas.height = ih + (outer + glassPad) + (outer + botGlass);

      // Subtle gallery wall backdrop
      ctx.fillStyle = wall; ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Elevated Clear Acrylic Slab with soft wall shadow & crisp glass bevel edge
      const gx = outer, gy = outer, gw = canvas.width - outer * 2, gh = canvas.height - outer * 2;
      const gr = Math.round(base * 0.018);
      ctx.save();
      ctx.shadowColor = isDark ? 'rgba(0,0,0,0.65)' : 'rgba(20, 28, 45, 0.22)';
      ctx.shadowBlur = Math.round(base * 0.045);
      ctx.shadowOffsetY = Math.round(base * 0.02);
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.72)';
      rrect(ctx, gx, gy, gw, gh, gr); ctx.fill();
      ctx.restore();

      // Photo sandwiched cleanly inside acrylic
      const px = gx + glassPad, py = gy + glassPad;
      drawImgRounded(ctx, img, px, py, iw, ih, rPx);

      // Subtle diagonal specular glass sheen across the acrylic slab
      if (showDecor) {
        ctx.save();
        rrect(ctx, gx, gy, gw, gh, gr); ctx.clip();
        const sheen = ctx.createLinearGradient(gx, gy, gx + gw * 0.65, gy + gh * 0.75);
        sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
        sheen.addColorStop(0.28, 'rgba(255,255,255,0.04)');
        sheen.addColorStop(0.42, 'rgba(255,255,255,0.14)');
        sheen.addColorStop(0.55, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen; ctx.fillRect(gx, gy, gw, gh);
        ctx.restore();
      }

      // Crisp specular acrylic border edge
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.92)';
      ctx.lineWidth = Math.max(2, base * 0.0036);
      rrect(ctx, gx, gy, gw, gh, gr); ctx.stroke();

      // 4 Brushed-Steel Circular Wall Standoff Bolts in the corners!
      if (showDecor) {
        const br = Math.max(6, Math.round(base * 0.017));
        const bo = Math.round(glassPad * 0.48);
        [
          [gx + bo, gy + bo], [gx + gw - bo, gy + bo],
          [gx + bo, gy + gh - bo], [gx + gw - bo, gy + gh - bo]
        ].forEach(([cx, cy]) => {
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = Math.round(br * 0.7); ctx.shadowOffsetY = Math.round(br * 0.25);
          const bg = ctx.createLinearGradient(cx - br, cy - br, cx + br, cy + br);
          bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(0.45, '#B6BDC8'); bg.addColorStop(1, '#6C7380');
          ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, br, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(cx, cy, br * 0.68, 0, Math.PI * 2); ctx.stroke();
        });
      }

      const cy = py + ih + botGlass * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#F1F3F8' : '#1E2430';
      ctx.font = `700 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText(customTxt || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'ACRYLIC GALLERY BLOCK', canvas.width / 2, cy - botGlass * 0.14, iw * 0.85);
      ctx.fillStyle = isDark ? '#9BA3B4' : '#687182';
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + botGlass * 0.18, iw * 0.88);
      return true;
    }

    // 10. 宋式装裱 · 绫绢立轴 (Song Dynasty Minimalist Celadon Silk-Brocade Scroll Proportions)
    if (frameId === 'fa_silk_scroll') {
      const palMap = {
        celadon: { silk: '#E5E7DE', trim: '#BAC4B4', paper: '#F6F4EC', ink: '#262B26', mut: '#70786E' },
        ivory:   { silk: '#EAE3D3', trim: '#CBBFA6', paper: '#F9F6EE', ink: '#2B251D', mut: '#7E7466' },
        ink:     { silk: '#212423', trim: '#4A524D', paper: '#161817', ink: '#E6E4DC', mut: '#8C918A' }
      };
      const pal = palMap[opts.theme || 'celadon'] || palMap.celadon;
      const isDark = (opts.theme || 'celadon') === 'ink';
      // Authentic Song Dynasty vertical mounting proportions (taller 天头 heaven margin, serene 地脚 footer)
      const side = Math.round(base * (0.11 + pR * 0.34));
      const topH = Math.round(base * (0.2 + pR * 0.3));
      const botH = Math.round(base * (0.22 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;

      // Subtle woven silk brocade background
      ctx.fillStyle = pal.silk; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.025)' : 'rgba(60,70,55,0.032)';
      ctx.lineWidth = 1;
      const weave = Math.max(4, Math.round(base * 0.008));
      for (let y = 0; y < canvas.height; y += weave) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }
      ctx.restore();

      // Song Dynasty horizontal silk separation bands (隔水)
      const sepT = Math.round(topH * 0.72), sepB = topH + ih + Math.round(botH * 0.24);
      ctx.fillStyle = pal.paper;
      ctx.fillRect(side - Math.round(base * 0.028), sepT, iw + Math.round(base * 0.056), sepB - sepT);
      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.6, base * 0.0028);
      ctx.beginPath(); ctx.moveTo(0, sepT); ctx.lineTo(canvas.width, sepT); ctx.moveTo(0, sepB); ctx.lineTo(canvas.width, sepB); ctx.stroke();

      // Ultra-thin pale jade inner silk brocade trim (锦眉) around the artwork
      const jm = Math.round(base * 0.01);
      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.5, base * 0.0026);
      ctx.strokeRect(side - jm, topH - jm, iw + jm * 2, ih + jm * 2);
      drawImgRounded(ctx, img, side, topH, iw, ih, 0);

      // Restrained Song-style ink colophon & quiet vermilion dot seal in lower margin
      const cy = sepB + (canvas.height - sepB) * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `600 ${Math.round(base * 0.026 * fS)}px ${serif}`;
      ctx.fillText(customTxt || [camStr, filmStr].filter(Boolean).join('  ·  ') || '清 雅 宋 韵', canvas.width / 2, cy - (canvas.height - sepB) * 0.14, iw * 0.85);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + (canvas.height - sepB) * 0.18, iw * 0.9);
      if (showDecor) {
        // Subtle traditional hanging-scroll wooden dowel shadow line at top & bottom edge
        ctx.fillStyle = isDark ? 'rgba(0,0,0,0.45)' : 'rgba(60,52,40,0.14)';
        ctx.fillRect(0, 0, canvas.width, Math.max(4, Math.round(base * 0.008)));
        ctx.fillRect(0, canvas.height - Math.max(6, Math.round(base * 0.012)), canvas.width, Math.max(6, Math.round(base * 0.012)));
      }
      return true;
    }

    return false;
  }

  return { render };
})();
