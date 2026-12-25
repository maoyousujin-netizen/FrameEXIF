/**
 * FrameEXIF Pro 5.1 — Extended Seasonal Holiday Frames Renderer (37 Rich Motif Designs)
 * Completes all 12 Festivals to 6+ unmistakable, element-rich frames each (72 seasonal frames total).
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
    let seed = 5109;
    const step = Math.max(9, Math.round(Math.min(w, h) / 60));
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        seed = (seed * 16807) % 2147483647;
        if ((seed & 3) === 0) ctx.fillRect(x + (seed % step), y + ((seed >> 4) % step), 1.5, 1.5);
      }
    }
    ctx.restore();
  }

  function drawStar(ctx, cx, cy, r, col, pts = 4) {
    ctx.save();
    ctx.fillStyle = col;
    ctx.beginPath();
    if (pts === 4) {
      ctx.moveTo(cx, cy - r);
      ctx.quadraticCurveTo(cx, cy, cx + r, cy);
      ctx.quadraticCurveTo(cx, cy, cx, cy + r);
      ctx.quadraticCurveTo(cx, cy, cx - r, cy);
      ctx.quadraticCurveTo(cx, cy, cx, cy - r);
    } else {
      const inner = r * 0.42;
      for (let i = 0; i < pts * 2; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / pts;
        const rad = i % 2 === 0 ? r : inner;
        const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }
    ctx.fill();
    ctx.restore();
  }

  function drawHeart(ctx, cx, cy, s, col, strokeCol = '') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s * 0.9, -s * 0.25, -s * 0.55, -s * 0.95, 0, -s * 0.42);
    ctx.bezierCurveTo(s * 0.55, -s * 0.95, s * 0.9, -s * 0.25, 0, s * 0.35);
    ctx.closePath();
    if (col) { ctx.fillStyle = col; ctx.fill(); }
    if (strokeCol) { ctx.strokeStyle = strokeCol; ctx.lineWidth = Math.max(1.2, s * 0.09); ctx.stroke(); }
    ctx.restore();
  }

  function drawFirework(ctx, cx, cy, r, c1, c2) {
    ctx.save();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const len = i % 2 === 0 ? r : r * 0.65;
      ctx.strokeStyle = i % 2 === 0 ? c1 : c2;
      ctx.lineWidth = Math.max(1.1, r * 0.055);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * 0.16, cy + Math.sin(a) * r * 0.16);
      ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx.stroke();
      ctx.fillStyle = i % 2 === 0 ? '#FFF7D6' : c1;
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * len, cy + Math.sin(a) * len, Math.max(1.3, r * 0.055), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawSeal(ctx, cx, cy, size, text, bg = '#B82320') {
    ctx.save();
    ctx.fillStyle = bg;
    rrect(ctx, cx - size / 2, cy - size / 2, size, size, size * 0.14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,232,0.5)';
    ctx.lineWidth = Math.max(1, size * 0.05);
    rrect(ctx, cx - size * 0.4, cy - size * 0.4, size * 0.8, size * 0.8, size * 0.08);
    ctx.stroke();
    ctx.fillStyle = '#FDF6EB';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const ch = Array.from(String(text || '吉')).slice(0, 2);
    if (ch.length === 1) {
      ctx.font = `700 ${Math.round(size * 0.56)}px "Songti SC","SimSun",Georgia,serif`;
      ctx.fillText(ch[0], cx, cy + 1);
    } else {
      ctx.font = `700 ${Math.round(size * 0.36)}px "Songti SC","SimSun",Georgia,serif`;
      ctx.fillText(ch[0], cx, cy - size * 0.18);
      ctx.fillText(ch[1], cx, cy + size * 0.2);
    }
    ctx.restore();
  }

  function drawSnowflake(ctx, cx, cy, r, col) {
    ctx.save();
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.1, r * 0.09); ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const x2 = cx + Math.cos(a) * r, y2 = cy + Math.sin(a) * r;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x2, y2); ctx.stroke();
      const bx = cx + Math.cos(a) * r * 0.62, by = cy + Math.sin(a) * r * 0.62;
      const bLen = r * 0.3;
      ctx.beginPath();
      ctx.moveTo(bx + Math.cos(a + 0.7) * bLen, by + Math.sin(a + 0.7) * bLen);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + Math.cos(a - 0.7) * bLen, by + Math.sin(a - 0.7) * bLen);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawMiniLantern(ctx, cx, topY, r, col = '#C9201E', gold = '#F2C963') {
    ctx.save();
    const cy = topY + r * 1.45;
    ctx.strokeStyle = gold; ctx.lineWidth = Math.max(1.2, r * 0.09);
    ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx, cy - r * 0.85); ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.86, r * 0.76, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = gold; ctx.lineWidth = Math.max(1, r * 0.06);
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.42, r * 0.74, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = gold;
    ctx.fillRect(cx - r * 0.34, cy - r * 0.88, r * 0.68, r * 0.16);
    ctx.fillRect(cx - r * 0.3, cy + r * 0.72, r * 0.6, r * 0.15);
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.2, r * 0.09);
    ctx.beginPath(); ctx.moveTo(cx, cy + r * 0.88); ctx.lineTo(cx, cy + r * 1.55); ctx.stroke();
    ctx.restore();
  }

  function drawCloud(ctx, cx, cy, s, col) {
    ctx.save();
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.3, s * 0.09); ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx - s * 0.35, cy, s * 0.25, Math.PI * 0.6, Math.PI * 1.9);
    ctx.arc(cx, cy - s * 0.12, s * 0.3, Math.PI * 1.05, Math.PI * 1.95);
    ctx.arc(cx + s * 0.38, cy + s * 0.02, s * 0.22, Math.PI * 1.15, Math.PI * 0.45);
    ctx.stroke();
    ctx.restore();
  }

  function drawRose(ctx, cx, cy, r) {
    ctx.save();
    // Emerald leaves
    ctx.fillStyle = '#2B6E43';
    for (const a of [-2.4, -0.7, 0.8, 2.3]) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(r * 0.95, 0, r * 0.55, r * 0.24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // Layered rose petals
    const cols = ['#8E1226', '#B91C36', '#D92E4A', '#F0627B'];
    cols.forEach((c, idx) => {
      const rr = r * (1 - idx * 0.2);
      ctx.fillStyle = c;
      for (let i = 0; i < 5; i++) {
        const ang = idx * 0.5 + (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(ang) * rr * 0.26, cy + Math.sin(ang) * rr * 0.26, rr * 0.52, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.fillStyle = '#730A1C';
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawMapleLeaf(ctx, cx, cy, r, rot, col) {
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(rot);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.22, -r * 0.42); ctx.lineTo(r * 0.78, -r * 0.58);
    ctx.lineTo(r * 0.52, -r * 0.08); ctx.lineTo(r * 0.92, r * 0.14);
    ctx.lineTo(r * 0.34, r * 0.32); ctx.lineTo(r * 0.42, r * 0.62);
    ctx.lineTo(0, r * 0.42);
    ctx.lineTo(-r * 0.42, r * 0.62); ctx.lineTo(-r * 0.34, r * 0.32);
    ctx.lineTo(-r * 0.92, r * 0.14); ctx.lineTo(-r * 0.52, -r * 0.08);
    ctx.lineTo(-r * 0.78, -r * 0.58); ctx.lineTo(-r * 0.22, -r * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.2, r * 0.09);
    ctx.beginPath(); ctx.moveTo(0, r * 0.4); ctx.lineTo(0, r * 0.92); ctx.stroke();
    ctx.restore();
  }

  function drawHolly(ctx, cx, cy, r, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(rot);
    // Two holly leaves
    for (const dir of [-1, 1]) {
      ctx.save(); ctx.rotate(dir * 0.52);
      ctx.fillStyle = '#1D5E38';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(dir * r * 0.5, -r * 0.48, dir * r * 1.15, -r * 0.1);
      ctx.quadraticCurveTo(dir * r * 0.62, r * 0.45, 0, 0);
      ctx.fill();
      ctx.strokeStyle = '#3A8B57'; ctx.lineWidth = Math.max(1, r * 0.07);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dir * r * 0.95, -r * 0.08); ctx.stroke();
      ctx.restore();
    }
    // Three glossy red berries
    const pts = [[0, 0], [-r * 0.24, r * 0.2], [r * 0.24, r * 0.2]];
    for (const [bx, by] of pts) {
      ctx.fillStyle = '#D92228';
      ctx.beginPath(); ctx.arc(bx, by, r * 0.22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.beginPath(); ctx.arc(bx - r * 0.07, by - r * 0.07, r * 0.06, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawJackOLantern(ctx, cx, cy, r) {
    ctx.save();
    // Stem
    ctx.fillStyle = '#3B6E2A';
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.12, cy - r * 0.72);
    ctx.quadraticCurveTo(cx, cy - r * 1.18, cx + r * 0.26, cy - r * 1.05);
    ctx.lineTo(cx + r * 0.14, cy - r * 0.72);
    ctx.closePath(); ctx.fill();
    // Lobes
    ctx.fillStyle = '#D95D16';
    ctx.beginPath(); ctx.ellipse(cx - r * 0.42, cy, r * 0.56, r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + r * 0.42, cy, r * 0.56, r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F2741F';
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.56, r * 0.76, 0, 0, Math.PI * 2); ctx.fill();
    // Glowing eyes + jagged grin
    ctx.fillStyle = '#FFE45E';
    ctx.beginPath(); ctx.moveTo(cx - r * 0.42, cy - r * 0.06); ctx.lineTo(cx - r * 0.22, cy - r * 0.36); ctx.lineTo(cx - r * 0.08, cy - r * 0.06); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + r * 0.42, cy - r * 0.06); ctx.lineTo(cx + r * 0.22, cy - r * 0.36); ctx.lineTo(cx + r * 0.08, cy - r * 0.06); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.46, cy + r * 0.18);
    ctx.lineTo(cx - r * 0.28, cy + r * 0.34);
    ctx.lineTo(cx - r * 0.14, cy + r * 0.2);
    ctx.lineTo(cx, cy + r * 0.38);
    ctx.lineTo(cx + r * 0.14, cy + r * 0.2);
    ctx.lineTo(cx + r * 0.28, cy + r * 0.34);
    ctx.lineTo(cx + r * 0.46, cy + r * 0.18);
    ctx.lineTo(cx + r * 0.3, cy + r * 0.48);
    ctx.lineTo(cx, cy + r * 0.54);
    ctx.lineTo(cx - r * 0.3, cy + r * 0.48);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawBat(ctx, cx, cy, r, col = '#140F1C') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.22);
    ctx.lineTo(-r * 0.14, -r * 0.46); ctx.lineTo(-r * 0.24, -r * 0.18);
    ctx.quadraticCurveTo(-r * 0.72, -r * 0.62, -r * 1.15, -r * 0.12);
    ctx.quadraticCurveTo(-r * 0.85, r * 0.08, -r * 0.72, r * 0.34);
    ctx.quadraticCurveTo(-r * 0.48, r * 0.1, -r * 0.32, r * 0.36);
    ctx.quadraticCurveTo(-r * 0.12, r * 0.15, 0, r * 0.38);
    ctx.quadraticCurveTo(r * 0.12, r * 0.15, r * 0.32, r * 0.36);
    ctx.quadraticCurveTo(r * 0.48, r * 0.1, r * 0.72, r * 0.34);
    ctx.quadraticCurveTo(r * 0.85, r * 0.08, r * 1.15, -r * 0.12);
    ctx.quadraticCurveTo(r * 0.72, -r * 0.62, r * 0.24, -r * 0.18);
    ctx.lineTo(r * 0.14, -r * 0.46);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawSpiderWeb(ctx, ox, oy, r, flipX, col = 'rgba(245,235,255,0.28)') {
    ctx.save();
    ctx.translate(ox, oy);
    if (flipX) ctx.scale(-1, 1);
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, r * 0.015);
    const rays = 5;
    for (let i = 0; i <= rays; i++) {
      const a = (i / rays) * (Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
    }
    for (let ring = 1; ring <= 4; ring++) {
      const rr = (ring / 4) * r;
      ctx.beginPath();
      for (let i = 0; i < rays; i++) {
        const a1 = (i / rays) * (Math.PI / 2), a2 = ((i + 1) / rays) * (Math.PI / 2);
        const am = (a1 + a2) / 2;
        if (i === 0) ctx.moveTo(Math.cos(a1) * rr, Math.sin(a1) * rr);
        ctx.quadraticCurveTo(Math.cos(am) * rr * 0.82, Math.sin(am) * rr * 0.82, Math.cos(a2) * rr, Math.sin(a2) * rr);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderHolidayExtraFrame(canvas, img, frameId, opts) {
    const ctx = canvas.getContext('2d');
    const iw = img.naturalWidth || img.width || 1200;
    const ih = img.naturalHeight || img.height || 800;
    const base = Math.min(iw, ih);
    const meta = opts.meta || {};
    const show = opts.show || {};
    const fS = Math.max(0.65, Math.min(1.45, (opts.fontScale || 100) / 100));
    const pR = Math.max(0.02, Math.min(0.24, (opts.pad ?? 10) / 100));
    const rPx = Math.round((opts.radius || 0) * (base / 1000));
    const grain = opts.grain !== false;
    const showDecor = opts.showDecor !== false;
    const customTxt = String(opts.holidayText || '').trim();

    const camStr = show.camera === false ? '' : [meta.brand, meta.model].filter(Boolean).join(' ');
    const filmStr = show.film === false ? '' : (meta.film || '');
    const paramStr = show.params === false ? '' : [meta.focal, meta.aperture, meta.shutter, meta.iso].filter(Boolean).join('  ');
    const dateStr = show.date === false ? '' : (meta.date || '');
    const exifLine = [camStr, filmStr, paramStr, dateStr].filter(Boolean).join('  ·  ');
    const nyYear = (() => {
      const now = new Date();
      return now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
    })();

    const serif = '"Georgia", "Songti SC", "STSong", "Noto Serif SC", serif';
    const sans = '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    const mono = '"JetBrains Mono", "SF Mono", Consolas, monospace';

    // ==================== 1. 元旦新年 NEW YEAR (+2 -> 6) ====================
    if (frameId === 'ny_champagne') {
      const side = Math.round(base * (0.068 + pR * 0.34));
      const topH = Math.round(side * 1.15);
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#0E172E'); g.addColorStop(1, '#1A1328');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Rising champagne bubbles & confetti
      if (showDecor) {
        const bubbles = [[0.06, 0.25, 4], [0.09, 0.55, 6], [0.05, 0.72, 3], [0.94, 0.28, 5], [0.91, 0.62, 4], [0.95, 0.78, 6]];
        for (const [bx, by, br] of bubbles) {
          ctx.strokeStyle = 'rgba(244,211,132,0.55)'; ctx.lineWidth = Math.max(1, base * 0.0018);
          ctx.beginPath(); ctx.arc(canvas.width * bx, canvas.height * by, base * br * 0.0018, 0, Math.PI * 2); ctx.stroke();
        }
        drawStar(ctx, side * 0.55, topH * 0.52, base * 0.022, '#F7D77E');
        drawStar(ctx, canvas.width - side * 0.55, topH * 0.52, base * 0.022, '#F7D77E');
        // Confetti dashes top
        const cols = ['#F7D77E', '#F3A8B8', '#FFFFFF', '#E6B655'];
        for (let i = 0; i < 14; i++) {
          ctx.save();
          ctx.translate(side + (iw / 13) * i, topH * (0.3 + (i % 3) * 0.16));
          ctx.rotate((i % 5 - 2) * 0.4);
          ctx.fillStyle = cols[i % cols.length];
          ctx.fillRect(-base * 0.008, -base * 0.0025, base * 0.016, base * 0.005);
          ctx.restore();
        }
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F7D77E';
      ctx.font = `700 ${Math.round(base * 0.024 * fS)}px ${serif}`;
      ctx.fillText(`✦  CHEERS TO ${nyYear}  ✦`, canvas.width / 2, topH * 0.52, iw * 0.85);

      ctx.strokeStyle = '#E6BD6A'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      rrect(ctx, side - 3, topH - 3, iw + 6, ih + 6, rPx + 2); ctx.stroke();
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const cy = topH + ih + botH * 0.52;
      if (showDecor) {
        // Twin clinking champagne flutes icon bottom-left
        const fx = side + base * 0.048, fy = cy;
        const s = base * 0.048;
        ctx.save(); ctx.strokeStyle = '#F7D77E'; ctx.lineWidth = Math.max(1.6, s * 0.06); ctx.lineCap = 'round';
        for (const dir of [-1, 1]) {
          ctx.save(); ctx.translate(fx + dir * s * 0.28, fy); ctx.rotate(dir * -0.26);
          ctx.fillStyle = 'rgba(247,215,126,0.38)';
          ctx.beginPath(); ctx.moveTo(-s * 0.18, -s * 0.42); ctx.lineTo(s * 0.18, -s * 0.42); ctx.lineTo(s * 0.1, s * 0.08); ctx.lineTo(-s * 0.1, s * 0.08); ctx.closePath(); ctx.fill();
          ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, s * 0.08); ctx.lineTo(0, s * 0.52); ctx.moveTo(-s * 0.18, s * 0.52); ctx.lineTo(s * 0.18, s * 0.52); ctx.stroke();
          ctx.restore();
        }
        drawStar(ctx, fx, fy - s * 0.62, s * 0.24, '#FFF2C2');
        ctx.restore();
      }
      ctx.textAlign = 'left';
      const tx = side + (showDecor ? base * 0.115 : 0);
      ctx.fillStyle = '#FDF4DC';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || `举杯新岁 · ${nyYear} 新年快乐`, tx, cy - botH * 0.12, iw * 0.78);
      ctx.fillStyle = '#B8A88A';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText(exifLine, tx, cy + botH * 0.2, iw * 0.8);
      return true;
    }

    if (frameId === 'ny_clock') {
      const side = Math.round(base * (0.068 + pR * 0.34));
      const topH = Math.round(base * 0.14);
      const botH = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#101218'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      if (showDecor) {
        drawFirework(ctx, side * 0.9, topH * 0.65, base * 0.055, '#F6C95E', '#FF8566');
        drawFirework(ctx, canvas.width - side * 0.9, topH * 0.65, base * 0.055, '#F6C95E', '#7AC7FF');
      }
      // Midnight clock dial centered at top
      const cr = Math.round(topH * 0.36), cx = canvas.width / 2, ccy = topH * 0.54;
      ctx.save();
      ctx.fillStyle = '#1B1F2A'; ctx.strokeStyle = '#E8BE62'; ctx.lineWidth = Math.max(1.8, cr * 0.08);
      ctx.beginPath(); ctx.arc(cx, ccy, cr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * cr * 0.74, ccy + Math.sin(a) * cr * 0.74);
        ctx.lineTo(cx + Math.cos(a) * cr * 0.9, ccy + Math.sin(a) * cr * 0.9);
        ctx.stroke();
      }
      // Hands pointing right at 12:00!
      ctx.strokeStyle = '#FFF3C4'; ctx.lineWidth = Math.max(2, cr * 0.09); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, ccy); ctx.lineTo(cx, ccy - cr * 0.65); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, ccy); ctx.lineTo(cx + cr * 0.08, ccy - cr * 0.45); ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = '#D6AA4F'; ctx.lineWidth = Math.max(1.5, base * 0.0024);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5CE6E';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || `零点钟声 · HAPPY NEW YEAR ${nyYear}`, canvas.width / 2, by - botH * 0.14, iw * 0.9);
      ctx.fillStyle = '#9BA3B4';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.9);
      return true;
    }

    // ==================== 2. 农历春节 CNY (+2 -> 6) ====================
    if (frameId === 'cny_redpacket') {
      const side = Math.round(base * (0.07 + pR * 0.34));
      const topH = Math.round(base * 0.17);
      const botH = Math.round(base * 0.2);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#B81C22'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Authentic red-envelope curved top flap + gold outline
      ctx.save();
      ctx.fillStyle = '#961218';
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(canvas.width, 0); ctx.lineTo(canvas.width, topH * 0.42);
      ctx.quadraticCurveTo(canvas.width / 2, topH * 1.08, 0, topH * 0.42);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#F0C764'; ctx.lineWidth = Math.max(2, base * 0.0036);
      ctx.beginPath(); ctx.moveTo(0, topH * 0.42); ctx.quadraticCurveTo(canvas.width / 2, topH * 1.08, canvas.width, topH * 0.42); ctx.stroke();
      // Gold coin seal button "福"
      const cr = Math.round(topH * 0.3);
      ctx.fillStyle = '#F0C764';
      ctx.beginPath(); ctx.arc(canvas.width / 2, topH * 0.66, cr, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#961218'; ctx.lineWidth = Math.max(1.5, cr * 0.09);
      ctx.beginPath(); ctx.arc(canvas.width / 2, topH * 0.66, cr * 0.82, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#961218'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `800 ${Math.round(cr * 1.1)}px ${serif}`;
      ctx.fillText('福', canvas.width / 2, topH * 0.67);
      ctx.restore();

      // Gold double inner frame + auspicious clouds & gold ingots
      ctx.strokeStyle = '#F0C764'; ctx.lineWidth = Math.max(2, base * 0.0034);
      rrect(ctx, side - 4, topH - 4, iw + 8, ih + 8, rPx + 2); ctx.stroke();
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      if (showDecor) {
        drawCloud(ctx, side + base * 0.055, by, base * 0.045, '#F0C764');
        // Gold Yuanbao ingot bottom-right
        const ix = side + iw - base * 0.055, iy = by + base * 0.006, ir = base * 0.036;
        ctx.save(); ctx.fillStyle = '#F2C95D'; ctx.strokeStyle = '#9E6E14'; ctx.lineWidth = Math.max(1.2, ir * 0.08);
        ctx.beginPath(); ctx.arc(ix, iy - ir * 0.22, ir * 0.44, Math.PI, 0); ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ix - ir, iy - ir * 0.18);
        ctx.quadraticCurveTo(ix, iy + ir * 0.25, ix + ir, iy - ir * 0.18);
        ctx.lineTo(ix + ir * 0.65, iy + ir * 0.48);
        ctx.lineTo(ix - ir * 0.65, iy + ir * 0.48);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FBE29D';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '恭喜发财 · 岁岁红火', canvas.width / 2, by - botH * 0.14, iw * 0.72);
      ctx.fillStyle = 'rgba(255,232,190,0.75)';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.74);
      return true;
    }

    if (frameId === 'cny_firecracker') {
      const side = Math.round(base * (0.095 + pR * 0.3));
      const topH = Math.round(base * 0.1);
      const botH = Math.round(base * 0.2);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#FAF2E1'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Vermilion Chinese paper-cut lattice outer border
      const padO = Math.round(base * 0.022);
      ctx.strokeStyle = '#C41E22'; ctx.lineWidth = Math.max(2.4, base * 0.0044);
      ctx.strokeRect(padO, padO, canvas.width - padO * 2, canvas.height - padO * 2);
      ctx.lineWidth = Math.max(1.2, base * 0.002);
      ctx.strokeRect(padO + 6, padO + 6, canvas.width - (padO + 6) * 2, canvas.height - (padO + 6) * 2);

      // Symmetrical paper-cut corner ornaments + twin hanging firecracker strings
      if (showDecor) {
        const cs = Math.round(base * 0.038);
        const corners = [[padO + 6, padO + 6, 1, 1], [canvas.width - padO - 6, padO + 6, -1, 1], [padO + 6, canvas.height - padO - 6, 1, -1], [canvas.width - padO - 6, canvas.height - padO - 6, -1, -1]];
        ctx.strokeStyle = '#C41E22'; ctx.lineWidth = Math.max(1.6, base * 0.0028);
        for (const [cx, cy, dx, dy] of corners) {
          ctx.strokeRect(dx > 0 ? cx : cx - cs, dy > 0 ? cy : cy - cs, cs, cs);
          ctx.strokeRect(dx > 0 ? cx + cs * 0.35 : cx - cs * 0.85, dy > 0 ? cy + cs * 0.35 : cy - cs * 0.85, cs * 0.5, cs * 0.5);
        }
        // Left & right firecracker strings (鞭炮)
        for (const fx of [side * 0.54, canvas.width - side * 0.54]) {
          ctx.strokeStyle = '#D4A037'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
          ctx.beginPath(); ctx.moveTo(fx, topH + base * 0.02); ctx.lineTo(fx, topH + ih * 0.65); ctx.stroke();
          for (let i = 0; i < 7; i++) {
            const fy = topH + base * 0.06 + i * (ih * 0.075);
            const dir = i % 2 === 0 ? -1 : 1;
            ctx.save(); ctx.translate(fx, fy); ctx.rotate(dir * 0.52);
            ctx.fillStyle = '#CF2022';
            rrect(ctx, dir > 0 ? 0 : -base * 0.03, -base * 0.009, base * 0.03, base * 0.018, 2);
            ctx.fill();
            ctx.fillStyle = '#F2C75C';
            ctx.fillRect(dir > 0 ? base * 0.024 : -base * 0.03, -base * 0.009, base * 0.006, base * 0.018);
            ctx.restore();
          }
          drawFirework(ctx, fx, topH + ih * 0.72, base * 0.028, '#E03124', '#F2B830');
        }
      }

      ctx.strokeStyle = '#D49E35'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#B81C20';
      ctx.font = `800 ${Math.round(base * 0.031 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '爆竹声中一岁除 · 新春大吉', canvas.width / 2, by - botH * 0.14, iw * 0.88);
      ctx.fillStyle = '#7E6552';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.88);
      return true;
    }

    // ==================== 3. 元宵花灯 LANTERN FESTIVAL (+3 -> 6) ====================
    if (frameId === 'ln_koilantern') {
      const side = Math.round(base * (0.068 + pR * 0.34));
      const topH = Math.round(side * 1.15);
      const botH = Math.round(base * 0.23);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#0C1E2B'); g.addColorStop(1, '#142E3D');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Glowing heritage Chinese Fish Lantern (非遗鱼灯) helper
      const drawFishLantern = (cx, cy, s, flip) => {
        ctx.save(); ctx.translate(cx, cy); if (flip) ctx.scale(-1, 1);
        const glow = ctx.createRadialGradient(0, 0, s * 0.1, 0, 0, s * 1.2);
        glow.addColorStop(0, 'rgba(255,130,60,0.45)'); glow.addColorStop(1, 'rgba(255,130,60,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, s * 1.2, 0, Math.PI * 2); ctx.fill();
        // Flowing tail
        ctx.fillStyle = '#E83B28';
        ctx.beginPath(); ctx.moveTo(s * 0.5, 0); ctx.quadraticCurveTo(s * 0.95, -s * 0.45, s * 1.1, -s * 0.12);
        ctx.quadraticCurveTo(s * 0.85, 0, s * 1.1, s * 0.22); ctx.quadraticCurveTo(s * 0.9, s * 0.45, s * 0.5, 0); ctx.fill();
        // Luminous body
        const bg = ctx.createLinearGradient(-s * 0.6, 0, s * 0.6, 0);
        bg.addColorStop(0, '#FFE38A'); bg.addColorStop(0.55, '#F04E23'); bg.addColorStop(1, '#B81C18');
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.ellipse(0, 0, s * 0.62, s * 0.34, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFD970'; ctx.lineWidth = Math.max(1, s * 0.045); ctx.stroke();
        // Eye & scales
        ctx.fillStyle = '#181010'; ctx.beginPath(); ctx.arc(-s * 0.34, -s * 0.06, s * 0.065, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,232,160,0.65)';
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath(); ctx.arc(i * s * 0.16 + s * 0.06, 0, s * 0.12, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
        }
        ctx.restore();
      };

      ctx.strokeStyle = '#F0BE5C'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 3, topH - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      if (showDecor) {
        drawFishLantern(canvas.width - side - base * 0.055, topH * 0.52, base * 0.048, false);
        drawFishLantern(side + base * 0.065, by, base * 0.058, true);
        drawStar(ctx, side + base * 0.02, topH * 0.5, base * 0.016, '#FFD978');
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F2C96B';
      ctx.font = `700 ${Math.round(base * 0.021 * fS)}px ${serif}`;
      ctx.fillText('一夜鱼龙舞 · 非遗鱼灯会', side, topH * 0.52, iw * 0.72);
      const tx = side + (showDecor ? base * 0.14 : 0);
      ctx.fillStyle = '#FFF3D9';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '凤箫声动 · 玉壶光转 · 元宵喜乐', tx, by - botH * 0.13, iw * 0.78);
      ctx.fillStyle = '#92B0C0';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, tx, by + botH * 0.2, iw * 0.8);
      return true;
    }

    if (frameId === 'ln_skyfloating') {
      const side = Math.round(base * (0.08 + pR * 0.32));
      const topH = Math.round(base * 0.12);
      const botH = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#13162E'); g.addColorStop(0.6, '#231B38'); g.addColorStop(1, '#2D1A2B');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Glowing Kongming sky lanterns (孔明灯)
      const drawSkyLantern = (cx, cy, s) => {
        ctx.save();
        const gl = ctx.createRadialGradient(cx, cy + s * 0.2, s * 0.1, cx, cy, s * 1.45);
        gl.addColorStop(0, 'rgba(255,180,82,0.52)'); gl.addColorStop(1, 'rgba(255,150,50,0)');
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx, cy, s * 1.45, 0, Math.PI * 2); ctx.fill();
        const lg = ctx.createLinearGradient(cx, cy - s * 0.7, cx, cy + s * 0.65);
        lg.addColorStop(0, '#E85A2A'); lg.addColorStop(0.6, '#F7A63B'); lg.addColorStop(1, '#FFF3B0');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.moveTo(cx - s * 0.44, cy - s * 0.42);
        ctx.quadraticCurveTo(cx, cy - s * 0.82, cx + s * 0.44, cy - s * 0.42);
        ctx.lineTo(cx + s * 0.3, cy + s * 0.56);
        ctx.lineTo(cx - s * 0.3, cy + s * 0.56);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFFCE0';
        ctx.beginPath(); ctx.ellipse(cx, cy + s * 0.56, s * 0.22, s * 0.08, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      };

      if (showDecor) {
        drawSkyLantern(side * 0.5, topH * 0.85, base * 0.036);
        drawSkyLantern(canvas.width - side * 0.48, topH * 0.72, base * 0.032);
        drawSkyLantern(side * 0.46, topH + ih * 0.48, base * 0.026);
        drawSkyLantern(canvas.width - side * 0.5, topH + ih * 0.65, base * 0.038);
        drawSkyLantern(canvas.width * 0.28, topH * 0.48, base * 0.02);
        drawSkyLantern(canvas.width * 0.74, topH * 0.44, base * 0.022);
      }

      ctx.strokeStyle = 'rgba(255,212,130,0.72)'; ctx.lineWidth = Math.max(1.5, base * 0.0024);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFD98E';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '天灯祈愿 · 万盏孔明灯海', canvas.width / 2, by - botH * 0.14, iw * 0.9);
      ctx.fillStyle = '#B89FA8';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.9);
      return true;
    }

    if (frameId === 'ln_fullmoon_pavilion') {
      const side = Math.round(base * (0.068 + pR * 0.32));
      const topH = Math.round(base * 0.15);
      const botH = Math.round(base * 0.2);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#1B1420'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Top festive lantern beam & glowing full moon
      if (showDecor) {
        // Golden full moon top-right
        const mr = Math.round(topH * 0.28), mx = canvas.width - side - mr * 1.1, my = topH * 0.46;
        const mg = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 2);
        mg.addColorStop(0, 'rgba(255,232,160,0.55)'); mg.addColorStop(1, 'rgba(255,232,160,0)');
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr * 2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF0B8'; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
        // Hanging miniature lantern festoon across top
        ctx.strokeStyle = '#D9A74A'; ctx.lineWidth = Math.max(1.5, base * 0.0024);
        ctx.beginPath(); ctx.moveTo(side, topH * 0.26); ctx.quadraticCurveTo(canvas.width * 0.45, topH * 0.44, canvas.width - side - mr * 2.5, topH * 0.26); ctx.stroke();
        const cnt = 5;
        for (let i = 0; i < cnt; i++) {
          const t = (i + 0.5) / cnt;
          const lx = side + (iw - mr * 2.5) * t;
          const ly = topH * (0.26 + Math.sin(t * Math.PI) * 0.1);
          drawMiniLantern(ctx, lx, ly, base * 0.02, '#D4221F', '#F4CA64');
        }
      }

      ctx.strokeStyle = '#D9A74A'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F7D388';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '花市灯如昼 · 上元月正圆', canvas.width / 2, by - botH * 0.14, iw * 0.88);
      ctx.fillStyle = '#A8949E';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.88);
      return true;
    }

    // ==================== 4. 情人节 VALENTINE (+3 -> 6) ====================
    if (frameId === 'val_rose') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      ctx.fillStyle = '#FDF6F4'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Burgundy velvet double inner line
      ctx.strokeStyle = '#8F192E'; ctx.lineWidth = Math.max(2.2, base * 0.0038);
      ctx.strokeRect(side * 0.45, side * 0.45, canvas.width - side * 0.9, canvas.height - side * 0.9);
      ctx.strokeStyle = '#D6A468'; ctx.lineWidth = Math.max(1.2, base * 0.002);
      ctx.strokeRect(side - 3, side - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      if (showDecor) {
        drawRose(ctx, side * 0.88, side * 0.88, base * 0.042);
        drawRose(ctx, canvas.width - side * 0.88, side + ih + botH * 0.48, base * 0.046);
        drawHeart(ctx, side + iw - base * 0.11, side + ih + botH * 0.48, base * 0.018, '#C8233E');
      }
      const by = side + ih + botH * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#8F192E';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '红玫瑰与情书 · BE MY VALENTINE', side, by - botH * 0.14, iw * 0.78);
      ctx.fillStyle = '#8B6D70';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.78);
      return true;
    }

    if (frameId === 'val_chocolate') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const topH = Math.round(base * 0.13);
      const botH = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#3B221D'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Strawberry-pink satin ribbon cross + bow on top
      const ribW = Math.round(base * 0.026);
      ctx.fillStyle = '#F49BB0';
      ctx.fillRect(0, topH * 0.44 - ribW / 2, canvas.width, ribW);
      if (showDecor) {
        const bx = canvas.width / 2, by = topH * 0.44, s = base * 0.045;
        ctx.save(); ctx.fillStyle = '#F7AFC0'; ctx.strokeStyle = '#C95A76'; ctx.lineWidth = Math.max(1.4, s * 0.06);
        for (const d of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(bx, by);
          ctx.bezierCurveTo(bx + d * s * 0.9, by - s * 0.65, bx + d * s * 1.15, by + s * 0.55, bx, by + s * 0.1);
          ctx.fill(); ctx.stroke();
        }
        ctx.fillStyle = '#E87A96'; ctx.beginPath(); ctx.arc(bx, by, s * 0.24, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.strokeStyle = '#F2C98A'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      rrect(ctx, side - 3, topH - 3, iw + 6, ih + 6, rPx + 2); ctx.stroke();
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const cy = topH + ih + botH * 0.52;
      if (showDecor) {
        // Two cute heart truffles bottom-left
        drawHeart(ctx, side + base * 0.032, cy, base * 0.032, '#6A382C', '#F2C98A');
        drawHeart(ctx, side + base * 0.082, cy + base * 0.006, base * 0.025, '#F49BB0', '#FFE3EB');
      }
      const tx = side + (showDecor ? base * 0.125 : 0);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCE6D2';
      ctx.font = `700 ${Math.round(base * 0.029 * fS)}px ${serif}`;
      ctx.fillText(customTxt || 'SWEET FEB 14 · 甜蜜可可礼盒', tx, cy - botH * 0.14, iw * 0.78);
      ctx.fillStyle = '#C69E8E';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, tx, cy + botH * 0.2, iw * 0.78);
      return true;
    }

    if (frameId === 'val_cupid') {
      const side = Math.round(base * (0.07 + pR * 0.34));
      const topH = Math.round(base * 0.11);
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#FCE4EC'); g.addColorStop(1, '#F8D4E2');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      if (showDecor) {
        // Floating bokeh hearts in margins
        const hpts = [[0.04, 0.28, 0.018], [0.96, 0.34, 0.02], [0.05, 0.68, 0.014], [0.95, 0.72, 0.016]];
        for (const [hx, hy, hs] of hpts) drawHeart(ctx, canvas.width * hx, canvas.height * hy, base * hs, 'rgba(219,68,108,0.34)');
        // Cupid arrow piercing twin hearts centered at top
        const cx = canvas.width / 2, cy = topH * 0.52, s = base * 0.032;
        ctx.strokeStyle = '#C9893C'; ctx.lineWidth = Math.max(1.8, base * 0.003);
        ctx.beginPath(); ctx.moveTo(cx - s * 2.6, cy + s * 0.22); ctx.lineTo(cx + s * 2.6, cy - s * 0.22); ctx.stroke();
        ctx.fillStyle = '#C9893C';
        ctx.beginPath(); ctx.moveTo(cx + s * 2.8, cy - s * 0.24); ctx.lineTo(cx + s * 2.25, cy - s * 0.45); ctx.lineTo(cx + s * 2.35, cy + s * 0.05); ctx.closePath(); ctx.fill();
        drawHeart(ctx, cx - s * 0.42, cy, s * 0.92, '#E0436E', '#FFFFFF');
        drawHeart(ctx, cx + s * 0.42, cy, s * 0.92, '#F2789A', '#FFFFFF');
      }

      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = Math.max(3, base * 0.005);
      rrect(ctx, side - 2, topH - 2, iw + 4, ih + 4, rPx + 2); ctx.stroke();
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#9C2146';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '丘比特之箭 · LOVE · 02.14', canvas.width / 2, by - botH * 0.14, iw * 0.9);
      ctx.fillStyle = '#9E6174';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.9);
      return true;
    }

    // ==================== 5. 春日樱花踏青 QINGMING / SPRING (+3 -> 6) ====================
    if (frameId === 'qm_picnic') {
      const side = Math.round(base * (0.075 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      // Pastel spring gingham tablecloth pattern
      ctx.fillStyle = '#FFFDF7'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      const cell = Math.max(16, Math.round(base * 0.036));
      ctx.fillStyle = 'rgba(134, 198, 132, 0.22)';
      for (let x = 0; x < canvas.width; x += cell * 2) ctx.fillRect(x, 0, cell, canvas.height);
      for (let y = 0; y < canvas.height; y += cell * 2) ctx.fillRect(0, y, canvas.width, cell);

      // Clean white photo mat + caption card
      ctx.fillStyle = '#FFFFFF';
      rrect(ctx, side - base * 0.018, side - base * 0.018, iw + base * 0.036, ih + botH - base * 0.02, Math.max(8, rPx + 6));
      ctx.fill();
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Blooming white daisies helper
      const drawDaisy = (cx, cy, r) => {
        ctx.save(); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = 'rgba(120,160,110,0.35)'; ctx.lineWidth = 1;
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
          ctx.beginPath(); ctx.ellipse(r * 0.56, 0, r * 0.44, r * 0.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
        ctx.fillStyle = '#F7C948'; ctx.beginPath(); ctx.arc(cx, cy, r * 0.28, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      };
      if (showDecor) {
        drawDaisy(side * 0.55, side * 0.55, base * 0.034);
        drawDaisy(canvas.width - side * 0.55, side * 0.55, base * 0.028);
        drawDaisy(side + iw - base * 0.042, side + ih + botH * 0.45, base * 0.036);
        drawDaisy(side + iw - base * 0.095, side + ih + botH * 0.56, base * 0.024);
      }

      const by = side + ih + botH * 0.48;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#2E5C34';
      ctx.font = `700 ${Math.round(base * 0.029 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '春日野餐 · 雏菊与青草香', side, by - botH * 0.14, iw * 0.78);
      ctx.fillStyle = '#6B856E';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.18, iw * 0.78);
      return true;
    }

    if (frameId === 'qm_swallow') {
      const side = Math.round(base * (0.068 + pR * 0.34));
      const topH = Math.round(base * 0.12);
      const botH = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#EBF5EC'); g.addColorStop(1, '#F8F9F2');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Sweeping willow fronds top-left + flying spring swallows
      if (showDecor) {
        ctx.save(); ctx.strokeStyle = '#5F9B65'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
        for (let b = 0; b < 3; b++) {
          const sx = side * 0.4 + b * base * 0.07;
          ctx.beginPath(); ctx.moveTo(sx, 0); ctx.quadraticCurveTo(sx + base * 0.03, topH * 0.75, sx - base * 0.01, topH * 1.15); ctx.stroke();
          ctx.fillStyle = '#73B377';
          for (let l = 1; l <= 4; l++) {
            const ly = l * topH * 0.24;
            ctx.beginPath(); ctx.ellipse(sx + (l % 2 ? 7 : -7), ly, base * 0.016, base * 0.005, l % 2 ? 0.6 : -0.6, 0, Math.PI * 2); ctx.fill();
          }
        }
        // Twin swallows top-right
        const drawSwallow = (cx, cy, s) => {
          ctx.fillStyle = '#243542';
          ctx.beginPath();
          ctx.moveTo(cx - s * 1.1, cy - s * 0.35);
          ctx.quadraticCurveTo(cx - s * 0.3, cy - s * 0.55, cx, cy - s * 0.05);
          ctx.quadraticCurveTo(cx + s * 0.35, cy - s * 0.55, cx + s * 1.1, cy - s * 0.3);
          ctx.quadraticCurveTo(cx + s * 0.3, cy + s * 0.05, cx + s * 0.15, cy + s * 0.2);
          ctx.lineTo(cx + s * 0.42, cy + s * 0.65); ctx.lineTo(cx, cy + s * 0.32); ctx.lineTo(cx - s * 0.32, cy + s * 0.62);
          ctx.lineTo(cx - s * 0.12, cy + s * 0.18);
          ctx.closePath(); ctx.fill();
        };
        drawSwallow(canvas.width - side - base * 0.08, topH * 0.48, base * 0.032);
        drawSwallow(canvas.width - side - base * 0.16, topH * 0.68, base * 0.022);
        ctx.restore();
      }

      ctx.strokeStyle = '#9BC29E'; ctx.lineWidth = Math.max(1.5, base * 0.0024);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#2B4C35';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '几处早莺争暖树 · 谁家新燕啄春泥', canvas.width / 2, by - botH * 0.14, iw * 0.9);
      ctx.fillStyle = '#6D8573';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.9);
      return true;
    }

    if (frameId === 'qm_umbrella') {
      const side = Math.round(base * (0.07 + pR * 0.34));
      const botH = Math.round(base * 0.23);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#DCE7EE'); g.addColorStop(1, '#F3F2EC');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Slanted fine spring rain lines in margins
      if (showDecor) {
        ctx.strokeStyle = 'rgba(92,132,160,0.28)'; ctx.lineWidth = Math.max(1, base * 0.0016);
        for (let i = 0; i < 16; i++) {
          const rx = (canvas.width / 15) * i, ry = (i % 3) * side * 0.35;
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - base * 0.015, ry + base * 0.045); ctx.stroke();
        }
      }
      ctx.strokeStyle = '#7E9AA8'; ctx.lineWidth = Math.max(1.5, base * 0.0024);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.52;
      if (showDecor) {
        // Classic oil-paper umbrella (油纸伞) icon bottom-right
        const ux = side + iw - base * 0.052, uy = by + base * 0.01, ur = base * 0.048;
        ctx.save(); ctx.translate(ux, uy); ctx.rotate(-0.22);
        ctx.strokeStyle = '#6B4423'; ctx.lineWidth = Math.max(1.6, ur * 0.07);
        ctx.beginPath(); ctx.moveTo(0, -ur * 0.9); ctx.lineTo(0, ur * 0.72); ctx.stroke();
        ctx.fillStyle = '#D14B46';
        ctx.beginPath(); ctx.moveTo(-ur, 0); ctx.quadraticCurveTo(0, -ur * 0.85, ur, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#F7DFC2'; ctx.lineWidth = Math.max(1, ur * 0.045);
        for (const ox of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.moveTo(0, -ur * 0.65); ctx.lineTo(ur * ox, 0); ctx.stroke(); }
        ctx.restore();
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#2A404E';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '杏花微雨 · 烟雨油纸伞', side, by - botH * 0.14, iw * 0.76);
      ctx.fillStyle = '#6B828F';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.78);
      return true;
    }

    // ==================== 6. 五一假期 MAY DAY (+3 -> 6) ====================
    if (frameId === 'md_railway') {
      const side = Math.round(base * (0.068 + pR * 0.3));
      const topH = Math.round(base * 0.11);
      const stubH = Math.round(base * 0.23);
      canvas.width = iw + side * 2; canvas.height = ih + topH + stubH;
      ctx.fillStyle = '#F5EDD8'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Vintage green-teal railway ticket top banner
      ctx.fillStyle = '#1E5B4C'; ctx.fillRect(0, 0, canvas.width, topH * 0.68);
      ctx.fillStyle = '#F5EDD8'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = `800 ${Math.round(base * 0.022 * fS)}px ${mono}`;
      ctx.fillText('MAY 01 EXPRESS  //  HOLIDAY RAIL PASS', side, topH * 0.34, iw * 0.75);
      ctx.textAlign = 'right';
      ctx.fillText('CLASS A · NO.0501', side + iw, topH * 0.34, iw * 0.28);

      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);
      const sy = topH + ih + Math.round(base * 0.026);
      ctx.strokeStyle = '#1E5B4C'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.moveTo(side * 0.5, sy); ctx.lineTo(canvas.width - side * 0.5, sy); ctx.stroke(); ctx.setLineDash([]);
      // Ticket punch notches
      const nr = Math.round(base * 0.024);
      ctx.fillStyle = '#12151C';
      ctx.beginPath(); ctx.arc(0, sy, nr, -Math.PI / 2, Math.PI / 2); ctx.fill();
      ctx.beginPath(); ctx.arc(canvas.width, sy, nr, Math.PI / 2, 3 * Math.PI / 2); ctx.fill();

      const cy = sy + (canvas.height - sy) * 0.52;
      if (showDecor) {
        // Classic train front icon bottom-right
        const tx = side + iw - base * 0.045, s = base * 0.036;
        ctx.save(); ctx.fillStyle = '#1E5B4C';
        rrect(ctx, tx - s * 0.7, cy - s * 0.75, s * 1.4, s * 1.35, s * 0.25); ctx.fill();
        ctx.fillStyle = '#F5EDD8';
        rrect(ctx, tx - s * 0.5, cy - s * 0.55, s, s * 0.52, s * 0.1); ctx.fill();
        ctx.fillStyle = '#F4B942';
        ctx.beginPath(); ctx.arc(tx - s * 0.35, cy + s * 0.25, s * 0.14, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(tx + s * 0.35, cy + s * 0.25, s * 0.14, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#1E5B4C'; ctx.lineWidth = Math.max(1.5, s * 0.08);
        ctx.beginPath(); ctx.moveTo(tx - s * 0.55, cy + s * 0.8); ctx.lineTo(tx - s * 0.3, cy + s * 0.6); ctx.moveTo(tx + s * 0.55, cy + s * 0.8); ctx.lineTo(tx + s * 0.3, cy + s * 0.6); ctx.stroke();
        ctx.restore();
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#1A3E34';
      ctx.font = `800 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '山海列车 · 五一假日车票', side, cy - stubH * 0.13, iw * 0.78);
      ctx.fillStyle = '#6A6557';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, cy + stubH * 0.18, iw * 0.78);
      return true;
    }

    if (frameId === 'md_lighthouse') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      ctx.fillStyle = '#F4F8FB'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Marine navy top & bottom accent bands
      ctx.fillStyle = '#14385C';
      ctx.fillRect(0, 0, canvas.width, Math.round(side * 0.28));
      ctx.fillRect(0, canvas.height - Math.round(side * 0.22), canvas.width, Math.round(side * 0.22));
      ctx.strokeStyle = '#14385C'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.48;
      if (showDecor) {
        // Red-white striped Lighthouse icon bottom-left + seagulls
        const lx = side + base * 0.04, ly = by, s = base * 0.048;
        ctx.save();
        ctx.fillStyle = '#D93B34';
        ctx.beginPath(); ctx.moveTo(lx - s * 0.34, ly + s * 0.65); ctx.lineTo(lx - s * 0.18, ly - s * 0.45); ctx.lineTo(lx + s * 0.18, ly - s * 0.45); ctx.lineTo(lx + s * 0.34, ly + s * 0.65); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(lx - s * 0.25, ly - s * 0.15, s * 0.5, s * 0.22);
        ctx.fillRect(lx - s * 0.3, ly + s * 0.25, s * 0.6, s * 0.2);
        ctx.fillStyle = '#F5C443'; ctx.fillRect(lx - s * 0.18, ly - s * 0.68, s * 0.36, s * 0.23);
        ctx.fillStyle = '#14385C';
        ctx.beginPath(); ctx.moveTo(lx - s * 0.24, ly - s * 0.68); ctx.lineTo(lx, ly - s * 0.94); ctx.lineTo(lx + s * 0.24, ly - s * 0.68); ctx.closePath(); ctx.fill();
        // Two soaring seagulls
        ctx.strokeStyle = '#14385C'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
        for (const [gx, gy, gr] of [[side + iw - base * 0.05, by - s * 0.28, base * 0.018], [side + iw - base * 0.09, by + s * 0.1, base * 0.014]]) {
          ctx.beginPath(); ctx.arc(gx - gr, gy, gr, Math.PI * 1.15, Math.PI * 1.9); ctx.arc(gx + gr, gy, gr, Math.PI * 1.1, Math.PI * 1.85); ctx.stroke();
        }
        ctx.restore();
      }
      const tx = side + (showDecor ? base * 0.1 : 0);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#14385C';
      ctx.font = `800 ${Math.round(base * 0.029 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '蔚蓝海岸 · 五一灯塔假日', tx, by - botH * 0.13, iw * 0.74);
      ctx.fillStyle = '#5B7690';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, tx, by + botH * 0.18, iw * 0.76);
      return true;
    }

    if (frameId === 'md_musicfest') {
      const side = Math.round(base * (0.068 + pR * 0.32));
      const topH = Math.round(base * 0.12);
      const botH = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#FFF4C9'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Vibrant coral & teal festival wristband stripe top
      ctx.fillStyle = '#FF5A3C'; ctx.fillRect(0, 0, canvas.width, Math.round(topH * 0.62));
      ctx.fillStyle = '#12151C'; ctx.fillRect(0, Math.round(topH * 0.62), canvas.width, Math.round(topH * 0.08));
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFDF5';
      ctx.font = `900 ${Math.round(base * 0.024 * fS)}px ${sans}`;
      ctx.fillText('★ MAY HOLIDAY MUSIC FEST · VIP PASS', side, topH * 0.32, iw * 0.88);

      ctx.fillStyle = '#12151C';
      ctx.fillRect(side + 5, topH + 5, iw, ih);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);
      ctx.strokeStyle = '#12151C'; ctx.lineWidth = Math.max(2.2, base * 0.0038);
      ctx.strokeRect(side, topH, iw, ih);

      const by = topH + ih + botH * 0.52;
      if (showDecor) {
        // Spinning vinyl record + eighth-note icon bottom-right
        const vx = side + iw - base * 0.048, vr = base * 0.042;
        ctx.save();
        ctx.fillStyle = '#151820'; ctx.beginPath(); ctx.arc(vx, by, vr, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(vx, by, vr * 0.72, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#FF5A3C'; ctx.beginPath(); ctx.arc(vx, by, vr * 0.36, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF4C9'; ctx.beginPath(); ctx.arc(vx, by, vr * 0.1, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.textAlign = 'left';
      ctx.fillStyle = '#151820';
      ctx.font = `900 ${Math.round(base * 0.03 * fS)}px ${sans}`;
      ctx.fillText(customTxt || '初夏草坪音乐节 · 假日限定现场', side, by - botH * 0.13, iw * 0.78);
      ctx.fillStyle = '#5F5642';
      ctx.font = `500 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.78);
      return true;
    }

    // ==================== 7. 端午安康 DRAGON BOAT (+3 -> 6) ====================
    if (frameId === 'db_zongzi') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const topH = Math.round(base * 0.1);
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#F2F6EE'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Five-color braided silk thread (端午五彩绳) woven across top
      const fiveCols = ['#C82828', '#EAB532', '#2E7D4B', '#255E9E', '#F7F5EE'];
      const ry = Math.round(topH * 0.44), seg = Math.max(14, Math.round(base * 0.03));
      for (let x = side; x < side + iw; x += seg) {
        const idx = Math.floor((x - side) / seg) % fiveCols.length;
        ctx.strokeStyle = fiveCols[idx]; ctx.lineWidth = Math.max(3, base * 0.0055); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x, ry); ctx.lineTo(Math.min(side + iw, x + seg * 0.8), ry); ctx.stroke();
      }

      ctx.strokeStyle = '#316B43'; ctx.lineWidth = Math.max(2, base * 0.0034);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      if (showDecor) {
        // Bamboo-leaf triangular Zongzi (粽子) icon bottom-left
        const zx = side + base * 0.048, zy = by + base * 0.004, s = base * 0.046;
        ctx.save();
        ctx.fillStyle = '#3B7E49'; ctx.strokeStyle = '#24522E'; ctx.lineWidth = Math.max(1.4, s * 0.05);
        ctx.beginPath();
        ctx.moveTo(zx, zy - s * 0.85);
        ctx.quadraticCurveTo(zx + s * 0.92, zy - s * 0.1, zx + s * 0.72, zy + s * 0.65);
        ctx.quadraticCurveTo(zx, zy + s * 0.85, zx - s * 0.72, zy + s * 0.65);
        ctx.quadraticCurveTo(zx - s * 0.92, zy - s * 0.1, zx, zy - s * 0.85);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Crossed hemp string binding
        ctx.strokeStyle = '#EBD7A0'; ctx.lineWidth = Math.max(1.6, s * 0.06);
        ctx.beginPath(); ctx.moveTo(zx - s * 0.45, zy - s * 0.12); ctx.lineTo(zx + s * 0.45, zy + s * 0.48); ctx.moveTo(zx + s * 0.45, zy - s * 0.12); ctx.lineTo(zx - s * 0.45, zy + s * 0.48); ctx.stroke();
        ctx.restore();
      }
      const tx = side + (showDecor ? base * 0.115 : 0);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#234F31';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '竹叶青粽 · 五彩丝绳祈安康', tx, by - botH * 0.14, iw * 0.78);
      ctx.fillStyle = '#607B68';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, tx, by + botH * 0.2, iw * 0.78);
      return true;
    }

    if (frameId === 'db_boatrace') {
      const side = Math.round(base * (0.068 + pR * 0.34));
      const botH = Math.round(base * 0.24);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      ctx.fillStyle = '#0F3633'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      ctx.strokeStyle = '#E8BE66'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Emerald waves + stylized Dragon Boat silhouette bottom
      const wy = side + ih + botH * 0.68;
      if (showDecor) {
        ctx.save();
        ctx.strokeStyle = 'rgba(136,216,192,0.45)'; ctx.lineWidth = Math.max(1.5, base * 0.0028);
        for (let row = 0; row < 2; row++) {
          ctx.beginPath();
          for (let x = 0; x <= canvas.width; x += 24) {
            const yy = wy + row * 12 + Math.sin(x * 0.05 + row) * 4;
            if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
          }
          ctx.stroke();
        }
        // Crimson-gold Dragon Boat prow & rhythmic oars bottom-right
        const bx = side + iw - base * 0.14, by = side + ih + botH * 0.44, s = base * 0.042;
        ctx.fillStyle = '#D42E28'; ctx.strokeStyle = '#F2C964'; ctx.lineWidth = Math.max(1.4, s * 0.06);
        ctx.beginPath();
        ctx.moveTo(bx - s * 1.5, by + s * 0.2);
        ctx.quadraticCurveTo(bx, by + s * 0.55, bx + s * 1.4, by + s * 0.1);
        ctx.lineTo(bx + s * 1.75, by - s * 0.55); // upturned dragon prow
        ctx.lineTo(bx + s * 1.25, by - s * 0.15);
        ctx.lineTo(bx - s * 1.2, by - s * 0.05);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Oars
        for (let k = -2; k <= 2; k++) {
          ctx.beginPath(); ctx.moveTo(bx + k * s * 0.45, by + s * 0.18); ctx.lineTo(bx + k * s * 0.45 - s * 0.22, by + s * 0.72); ctx.stroke();
        }
        ctx.restore();
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6D788';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '龙舟竞渡 · 鼓浪端阳', side, side + ih + botH * 0.34, iw * 0.68);
      ctx.fillStyle = '#92C2B8';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, side + ih + botH * 0.74, iw * 0.72);
      return true;
    }

    if (frameId === 'db_mugwort') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      ctx.fillStyle = '#EAECE1'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      ctx.strokeStyle = '#59785C'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side * 0.45, side * 0.45, canvas.width - side * 0.9, canvas.height - side * 0.9);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.52;
      if (showDecor) {
        // Hanging embroidered pentagonal fragrance sachet (端午香囊) bottom-right
        const sx = side + iw - base * 0.048, sy = by - base * 0.008, s = base * 0.036;
        ctx.save();
        ctx.strokeStyle = '#B82B28'; ctx.lineWidth = Math.max(1.4, s * 0.07);
        ctx.beginPath(); ctx.moveTo(sx, sy - s * 1.15); ctx.lineTo(sx, sy - s * 0.65); ctx.stroke();
        ctx.fillStyle = '#3F6F52'; ctx.strokeStyle = '#E5BE66'; ctx.lineWidth = Math.max(1.4, s * 0.07);
        ctx.beginPath();
        ctx.moveTo(sx, sy - s * 0.68); ctx.lineTo(sx + s * 0.68, sy - s * 0.15); ctx.lineTo(sx + s * 0.42, sy + s * 0.58); ctx.lineTo(sx - s * 0.42, sy + s * 0.58); ctx.lineTo(sx - s * 0.68, sy - s * 0.15);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Red tassel below
        ctx.strokeStyle = '#C42E2A'; ctx.lineWidth = Math.max(1.6, s * 0.08);
        ctx.beginPath(); ctx.moveTo(sx, sy + s * 0.58); ctx.lineTo(sx, sy + s * 1.25); ctx.stroke();
        ctx.restore();
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#2B4A34';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '艾叶香囊 · 挂门祈福安康', side, by - botH * 0.14, iw * 0.78);
      ctx.fillStyle = '#6C7E6D';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.78);
      return true;
    }

    // ==================== 8. 七夕星河 QIXI (+3 -> 6) ====================
    if (frameId === 'qx_magpie') {
      const side = Math.round(base * (0.068 + pR * 0.34));
      const topH = Math.round(base * 0.11);
      const botH = Math.round(base * 0.23);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#0D1330'); g.addColorStop(1, '#1E1A42');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      if (showDecor) {
        // Silver crescent moon top-left + twinkling stars
        const mx = side + base * 0.025, my = topH * 0.5, mr = base * 0.026;
        ctx.fillStyle = '#FCE6A4';
        ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0E1432';
        ctx.beginPath(); ctx.arc(mx + mr * 0.42, my - mr * 0.15, mr * 0.88, 0, Math.PI * 2); ctx.fill();
        drawStar(ctx, canvas.width - side - base * 0.02, topH * 0.48, base * 0.02, '#FCE6A4');
        drawStar(ctx, canvas.width - side - base * 0.08, topH * 0.64, base * 0.012, '#B6D0FF');
      }
      ctx.strokeStyle = 'rgba(248,218,144,0.65)'; ctx.lineWidth = Math.max(1.5, base * 0.0024);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      // Arched golden Magpie Bridge (鹊桥) spanning bottom cleanly above title
      const by = topH + ih + botH * 0.56;
      if (showDecor) {
        ctx.save();
        ctx.strokeStyle = 'rgba(248,218,144,0.68)'; ctx.lineWidth = Math.max(1.6, base * 0.0026);
        ctx.beginPath(); ctx.moveTo(side, topH + ih + botH * 0.44); ctx.quadraticCurveTo(canvas.width / 2, topH + ih + botH * 0.08, side + iw, topH + ih + botH * 0.44); ctx.stroke();
        // Twin facing magpies silhouette perched on bridge
        for (const dir of [-1, 1]) {
          const bx = canvas.width / 2 + dir * base * 0.068, bby = topH + ih + botH * 0.24, s = base * 0.023;
          ctx.save(); ctx.translate(bx, bby); if (dir > 0) ctx.scale(-1, 1);
          ctx.fillStyle = '#E8EEF8';
          ctx.beginPath(); ctx.ellipse(0, 0, s * 0.8, s * 0.42, -0.2, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(s * 0.65, -s * 0.3, s * 0.34, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.moveTo(-s * 0.6, s * 0.1); ctx.lineTo(-s * 1.5, s * 0.55); ctx.lineTo(-s * 1.15, s * 0.05); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCE8B2';
      ctx.font = `700 ${Math.round(base * 0.029 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '纤云弄巧 · 银汉鹊桥相逢', canvas.width / 2, topH + ih + botH * 0.62, iw * 0.86);
      ctx.fillStyle = '#9BA8CC';
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, topH + ih + botH * 0.87, iw * 0.88);
      return true;
    }

    if (frameId === 'qx_lotuslamp') {
      const side = Math.round(base * (0.068 + pR * 0.34));
      const botH = Math.round(base * 0.23);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#0C1726'); g.addColorStop(1, '#12283C');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      ctx.strokeStyle = 'rgba(246,184,200,0.58)'; ctx.lineWidth = Math.max(1.5, base * 0.0024);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.52;
      if (showDecor) {
        // Glowing Pink Lotus River Lantern (七夕放河灯) bottom-right
        const lx = side + iw - base * 0.06, ly = by + base * 0.01, s = base * 0.044;
        ctx.save();
        const gl = ctx.createRadialGradient(lx, ly - s * 0.15, s * 0.1, lx, ly, s * 1.4);
        gl.addColorStop(0, 'rgba(255,214,122,0.55)'); gl.addColorStop(1, 'rgba(255,214,122,0)');
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(lx, ly, s * 1.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F58DA8';
        for (const ang of [-0.65, -0.32, 0, 0.32, 0.65]) {
          ctx.save(); ctx.translate(lx, ly + s * 0.15); ctx.rotate(ang);
          ctx.beginPath(); ctx.ellipse(0, -s * 0.36, s * 0.24, s * 0.45, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = '#FFE88A'; ctx.beginPath(); ctx.arc(lx, ly - s * 0.12, s * 0.16, 0, Math.PI * 2); ctx.fill();
        // Water ripple below
        ctx.strokeStyle = 'rgba(255,220,160,0.45)'; ctx.lineWidth = Math.max(1.2, base * 0.002);
        ctx.beginPath(); ctx.ellipse(lx, ly + s * 0.35, s * 0.85, s * 0.14, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCD8E2';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '河灯许愿 · 七夕莲盏映星河', side, by - botH * 0.14, iw * 0.76);
      ctx.fillStyle = '#8FAAC0';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.78);
      return true;
    }

    if (frameId === 'qx_redthread') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      ctx.fillStyle = '#FAF5F0'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Flowing cinnabar red fate thread connecting corners
      ctx.strokeStyle = '#C92A2A'; ctx.lineWidth = Math.max(2, base * 0.0032);
      ctx.strokeRect(side * 0.48, side * 0.48, canvas.width - side * 0.96, canvas.height - side * 0.96);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.52;
      if (showDecor) {
        // Traditional Chinese endless love knot (同心结) icon bottom-left
        const kx = side + base * 0.044, ky = by, r = base * 0.03;
        ctx.save(); ctx.strokeStyle = '#C92A2A'; ctx.lineWidth = Math.max(2.2, r * 0.14);
        ctx.beginPath(); ctx.arc(kx - r * 0.42, ky, r * 0.45, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(kx + r * 0.42, ky, r * 0.45, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(kx, ky - r * 0.42, r * 0.45, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(kx, ky + r * 0.42, r * 0.45, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      const tx = side + (showDecor ? base * 0.11 : 0);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#9C1F22';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '红线同心 · 七夕良缘乞巧结', tx, by - botH * 0.14, iw * 0.78);
      ctx.fillStyle = '#85706B';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, tx, by + botH * 0.2, iw * 0.78);
      return true;
    }

    // ==================== 9. 中秋月圆 MID-AUTUMN (+3 -> 6) ====================
    if (frameId === 'ma_rabbit') {
      const side = Math.round(base * (0.068 + pR * 0.34));
      const topH = Math.round(base * 0.13);
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#0E182E'); g.addColorStop(1, '#1A2742');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Luminous full moon with Jade Rabbit silhouette (玉兔望月) top-center
      if (showDecor) {
        const mr = Math.round(topH * 0.38), mx = canvas.width / 2, my = topH * 0.52;
        const mg = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 2.2);
        mg.addColorStop(0, 'rgba(255,226,142,0.52)'); mg.addColorStop(1, 'rgba(255,226,142,0)');
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr * 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FCE292'; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
        // Cute Jade Rabbit silhouette inside moon
        ctx.fillStyle = '#182540';
        ctx.beginPath(); ctx.ellipse(mx - mr * 0.06, my + mr * 0.24, mr * 0.32, mr * 0.26, -0.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(mx + mr * 0.16, my - mr * 0.06, mr * 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(mx + mr * 0.04, my - mr * 0.42, mr * 0.07, mr * 0.26, -0.3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(mx + mr * 0.22, my - mr * 0.42, mr * 0.07, mr * 0.24, 0.15, 0, Math.PI * 2); ctx.fill();
        drawCloud(ctx, mx - mr * 2.4, my + mr * 0.12, base * 0.042, 'rgba(252,226,146,0.58)');
        drawCloud(ctx, mx + mr * 2.4, my + mr * 0.12, base * 0.042, 'rgba(252,226,146,0.58)');
      }

      ctx.strokeStyle = '#E6C270'; ctx.lineWidth = Math.max(1.6, base * 0.0028);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCE6A4';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '玉兔望月 · 广寒清辉共团圆', canvas.width / 2, by - botH * 0.14, iw * 0.9);
      ctx.fillStyle = '#97ABC9';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.9);
      return true;
    }

    if (frameId === 'ma_mooncake') {
      const side = Math.round(base * (0.074 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      ctx.fillStyle = '#F7ECDA'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      // Biscuit-gold scalloped mooncake pastry decorative frame
      ctx.strokeStyle = '#B87D32'; ctx.lineWidth = Math.max(2.2, base * 0.0038);
      ctx.strokeRect(side * 0.42, side * 0.42, canvas.width - side * 0.84, canvas.height - side * 0.84);
      ctx.strokeStyle = '#D9A754'; ctx.lineWidth = Math.max(1.2, base * 0.002);
      ctx.strokeRect(side - 3, side - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.52;
      if (showDecor) {
        // Scalloped Cantonese mooncake emblem (月饼模纹) bottom-right
        const mx = side + iw - base * 0.052, r = base * 0.044;
        ctx.save();
        ctx.fillStyle = '#C98934';
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI * 2) / 12;
          ctx.beginPath(); ctx.arc(mx + Math.cos(a) * r * 0.78, by + Math.sin(a) * r * 0.78, r * 0.24, 0, Math.PI * 2); ctx.fill();
        }
        ctx.beginPath(); ctx.arc(mx, by, r * 0.82, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FCE6B8'; ctx.lineWidth = Math.max(1.2, r * 0.06);
        ctx.beginPath(); ctx.arc(mx, by, r * 0.65, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#FFF4D8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(r * 0.44)}px ${serif}`;
        ctx.fillText('中秋', mx, by + 1);
        ctx.restore();
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#5E3B14';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '花好月圆 · 中秋饼香团圆夜', side, by - botH * 0.14, iw * 0.76);
      ctx.fillStyle = '#8C704C';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.76);
      return true;
    }

    if (frameId === 'ma_lantern') {
      const side = Math.round(base * (0.07 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#2A1812'); g.addColorStop(1, '#3D2216');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      ctx.strokeStyle = '#E8B85C'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.52;
      if (showDecor) {
        drawMiniLantern(ctx, side + base * 0.036, side + ih + botH * 0.08, base * 0.034, '#E05A2B', '#F7D272');
        // Scattered golden osmanthus florets bottom-right
        for (const [ox, oy] of [[0.84, 0.35], [0.89, 0.58], [0.93, 0.42], [0.87, 0.75]]) {
          drawStar(ctx, side + iw * ox, side + ih + botH * oy, base * 0.011, '#F6CA5E');
        }
      }
      const tx = side + (showDecor ? base * 0.095 : 0);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCE2A6';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '提灯赏月 · 秋夕桂香花灯', tx, by - botH * 0.14, iw * 0.74);
      ctx.fillStyle = '#B89880';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, tx, by + botH * 0.2, iw * 0.76);
      return true;
    }

    // ==================== 10. 国庆金秋盛典 NATIONAL DAY (+3 -> 6) ====================
    if (frameId === 'nd_maple') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      ctx.fillStyle = '#FAF3E8'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      ctx.strokeStyle = '#B82E22'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 3, side - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      if (showDecor) {
        drawMapleLeaf(ctx, side * 0.58, side * 0.62, base * 0.042, -0.35, '#C82B20');
        drawMapleLeaf(ctx, canvas.width - side * 0.58, side * 0.68, base * 0.036, 0.4, '#E05324');
        drawMapleLeaf(ctx, side + iw - base * 0.048, side + ih + botH * 0.5, base * 0.046, 0.22, '#B8241C');
        drawMapleLeaf(ctx, side + iw - base * 0.115, side + ih + botH * 0.64, base * 0.028, -0.5, '#E87A24');
      }
      const by = side + ih + botH * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#6B1C14';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '红叶满山 · 十月金秋赏枫', side, by - botH * 0.14, iw * 0.74);
      ctx.fillStyle = '#8F6A56';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.76);
      return true;
    }

    if (frameId === 'nd_ribbon') {
      const side = Math.round(base * (0.068 + pR * 0.32));
      const topH = Math.round(base * 0.12);
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#9E1418'); g.addColorStop(1, '#750D12');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Sweeping golden silk ribbon wave across top + golden 5-point stars
      if (showDecor) {
        ctx.save();
        ctx.strokeStyle = '#F7CE68'; ctx.lineWidth = Math.max(4, base * 0.008);
        ctx.beginPath();
        ctx.moveTo(0, topH * 0.65);
        ctx.bezierCurveTo(canvas.width * 0.3, topH * 0.15, canvas.width * 0.7, topH * 0.95, canvas.width, topH * 0.38);
        ctx.stroke();
        drawStar(ctx, side + base * 0.03, topH * 0.45, base * 0.028, '#FFE17D', 5);
        drawStar(ctx, side + iw - base * 0.03, topH * 0.55, base * 0.022, '#FFE17D', 5);
        drawStar(ctx, canvas.width / 2, topH * 0.48, base * 0.024, '#FFE17D', 5);
        ctx.restore();
      }
      ctx.strokeStyle = '#F7CE68'; ctx.lineWidth = Math.max(2, base * 0.0034);
      ctx.strokeRect(side - 3, topH - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFE494';
      ctx.font = `800 ${Math.round(base * 0.031 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '红绸礼赞 · 华灯璀璨国庆节', canvas.width / 2, by - botH * 0.14, iw * 0.88);
      ctx.fillStyle = 'rgba(255,228,180,0.78)';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.88);
      return true;
    }

    if (frameId === 'nd_harvest') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#5A1B16'); g.addColorStop(1, '#3D1210');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      ctx.strokeStyle = '#EAB84E'; ctx.lineWidth = Math.max(2, base * 0.0034);
      ctx.strokeRect(side - 3, side - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.52;
      if (showDecor) {
        // Golden wheat stalks (金黄麦穗) flanking bottom text
        const drawWheat = (cx, cy, dir) => {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(dir * 0.45);
          ctx.strokeStyle = '#F2C65A'; ctx.fillStyle = '#F2C65A'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
          ctx.beginPath(); ctx.moveTo(0, base * 0.036); ctx.lineTo(0, -base * 0.038); ctx.stroke();
          for (let i = -2; i <= 2; i++) {
            const yy = i * base * 0.013;
            ctx.beginPath(); ctx.ellipse(-base * 0.008, yy, base * 0.005, base * 0.01, -0.5, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(base * 0.008, yy, base * 0.005, base * 0.01, 0.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        };
        drawWheat(side + base * 0.036, by, -1);
        drawWheat(side + iw - base * 0.036, by, 1);
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCE09B';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '金秋麦浪 · 锦绣山河十月天', canvas.width / 2, by - botH * 0.14, iw * 0.76);
      ctx.fillStyle = '#C9A88A';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.78);
      return true;
    }

    // ==================== 11. 万圣奇夜 HALLOWEEN (+3 -> 6) ====================
    if (frameId === 'hl_pumpkin') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const topH = Math.round(base * 0.11);
      const botH = Math.round(base * 0.23);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#1A0F28'); g.addColorStop(1, '#120A1B');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      if (showDecor) {
        drawSpiderWeb(ctx, 0, 0, base * 0.16, false);
        drawSpiderWeb(ctx, canvas.width, 0, base * 0.16, true);
        drawBat(ctx, canvas.width * 0.34, topH * 0.48, base * 0.032, '#FF8024');
        drawBat(ctx, canvas.width * 0.66, topH * 0.44, base * 0.026, '#FF8024');
      }
      ctx.strokeStyle = '#FF7A1A'; ctx.lineWidth = Math.max(2.2, base * 0.0038);
      rrect(ctx, side - 3, topH - 3, iw + 6, ih + 6, rPx + 2); ctx.stroke();
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      if (showDecor) {
        drawJackOLantern(ctx, side + base * 0.048, by, base * 0.046);
        drawJackOLantern(ctx, side + iw - base * 0.048, by, base * 0.046);
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FF8F2B';
      ctx.font = `900 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '南瓜灯夜 · HAPPY HALLOWEEN', canvas.width / 2, by - botH * 0.14, iw * 0.72);
      ctx.fillStyle = '#B29CC9';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.74);
      return true;
    }

    if (frameId === 'hl_ghost') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      // Playful Halloween purple-orange striped outer edge
      ctx.fillStyle = '#2B1442'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      const sw = Math.max(18, Math.round(base * 0.042));
      ctx.fillStyle = '#FF7B1C';
      for (let x = -canvas.height; x < canvas.width + canvas.height; x += sw * 2) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + sw, 0); ctx.lineTo(x + sw - canvas.height * 0.35, canvas.height); ctx.lineTo(x - canvas.height * 0.35, canvas.height); ctx.closePath(); ctx.fill();
      }
      // Crisp dark card interior
      ctx.fillStyle = '#171124';
      rrect(ctx, side * 0.45, side * 0.45, canvas.width - side * 0.9, canvas.height - side * 0.9, 12);
      ctx.fill();
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.52;
      if (showDecor) {
        // Cute floating sheet ghost (捣蛋小幽灵) bottom-left
        const gx = side + base * 0.045, gy = by, r = base * 0.04;
        ctx.save(); ctx.fillStyle = '#FFFDF7';
        ctx.beginPath();
        ctx.arc(gx, gy - r * 0.22, r * 0.62, Math.PI, 0);
        ctx.lineTo(gx + r * 0.62, gy + r * 0.62);
        ctx.quadraticCurveTo(gx + r * 0.36, gy + r * 0.36, gx + r * 0.16, gy + r * 0.62);
        ctx.quadraticCurveTo(gx, gy + r * 0.36, gx - r * 0.16, gy + r * 0.62);
        ctx.quadraticCurveTo(gx - r * 0.36, gy + r * 0.36, gx - r * 0.62, gy + r * 0.62);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#181024';
        ctx.beginPath(); ctx.arc(gx - r * 0.22, gy - r * 0.2, r * 0.11, 0, Math.PI * 2); ctx.arc(gx + r * 0.22, gy - r * 0.2, r * 0.11, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(gx, gy + r * 0.05, r * 0.12, r * 0.16, 0, 0, Math.PI * 2); ctx.fill();
        // Candy corn bottom-right
        const cx = side + iw - base * 0.042, cr = base * 0.036;
        ctx.fillStyle = '#FFCE2E';
        ctx.beginPath(); ctx.moveTo(cx, by - cr); ctx.lineTo(cx + cr * 0.72, by + cr * 0.65); ctx.lineTo(cx - cr * 0.72, by + cr * 0.65); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FF7614';
        ctx.beginPath(); ctx.moveTo(cx, by - cr); ctx.lineTo(cx + cr * 0.48, by + cr * 0.12); ctx.lineTo(cx - cr * 0.48, by + cr * 0.12); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFFDF7';
        ctx.beginPath(); ctx.moveTo(cx, by - cr); ctx.lineTo(cx + cr * 0.22, by - cr * 0.45); ctx.lineTo(cx - cr * 0.22, by - cr * 0.45); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFE57A';
      ctx.font = `900 ${Math.round(base * 0.03 * fS)}px ${sans}`;
      ctx.fillText(customTxt || 'TRICK OR TREAT · 捣蛋幽灵派对', canvas.width / 2, by - botH * 0.14, iw * 0.74);
      ctx.fillStyle = '#C4AEE0';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.76);
      return true;
    }

    if (frameId === 'hl_witch') {
      const side = Math.round(base * (0.07 + pR * 0.34));
      const topH = Math.round(base * 0.12);
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#1B1033'); g.addColorStop(1, '#291547');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      if (showDecor) {
        // Pointed witch hat centered at top + alchemy stars
        const wx = canvas.width / 2, wy = topH * 0.62, s = base * 0.042;
        ctx.save();
        ctx.fillStyle = '#120A22'; ctx.strokeStyle = '#E8BE5A'; ctx.lineWidth = Math.max(1.5, s * 0.06);
        ctx.beginPath(); ctx.ellipse(wx, wy + s * 0.15, s * 1.15, s * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wx - s * 0.56, wy + s * 0.12); ctx.lineTo(wx - s * 0.06, wy - s * 0.95); ctx.lineTo(wx + s * 0.42, wy - s * 0.72); ctx.lineTo(wx + s * 0.56, wy + s * 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#E8BE5A'; ctx.fillRect(wx - s * 0.48, wy - s * 0.06, s * 0.96, s * 0.16);
        drawStar(ctx, wx - s * 2.4, wy - s * 0.18, s * 0.42, '#F7D774');
        drawStar(ctx, wx + s * 2.4, wy - s * 0.18, s * 0.42, '#F7D774');
        drawStar(ctx, side + base * 0.02, topH * 0.55, s * 0.26, '#C49BFF');
        drawStar(ctx, side + iw - base * 0.02, topH * 0.55, s * 0.26, '#C49BFF');
        ctx.restore();
      }
      ctx.strokeStyle = '#E8BE5A'; ctx.lineWidth = Math.max(1.6, base * 0.0028);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F7DA84';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '女巫秘境 · 午夜魔法星月夜', canvas.width / 2, by - botH * 0.14, iw * 0.9);
      ctx.fillStyle = '#B8A2D6';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.9);
      return true;
    }

    // ==================== 12. 冬日圣诞 CHRISTMAS (6款浓郁圣诞元素神作!) ====================
    if (frameId === 'xmas_pine') {
      const side = Math.round(base * (0.074 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#103524'); g.addColorStop(1, '#194A32');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Gold double gallery line + lush corner holly leaves & red berries + snowflakes
      ctx.strokeStyle = '#E8C066'; ctx.lineWidth = Math.max(2, base * 0.0034);
      ctx.strokeRect(side - 4, side - 4, iw + 8, ih + 8);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      if (showDecor) {
        drawHolly(ctx, side * 0.85, side * 0.85, base * 0.044, -0.4);
        drawHolly(ctx, canvas.width - side * 0.85, side * 0.85, base * 0.044, 0.4);
        drawHolly(ctx, side + iw - base * 0.048, side + ih + botH * 0.52, base * 0.046, 0.15);
        drawSnowflake(ctx, side * 0.48, side + ih * 0.45, base * 0.02, 'rgba(255,250,240,0.45)');
        drawSnowflake(ctx, canvas.width - side * 0.48, side + ih * 0.55, base * 0.02, 'rgba(255,250,240,0.45)');
      }
      const by = side + ih + botH * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCE6A4';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || 'MERRY CHRISTMAS · 冬青红果松环', side, by - botH * 0.14, iw * 0.76);
      ctx.fillStyle = '#9EC4B0';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.78);
      return true;
    }

    if (frameId === 'xmas_velvet') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const topH = Math.round(base * 0.14);
      const botH = Math.round(base * 0.21);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#8C1520'); g.addColorStop(1, '#5E0C14');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Luxurious gold-satin gift wrap ribbon & sculpted bow on top
      const rw = Math.round(base * 0.022);
      ctx.fillStyle = '#E8BE5E';
      ctx.fillRect(0, topH * 0.48 - rw / 2, canvas.width, rw);
      ctx.fillRect(canvas.width / 2 - rw / 2, 0, rw, topH);
      if (showDecor) {
        const bx = canvas.width / 2, by = topH * 0.48, s = base * 0.072;
        ctx.save(); ctx.fillStyle = '#F7D67C'; ctx.strokeStyle = '#9C6D18'; ctx.lineWidth = Math.max(1.6, s * 0.045);
        // Sculpted ribbon tails
        for (const d of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(bx, by + s * 0.06);
          ctx.lineTo(bx + d * s * 0.85, by + s * 0.55);
          ctx.lineTo(bx + d * s * 0.58, by + s * 0.62);
          ctx.lineTo(bx, by + s * 0.22);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        // Full puffed gift bow loops
        for (const d of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(bx, by);
          ctx.bezierCurveTo(bx + d * s * 0.95, by - s * 0.62, bx + d * s * 1.28, by + s * 0.45, bx, by + s * 0.12);
          ctx.fill(); ctx.stroke();
        }
        ctx.fillStyle = '#D9A63A'; ctx.beginPath(); ctx.arc(bx, by + s * 0.04, s * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = '#F5D37E'; ctx.lineWidth = Math.max(2.2, base * 0.0038);
      ctx.strokeRect(side - 3, topH - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCE6A4';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '圣诞丝绒礼盒 · SEASON’S GREETINGS', canvas.width / 2, by - botH * 0.14, iw * 0.88);
      ctx.fillStyle = 'rgba(255,228,196,0.75)';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, canvas.width / 2, by + botH * 0.2, iw * 0.88);
      return true;
    }

    if (frameId === 'xmas_stamp') {
      const side = Math.round(base * (0.075 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      ctx.fillStyle = '#182436'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Perforated winter postage stamp edge
      const m = Math.round(base * 0.02);
      ctx.fillStyle = '#FBF7EE'; ctx.fillRect(m, m, canvas.width - m * 2, canvas.height - m * 2);
      const pr = Math.max(5, Math.round(base * 0.011)), step = pr * 2.7;
      ctx.fillStyle = '#182436';
      for (let x = m + step / 2; x < canvas.width - m; x += step) {
        ctx.beginPath(); ctx.arc(x, m, pr, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x, canvas.height - m, pr, 0, Math.PI * 2); ctx.fill();
      }
      for (let y = m + step / 2; y < canvas.height - m; y += step) {
        ctx.beginPath(); ctx.arc(m, y, pr, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(canvas.width - m, y, pr, 0, Math.PI * 2); ctx.fill();
      }

      ctx.strokeStyle = '#B82828'; ctx.lineWidth = Math.max(1.6, base * 0.0026);
      ctx.strokeRect(side - 3, side - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.5;
      if (showDecor) {
        // Circular North Pole DEC 25 postmark + snowflake bottom-right
        const px = side + iw - base * 0.055, pr2 = base * 0.044;
        ctx.save(); ctx.strokeStyle = '#B82828'; ctx.lineWidth = Math.max(1.5, pr2 * 0.06);
        ctx.beginPath(); ctx.arc(px, by, pr2, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(px, by, pr2 * 0.78, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#B82828'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `800 ${Math.round(pr2 * 0.34)}px ${mono}`;
        ctx.fillText('DEC 25', px, by - pr2 * 0.16);
        ctx.font = `700 ${Math.round(pr2 * 0.25)}px ${mono}`;
        ctx.fillText('NORTH POLE', px, by + pr2 * 0.24);
        drawSnowflake(ctx, side + base * 0.025, by - botH * 0.14, base * 0.022, '#2B5B84');
        ctx.restore();
      }
      const tx = side + (showDecor ? base * 0.062 : 0);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#A61E22';
      ctx.font = `700 ${Math.round(base * 0.029 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '圣诞北极邮票 · XMAS AIRMAIL', tx, by - botH * 0.14, iw * 0.72);
      ctx.fillStyle = '#5B6778';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.76);
      return true;
    }

    if (frameId === 'xmas_tree') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const topH = Math.round(base * 0.11);
      const botH = Math.round(base * 0.23);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#0B162C'); g.addColorStop(1, '#12253E');
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Hanging Christmas baubles across top + falling snow
      if (showDecor) {
        const bCols = ['#D9262C', '#F2C14E', '#288A52', '#D9262C'];
        const bXs = [side + iw * 0.12, side + iw * 0.24, side + iw * 0.76, side + iw * 0.88];
        bXs.forEach((bx, i) => {
          const drop = topH * (i % 2 === 0 ? 0.56 : 0.42), br = base * 0.02;
          ctx.strokeStyle = '#F2C96B'; ctx.lineWidth = Math.max(1.2, base * 0.002);
          ctx.beginPath(); ctx.moveTo(bx, 0); ctx.lineTo(bx, drop - br); ctx.stroke();
          ctx.fillStyle = bCols[i]; ctx.beginPath(); ctx.arc(bx, drop, br, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.arc(bx - br * 0.3, drop - br * 0.3, br * 0.24, 0, Math.PI * 2); ctx.fill();
        });
        drawSnowflake(ctx, side * 0.5, topH + ih * 0.3, base * 0.02, 'rgba(255,255,255,0.45)');
        drawSnowflake(ctx, canvas.width - side * 0.5, topH + ih * 0.6, base * 0.022, 'rgba(255,255,255,0.45)');
      }

      ctx.strokeStyle = '#F2C96B'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      if (showDecor) {
        // Decorated Christmas Tree with golden top star bottom-left
        const tx = side + base * 0.045, ty = by + base * 0.005, s = base * 0.048;
        ctx.save();
        ctx.fillStyle = '#6E4526'; ctx.fillRect(tx - s * 0.12, ty + s * 0.45, s * 0.24, s * 0.32);
        ctx.fillStyle = '#1E7A46';
        for (const [yy, ww] of [[-0.65, 0.42], [-0.25, 0.62], [0.15, 0.8]]) {
          ctx.beginPath(); ctx.moveTo(tx, ty + s * (yy - 0.28)); ctx.lineTo(tx + s * ww, ty + s * (yy + 0.32)); ctx.lineTo(tx - s * ww, ty + s * (yy + 0.32)); ctx.closePath(); ctx.fill();
        }
        drawStar(ctx, tx, ty - s * 0.96, s * 0.24, '#FFE169', 5);
        // Ornaments on tree
        for (const [ox, oy, oc] of [[-0.18, -0.1, '#E83338'], [0.22, 0.08, '#F7D25E'], [-0.26, 0.32, '#F7D25E'], [0.16, 0.34, '#E83338']]) {
          ctx.fillStyle = oc; ctx.beginPath(); ctx.arc(tx + s * ox, ty + s * oy, s * 0.09, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      const lx = side + (showDecor ? base * 0.115 : 0);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFF0C2';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '挂满彩球的圣诞树 · SILENT NIGHT', lx, by - botH * 0.14, iw * 0.78);
      ctx.fillStyle = '#9BB2CC';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, lx, by + botH * 0.2, iw * 0.8);
      return true;
    }

    if (frameId === 'xmas_candycane') {
      const side = Math.round(base * (0.075 + pR * 0.34));
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + side + botH;
      // Classic red-and-white diagonal candy cane striped border
      ctx.fillStyle = '#FFFDF9'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      const sw = Math.max(16, Math.round(base * 0.036));
      ctx.fillStyle = '#D62828';
      for (let x = -canvas.height; x < canvas.width + canvas.height; x += sw * 2) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + sw, 0); ctx.lineTo(x + sw - canvas.height * 0.55, canvas.height); ctx.lineTo(x - canvas.height * 0.55, canvas.height); ctx.closePath(); ctx.fill();
      }
      // Warm cream card interior
      ctx.fillStyle = '#FDF6E9';
      rrect(ctx, side * 0.48, side * 0.48, canvas.width - side * 0.96, canvas.height - side * 0.96, 12);
      ctx.fill();
      ctx.strokeStyle = '#1E6B42'; ctx.lineWidth = Math.max(2, base * 0.0034);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const by = side + ih + botH * 0.5;
      if (showDecor) {
        // Cute Gingerbread Man icon bottom-left
        const gx = side + base * 0.044, gy = by, s = base * 0.04;
        ctx.save(); ctx.fillStyle = '#A66332'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = Math.max(1.2, s * 0.06);
        ctx.beginPath(); ctx.arc(gx, gy - s * 0.52, s * 0.34, 0, Math.PI * 2); ctx.fill();
        rrect(ctx, gx - s * 0.65, gy - s * 0.16, s * 1.3, s * 0.28, s * 0.14); ctx.fill();
        rrect(ctx, gx - s * 0.28, gy - s * 0.18, s * 0.56, s * 0.72, s * 0.18); ctx.fill();
        rrect(ctx, gx - s * 0.36, gy + s * 0.34, s * 0.24, s * 0.45, s * 0.12); ctx.fill();
        rrect(ctx, gx + s * 0.12, gy + s * 0.34, s * 0.24, s * 0.45, s * 0.12); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(gx - s * 0.12, gy - s * 0.56, s * 0.06, 0, Math.PI * 2); ctx.arc(gx + s * 0.12, gy - s * 0.56, s * 0.06, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#D62828';
        ctx.beginPath(); ctx.arc(gx, gy + s * 0.06, s * 0.075, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1E6B42';
        ctx.beginPath(); ctx.arc(gx, gy + s * 0.26, s * 0.075, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      const tx = side + (showDecor ? base * 0.105 : 0);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#B82020';
      ctx.font = `800 ${Math.round(base * 0.029 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '拐杖糖与姜饼屋 · SWEET XMAS', tx, by - botH * 0.14, iw * 0.78);
      ctx.fillStyle = '#755B48';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, tx, by + botH * 0.2, iw * 0.78);
      return true;
    }

    if (frameId === 'xmas_stocking') {
      const side = Math.round(base * (0.072 + pR * 0.34));
      const topH = Math.round(base * 0.11);
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#331A16'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Cozy Nordic knitted zigzag band across top
      ctx.fillStyle = '#9C1E22'; ctx.fillRect(0, 0, canvas.width, topH * 0.62);
      ctx.strokeStyle = '#FCEBD2'; ctx.lineWidth = Math.max(2, base * 0.0036);
      ctx.beginPath();
      const zw = Math.max(18, Math.round(base * 0.036));
      for (let x = 0; x <= canvas.width + zw; x += zw) {
        ctx.lineTo(x, (Math.floor(x / zw) % 2 === 0) ? topH * 0.22 : topH * 0.46);
      }
      ctx.stroke();

      ctx.strokeStyle = '#E8BE66'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(side - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);

      const by = topH + ih + botH * 0.52;
      if (showDecor) {
        // Hanging red-and-white Christmas stocking (圣诞袜) bottom-right
        const sx = side + iw - base * 0.048, sy = by, s = base * 0.042;
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(0.14);
        ctx.fillStyle = '#D42428';
        rrect(ctx, -s * 0.32, -s * 0.65, s * 0.64, s * 1.15, s * 0.16); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-s * 0.24, s * 0.42, s * 0.56, s * 0.34, -0.1, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFDF5';
        rrect(ctx, -s * 0.42, -s * 0.78, s * 0.84, s * 0.3, s * 0.12); ctx.fill();
        ctx.fillStyle = '#F2C95E'; ctx.beginPath(); ctx.arc(s * 0.1, s * 0.44, s * 0.16, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        drawStar(ctx, side + iw - base * 0.12, by - base * 0.025, base * 0.018, '#FCE084');
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FCE8C5';
      ctx.font = `700 ${Math.round(base * 0.03 * fS)}px ${serif}`;
      ctx.fillText(customTxt || '暖炉圣诞袜 · 平安夜的愿望清单', side, by - botH * 0.14, iw * 0.74);
      ctx.fillStyle = '#C2A38C';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText(exifLine, side, by + botH * 0.2, iw * 0.76);
      return true;
    }

    return false;
  }

  root.FrameEXIFHolidaysExtra = { render: renderHolidayExtraFrame };
})(typeof window !== 'undefined' ? window : globalThis);
