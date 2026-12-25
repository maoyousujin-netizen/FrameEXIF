/**
 * FrameEXIF Pro 5.1 — 23 Original Seasonal Holiday Frames Renderer
 * Distinct compositions across 7 festivals (New Year, CNY, Valentine, Dragon Boat, Qixi, Mid-Autumn, Halloween).
 * 100% original procedural Canvas 2D vector art — zero copyrighted IP or third-party bitmaps.
 */
(function (root) {
  'use strict';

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
      ctx.save(); rrect(ctx, x, y, w, h, r); ctx.clip();
      ctx.drawImage(img, x, y, w, h); ctx.restore();
    } else {
      ctx.drawImage(img, x, y, w, h);
    }
  }

  function drawPaperGrain(ctx, w, h, dark) {
    ctx.save();
    ctx.fillStyle = dark ? 'rgba(255,245,230,0.032)' : 'rgba(40,28,16,0.032)';
    let seed = 2027;
    const step = Math.max(9, Math.round(Math.min(w, h) / 60));
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        seed = (seed * 16807) % 2147483647;
        if ((seed & 3) === 0) ctx.fillRect(x + (seed % step), y + ((seed >> 4) % step), 1.5, 1.5);
      }
    }
    ctx.restore();
  }

  function drawVerticalText(ctx, text, x, y, lineH, maxChars = 14) {
    const chars = Array.from(String(text || '')).slice(0, maxChars);
    chars.forEach((ch, i) => ctx.fillText(ch, x, y + i * lineH));
  }

  function drawChineseSeal(ctx, cx, cy, size, label, bg = '#b52721') {
    ctx.save();
    ctx.fillStyle = bg;
    rrect(ctx, cx - size / 2, cy - size / 2, size, size, size * 0.14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,245,235,0.45)';
    ctx.lineWidth = Math.max(1, size * 0.045);
    rrect(ctx, cx - size * 0.41, cy - size * 0.41, size * 0.82, size * 0.82, size * 0.08);
    ctx.stroke();
    ctx.fillStyle = '#fdf7f0';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const chars = Array.from(String(label || '吉')).slice(0, 4);
    if (chars.length <= 2) {
      const fs = Math.round(size * (chars.length === 1 ? 0.56 : 0.36));
      ctx.font = `700 ${fs}px "Songti SC", "STSong", "SimSun", Georgia, serif`;
      if (chars.length === 1) ctx.fillText(chars[0], cx, cy + 1);
      else {
        ctx.fillText(chars[0], cx, cy - size * 0.19);
        ctx.fillText(chars[1], cx, cy + size * 0.2);
      }
    } else {
      const fs = Math.round(size * 0.31);
      ctx.font = `700 ${fs}px "Songti SC", "STSong", "SimSun", Georgia, serif`;
      ctx.fillText(chars[0], cx + size * 0.19, cy - size * 0.18);
      ctx.fillText(chars[1], cx + size * 0.19, cy + size * 0.19);
      ctx.fillText(chars[2], cx - size * 0.19, cy - size * 0.18);
      if (chars[3]) ctx.fillText(chars[3], cx - size * 0.19, cy + size * 0.19);
    }
    ctx.restore();
  }

  function drawFourPointStar(ctx, cx, cy, r, col) {
    ctx.save();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.quadraticCurveTo(cx, cy, cx + r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy + r);
    ctx.quadraticCurveTo(cx, cy, cx - r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy - r);
    ctx.fill();
    ctx.restore();
  }

  function drawMoonPhase(ctx, cx, cy, r, phase, lightCol, darkCol) {
    // phase: 0 (new) -> 0.5 (full) -> 1 (new)
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = darkCol; ctx.fill();
    ctx.strokeStyle = lightCol; ctx.globalAlpha = 0.45;
    ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    const illum = Math.abs(phase - 0.5) * 2; // 0 at full, 1 at new
    if (illum < 0.05) {
      ctx.fillStyle = lightCol;
      ctx.fillRect(cx - r - 1, cy - r - 1, r * 2 + 2, r * 2 + 2);
    } else if (illum < 0.96) {
      const waxing = phase < 0.5;
      ctx.fillStyle = lightCol;
      ctx.beginPath();
      ctx.arc(cx, cy, r, waxing ? -Math.PI / 2 : Math.PI / 2, waxing ? Math.PI / 2 : 3 * Math.PI / 2);
      const rx = r * Math.abs(Math.cos(phase * Math.PI * 2));
      const sweepRight = (phase > 0.25 && phase < 0.75);
      ctx.ellipse(cx, cy, rx, r, 0, waxing ? Math.PI / 2 : -Math.PI / 2, waxing ? -Math.PI / 2 : Math.PI / 2, waxing ? !sweepRight : sweepRight);
      ctx.fill();
    }
    ctx.restore();
  }

  // ==================== Rich Festive Motif Helpers ====================
  function drawPalaceLantern(ctx, cx, topY, r, bodyCol = '#C92520', goldCol = '#ECC468') {
    ctx.save();
    // Hanging gold cord
    ctx.strokeStyle = goldCol; ctx.lineWidth = Math.max(1.4, r * 0.08);
    ctx.beginPath(); ctx.moveTo(cx, topY - r * 0.6); ctx.lineTo(cx, topY); ctx.stroke();
    // Soft amber halo glow
    const glow = ctx.createRadialGradient(cx, topY + r * 0.9, r * 0.1, cx, topY + r * 0.9, r * 1.9);
    glow.addColorStop(0, 'rgba(255, 178, 66, 0.36)'); glow.addColorStop(1, 'rgba(255, 178, 66, 0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, topY + r * 0.9, r * 1.9, 0, Math.PI * 2); ctx.fill();
    // Top & bottom gold caps
    ctx.fillStyle = goldCol;
    rrect(ctx, cx - r * 0.42, topY, r * 0.84, r * 0.22, r * 0.06); ctx.fill();
    rrect(ctx, cx - r * 0.36, topY + r * 1.58, r * 0.72, r * 0.2, r * 0.06); ctx.fill();
    // Sculpted glowing red silk body + ribs
    const bg = ctx.createRadialGradient(cx, topY + r * 0.88, r * 0.08, cx, topY + r * 0.88, r * 1.05);
    bg.addColorStop(0, '#FF7B42'); bg.addColorStop(0.55, bodyCol); bg.addColorStop(1, '#7D1210');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.ellipse(cx, topY + r * 0.9, r * 0.92, r * 0.74, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(236, 196, 104, 0.55)'; ctx.lineWidth = Math.max(1, r * 0.045);
    ctx.beginPath(); ctx.ellipse(cx, topY + r * 0.9, r * 0.52, r * 0.73, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, topY + r * 0.18); ctx.lineTo(cx, topY + r * 1.6); ctx.stroke();
    // Hanging red/gold silk tassel
    ctx.strokeStyle = goldCol; ctx.lineWidth = Math.max(1.2, r * 0.07);
    ctx.beginPath(); ctx.moveTo(cx, topY + r * 1.78); ctx.lineTo(cx, topY + r * 2.05); ctx.stroke();
    ctx.strokeStyle = '#E03C31'; ctx.lineWidth = Math.max(1.2, r * 0.06);
    [-0.14, -0.05, 0.05, 0.14].forEach(dx => {
      ctx.beginPath(); ctx.moveTo(cx, topY + r * 2.02); ctx.lineTo(cx + r * dx, topY + r * 2.55); ctx.stroke();
    });
    ctx.restore();
  }

  function drawFireworkBurst(ctx, cx, cy, r, col1 = '#F7D26A', col2 = '#FF6B4A') {
    ctx.save();
    const rays = 16;
    for (let i = 0; i < rays; i++) {
      const ang = (i / rays) * Math.PI * 2;
      const len = i % 2 === 0 ? r : r * 0.65;
      ctx.strokeStyle = i % 2 === 0 ? col1 : col2;
      ctx.lineWidth = Math.max(1.2, r * 0.042); ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r * 0.22, cy + Math.sin(ang) * r * 0.22);
      ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      ctx.stroke();
      ctx.fillStyle = '#FFF7D6';
      ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len, Math.max(1.4, r * 0.048), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawPumpkin(ctx, cx, cy, r) {
    ctx.save();
    // Curved green stem
    ctx.strokeStyle = '#4B7A34'; ctx.lineWidth = Math.max(2, r * 0.16); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.68); ctx.quadraticCurveTo(cx + r * 0.1, cy - r * 1.05, cx + r * 0.28, cy - r * 1.02); ctx.stroke();
    // Ribbed orange pumpkin lobes
    ctx.fillStyle = '#C94E14';
    ctx.beginPath(); ctx.ellipse(cx - r * 0.45, cy, r * 0.56, r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + r * 0.45, cy, r * 0.56, r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F06A1A';
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.66, r * 0.76, 0, 0, Math.PI * 2); ctx.fill();
    // Glowing yellow carved eyes & jagged grin!
    ctx.fillStyle = '#FFE37A';
    [-1, 1].forEach(dir => {
      ctx.beginPath();
      ctx.moveTo(cx + dir * r * 0.14, cy - r * 0.1);
      ctx.lineTo(cx + dir * r * 0.48, cy - r * 0.1);
      ctx.lineTo(cx + dir * r * 0.3, cy - r * 0.36);
      ctx.closePath(); ctx.fill();
    });
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.46, cy + r * 0.14);
    ctx.lineTo(cx - r * 0.26, cy + r * 0.28); ctx.lineTo(cx - r * 0.12, cy + r * 0.16);
    ctx.lineTo(cx, cy + r * 0.3); ctx.lineTo(cx + r * 0.12, cy + r * 0.16);
    ctx.lineTo(cx + r * 0.26, cy + r * 0.28); ctx.lineTo(cx + r * 0.46, cy + r * 0.14);
    ctx.quadraticCurveTo(cx, cy + r * 0.52, cx - r * 0.46, cy + r * 0.14);
    ctx.fill();
    ctx.restore();
  }

  function drawBat(ctx, cx, cy, w, col = '#E8742C') {
    ctx.save(); ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(cx, cy - w * 0.14);
    ctx.lineTo(cx - w * 0.12, cy - w * 0.28); ctx.lineTo(cx - w * 0.18, cy - w * 0.08);
    ctx.quadraticCurveTo(cx - w * 0.52, cy - w * 0.32, cx - w * 0.85, cy - w * 0.06);
    ctx.quadraticCurveTo(cx - w * 0.52, cy + w * 0.04, cx - w * 0.35, cy + w * 0.22);
    ctx.quadraticCurveTo(cx - w * 0.16, cy + w * 0.08, cx, cy + w * 0.24);
    ctx.quadraticCurveTo(cx + w * 0.16, cy + w * 0.08, cx + w * 0.35, cy + w * 0.22);
    ctx.quadraticCurveTo(cx + w * 0.52, cy + w * 0.04, cx + w * 0.85, cy - w * 0.06);
    ctx.quadraticCurveTo(cx + w * 0.52, cy - w * 0.32, cx + w * 0.18, cy - w * 0.08);
    ctx.lineTo(cx + w * 0.12, cy - w * 0.28);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawSpiderweb(ctx, cx, cy, r, dx, dy, col = 'rgba(240, 128, 52, 0.42)') {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, r * 0.015);
    const spokes = 6;
    const baseAng = dx > 0 ? (dy > 0 ? 0 : -Math.PI / 2) : (dy > 0 ? Math.PI / 2 : Math.PI);
    for (let i = 0; i <= spokes; i++) {
      const a = baseAng + (i / spokes) * (Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke();
    }
    [0.28, 0.52, 0.76, 0.96].forEach(k => {
      ctx.beginPath();
      for (let i = 0; i <= spokes; i++) {
        const a = baseAng + (i / spokes) * (Math.PI / 2);
        const px = cx + Math.cos(a) * r * k, py = cy + Math.sin(a) * r * k;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawSakuraBlossom(ctx, cx, cy, r, col = '#F7A8BD', rot = 0) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
    for (let i = 0; i < 5; i++) {
      ctx.save(); ctx.rotate((i * Math.PI * 2) / 5);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-r * 0.45, -r * 0.35, -r * 0.42, -r * 0.96, -r * 0.1, -r);
      ctx.lineTo(0, -r * 0.8);
      ctx.lineTo(r * 0.1, -r);
      ctx.bezierCurveTo(r * 0.42, -r * 0.96, r * 0.45, -r * 0.35, 0, 0);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#E66384'; ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFE484';
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 + 0.3;
      ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.28, Math.sin(a) * r * 0.28, Math.max(1.2, r * 0.06), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawGinkgoLeaf(ctx, cx, cy, r, rot = 0, col = '#E4AE32') {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
    ctx.strokeStyle = '#9E6E16'; ctx.lineWidth = Math.max(1.4, r * 0.08);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, r * 0.55); ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-r * 0.85, -r * 0.35, -r * 0.72, -r * 0.9);
    ctx.quadraticCurveTo(-r * 0.32, -r * 1.08, -r * 0.05, -r * 0.72);
    ctx.lineTo(0, -r * 0.45);
    ctx.lineTo(r * 0.05, -r * 0.72);
    ctx.quadraticCurveTo(r * 0.32, -r * 1.08, r * 0.72, -r * 0.9);
    ctx.quadraticCurveTo(r * 0.85, -r * 0.35, 0, 0);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawZongzi(ctx, cx, cy, r) {
    ctx.save();
    // Bamboo-leaf triangular prism Zongzi
    ctx.fillStyle = '#2B6E47';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.85);
    ctx.quadraticCurveTo(cx + r * 0.92, cy + r * 0.15, cx + r * 0.76, cy + r * 0.72);
    ctx.quadraticCurveTo(cx, cy + r * 0.92, cx - r * 0.76, cy + r * 0.72);
    ctx.quadraticCurveTo(cx - r * 0.92, cy + r * 0.15, cx, cy - r * 0.85);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3E8F5E';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.85); ctx.lineTo(cx + r * 0.74, cy + r * 0.7); ctx.lineTo(cx - r * 0.1, cy + r * 0.78); ctx.closePath(); ctx.fill();
    // Golden silk binding cord
    ctx.strokeStyle = '#F2C96B'; ctx.lineWidth = Math.max(1.5, r * 0.09);
    ctx.beginPath(); ctx.moveTo(cx - r * 0.56, cy - r * 0.05); ctx.lineTo(cx + r * 0.58, cy + r * 0.25); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - r * 0.44, cy + r * 0.42); ctx.lineTo(cx + r * 0.46, cy - r * 0.24); ctx.stroke();
    ctx.restore();
  }

  function drawFiveColorThread(ctx, x1, y, x2, h) {
    const cols = ['#C92A2A', '#F0B429', '#2F7D56', '#214E8A', '#F7F3E6'];
    const seg = Math.max(10, Math.round(h * 2.2));
    for (let x = x1, idx = 0; x < x2; x += seg, idx++) {
      ctx.fillStyle = cols[idx % cols.length];
      ctx.fillRect(x, y, Math.min(seg, x2 - x), h);
    }
  }

  function renderHolidayFrame(canvas, img, frameId, opts = {}) {
    const { meta = {}, show = {}, pad = 10, fontScale = 100, radius = 0, grain = true, showDecor = true } = opts;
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
    const dateSig = show.date ? [meta.date, meta.signature].filter(Boolean).join('  ·  ') : (meta.signature || '');
    const customTxt = (opts.holidayText || meta.title || '').trim();

    const sans = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei UI", sans-serif';
    const serif = 'Georgia, "Songti SC", "STSong", "SimSun", serif';
    const mono = '"SF Mono", ui-monospace, Menlo, Consolas, monospace';
    const hand = '"Kaiti SC", "STKaiti", "KaiTi", Georgia, serif';

    const nowYear = (() => {
      const d = new Date();
      return d.getMonth() >= 10 ? d.getFullYear() + 1 : d.getFullYear();
    })();

    // =========================================================================
    // 1. 元旦 / 新年限定 (NEW YEAR: ny_chapter, ny_ticket, ny_y2k_ccd, ny_memo)
    // =========================================================================
    if (frameId === 'ny_chapter') {
      const palMap = {
        ivory: { bg: '#f7f5f0', ink: '#141518', mut: '#6c6f78', acc: '#c8342d' },
        noir:  { bg: '#0f1014', ink: '#f4f1ea', mut: '#8d909b', acc: '#e3b868' },
        champ: { bg: '#1e1915', ink: '#f5ead6', mut: '#a89880', acc: '#d9a441' }
      };
      const pal = palMap[opts.theme || 'ivory'] || palMap.ivory;
      const side = Math.round(base * (0.055 + pR * 0.35));
      const topH = Math.round(base * 0.21);
      const botH = Math.round(base * (0.145 + pR * 0.18));
      canvas.width = iw + side * 2;
      canvas.height = ih + topH + botH;
      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, pal.bg.startsWith('#0') || pal.bg.startsWith('#1'));

      // Editorial magazine header: CHAPTER YYYY
      ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.acc;
      ctx.font = `700 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.textAlign = 'left';
      ctx.fillText(`NEW YEAR EDITION // VOL.${String(nowYear).slice(-2)}`, side, topH * 0.26);
      ctx.textAlign = 'right';
      ctx.fillText('JAN 01', canvas.width - side, topH * 0.26);

      ctx.fillStyle = pal.ink;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.round(base * 0.088 * fS)}px ${serif}`;
      ctx.fillText(customTxt || `CHAPTER ${nowYear}`, canvas.width / 2, topH * 0.64, iw);

      ctx.strokeStyle = pal.acc; ctx.lineWidth = Math.max(1.2, base * 0.0022);
      ctx.beginPath(); ctx.moveTo(side, topH - Math.round(base * 0.016)); ctx.lineTo(canvas.width - side, topH - Math.round(base * 0.016)); ctx.stroke();

      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const cy = topH + ih + botH * 0.5;
      ctx.textAlign = 'left'; ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.025 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'HAPPY NEW YEAR', side, cy - botH * 0.13, iw * 0.55);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), side, cy + botH * 0.16, iw * 0.55);
      ctx.textAlign = 'right'; ctx.fillStyle = pal.acc;
      ctx.font = `600 ${Math.round(base * 0.02 * fS)}px ${mono}`;
      ctx.fillText(paramStr || `01.01.${nowYear}`, canvas.width - side, cy, iw * 0.4);
      return true;
    }

    if (frameId === 'ny_ticket') {
      const palMap = {
        gold:    { bg: '#161412', stub: '#221d18', ink: '#f5ead6', acc: '#e0b354', mut: '#9b8d77' },
        crimson: { bg: '#6e191e', stub: '#561216', ink: '#fcf5eb', acc: '#f0cb78', mut: '#dbb4a9' },
        paper:   { bg: '#f3eee4', stub: '#e8e0d0', ink: '#1d1c1a', acc: '#b9362b', mut: '#787166' }
      };
      const pal = palMap[opts.theme || 'gold'] || palMap.gold;
      const side = Math.round(base * (0.048 + pR * 0.3));
      const stubH = Math.round(base * 0.22);
      canvas.width = iw + side * 2;
      canvas.height = ih + side * 2 + stubH;
      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      const stubY = ih + side * 2;
      ctx.fillStyle = pal.stub; ctx.fillRect(0, stubY, canvas.width, stubH);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, pal.bg.startsWith('#1') || pal.bg.startsWith('#6'));

      // Perforated tear line + semicircular ticket notches
      ctx.strokeStyle = pal.acc; ctx.globalAlpha = 0.55;
      ctx.lineWidth = Math.max(1.2, base * 0.0024);
      ctx.setLineDash([Math.round(base * 0.014), Math.round(base * 0.01)]);
      ctx.beginPath(); ctx.moveTo(side * 0.6, stubY); ctx.lineTo(canvas.width - side * 0.6, stubY); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
      const nr = Math.round(base * 0.026);
      ctx.fillStyle = '#090a0e';
      ctx.beginPath(); ctx.arc(0, stubY, nr, -Math.PI / 2, Math.PI / 2); ctx.fill();
      ctx.beginPath(); ctx.arc(canvas.width, stubY, nr, Math.PI / 2, 3 * Math.PI / 2); ctx.fill();

      drawImgRounded(ctx, img, side, side, iw, ih, Math.max(4, rPx));

      // Ticket stub content: ADMIT ONE · 00:00 countdown + barcode
      const cy = stubY + stubH * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.acc;
      ctx.font = `700 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText(`ADMIT ONE  ·  NEW YEAR EVE  ·  00:00`, side, stubY + stubH * 0.24, iw * 0.68);
      ctx.fillStyle = pal.ink;
      ctx.font = `800 ${Math.round(base * 0.032 * fS)}px ${serif}`;
      ctx.fillText(customTxt || `HELLO ${nowYear} · 新岁启封`, side, cy + stubH * 0.04, iw * 0.66);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr].filter(Boolean).join('  |  '), side, stubY + stubH * 0.80, iw * 0.7);

      // Decorative ticket barcode on right
      if (showDecor) {
        const bx = canvas.width - side - Math.round(iw * 0.2);
        const bw = Math.round(iw * 0.2), bh = Math.round(stubH * 0.44), by = stubY + Math.round(stubH * 0.24);
        ctx.fillStyle = pal.ink; ctx.globalAlpha = 0.78;
        let x = bx, s = 20270101;
        while (x < bx + bw) {
          s = (s * 1103515245 + 12345) & 0x7fffffff;
          const barW = Math.max(1.5, ((s % 4) + 1) * (base * 0.0022));
          if (x + barW <= bx + bw) ctx.fillRect(x, by, barW, bh);
          x += barW + Math.max(2, base * 0.004);
        }
        ctx.globalAlpha = 1;
        ctx.textAlign = 'center'; ctx.fillStyle = pal.mut;
        ctx.font = `600 ${Math.round(base * 0.013 * fS)}px ${mono}`;
        ctx.fillText(`NO.${nowYear}0101`, bx + bw / 2, by + bh + Math.round(stubH * 0.14));
      }
      return true;
    }

    if (frameId === 'ny_y2k_ccd') {
      const ledColors = { amber: '#ff8a1f', neon: '#4ade80', cyan: '#38bdf8' };
      const led = ledColors[opts.ledColor || 'amber'] || '#ff8a1f';
      const side = Math.round(base * (0.04 + pR * 0.25));
      const barH = Math.round(base * 0.115);
      canvas.width = iw + side * 2;
      canvas.height = ih + barH * 2;
      ctx.fillStyle = '#0c0d11'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, barH, iw, ih, Math.max(6, rPx));

      // Inner CCD viewfinder reticles & REC indicator
      if (showDecor) {
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = Math.max(1.2, base * 0.002);
        const tk = Math.round(base * 0.04), m = Math.round(base * 0.03);
        [
          [side + m, barH + m, 1, 1], [side + iw - m, barH + m, -1, 1],
          [side + m, barH + ih - m, 1, -1], [side + iw - m, barH + ih - m, -1, -1]
        ].forEach(([cx, cy, dx, dy]) => {
          ctx.beginPath(); ctx.moveTo(cx + dx * tk, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + dy * tk); ctx.stroke();
        });
        // Classic glowing orange/green CCD date stamp inside bottom-right photo corner
        ctx.save();
        ctx.shadowColor = led; ctx.shadowBlur = Math.round(base * 0.014);
        ctx.fillStyle = led;
        ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
        ctx.font = `700 ${Math.round(base * 0.034 * fS)}px ${mono}`;
        const yy = String(nowYear).slice(-2);
        ctx.fillText(customTxt || `'${yy} 01 01  00:00`, side + iw - m * 1.1, barH + ih - m * 0.9);
        ctx.restore();
      }

      // Top & bottom matte bezel telemetry
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#e4e6ed';
      ctx.font = `700 ${Math.round(base * 0.02 * fS)}px ${mono}`;
      ctx.textAlign = 'left';
      ctx.fillText(`● COUNTDOWN  ${nowYear}`, side, barH * 0.5);
      ctx.textAlign = 'right'; ctx.fillStyle = led;
      ctx.fillText(`[ BATT 100% ]  ${filmStr || 'DIGITAL CCD'}`, canvas.width - side, barH * 0.5, iw * 0.5);

      ctx.textAlign = 'left'; ctx.fillStyle = '#c8ccd8';
      ctx.fillText([camStr, lensStr].filter(Boolean).join(' · ') || 'Y2K NEW YEAR CAM', side, barH + ih + barH * 0.5, iw * 0.56);
      ctx.textAlign = 'right'; ctx.fillStyle = '#8b90a0';
      ctx.fillText(paramStr || dateSig, canvas.width - side, barH + ih + barH * 0.5, iw * 0.42);
      return true;
    }

    if (frameId === 'ny_memo') {
      const side = Math.round(base * (0.075 + pR * 0.35));
      const topH = Math.round(base * 0.14);
      const botH = Math.round(base * 0.23);
      canvas.width = iw + side * 2;
      canvas.height = ih + topH + botH;
      ctx.fillStyle = '#f8f4ea'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Subtle ruled notebook lines & top binder punches
      ctx.strokeStyle = 'rgba(176, 150, 118, 0.26)'; ctx.lineWidth = Math.max(1, base * 0.0014);
      for (let y = topH; y < canvas.height - base * 0.02; y += Math.round(base * 0.044)) {
        ctx.beginPath(); ctx.moveTo(side * 0.55, y); ctx.lineTo(canvas.width - side * 0.55, y); ctx.stroke();
      }
      if (showDecor) {
        const holes = 7;
        const hr = Math.round(base * 0.015);
        for (let i = 0; i < holes; i++) {
          const hx = side + (iw / (holes - 1)) * i;
          ctx.fillStyle = '#cfc5b4';
          ctx.beginPath(); ctx.arc(hx, topH * 0.42, hr, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(130,115,95,0.45)'; ctx.lineWidth = Math.max(1, base * 0.0014);
          ctx.stroke();
        }
      }
      // Elevated photo print with crisp white border
      const pr = Math.round(base * 0.018);
      ctx.save();
      ctx.shadowColor = 'rgba(30,22,12,0.18)'; ctx.shadowBlur = Math.round(base * 0.032); ctx.shadowOffsetY = Math.round(base * 0.012);
      ctx.fillStyle = '#ffffff';
      rrect(ctx, side - pr, topH - pr, iw + pr * 2, ih + pr * 2, Math.max(4, rPx)); ctx.fill();
      ctx.restore();
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      // Handwritten New Year Wish Note + Festive Golden Fireworks & Confetti!
      if (showDecor) {
        drawFireworkBurst(ctx, side * 0.52, topH + ih + botH * 0.48, base * 0.042, '#E0A32E', '#D94B38');
        drawFireworkBurst(ctx, canvas.width - side * 0.52, topH + ih + botH * 0.48, base * 0.042, '#D94B38', '#E0A32E');
        drawFourPointStar(ctx, side + iw - base * 0.03, topH * 0.5, base * 0.022, '#D94B38');
        drawFourPointStar(ctx, side + base * 0.03, topH * 0.5, base * 0.022, '#E0A32E');
      }
      const ny = topH + ih + botH * 0.44;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#B82E26';
      ctx.font = `700 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText(`✦  HAPPY NEW YEAR ${nowYear}  ✦`, canvas.width / 2, topH + ih + botH * 0.19, iw * 0.85);
      ctx.fillStyle = '#2a241d';
      ctx.font = `600 ${Math.round(base * 0.032 * fS)}px ${hand}`;
      ctx.fillText(customTxt || `${nowYear} 新年心愿 · 万事胜意，常拍常喜`, canvas.width / 2, ny + botH * 0.06, iw * 0.85);
      ctx.fillStyle = '#8b8071';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, ny + botH * 0.34, iw * 0.9);
      return true;
    }

    // =========================================================================
    // 2. 春节 / 农历新年限定 (CNY: cny_scroll, cny_moongate, cny_couplet, cny_lantern)
    // =========================================================================
    if (frameId === 'cny_scroll') {
      const palMap = {
        xuan:    { bg: '#f4efe4', line: '#c59b4b', ink: '#231e1a', mut: '#786d5f', seal: '#b82520' },
        palace:  { bg: '#731919', line: '#dfba6e', ink: '#f8eedc', mut: '#d4b4a2', seal: '#c9973b' },
        inkdark: { bg: '#161413', line: '#d4ad62', ink: '#f3ebd8', mut: '#9b9183', seal: '#b82520' }
      };
      const pal = palMap[opts.theme || 'xuan'] || palMap.xuan;
      const sideL = Math.round(base * (0.08 + pR * 0.35));
      const sideR = Math.round(base * (0.17 + pR * 0.25));
      const padV = Math.round(base * (0.085 + pR * 0.3));
      const botH = Math.round(base * 0.13);
      canvas.width = iw + sideL + sideR;
      canvas.height = ih + padV + botH;
      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, pal.bg.startsWith('#1') || pal.bg.startsWith('#7'));

      // Double gold-leaf fretwork frame around photo
      const g1 = Math.round(base * 0.012), g2 = Math.round(base * 0.024);
      ctx.strokeStyle = pal.line; ctx.lineWidth = Math.max(1.2, base * 0.0022);
      ctx.strokeRect(sideL - g1, padV - g1, iw + g1 * 2, ih + g1 * 2);
      ctx.globalAlpha = 0.55;
      ctx.strokeRect(sideL - g2, padV - g2, iw + g2 * 2, ih + g2 * 2);
      ctx.globalAlpha = 1;
      drawImgRounded(ctx, img, sideL, padV, iw, ih, rPx);

      // Vertical calligraphy inscription on right scroll margin + vermilion seal
      const rx = sideL + iw + sideR * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      const vFs = Math.round(base * 0.036 * fS);
      ctx.font = `600 ${vFs}px ${hand}`;
      const vTxt = customTxt || '岁朝清供新正吉';
      drawVerticalText(ctx, vTxt, rx, padV + vFs * 1.1, vFs * 1.32, 10);
      if (showDecor) {
        drawChineseSeal(ctx, rx, padV + ih - Math.round(base * 0.045), Math.round(base * 0.062), '迎春', pal.seal);
      }

      const by = padV + ih + botH * 0.52;
      ctx.textAlign = 'left'; ctx.fillStyle = pal.mut;
      ctx.font = `500 ${Math.round(base * 0.018 * fS)}px ${mono}`;
      ctx.fillText([camStr, lensStr, filmStr, paramStr].filter(Boolean).join('  ·  '), sideL, by, iw);
      return true;
    }

    if (frameId === 'cny_moongate') {
      const palMap = {
        palace: { bg: '#6b181b', frame: '#e0bc72', ink: '#f8f0e2', mut: '#d5b6a8' },
        xuan:   { bg: '#f2ece0', frame: '#b99043', ink: '#231d19', mut: '#786e62' },
        jade:   { bg: '#162925', frame: '#d8b66c', ink: '#eff2ea', mut: '#9ab0a7' }
      };
      const pal = palMap[opts.theme || 'palace'] || palMap.palace;
      const dim = Math.round(base * (1.28 + pR * 0.6));
      const botExtra = Math.round(base * 0.24);
      canvas.width = dim; canvas.height = dim + botExtra;
      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, !pal.bg.startsWith('#f'));

      // Outer Suzhou garden lattice hairline
      const m = Math.round(dim * 0.045);
      ctx.strokeStyle = pal.frame; ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1.2, base * 0.002);
      ctx.strokeRect(m, m, canvas.width - m * 2, canvas.height - m * 2);
      ctx.globalAlpha = 1;

      // Circular Moongate photo window
      const cx = canvas.width / 2, cy = dim * 0.5, rad = Math.round(dim * 0.39);
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.clip();
      const cover = Math.max((rad * 2) / iw, (rad * 2) / ih);
      ctx.drawImage(img, cx - (iw * cover) / 2, cy - (ih * cover) / 2, iw * cover, ih * cover);
      ctx.restore();

      // Gold double circular bezel
      ctx.strokeStyle = pal.frame; ctx.lineWidth = Math.max(2, base * 0.004);
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 0.5; ctx.lineWidth = Math.max(1, base * 0.0018);
      ctx.beginPath(); ctx.arc(cx, cy, rad + Math.round(base * 0.018), 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 1;

      if (showDecor) {
        drawChineseSeal(ctx, cx + rad * 0.78, cy + rad * 0.78, Math.round(base * 0.068), '福满', '#b82520');
      }

      const ty = dim + botExtra * 0.36;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.036 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '花好月圆 · 岁岁平安', cx, ty, dim * 0.82);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr].filter(Boolean).join('  ·  '), cx, ty + botExtra * 0.34, dim * 0.85);
      return true;
    }

    if (frameId === 'cny_couplet') {
      const isRed = (opts.theme || 'red') === 'red';
      const bg = isRed ? '#7c191a' : '#f5efe3';
      const gold = isRed ? '#e5c174' : '#b42622';
      const ink = isRed ? '#fdf5e6' : '#251e1a';
      const side = Math.round(base * (0.14 + pR * 0.25));
      const topH = Math.round(base * 0.13);
      const botH = Math.round(base * 0.14);
      canvas.width = iw + side * 2;
      canvas.height = ih + topH + botH;
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isRed);

      // Top diamond "春" badge
      if (showDecor) {
        const dcx = canvas.width / 2, dcy = topH * 0.5, dr = Math.round(topH * 0.36);
        ctx.save(); ctx.translate(dcx, dcy); ctx.rotate(Math.PI / 4);
        ctx.fillStyle = isRed ? '#9e2122' : '#b82520';
        ctx.fillRect(-dr, -dr, dr * 2, dr * 2);
        ctx.strokeStyle = '#e5c174'; ctx.lineWidth = Math.max(1.2, base * 0.0022);
        ctx.strokeRect(-dr * 0.84, -dr * 0.84, dr * 1.68, dr * 1.68);
        ctx.restore();
        ctx.fillStyle = '#fae5b0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(dr * 0.95)}px ${serif}`;
        ctx.fillText('春', dcx, dcy + 1);
      }

      // Left & Right Spring Couplet vertical banners
      const parts = (customTxt || '岁时平安 山海可期').split(/[\s,/，]+/).filter(Boolean);
      const leftC = parts[0] || '岁时平安';
      const rightC = parts[1] || '山海可期';
      const cfs = Math.round(base * 0.042 * fS);
      ctx.fillStyle = gold; ctx.font = `700 ${cfs}px ${serif}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const startY = topH + Math.max(cfs, (ih - Math.min(leftC.length, 7) * cfs * 1.45) / 2) + cfs * 0.5;
      drawVerticalText(ctx, leftC, side * 0.5, startY, cfs * 1.45, 7);
      drawVerticalText(ctx, rightC, canvas.width - side * 0.5, startY, cfs * 1.45, 7);

      ctx.strokeStyle = gold; ctx.lineWidth = Math.max(1.5, base * 0.0028);
      ctx.strokeRect(side - 3, topH - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.fillStyle = ink; ctx.globalAlpha = 0.85;
      ctx.font = `500 ${Math.round(base * 0.019 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('   ·   ') || 'LUNAR NEW YEAR', canvas.width / 2, by, iw);
      ctx.globalAlpha = 1;
      return true;
    }

    if (frameId === 'cny_lantern') {
      const barH = Math.round(base * (0.18 + pR * 0.2));
      const side = Math.round(base * 0.06);
      canvas.width = iw + side * 2; canvas.height = ih + barH * 2;
      ctx.fillStyle = '#18090B'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (showDecor) {
        drawFireworkBurst(ctx, canvas.width * 0.28, barH * 0.5, barH * 0.38, '#F5CE6B', '#E3422E');
        drawFireworkBurst(ctx, canvas.width * 0.72, barH * 0.5, barH * 0.38, '#E3422E', '#F5CE6B');
      }
      ctx.drawImage(img, side, barH, iw, ih);
      ctx.strokeStyle = 'rgba(229, 193, 116, 0.62)'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.strokeRect(side - 2, barH - 2, iw + 4, ih + 4);
      // Twin glowing vermilion-gold palace lanterns hanging at top-left & top-right!
      if (showDecor) {
        const lr = Math.round(barH * 0.42);
        drawPalaceLantern(ctx, side + lr * 1.1, Math.round(barH * 0.18), lr, '#C92520', '#ECC468');
        drawPalaceLantern(ctx, canvas.width - side - lr * 1.1, Math.round(barH * 0.18), lr, '#C92520', '#ECC468');
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5CE6B';
      ctx.font = `700 ${Math.round(base * 0.022 * fS)}px ${serif}`;
      ctx.fillText('除 夕 守 岁  ·  万 家 灯 火', canvas.width / 2, barH * 0.52);
      ctx.fillStyle = '#f2d38a';
      ctx.font = `600 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '灯 火 可 亲  ·  岁 岁 年 年', canvas.width / 2, ih + barH * 1.38, iw * 0.9);
      ctx.fillStyle = 'rgba(242, 224, 194, 0.72)';
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([camStr, lensStr, filmStr, paramStr].filter(Boolean).join('   |   '), canvas.width / 2, ih + barH * 1.72, iw * 0.92);
      return true;
    }

    // =========================================================================
    // 3. 情人节限定 (VALENTINE: val_letter, val_filmstrip, val_postage)
    // =========================================================================
    if (frameId === 'val_letter') {
      const palMap = {
        kraft: { bg: '#f4ede1', ink: '#3a2c24', mut: '#8d7a6c', seal: '#9e262f' },
        blush: { bg: '#faf1f2', ink: '#3d252b', mut: '#9a7780', seal: '#b83249' },
        velvet:{ bg: '#221418', ink: '#f6e9ec', mut: '#b2939c', seal: '#c94356' }
      };
      const pal = palMap[opts.theme || 'kraft'] || palMap.kraft;
      const side = Math.round(base * (0.08 + pR * 0.38));
      const bot = Math.round(base * (0.24 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, pal.bg.startsWith('#2'));

      // White photo mount inside vintage stationery
      const mat = Math.round(base * 0.018);
      ctx.save();
      ctx.shadowColor = 'rgba(20,10,12,0.16)'; ctx.shadowBlur = Math.round(base * 0.026); ctx.shadowOffsetY = Math.round(base * 0.01);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(side - mat, side - mat, iw + mat * 2, ih + mat * 2);
      ctx.restore();
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Romantic silk ribbon corner stripe + Embossed Wax Seal + Floating Hearts!
      if (showDecor) {
        // Satin crimson diagonal corner ribbon top-left
        ctx.save();
        ctx.fillStyle = pal.seal;
        ctx.beginPath();
        ctx.moveTo(0, side * 1.15); ctx.lineTo(side * 1.15, 0);
        ctx.lineTo(side * 1.65, 0); ctx.lineTo(0, side * 1.65); ctx.closePath(); ctx.fill();
        ctx.restore();
        // Delicate romantic double rose-border
        ctx.strokeStyle = pal.seal; ctx.globalAlpha = 0.42; ctx.lineWidth = Math.max(1.2, base * 0.002);
        const m = Math.round(side * 0.32);
        ctx.strokeRect(m, m, canvas.width - m * 2, canvas.height - m * 2);
        ctx.globalAlpha = 1;
        // Flowing silk ribbon tails beneath wax seal
        const sx = side + iw - Math.round(base * 0.03), sy = side + ih + Math.round(bot * 0.46), sr = Math.round(base * 0.052);
        ctx.save();
        ctx.strokeStyle = pal.seal; ctx.lineWidth = Math.max(2.5, sr * 0.16); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sx - sr * 1.9, sy); ctx.quadraticCurveTo(sx - sr, sy - sr * 0.25, sx, sy); ctx.stroke();
        ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = Math.round(sr * 0.35); ctx.shadowOffsetY = Math.round(sr * 0.14);
        ctx.fillStyle = pal.seal;
        ctx.beginPath();
        for (let a = 0; a < 24; a++) {
          const ang = (a / 24) * Math.PI * 2;
          const rj = sr * (0.94 + 0.09 * Math.sin(a * 3.7));
          const px = sx + Math.cos(ang) * rj, py = sy + Math.sin(ang) * rj;
          if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
        ctx.restore();
        ctx.strokeStyle = 'rgba(255,235,235,0.52)'; ctx.lineWidth = Math.max(1.2, sr * 0.06);
        ctx.beginPath(); ctx.arc(sx, sy, sr * 0.68, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(255,240,240,0.92)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(sr * 0.72)}px ${serif}`;
        ctx.fillText('♥', sx, sy + 1);
      }

      const ly = side + ih + bot * 0.36;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `italic 600 ${Math.round(base * 0.028 * fS)}px ${serif}`;
      ctx.fillText(customTxt || 'From the moment I met you, time became film.', side, ly, iw * 0.78);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, ly + bot * 0.3, iw * 0.78);
      return true;
    }

    if (frameId === 'val_filmstrip') {
      const stripH = Math.round(base * (0.125 + pR * 0.16));
      const side = Math.round(base * 0.036);
      canvas.width = iw + side * 2; canvas.height = ih + stripH * 2;
      ctx.fillStyle = '#1b0f13'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, stripH, iw, ih, 0);

      // Subtle rose light-leak along left film edge
      if (showDecor) {
        const lg = ctx.createLinearGradient(side, stripH, side + iw * 0.18, stripH);
        lg.addColorStop(0, 'rgba(240, 82, 112, 0.28)'); lg.addColorStop(1, 'rgba(240, 82, 112, 0)');
        ctx.fillStyle = lg; ctx.fillRect(side, stripH, iw * 0.18, ih);
      }
      const holeW = Math.round(base * 0.03), holeH = Math.round(stripH * 0.35), gap = Math.round(holeW * 1.9);
      ctx.fillStyle = '#311c23';
      for (let x = side; x < canvas.width - side; x += gap) {
        rrect(ctx, x, Math.round(stripH * 0.18), holeW, holeH, 3); ctx.fill();
        rrect(ctx, x, canvas.height - stripH + Math.round(stripH * 0.46), holeW, holeH, 3); ctx.fill();
      }
      ctx.fillStyle = '#f2a7b8';
      ctx.font = `600 ${Math.round(stripH * 0.19 * fS)}px ${mono}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(`♥ FEB 14   ${(filmStr || 'ROMANCE 400').toUpperCase()}`, side, stripH * 0.78, iw * 0.6);
      ctx.textAlign = 'right';
      ctx.fillText(customTxt || 'LOVE STORY  ▶', canvas.width - side, stripH * 0.78, iw * 0.38);
      ctx.textAlign = 'center';
      ctx.fillText([camStr, lensStr, paramStr, dateSig].filter(Boolean).join('   ·   '), canvas.width / 2, canvas.height - stripH * 0.76, iw * 0.92);
      return true;
    }

    if (frameId === 'val_postage') {
      const side = Math.round(base * (0.095 + pR * 0.35));
      const bot = Math.round(base * 0.19);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#faf3f0'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Scalloped postage stamp border
      const nr = Math.round(base * 0.017), step = nr * 3.1;
      ctx.fillStyle = '#181416';
      for (let x = step; x < canvas.width - step * 0.5; x += step) {
        ctx.beginPath(); ctx.arc(x, 0, nr, 0, Math.PI); ctx.fill();
        ctx.beginPath(); ctx.arc(x, canvas.height, nr, Math.PI, Math.PI * 2); ctx.fill();
      }
      for (let y = step; y < canvas.height - step * 0.5; y += step) {
        ctx.beginPath(); ctx.arc(0, y, nr, -Math.PI / 2, Math.PI / 2); ctx.fill();
        ctx.beginPath(); ctx.arc(canvas.width, y, nr, Math.PI / 2, 3 * Math.PI / 2); ctx.fill();
      }

      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Circular postmark cancel stamp with classic wavy cancellation lines
      if (showDecor) {
        const pr = Math.round(base * 0.056);
        const px = side + iw - pr * 0.95, py = side + ih + Math.round(bot * 0.48);
        ctx.save();
        ctx.strokeStyle = 'rgba(182, 54, 76, 0.52)'; ctx.lineWidth = Math.max(1.2, base * 0.002);
        // Wavy cancellation lines to the left of the circular postmark
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          const ly = py + k * pr * 0.34;
          const xStart = px - pr * 2.55, xEnd = px - pr * 1.08;
          for (let x = xStart; x <= xEnd; x += 4) {
            const wy = ly + Math.sin((x - xStart) / (pr * 0.28)) * (pr * 0.08);
            if (x === xStart) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
          }
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(182, 54, 76, 0.62)';
        ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(px, py, pr * 0.78, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(182, 54, 76, 0.82)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(pr * 0.34)}px ${mono}`;
        ctx.fillText('FEB 14', px, py - pr * 0.14);
        ctx.font = `600 ${Math.round(pr * 0.23)}px ${mono}`;
        ctx.fillText('AIR MAIL', px, py + pr * 0.22);
        ctx.restore();
      }

      const ty = side + ih + bot * 0.45;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#332226';
      ctx.font = `600 ${Math.round(base * 0.028 * fS)}px ${hand}`;
      ctx.fillText(customTxt || '见字如晤 · 浪漫邮递', side, ty - bot * 0.11, iw * 0.74);
      ctx.fillStyle = '#8b6f76';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr].filter(Boolean).join('  ·  '), side, ty + bot * 0.2, iw * 0.74);
      return true;
    }

    // =========================================================================
    // 4. 端午限定 (DRAGON BOAT: db_fan, db_river, db_sachet)
    // =========================================================================
    if (frameId === 'db_fan') {
      const bg = opts.theme === 'dark' ? '#14211d' : '#eff2ea';
      const ink = opts.theme === 'dark' ? '#e7efe8' : '#1f332b';
      const acc = opts.theme === 'dark' ? '#7ab595' : '#2f6c53';
      const side = Math.round(base * (0.08 + pR * 0.28));
      const topH = Math.round(base * (0.075 + pR * 0.18));
      const botH = Math.round(base * 0.24);

      // Classical Oriental Folding Fan (折扇扇面) geometry: exact cover-fit with zero gaps!
      const halfAngle = Math.PI * 0.27;
      const fanWTarget = Math.max(iw, Math.round(base * 1.18));
      const outerR = Math.round(fanWTarget * 0.5 / Math.sin(halfAngle));
      const innerR = Math.round(outerR * 0.43);
      const fanW = Math.round(2 * outerR * Math.sin(halfAngle));
      const fanH = Math.round(outerR - innerR * Math.cos(halfAngle));

      canvas.width = fanW + side * 2;
      canvas.height = topH + fanH + botH;
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, opts.theme === 'dark');

      const cx = canvas.width / 2;
      const fanOriginY = topH + outerR;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, fanOriginY, outerR, -Math.PI / 2 - halfAngle, -Math.PI / 2 + halfAngle);
      ctx.arc(cx, fanOriginY, innerR, -Math.PI / 2 + halfAngle, -Math.PI / 2 - halfAngle, true);
      ctx.closePath();
      ctx.save(); ctx.clip();
      const cover = Math.max(fanW / iw, fanH / ih);
      const dw = iw * cover, dh = ih * cover;
      ctx.drawImage(img, cx - dw / 2, topH + (fanH - dh) / 2, dw, dh);
      ctx.restore();
      ctx.strokeStyle = acc; ctx.lineWidth = Math.max(2, base * 0.0032);
      ctx.stroke();
      ctx.restore();

      // Subtle radiating bamboo fan ribs converging toward fan handle
      if (showDecor) {
        ctx.save(); ctx.strokeStyle = acc; ctx.globalAlpha = 0.34; ctx.lineWidth = Math.max(1.2, base * 0.002);
        const ribEndR = innerR * 0.68;
        for (let i = -4; i <= 4; i++) {
          const ang = -Math.PI / 2 + (i / 4.2) * halfAngle;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * innerR, fanOriginY + Math.sin(ang) * innerR);
          ctx.lineTo(cx + Math.cos(ang) * ribEndR, fanOriginY + Math.sin(ang) * ribEndR);
          ctx.stroke();
        }
        ctx.restore();
        drawChineseSeal(ctx, canvas.width - side - Math.round(base * 0.02), topH + fanH + botH * 0.48, Math.round(base * 0.062), '安康', '#b53129');
      }

      const ty = topH + fanH + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = ink;
      ctx.font = `600 ${Math.round(base * 0.032 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '青 绿 端 阳  ·  岁 月 安 康', cx, ty - botH * 0.12, fanW * 0.78);
      ctx.fillStyle = acc;
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr].filter(Boolean).join('  ·  '), cx, ty + botH * 0.22, fanW * 0.82);
      return true;
    }

    if (frameId === 'db_river') {
      const side = Math.round(base * (0.065 + pR * 0.35));
      const bot = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#f2f5f0'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);
      ctx.strokeStyle = 'rgba(42, 108, 86, 0.35)'; ctx.lineWidth = Math.max(1.2, base * 0.002);
      ctx.strokeRect(side - 5, side - 5, iw + 10, ih + 10);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Festive Dragon Boat waves + Stylized Dragon Boat silhouette + Zongzi emblem!
      if (showDecor) {
        const wy = side + ih + bot * 0.2;
        ctx.strokeStyle = 'rgba(42, 108, 86, 0.55)'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          for (let x = side; x <= side + iw; x += 6) {
            const dy = Math.sin((x - side) / (base * 0.042) + k * 1.3) * (base * 0.0065);
            if (x === side) ctx.moveTo(x, wy + k * 5.5 + dy); else ctx.lineTo(x, wy + k * 5.5 + dy);
          }
          ctx.stroke();
        }
        drawZongzi(ctx, side + iw - Math.round(base * 0.045), side + ih + bot * 0.64, Math.round(base * 0.044));
        drawChineseSeal(ctx, side + iw - Math.round(base * 0.12), side + ih + bot * 0.64, Math.round(base * 0.048), '端阳', '#B53129');
      }
      const cy = side + ih + bot * 0.64;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#1b362d';
      ctx.font = `700 ${Math.round(base * 0.028 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '端午清风 · 龙舟竞渡', side, cy - bot * 0.1, iw * 0.65);
      ctx.fillStyle = '#5c786d';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.68);
      return true;
    }

    if (frameId === 'db_sachet') {
      const side = Math.round(base * (0.065 + pR * 0.35));
      const bot = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#1C4435'; ctx.fillRect(0, 0, canvas.width, side + ih + Math.round(bot * 0.12));
      ctx.fillStyle = '#f5f2e8'; ctx.fillRect(0, side + ih + Math.round(bot * 0.12), canvas.width, bot);
      // Iconic traditional Dragon Boat Five-Color Silk Thread (五彩绳) divider band!
      drawFiveColorThread(ctx, 0, side + ih + Math.round(bot * 0.12), canvas.width, Math.max(6, Math.round(base * 0.012)));
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.6;
      if (showDecor) {
        drawZongzi(ctx, side + Math.round(base * 0.036), cy, Math.round(base * 0.042));
      }
      const tx = side + (showDecor ? Math.round(base * 0.095) : 0);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#1e382e';
      ctx.font = `700 ${Math.round(base * 0.024 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'MUGWORT GREEN', tx, cy - bot * 0.1, iw * 0.56);
      ctx.fillStyle = '#6c7d74';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr].filter(Boolean).join('  ·  '), tx, cy + bot * 0.17, iw * 0.56);
      ctx.textAlign = 'right'; ctx.fillStyle = '#1C4435';
      ctx.font = `700 ${Math.round(base * 0.026 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '五彩端阳 · 艾草安康', side + iw, cy, iw * 0.38);
      return true;
    }

    // =========================================================================
    // 5. 七夕限定 (QIXI: qx_milkyway, qx_silk, qx_polaroid)
    // =========================================================================
    if (frameId === 'qx_milkyway') {
      const side = Math.round(base * (0.06 + pR * 0.35));
      const bot = Math.round(base * 0.2);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#0c1226'); g.addColorStop(0.55, '#131d3a'); g.addColorStop(1, '#1c1833');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Delicate starlight arcs & 4-point stars
      if (showDecor) {
        ctx.strokeStyle = 'rgba(242, 217, 155, 0.42)'; ctx.lineWidth = Math.max(1.2, base * 0.0018);
        ctx.beginPath(); ctx.arc(canvas.width * 0.5, side + ih + bot * 1.45, iw * 0.72, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
        ctx.strokeStyle = 'rgba(190, 210, 255, 0.24)';
        ctx.beginPath(); ctx.arc(canvas.width * 0.5, side + ih + bot * 1.55, iw * 0.78, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
        drawFourPointStar(ctx, side + base * 0.02, side + ih + bot * 0.48, base * 0.026, '#f5de9f');
        drawFourPointStar(ctx, canvas.width - side - base * 0.02, side + ih + bot * 0.48, base * 0.018, '#d4e1ff');
        drawFourPointStar(ctx, canvas.width - side - base * 0.015, side * 0.5, base * 0.018, '#f5de9f');
        let s = 707;
        ctx.fillStyle = 'rgba(255,248,230,0.62)';
        for (let i = 0; i < 65; i++) {
          s = (s * 16807) % 2147483647;
          const r = (i % 4 === 0) ? 2.2 : 1.3;
          ctx.fillRect(s % canvas.width, (s >> 7) % canvas.height, r, r);
        }
      }
      ctx.strokeStyle = 'rgba(242, 217, 155, 0.35)'; ctx.lineWidth = Math.max(1, base * 0.002);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f6e7c2';
      ctx.font = `600 ${Math.round(base * 0.028 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '星 河 滚 烫  ·  七 夕 佳 期', canvas.width / 2, cy - bot * 0.12, iw * 0.82);
      ctx.fillStyle = '#9aa7c7';
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.18, iw * 0.9);
      return true;
    }

    if (frameId === 'qx_silk') {
      const side = Math.round(base * (0.08 + pR * 0.35));
      const bot = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#f6f2f5'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);
      ctx.strokeStyle = '#c94358'; ctx.globalAlpha = 0.55; ctx.lineWidth = Math.max(1.4, base * 0.0022);
      ctx.strokeRect(side - 6, side - 6, iw + 12, ih + 12);
      ctx.globalAlpha = 1;
      // Iconic Crimson "Red Thread of Fate (七夕红线)" looping gracefully across bottom border + Qixi seal!
      if (showDecor) {
        ctx.save();
        ctx.strokeStyle = '#D43F57'; ctx.lineWidth = Math.max(1.8, base * 0.003);
        const ry = side + ih + bot * 0.2;
        ctx.beginPath();
        ctx.moveTo(side, ry);
        ctx.bezierCurveTo(side + iw * 0.3, ry + bot * 0.12, side + iw * 0.45, ry - bot * 0.12, canvas.width / 2, ry);
        ctx.bezierCurveTo(side + iw * 0.55, ry + bot * 0.12, side + iw * 0.7, ry - bot * 0.12, side + iw, ry);
        ctx.stroke();
        // Twin golden stars linked by the red thread
        drawFourPointStar(ctx, side + iw * 0.25, ry, base * 0.015, '#D43F57');
        drawFourPointStar(ctx, side + iw * 0.75, ry, base * 0.015, '#D43F57');
        drawChineseSeal(ctx, side + iw - Math.round(base * 0.03), side + ih + bot * 0.62, Math.round(base * 0.052), '七夕', '#C9384F');
        ctx.restore();
      }
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.6;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#2b1e26';
      ctx.font = `600 ${Math.round(base * 0.028 * fS)}px ${hand}`;
      ctx.fillText(customTxt || '金风玉露一相逢 · 便胜却人间无数', canvas.width / 2, cy - bot * 0.1, iw * 0.78);
      ctx.fillStyle = '#826b78';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.2, iw * 0.78);
      return true;
    }

    if (frameId === 'qx_polaroid') {
      const side = Math.round(base * (0.06 + pR * 0.35));
      const bot = Math.round(base * 0.27);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#121830'); g.addColorStop(1, '#1f1636');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);
      // Vega & Altair (牛郎织女) golden constellation line + crescent moon in bottom corners!
      if (showDecor) {
        const y0 = side + ih + bot * 0.45;
        ctx.strokeStyle = 'rgba(242, 214, 148, 0.48)'; ctx.lineWidth = Math.max(1.2, base * 0.002);
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(side + base * 0.04, y0); ctx.lineTo(side + base * 0.14, y0 - bot * 0.18); ctx.stroke();
        ctx.setLineDash([]);
        drawFourPointStar(ctx, side + base * 0.04, y0, base * 0.022, '#F7DF9C');
        drawFourPointStar(ctx, side + base * 0.14, y0 - bot * 0.18, base * 0.018, '#F7DF9C');
        drawMoonPhase(ctx, side + iw - base * 0.05, y0, base * 0.028, 0.25, '#F7DF9C', '#1c213d');
      }
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);
      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F7DF9C';
      ctx.font = `italic 600 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '✦ QIXI · Under the Same Starry Sky ✦', canvas.width / 2, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = '#9aa6c4';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.18, iw * 0.76);
      return true;
    }

    // =========================================================================
    // 6. 中秋限定 (MID-AUTUMN: ma_moonphase, ma_roundmoon, ma_osmanthus)
    // =========================================================================
    if (frameId === 'ma_moonphase') {
      const isDark = (opts.theme || 'indigo') === 'indigo';
      const bg = isDark ? '#121826' : '#f4f1ea';
      const moonL = isDark ? '#efd189' : '#c9973b';
      const moonD = isDark ? '#1f2940' : '#e0d9ca';
      const ink = isDark ? '#f4eedd' : '#1f232c';
      const mut = isDark ? '#8f9bb3' : '#717582';
      const side = Math.round(base * (0.065 + pR * 0.35));
      const topH = Math.round(base * 0.145);
      const botH = Math.round(base * 0.165);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDark);

      // 7-stage Lunar Phase Trajectory across top header!
      if (showDecor) {
        const phases = [0.1, 0.25, 0.38, 0.5, 0.62, 0.75, 0.9];
        const mr = Math.round(base * 0.022);
        const span = Math.min(iw * 0.72, mr * 26);
        const startX = (canvas.width - span) / 2;
        phases.forEach((ph, i) => {
          const mx = startX + (span / (phases.length - 1)) * i;
          drawMoonPhase(ctx, mx, topH * 0.52, ph === 0.5 ? mr * 1.18 : mr, ph, moonL, moonD);
        });
      }
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const cy = topH + ih + botH * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = ink;
      ctx.font = `600 ${Math.round(base * 0.027 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '清 辉 满 月  ·  中 秋 佳 节', canvas.width / 2, cy - botH * 0.13, iw * 0.9);
      ctx.fillStyle = mut;
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([camStr, lensStr, filmStr, paramStr].filter(Boolean).join('  ·  '), canvas.width / 2, cy + botH * 0.18, iw * 0.92);
      return true;
    }

    if (frameId === 'ma_roundmoon') {
      const isDark = (opts.theme || 'dark') === 'dark';
      const bg = isDark ? '#0f131d' : '#f5f2ea';
      const ring = isDark ? '#efd189' : '#c29238';
      const ink = isDark ? '#f5eedc' : '#23201b';
      const dim = Math.round(base * (1.26 + pR * 0.5));
      const bot = Math.round(base * 0.24);
      canvas.width = dim; canvas.height = dim + bot;
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDark);

      const cx = canvas.width / 2, cy = dim * 0.5, rad = Math.round(dim * 0.37);
      if (showDecor) {
        const glow = ctx.createRadialGradient(cx, cy, rad * 0.95, cx, cy, rad * 1.24);
        glow.addColorStop(0, isDark ? 'rgba(239,209,137,0.28)' : 'rgba(194,146,56,0.18)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, rad * 1.25, 0, Math.PI * 2); ctx.fill();
      }
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.clip();
      const cover = Math.max((rad * 2) / iw, (rad * 2) / ih);
      ctx.drawImage(img, cx - (iw * cover) / 2, cy - (ih * cover) / 2, iw * cover, ih * cover);
      ctx.restore();
      ctx.strokeStyle = ring; ctx.lineWidth = Math.max(1.5, base * 0.0028);
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();

      if (showDecor) {
        drawChineseSeal(ctx, cx + rad * 0.85, cy + rad * 0.72, Math.round(base * 0.058), '月圆', '#b82924');
      }
      const ty = dim + bot * 0.36;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = ink;
      ctx.font = `600 ${Math.round(base * 0.032 * fS)}px ${hand}`;
      ctx.fillText(customTxt || '但愿人长久 · 千里共婵娟', cx, ty, dim * 0.84);
      ctx.fillStyle = ring; ctx.globalAlpha = 0.8;
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr].filter(Boolean).join('  ·  '), cx, ty + bot * 0.34, dim * 0.88);
      ctx.globalAlpha = 1;
      return true;
    }

    if (frameId === 'ma_osmanthus') {
      const side = Math.round(base * (0.085 + pR * 0.38));
      const bot = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#f8efe0'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);
      // Graceful golden osmanthus bough + glowing full moon emblem!
      if (showDecor) {
        ctx.save();
        // Top-right golden osmanthus branch + leaves + 4-petal golden blossom clusters
        ctx.strokeStyle = '#7A5B32'; ctx.lineWidth = Math.max(1.8, base * 0.003); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(canvas.width, side * 0.25); ctx.quadraticCurveTo(canvas.width - side * 1.1, side * 0.55, canvas.width - side * 1.9, side * 0.42); ctx.stroke();
        const sprigs = [
          [canvas.width - side * 0.55, side * 0.44], [canvas.width - side * 1.05, side * 0.52],
          [canvas.width - side * 1.55, side * 0.46], [side * 0.55, side + ih + bot * 0.46],
          [side * 0.85, side + ih + bot * 0.72]
        ];
        sprigs.forEach(([ox, oy], idx) => {
          ctx.fillStyle = '#6A7A44';
          ctx.beginPath(); ctx.ellipse(ox + base * 0.014, oy - base * 0.008, base * 0.018, base * 0.007, 0.5, 0, Math.PI * 2); ctx.fill();
          const pr = Math.max(3, base * 0.0068);
          ctx.fillStyle = idx % 2 === 0 ? '#E5A224' : '#F2BC3D';
          for (let p = 0; p < 4; p++) {
            const a = (p * Math.PI) / 2 + 0.4;
            ctx.beginPath(); ctx.arc(ox + Math.cos(a) * pr * 0.85, oy + Math.sin(a) * pr * 0.85, pr * 0.65, 0, Math.PI * 2); ctx.fill();
          }
        });
        // Warm golden full moon + autumn seal bottom-right
        ctx.fillStyle = '#F2C14E';
        ctx.beginPath(); ctx.arc(side + iw - base * 0.045, side + ih + bot * 0.5, base * 0.036, 0, Math.PI * 2); ctx.fill();
        drawChineseSeal(ctx, side + iw - base * 0.018, side + ih + bot * 0.64, Math.round(base * 0.042), '秋夕', '#B82924');
        ctx.restore();
      }
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);
      const cy = side + ih + bot * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#3b2b18';
      ctx.font = `700 ${Math.round(base * 0.028 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '金桂满庭 · 中秋团圆', side + base * 0.04, cy - bot * 0.12, iw * 0.68);
      ctx.fillStyle = '#8b7152';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side + base * 0.04, cy + bot * 0.18, iw * 0.72);
      return true;
    }

    // =========================================================================
    // 7. 万圣节限定 (HALLOWEEN: hl_poster, hl_darkroom, hl_zine — FULL SPOOKY FESTIVITY!)
    // =========================================================================
    if (frameId === 'hl_poster') {
      const isDark = (opts.theme || 'dark') === 'dark';
      const bg = isDark ? '#120E14' : '#ebe2cf';
      const ink = isDark ? '#f3ece0' : '#181414';
      const acc = '#F06A1A';
      const side = Math.round(base * (0.07 + pR * 0.32));
      const topH = Math.round(base * 0.2);
      const botH = Math.round(base * 0.24);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDark);

      // Flying bats across blood-orange moon + carved glowing Jack-o'-Lantern pumpkins!
      if (showDecor) {
        drawBat(ctx, side + base * 0.07, topH * 0.42, base * 0.07, acc);
        drawBat(ctx, canvas.width - side - base * 0.07, topH * 0.38, base * 0.06, acc);
        drawPumpkin(ctx, side + base * 0.045, topH + ih + botH * 0.5, base * 0.046);
        drawPumpkin(ctx, side + iw - base * 0.045, topH + ih + botH * 0.5, base * 0.046);
      }

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = acc;
      ctx.font = `700 ${Math.round(base * 0.018 * fS)}px ${mono}`;
      ctx.fillText('TRICK OR TREAT  ·  OCT 31 MIDNIGHT', canvas.width / 2, topH * 0.26, iw * 0.72);
      ctx.fillStyle = ink;
      ctx.font = `900 ${Math.round(base * 0.066 * fS)}px ${serif}`;
      ctx.fillText(customTxt || 'HALLOWEEN NIGHT', canvas.width / 2, topH * 0.68, iw * 0.88);

      ctx.strokeStyle = acc; ctx.lineWidth = Math.max(2.2, base * 0.004);
      ctx.strokeRect(side - 3, topH - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const cy = topH + ih + botH * 0.36;
      ctx.fillStyle = ink;
      ctx.font = `700 ${Math.round(base * 0.02 * fS)}px ${mono}`;
      ctx.fillText(`SHOT ON ${(camStr || '35MM CAMERA').toUpperCase()}  ·  ${(filmStr || 'MIDNIGHT 800T').toUpperCase()}`, canvas.width / 2, cy, iw * 0.74);
      ctx.fillStyle = acc;
      ctx.font = `500 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  /  ') || 'OCTOBER 31 · SPOOKY EDITION', canvas.width / 2, cy + botH * 0.32, iw * 0.74);
      return true;
    }

    if (frameId === 'hl_darkroom') {
      const side = Math.round(base * (0.075 + pR * 0.34));
      const bot = Math.round(base * 0.19);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#0D080E'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Corner spiderwebs framing the darkroom proof!
      if (showDecor) {
        drawSpiderweb(ctx, 0, 0, side * 1.45, 1, 1, 'rgba(240, 118, 40, 0.52)');
        drawSpiderweb(ctx, canvas.width, 0, side * 1.45, -1, 1, 'rgba(240, 118, 40, 0.52)');
      }
      drawImgRounded(ctx, img, side, side, iw, ih, 0);

      if (showDecor) {
        const lg = ctx.createLinearGradient(side, side, side + iw * 0.24, side + ih * 0.3);
        lg.addColorStop(0, 'rgba(236, 84, 24, 0.36)'); lg.addColorStop(1, 'rgba(236, 84, 24, 0)');
        ctx.fillStyle = lg; ctx.fillRect(side, side, iw * 0.3, ih);
        const rg = ctx.createLinearGradient(side + iw, side + ih, side + iw * 0.78, side + ih * 0.65);
        rg.addColorStop(0, 'rgba(162, 34, 196, 0.3)'); rg.addColorStop(1, 'rgba(162, 34, 196, 0)');
        ctx.fillStyle = rg; ctx.fillRect(side + iw * 0.7, side, iw * 0.3, ih);
        drawBat(ctx, side + iw - base * 0.05, side + ih + bot * 0.5, base * 0.065, '#F0742C');
      }
      ctx.strokeStyle = 'rgba(240, 116, 44, 0.6)'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.strokeRect(side - 3, side - 3, iw + 6, ih + 6);

      const cy = side + ih + bot * 0.5;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left'; ctx.fillStyle = '#f0742c';
      ctx.font = `700 ${Math.round(base * 0.023 * fS)}px ${mono}`;
      ctx.fillText(customTxt || 'OCT 31 // SPOOKY DARKROOM #31', side, cy - bot * 0.14, iw * 0.74);
      ctx.fillStyle = '#b4a6bf';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, lensStr, filmStr, paramStr].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.78);
      return true;
    }

    if (frameId === 'hl_zine') {
      const side = Math.round(base * (0.08 + pR * 0.3));
      const bot = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#181122'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      const m = Math.round(side * 0.42);
      ctx.strokeStyle = '#E68A2E'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.strokeRect(m, m, canvas.width - m * 2, canvas.height - m * 2);
      if (showDecor) {
        drawSpiderweb(ctx, canvas.width - m, m, side * 1.1, -1, 1, 'rgba(230, 138, 46, 0.42)');
        drawBat(ctx, side + base * 0.06, m + side * 0.26, base * 0.048, '#E68A2E');
      }
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.52;
      if (showDecor) {
        drawMoonPhase(ctx, side + base * 0.03, cy, base * 0.032, 0.22, '#F2A93B', '#2a1d3d');
        drawPumpkin(ctx, side + iw - base * 0.035, cy, base * 0.038);
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f5ebd8';
      ctx.font = `700 ${Math.round(base * 0.026 * fS)}px ${serif}`;
      ctx.fillText(customTxt || 'ALL HALLOWS EVE · OCT 31', side + (showDecor ? base * 0.08 : 0), cy - bot * 0.12, iw * 0.65);
      ctx.fillStyle = '#a99bb8';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side + (showDecor ? base * 0.08 : 0), cy + bot * 0.18, iw * 0.68);
      return true;
    }

    // =========================================================================
    // 8. 元宵花灯限定 (LANTERN FESTIVAL: ln_riddle, ln_tangyuan, ln_fireworks)
    // =========================================================================
    if (frameId === 'ln_riddle') {
      const side = Math.round(base * (0.11 + pR * 0.32));
      const topH = Math.round(base * 0.14);
      const botH = Math.round(base * 0.2);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#5C1216'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);
      ctx.strokeStyle = 'rgba(238, 198, 108, 0.52)'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.strokeRect(side * 0.35, topH * 0.32, canvas.width - side * 0.7, canvas.height - topH * 0.64);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      if (showDecor) {
        const lr = Math.round(side * 0.36);
        drawPalaceLantern(ctx, side * 0.5, topH * 0.65, lr, '#D92B22', '#F2CB6B');
        drawPalaceLantern(ctx, canvas.width - side * 0.5, topH * 0.65, lr, '#D92B22', '#F2CB6B');
        // Hanging vertical golden lantern-riddle paper slip on bottom-right side!
        const tagW = Math.round(side * 0.38), tagH = Math.round(ih * 0.34);
        const tx = canvas.width - side * 0.5 - tagW / 2, ty = topH + ih * 0.52;
        ctx.fillStyle = '#F7ECCE'; ctx.fillRect(tx, ty, tagW, tagH);
        ctx.strokeStyle = '#D92B22'; ctx.lineWidth = 1.2; ctx.strokeRect(tx + 2, ty + 2, tagW - 4, tagH - 4);
        ctx.fillStyle = '#9E1B16'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(tagW * 0.52)}px ${serif}`;
        drawVerticalText(ctx, '上元灯谜', tx + tagW / 2, ty + tagH * 0.2, tagH * 0.2, 4);
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D378';
      ctx.font = `700 ${Math.round(base * 0.026 * fS)}px ${serif}`;
      ctx.fillText('✦  正 月 十 五  ·  上 元 赏 灯  ✦', canvas.width / 2, topH * 0.52);
      const cy = topH + ih + botH * 0.52;
      ctx.fillStyle = '#FDF4E1';
      ctx.font = `700 ${Math.round(base * 0.028 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '花市灯如昼 · 元宵喜乐', canvas.width / 2, cy - botH * 0.14, iw * 0.88);
      ctx.fillStyle = '#E0B8A8';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + botH * 0.2, iw * 0.9);
      return true;
    }

    if (frameId === 'ln_tangyuan') {
      const side = Math.round(base * (0.08 + pR * 0.34));
      const bot = Math.round(base * 0.24);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#FAF2E4'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);
      ctx.strokeStyle = '#C93026'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 6, side - 6, iw + 12, ih + 12);
      drawImgRounded(ctx, img, side, side, iw, ih, Math.max(4, rPx));

      // Cozy minimalist ceramic bowl of glowing white tangyuan + rising steam bottom-right!
      const cy = side + ih + bot * 0.52;
      if (showDecor) {
        const bx = side + iw - Math.round(base * 0.068), by = cy + bot * 0.06, br = Math.round(base * 0.052);
        ctx.save();
        // Plump white tangyuan balls peeking out of red-rimmed bowl
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#D9C7AE'; ctx.lineWidth = 1.2;
        [[-0.36, -0.1], [0.32, -0.08], [0, -0.22]].forEach(([dx, dy]) => {
          ctx.beginPath(); ctx.arc(bx + br * dx, by + br * dy, br * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        // Ceramic crimson bowl
        ctx.fillStyle = '#C93026';
        ctx.beginPath(); ctx.arc(bx, by, br * 0.88, 0, Math.PI); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#F2C96B'; ctx.fillRect(bx - br * 0.88, by, br * 1.76, Math.max(2.5, br * 0.1));
        // Gentle rising steam wisps
        ctx.strokeStyle = 'rgba(201, 48, 38, 0.38)'; ctx.lineWidth = Math.max(1.4, br * 0.05); ctx.lineCap = 'round';
        [-0.25, 0.18].forEach(dx => {
          ctx.beginPath(); ctx.moveTo(bx + br * dx, by - br * 0.62);
          ctx.quadraticCurveTo(bx + br * (dx + 0.12), by - br * 0.85, bx + br * dx, by - br * 1.05); ctx.stroke();
        });
        ctx.restore();
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#B8261E';
      ctx.font = `700 ${Math.round(base * 0.028 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '元宵团圆 · 岁岁甜暖', side, cy - bot * 0.13, iw * 0.72);
      ctx.fillStyle = '#7D6858';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.74);
      return true;
    }

    if (frameId === 'ln_fireworks') {
      const side = Math.round(base * (0.075 + pR * 0.32));
      const topH = Math.round(base * 0.13);
      const bot = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + topH + bot;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#0D132B'); g.addColorStop(1, '#261022');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (showDecor) {
        drawFireworkBurst(ctx, side * 0.75, topH * 0.55, base * 0.055, '#FAD675', '#FF6847');
        drawFireworkBurst(ctx, canvas.width - side * 0.75, topH * 0.55, base * 0.055, '#FF6847', '#FAD675');
        drawFireworkBurst(ctx, side + iw - base * 0.05, topH + ih + bot * 0.5, base * 0.045, '#FAD675', '#F7A84A');
      }
      ctx.strokeStyle = 'rgba(250, 214, 117, 0.55)'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FAD675';
      ctx.font = `700 ${Math.round(base * 0.024 * fS)}px ${serif}`;
      ctx.fillText('火 树 银 花  ·  上 元 夜 宴', canvas.width / 2, topH * 0.52);
      const cy = topH + ih + bot * 0.52;
      ctx.textAlign = 'left'; ctx.fillStyle = '#FDF4E1';
      ctx.font = `700 ${Math.round(base * 0.026 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '东风夜放花千树 · 满城灯火', side, cy - bot * 0.13, iw * 0.76);
      ctx.fillStyle = '#A8A5C4';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.78);
      return true;
    }

    // =========================================================================
    // 9. 春日踏青 · 樱花季限定 (QINGMING / SAKURA: qm_sakura, qm_kite, qm_tea)
    // =========================================================================
    if (frameId === 'qm_sakura') {
      const side = Math.round(base * (0.085 + pR * 0.35));
      const bot = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#FDF4F6'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);
      ctx.strokeStyle = 'rgba(232, 134, 158, 0.5)'; ctx.lineWidth = Math.max(1.4, base * 0.0022);
      ctx.strokeRect(side - 5, side - 5, iw + 10, ih + 10);
      drawImgRounded(ctx, img, side, side, iw, ih, Math.max(4, rPx));

      if (showDecor) {
        // Spring cherry blossom clusters framing top-left, top-right & footer!
        drawSakuraBlossom(ctx, side * 0.58, side * 0.58, base * 0.036, '#F7A6BE', 0.2);
        drawSakuraBlossom(ctx, side * 1.12, side * 0.42, base * 0.022, '#FBC4D4', 0.9);
        drawSakuraBlossom(ctx, canvas.width - side * 0.56, side * 0.62, base * 0.03, '#F7A6BE', 1.4);
        drawSakuraBlossom(ctx, side + iw - base * 0.04, side + ih + bot * 0.48, base * 0.038, '#F59BB6', 0.5);
        drawSakuraBlossom(ctx, side + iw - base * 0.11, side + ih + bot * 0.62, base * 0.022, '#FBC4D4', 1.1);
      }
      const cy = side + ih + bot * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#4A2B34';
      ctx.font = `700 ${Math.round(base * 0.027 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '樱吹雪 · 春日花见', side, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = '#9E7784';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.76);
      return true;
    }

    if (frameId === 'qm_kite') {
      const side = Math.round(base * (0.08 + pR * 0.34));
      const topH = Math.round(base * 0.11);
      const bot = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + bot;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#EBF7F2'); g.addColorStop(1, '#F5F9EE');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (showDecor) {
        // Gentle swaying spring willow fronds drooping from top edge
        ctx.strokeStyle = 'rgba(92, 158, 102, 0.55)'; ctx.lineWidth = Math.max(1.3, base * 0.0022);
        [0.14, 0.26, 0.78, 0.88].forEach(k => {
          const wx = canvas.width * k;
          ctx.beginPath(); ctx.moveTo(wx, 0); ctx.quadraticCurveTo(wx + 12, topH * 0.5, wx - 4, topH * 0.88); ctx.stroke();
          ctx.fillStyle = 'rgba(116, 184, 114, 0.65)';
          [0.3, 0.58, 0.82].forEach(t => {
            ctx.beginPath(); ctx.ellipse(wx + 5, topH * t, base * 0.012, base * 0.0045, 0.6, 0, Math.PI * 2); ctx.fill();
          });
        });
        // Soaring diamond paper kite + ribbon tail in bottom-right margin!
        const kx = side + iw - base * 0.055, ky = topH + ih + bot * 0.44, kr = base * 0.038;
        ctx.save(); ctx.translate(kx, ky); ctx.rotate(0.32);
        ctx.fillStyle = '#F28F4E';
        ctx.beginPath(); ctx.moveTo(0, -kr); ctx.lineTo(kr * 0.75, 0); ctx.lineTo(0, kr * 1.1); ctx.lineTo(-kr * 0.75, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(0, -kr); ctx.lineTo(0, kr * 1.1); ctx.moveTo(-kr * 0.75, 0); ctx.lineTo(kr * 0.75, 0); ctx.stroke();
        ctx.restore();
        ctx.strokeStyle = '#5C9E66'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(kx - kr * 0.4, ky + kr * 0.9); ctx.quadraticCurveTo(kx - kr * 1.2, ky + kr * 1.35, kx - kr * 1.9, ky + kr * 0.85); ctx.stroke();
      }
      drawImgRounded(ctx, img, side, topH, iw, ih, Math.max(4, rPx));
      const cy = topH + ih + bot * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#254231';
      ctx.font = `700 ${Math.round(base * 0.027 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '纸鸢春风 · 清明踏青', side, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = '#6B8576';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.74);
      return true;
    }

    if (frameId === 'qm_tea') {
      const side = Math.round(base * (0.08 + pR * 0.36));
      const bot = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#EFF3EC'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);
      ctx.strokeStyle = 'rgba(72, 114, 84, 0.4)'; ctx.lineWidth = Math.max(1.3, base * 0.0022);
      ctx.strokeRect(side - 6, side - 6, iw + 12, ih + 12);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.54;
      if (showDecor) {
        // Misty Jiangnan hill silhouette along footer bottom + Qingming seal
        ctx.fillStyle = 'rgba(104, 148, 118, 0.16)';
        ctx.beginPath(); ctx.moveTo(0, canvas.height);
        ctx.quadraticCurveTo(canvas.width * 0.3, side + ih + bot * 0.22, canvas.width * 0.65, side + ih + bot * 0.62);
        ctx.quadraticCurveTo(canvas.width * 0.85, side + ih + bot * 0.35, canvas.width, side + ih + bot * 0.72);
        ctx.lineTo(canvas.width, canvas.height); ctx.closePath(); ctx.fill();
        drawChineseSeal(ctx, side + iw - Math.round(base * 0.032), cy, Math.round(base * 0.054), '清明', '#B5382E');
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#24382A';
      ctx.font = `700 ${Math.round(base * 0.027 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '明前春茶 · 江南烟雨', side, cy - bot * 0.12, iw * 0.74);
      ctx.fillStyle = '#6A7D70';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.76);
      return true;
    }

    // =========================================================================
    // 10. 五一假期 · 初夏漫游限定 (MAY DAY: md_roadtrip, md_camping, md_soda)
    // =========================================================================
    if (frameId === 'md_roadtrip') {
      const side = Math.round(base * (0.075 + pR * 0.32));
      const topH = Math.round(base * 0.12);
      const bot = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + bot;
      ctx.fillStyle = '#FFF6E8'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Bold coastal orange & turquoise holiday stripe header!
      ctx.fillStyle = '#E86A33'; ctx.fillRect(0, 0, canvas.width, Math.round(topH * 0.62));
      ctx.fillStyle = '#2B8C8C'; ctx.fillRect(0, Math.round(topH * 0.62), canvas.width, Math.round(topH * 0.14));
      ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = '#FFF8EE';
      ctx.font = `800 ${Math.round(base * 0.023 * fS)}px ${mono}`;
      ctx.fillText('MAY HOLIDAY // GOLDEN WEEK ROADTRIP', side, topH * 0.31);
      ctx.textAlign = 'right'; ctx.fillText('RTE 05.01', side + iw, topH * 0.31);

      drawImgRounded(ctx, img, side, topH, iw, ih, Math.max(4, rPx));

      const cy = topH + ih + bot * 0.52;
      if (showDecor) {
        // Retro sun + highway badge bottom-right
        const sx = side + iw - base * 0.048, sr = base * 0.036;
        ctx.fillStyle = '#F5A623'; ctx.beginPath(); ctx.arc(sx, cy, sr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF6E8'; ctx.fillRect(sx - sr, cy + sr * 0.18, sr * 2, sr * 0.14);
        ctx.fillRect(sx - sr, cy + sr * 0.46, sr * 2, sr * 0.12);
      }
      ctx.textAlign = 'left'; ctx.fillStyle = '#233238';
      ctx.font = `800 ${Math.round(base * 0.027 * fS)}px ${sans}`;
      ctx.fillText(customTxt || '五一黄金周 · 山海公路漫游', side, cy - bot * 0.12, iw * 0.74);
      ctx.fillStyle = '#6E7A7E';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.78);
      return true;
    }

    if (frameId === 'md_camping') {
      const side = Math.round(base * (0.08 + pR * 0.34));
      const bot = Math.round(base * 0.24);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#2A3327'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);
      ctx.strokeStyle = '#D99B43'; ctx.lineWidth = Math.max(1.6, base * 0.0028);
      ctx.strokeRect(side - 5, side - 5, iw + 10, ih + 10);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.52;
      if (showDecor) {
        // Minimalist A-frame camping tent + twin pine silhouettes bottom-right!
        const tx = side + iw - base * 0.075, ty = cy + bot * 0.2, s = base * 0.055;
        ctx.fillStyle = '#E5A445';
        ctx.beginPath(); ctx.moveTo(tx, ty - s); ctx.lineTo(tx + s * 0.85, ty); ctx.lineTo(tx - s * 0.85, ty); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#2A3327';
        ctx.beginPath(); ctx.moveTo(tx, ty - s * 0.52); ctx.lineTo(tx + s * 0.3, ty); ctx.lineTo(tx - s * 0.3, ty); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#56784B';
        ctx.beginPath(); ctx.moveTo(tx + s * 1.0, ty - s * 0.9); ctx.lineTo(tx + s * 1.32, ty); ctx.lineTo(tx + s * 0.68, ty); ctx.closePath(); ctx.fill();
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F2E8D5';
      ctx.font = `700 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      ctx.fillText(customTxt || '初夏露营 · 五一山野计划', side, cy - bot * 0.13, iw * 0.7);
      ctx.fillStyle = '#D99B43';
      ctx.font = `600 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.72);
      return true;
    }

    if (frameId === 'md_soda') {
      const side = Math.round(base * (0.08 + pR * 0.34));
      const bot = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#E6F4FA'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Summer ocean wave stripe along very bottom edge!
      if (showDecor) {
        ctx.fillStyle = '#3DA9D4';
        ctx.beginPath(); ctx.moveTo(0, canvas.height);
        for (let x = 0; x <= canvas.width; x += 6) {
          ctx.lineTo(x, canvas.height - Math.round(bot * 0.16) + Math.sin(x / (base * 0.055)) * (base * 0.008));
        }
        ctx.lineTo(canvas.width, canvas.height); ctx.closePath(); ctx.fill();
        // Bright lemon-citrus badge top-right
        const lx = canvas.width - side * 0.55, ly = side * 0.55, lr = base * 0.032;
        ctx.fillStyle = '#FFD43B'; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(lx, ly, lr * 0.78, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(side - 8, side - 8, iw + 16, ih + 16);
      drawImgRounded(ctx, img, side, side, iw, ih, Math.max(6, rPx));

      const cy = side + ih + bot * 0.45;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#18587A';
      ctx.font = `800 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      ctx.fillText(customTxt || 'HELLO MAY · 海盐汽水假日', side, cy - bot * 0.11, iw * 0.68);
      ctx.fillStyle = '#5A89A3';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.16, iw * 0.74);
      ctx.textAlign = 'right'; ctx.fillStyle = '#F28B30';
      ctx.font = `800 ${Math.round(base * 0.02 * fS)}px ${mono}`;
      ctx.fillText('05.01', side + iw, cy);
      return true;
    }

    // =========================================================================
    // 11. 国庆盛典 · 金秋假日限定 (NATIONAL DAY: nd_fireworks, nd_ginkgo, nd_journey)
    // =========================================================================
    if (frameId === 'nd_fireworks') {
      const side = Math.round(base * (0.08 + pR * 0.32));
      const topH = Math.round(base * 0.15);
      const bot = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + bot;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#781216'); g.addColorStop(0.55, '#590D12'); g.addColorStop(1, '#3B080C');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      if (showDecor) {
        drawFireworkBurst(ctx, side * 0.85, topH * 0.52, base * 0.056, '#FCE07A', '#FF9F45');
        drawFireworkBurst(ctx, canvas.width - side * 0.85, topH * 0.52, base * 0.056, '#FCE07A', '#FF9F45');
        drawFireworkBurst(ctx, side + iw - base * 0.04, topH + ih + bot * 0.5, base * 0.048, '#FCE07A', '#FF784F');
      }
      ctx.strokeStyle = '#EBC465'; ctx.lineWidth = Math.max(1.8, base * 0.0032);
      ctx.strokeRect(side - 4, topH - 4, iw + 8, ih + 8);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCE07A';
      ctx.font = `800 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText('★  金 秋 盛 典  ·  OCT 01  ★', canvas.width / 2, topH * 0.52);

      const cy = topH + ih + bot * 0.52;
      ctx.textAlign = 'left'; ctx.fillStyle = '#FDF4E1';
      ctx.font = `700 ${Math.round(base * 0.027 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '山河锦绣 · 盛世烟火', side, cy - bot * 0.13, iw * 0.74);
      ctx.fillStyle = '#E8C5B8';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.78);
      return true;
    }

    if (frameId === 'nd_ginkgo') {
      const side = Math.round(base * (0.085 + pR * 0.35));
      const bot = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#FBF4E4'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);
      ctx.strokeStyle = '#D69E2E'; ctx.lineWidth = Math.max(1.6, base * 0.0026);
      ctx.strokeRect(side - 5, side - 5, iw + 10, ih + 10);
      drawImgRounded(ctx, img, side, side, iw, ih, Math.max(4, rPx));

      if (showDecor) {
        drawGinkgoLeaf(ctx, side * 0.55, side * 0.65, base * 0.038, -0.45, '#EAB234');
        drawGinkgoLeaf(ctx, canvas.width - side * 0.52, side * 0.68, base * 0.036, 0.5, '#D99B26');
        drawGinkgoLeaf(ctx, side + iw - base * 0.045, side + ih + bot * 0.56, base * 0.042, 0.25, '#EAB234');
        drawGinkgoLeaf(ctx, side + iw - base * 0.11, side + ih + bot * 0.68, base * 0.026, -0.6, '#F2C957');
      }
      const cy = side + ih + bot * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#3D2B10';
      ctx.font = `700 ${Math.round(base * 0.028 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '十月金秋 · 银杏长廊', side, cy - bot * 0.12, iw * 0.7);
      ctx.fillStyle = '#8C724A';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.74);
      return true;
    }

    if (frameId === 'nd_journey') {
      const side = Math.round(base * (0.06 + pR * 0.3));
      const stubH = Math.round(base * 0.23);
      canvas.width = iw + side * 2; canvas.height = ih + side * 2 + stubH;
      ctx.fillStyle = '#8A1A1D'; ctx.fillRect(0, 0, canvas.width, side * 2 + ih);
      const stubY = side * 2 + ih;
      ctx.fillStyle = '#F8F1E2'; ctx.fillRect(0, stubY, canvas.width, stubH);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);
      // Perforated ticket notches + gold dashed divider
      ctx.strokeStyle = '#C99738'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(side * 0.6, stubY); ctx.lineTo(canvas.width - side * 0.6, stubY); ctx.stroke(); ctx.setLineDash([]);
      const nr = Math.round(base * 0.024);
      ctx.fillStyle = '#11141c';
      ctx.beginPath(); ctx.arc(0, stubY, nr, -Math.PI / 2, Math.PI / 2); ctx.fill();
      ctx.beginPath(); ctx.arc(canvas.width, stubY, nr, Math.PI / 2, 3 * Math.PI / 2); ctx.fill();

      ctx.strokeStyle = '#ECC468'; ctx.lineWidth = Math.max(1.6, base * 0.0028);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = stubY + stubH * 0.52;
      if (showDecor) {
        drawChineseSeal(ctx, side + iw - Math.round(base * 0.042), cy, Math.round(base * 0.068), '山河', '#A61E22');
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#A61E22';
      ctx.font = `700 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText('OCT 01 GOLDEN WEEK  ·  JOURNEY KEEPSAKE', side, stubY + stubH * 0.24, iw * 0.78);
      ctx.fillStyle = '#241816';
      ctx.font = `800 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '山河远阔 · 国庆假日纪念', side, cy + stubH * 0.03, iw * 0.78);
      ctx.fillStyle = '#7C6961';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, stubY + stubH * 0.8, iw * 0.8);
      return true;
    }

    return false;
  }

  root.FrameEXIFHolidays = { render: renderHolidayFrame };
})(typeof window !== 'undefined' ? window : globalThis);
