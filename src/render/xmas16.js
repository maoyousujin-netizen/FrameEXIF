(function (root) {
  const XMAS_PALETTES = {
    classic:  { name: '原典松红金', pine: '#143026', red: '#9E2326', gold: '#D4AF5A', snow: '#F7F5EF', y: '#F6C915', g: '#4F8F37', ink: '#171A18', mut: '#6E746F' },
    nordic:   { name: '北欧冷松',   pine: '#1A2D34', red: '#A8423F', gold: '#C5B89E', snow: '#F1F4F5', y: '#EAD16E', g: '#5B8A68', ink: '#172024', mut: '#6C7A80' },
    crimson:  { name: '绯红绒金',   pine: '#4A1216', red: '#8F1D21', gold: '#E2BE68', snow: '#FAF5EC', y: '#F5C431', g: '#3D7242', ink: '#241214', mut: '#876B6D' },
    midnight: { name: '暗夜雪光',   pine: '#0D131D', red: '#B83336', gold: '#DFC070', snow: '#12151C', y: '#EAB938', g: '#639C52', ink: '#F1EFEA', mut: '#8D95A2' }
  };

  const XMAS_FRAMES = [
    // 常规圣诞典藏 (8)
    { id: 'xmas_pine', group: 'xmas', cat: 'xmas_classic', name: '《冬夜松针 · 暗绿底栏》', desc: '深松绿底栏 · 烫金细线与克制雪星', wide: false },
    { id: 'xmas_velvet', group: 'xmas', cat: 'xmas_classic', name: '《绯红丝绒 · 烫金画廊》', desc: '古典酒红丝绒四边 · 博物馆金框展陈', wide: false },
    { id: 'xmas_snow', group: 'xmas', cat: 'xmas_classic', name: '《初雪相纸 · 霜白留白》', desc: '冷霜白棉质相纸 · 细雪点阵与极简注记', wide: false },
    { id: 'xmas_stamp', group: 'xmas', cat: 'xmas_classic', name: '《圣诞邮票 · 齿孔明信片》', desc: '复古邮票齿孔边 · 极简冬日邮戳', wide: false },
    { id: 'xmas_film', group: 'xmas', cat: 'xmas_classic', name: '《平安夜 · 135 胶片卷》', desc: '暗底 135 齿孔 · DEC 25 琥珀片边编号', wide: false },
    { id: 'xmas_wine', group: 'xmas', cat: 'xmas_classic', name: '《热红酒 · 冬日色卡》', desc: '松绿/酒红/肉桂/暖金冬日色块谱', wide: false },
    { id: 'xmas_polaroid', group: 'xmas', cat: 'xmas_classic', name: '《冬日拍立得 · 暖金手写》', desc: '奶油相纸比例 · 烫金衬线节日落款', wide: false },
    { id: 'xmas_cinema', group: 'xmas', cat: 'xmas_classic', name: '《平安夜 · 2.39:1 宽银幕》', desc: '深夜蓝黑电影遮幅 · 极细星芒居中字幕', wide: true },

    // 奶蛙圣诞艺术 (8)
    { id: 'nx_placard', group: 'xmas', cat: 'xmas_naiwa', name: '《错愕圣诞 · 美术馆展签》', desc: '红帽裁切明黄方画 · 圣诞限定策展卡', wide: false },
    { id: 'nx_swiss', group: 'xmas', cat: 'xmas_naiwa', name: '《圣诞四色 · 瑞士网格》', desc: '奶黄/松绿/绯红/烫金理性网格排印', wide: false },
    { id: 'nx_construct', group: 'xmas', cat: 'xmas_naiwa', name: '《茫然平安夜 · 构成主义》', desc: '红松斜角构成结构 · 先锋节日几何眼', wide: false },
    { id: 'nx_tree', group: 'xmas', cat: 'xmas_naiwa', name: '《几何蛙树 · 极简构成》', desc: '三层极简三角松树 · 顶置明黄抽象圆眸', wide: false },
    { id: 'nx_monoline', group: 'xmas', cat: 'xmas_naiwa', name: '《红帽单线 · 一笔抽象》', desc: '一笔流动线条 + 极简绯红三角尖帽', wide: false },
    { id: 'nx_rothko', group: 'xmas', cat: 'xmas_naiwa', name: '《雪夜凝视 · 罗斯科色域》', desc: '暗松与绯红叠层色带 · 暖黄凝视微条', wide: false },
    { id: 'nx_seal', group: 'xmas', cat: 'xmas_naiwa', name: '《岁寒奶印 · 宣纸朱砂》', desc: '冬日素宣留白 · 岁寒朱砂奶蛙方印', wide: false },
    { id: 'nx_bauhaus', group: 'xmas', cat: 'xmas_naiwa', name: '《包豪斯圣诞奶谱 · 宽幅》', desc: '宽幅节日几何乐谱 · 暖金星芒标尺', wide: true }
  ];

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

  function drawGrain(ctx, w, h, isDark) {
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(20,24,22,0.025)';
    let seed = 2026;
    const step = Math.max(12, Math.round(Math.min(w, h) / 46));
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        seed = (seed * 16807) % 2147483647;
        if ((seed & 3) === 0) ctx.fillRect(x + (seed % step), y + ((seed >> 4) % step), 1.5, 1.5);
      }
    }
    ctx.restore();
  }

  function drawStar(ctx, cx, cy, r, col) {
    if (drawStar._off) return;
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(1, r * 0.16);
    ctx.beginPath();
    ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r);
    const d = r * 0.55;
    ctx.moveTo(cx - d, cy - d); ctx.lineTo(cx + d, cy + d);
    ctx.moveTo(cx + d, cy - d); ctx.lineTo(cx - d, cy + d);
    ctx.stroke();
    ctx.restore();
  }

  function renderXmasFrame(canvas, img, frameId, opts) {
    const { meta, show, pad = 10, fontScale = 100, radius = 0, palette = 'classic', grain = true, showDecor = true, holidayText = '' } = opts;
    drawStar._off = showDecor === false;
    const pal = XMAS_PALETTES[palette] || XMAS_PALETTES.classic;
    const isDarkSnow = pal.snow.toLowerCase().startsWith('#1') || pal.snow.toLowerCase().startsWith('#0');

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
    const fest = (holidayText || meta.title || '').trim();
    const dateSig = show.date ? [fest, meta.date, meta.signature].filter(Boolean).join('  ·  ') : fest;
    const sans = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
    const mono = '"SF Mono", ui-monospace, Menlo, Consolas, monospace';

    // 1. 冬夜松针 · 暗绿底栏
    if (frameId === 'xmas_pine') {
      const side = Math.round(base * (0.04 + pR * 0.35));
      const bot = Math.round(base * (0.16 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.pine; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, true);

      ctx.strokeStyle = pal.gold; ctx.lineWidth = Math.max(1, base * 0.002);
      ctx.strokeRect(side - 3, side - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.5;
      drawStar(ctx, side + base * 0.018, cy, base * 0.018, pal.gold);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5F2EA';
      ctx.font = `600 ${Math.round(base * 0.025 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'NOËL · WINTER NIGHT', side + base * 0.052, cy - bot * 0.11, iw * 0.52);
      ctx.fillStyle = 'rgba(245,242,234,0.68)';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), side + base * 0.052, cy + bot * 0.16, iw * 0.52);

      ctx.textAlign = 'right';
      ctx.fillStyle = pal.gold;
      ctx.font = `500 ${Math.round(base * 0.019 * fS)}px ${mono}`;
      ctx.fillText(paramStr || 'DEC 25', side + iw, cy, iw * 0.38);
      return true;
    }

    // 2. 绯红丝绒 · 烫金画廊
    if (frameId === 'xmas_velvet') {
      const side = Math.round(base * (0.075 + pR * 0.45));
      const bot = Math.round(base * (0.19 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.red; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, true);

      // Double gold museum rule
      ctx.strokeStyle = pal.gold; ctx.lineWidth = Math.max(1.2, base * 0.0025);
      ctx.strokeRect(side - 7, side - 7, iw + 14, ih + 14);
      ctx.globalAlpha = 0.45;
      ctx.strokeRect(side - 13, side - 13, iw + 26, ih + 26);
      ctx.globalAlpha = 1;
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.52;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.gold;
      ctx.font = `600 ${Math.round(base * 0.024 * fS)}px Georgia, serif`;
      ctx.fillText(([camStr, filmStr].filter(Boolean).join('  ·  ') || 'JOYEUX NOËL').toUpperCase(), canvas.width / 2, cy - bot * 0.11, iw * 0.9);
      ctx.fillStyle = 'rgba(250,245,236,0.75)';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.16, iw * 0.9);
      return true;
    }

    // 3. 初雪相纸 · 霜白留白
    if (frameId === 'xmas_snow') {
      const side = Math.round(base * (0.075 + pR * 0.45));
      const bot = Math.round(base * (0.18 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.snow; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, isDarkSnow);

      // Delicate minimal snow dots in border margins
      ctx.fillStyle = isDarkSnow ? 'rgba(255,255,255,0.22)' : 'rgba(130,152,170,0.32)';
      [[0.12, 0.05], [0.88, 0.06], [0.06, 0.45], [0.94, 0.52], [0.22, 0.92], [0.78, 0.93]].forEach(([rx, ry], idx) => {
        ctx.beginPath(); ctx.arc(canvas.width * rx, canvas.height * ry, base * (0.005 + (idx % 3) * 0.002), 0, Math.PI * 2); ctx.fill();
      });
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `600 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'FIRST SNOW', canvas.width / 2, cy - bot * 0.11, iw * 0.9);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.16, iw * 0.9);
      return true;
    }

    // 4. 圣诞邮票 · 齿孔明信片
    if (frameId === 'xmas_stamp') {
      const side = Math.round(base * (0.085 + pR * 0.4));
      const bot = Math.round(base * (0.20 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.pine; ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Inner postcard stamp sheet with perforated edges
      const m = Math.round(base * 0.028);
      ctx.fillStyle = isDarkSnow ? '#1A1E24' : '#FAF6ED';
      ctx.fillRect(m, m, canvas.width - m * 2, canvas.height - m * 2);
      const holeR = Math.round(base * 0.011), step = holeR * 3.1;
      ctx.fillStyle = pal.pine;
      for (let x = m + step * 0.6; x < canvas.width - m - holeR; x += step) {
        ctx.beginPath(); ctx.arc(x, m, holeR, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x, canvas.height - m, holeR, 0, Math.PI * 2); ctx.fill();
      }
      for (let y = m + step * 0.6; y < canvas.height - m - holeR; y += step) {
        ctx.beginPath(); ctx.arc(m, y, holeR, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(canvas.width - m, y, holeR, 0, Math.PI * 2); ctx.fill();
      }
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Minimal circular winter postmark on right
      const cy = side + ih + bot * 0.48;
      const pmR = Math.round(bot * 0.23), pmX = side + iw - pmR * 1.1;
      ctx.strokeStyle = pal.red; ctx.lineWidth = Math.max(1.2, base * 0.0022);
      ctx.beginPath(); ctx.arc(pmX, cy, pmR, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = pal.red;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(pmR * 0.46)}px ${mono}`;
      ctx.fillText('DEC 25', pmX, cy);

      ctx.textAlign = 'left';
      ctx.fillStyle = pal.ink;
      ctx.font = `600 ${Math.round(base * 0.023 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'WINTER POST', side, cy - bot * 0.11, iw * 0.68);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.15, iw * 0.68);
      return true;
    }

    // 5. 平安夜 · 135 胶片卷
    if (frameId === 'xmas_film') {
      const stripH = Math.round(base * (0.125 + pR * 0.16));
      const side = Math.round(base * 0.032);
      canvas.width = iw + side * 2; canvas.height = ih + stripH * 2;
      ctx.fillStyle = '#0E1311'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, side, stripH, iw, ih);

      const holeW = Math.round(base * 0.032), holeH = Math.round(stripH * 0.36), gap = Math.round(holeW * 1.9);
      ctx.fillStyle = '#1E2723';
      for (let x = side; x < canvas.width - side; x += gap) {
        rrect(ctx, x, Math.round(stripH * 0.18), holeW, holeH, 3); ctx.fill();
        rrect(ctx, x, canvas.height - stripH + Math.round(stripH * 0.46), holeW, holeH, 3); ctx.fill();
      }
      ctx.fillStyle = pal.gold;
      ctx.font = `600 ${Math.round(stripH * 0.19 * fS)}px ${mono}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(`✦ 25A   ${(filmStr || '').toUpperCase()}`, side, stripH * 0.78);
      ctx.textAlign = 'right';
      ctx.fillText(`${camStr || 'WINTER 35MM'}   DEC 25 ▶`, canvas.width - side, stripH * 0.78);
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(212,175,90,0.72)';
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('   ·   ') || 'SILENT NIGHT · SAFETY FILM', canvas.width / 2, canvas.height - stripH * 0.76, iw * 0.92);
      return true;
    }

    // 6. 热红酒 · 冬日色卡
    if (frameId === 'xmas_wine') {
      const side = Math.round(base * (0.06 + pR * 0.4));
      const bot = Math.round(base * (0.20 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.snow; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, isDarkSnow);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const swatches = [pal.pine, pal.red, '#8C4A27', pal.gold, '#D8CFC0'];
      const swY = side + ih + Math.round(bot * 0.28);
      const swS = Math.round(base * 0.036), swG = Math.round(swS * 0.55);
      let sx = (canvas.width - (swatches.length * swS + (swatches.length - 1) * swG)) / 2;
      swatches.forEach(c => {
        ctx.fillStyle = c; rrect(ctx, sx, swY - swS / 2, swS, swS, swS * 0.22); ctx.fill();
        sx += swS + swG;
      });
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `600 ${Math.round(base * 0.021 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr, paramStr].filter(Boolean).join('   ·   ') || 'MULLED WINE PALETTE', canvas.width / 2, side + ih + bot * 0.70, iw * 0.92);
      return true;
    }

    // 7. 冬日拍立得 · 暖金手写
    if (frameId === 'xmas_polaroid') {
      const side = Math.round(base * (0.055 + pR * 0.35));
      const bot = Math.round(base * (0.24 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#FAF7F0'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, false);
      ctx.strokeStyle = 'rgba(212,175,90,0.45)'; ctx.lineWidth = Math.max(1, base * 0.0022);
      ctx.strokeRect(side - 2, side - 2, iw + 4, ih + 4);
      ctx.drawImage(img, side, side, iw, ih);

      const cy = side + ih + bot * 0.5;
      drawStar(ctx, canvas.width / 2, side + ih + bot * 0.2, base * 0.015, pal.gold);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#241F1B';
      ctx.font = `italic 600 ${Math.round(base * 0.03 * fS)}px Georgia, "Kaiti SC", serif`;
      ctx.fillText(meta.signature || 'Merry & Bright', canvas.width / 2, cy + bot * 0.02, iw * 0.9);
      ctx.fillStyle = '#827B70';
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([camStr, filmStr, paramStr].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.25, iw * 0.92);
      return true;
    }

    // 8. 平安夜 · 2.39:1 宽银幕
    if (frameId === 'xmas_cinema') {
      const barH = Math.round(base * (0.16 + pR * 0.2));
      canvas.width = iw; canvas.height = ih + barH * 2;
      ctx.fillStyle = '#090D12'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, barH, iw, ih);

      drawStar(ctx, iw / 2, ih + barH + barH * 0.24, base * 0.016, pal.gold);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(248,245,238,0.88)';
      ctx.font = `500 ${Math.round(base * 0.023 * fS)}px ${mono}`;
      ctx.fillText([camStr, lensStr, filmStr, paramStr].filter(Boolean).join('   |   ') || 'SILENT NIGHT  ·  2.39:1', iw / 2, ih + barH * 1.62, iw * 0.92);
      return true;
    }

    // 9. 错愕圣诞 · 美术馆展签 (Naiwa Xmas)
    if (frameId === 'nx_placard') {
      const side = Math.round(base * (0.075 + pR * 0.45));
      const bot = Math.round(base * (0.25 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.snow; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, isDarkSnow);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const sq = Math.round(bot * 0.42);
      const sx = side, sy = side + ih + Math.round((bot - sq) * 0.5);
      // Square Naiwa with top crimson Santa-hat band
      ctx.save();
      ctx.beginPath(); ctx.rect(sx, sy, sq, sq); ctx.clip();
      ctx.fillStyle = pal.y; ctx.fillRect(sx, sy, sq, sq);
      ctx.fillStyle = pal.red; ctx.fillRect(sx, sy, sq, sq * 0.24);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(sx, sy + sq * 0.22, sq, sq * 0.07);
      ctx.fillStyle = pal.g;
      ctx.beginPath(); ctx.ellipse(sx + sq * 0.04, sy + sq * 0.58, sq * 0.17, sq * 0.24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(sx + sq * 0.96, sy + sq * 0.58, sq * 0.17, sq * 0.24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#141416';
      ctx.beginPath(); ctx.ellipse(sx + sq * 0.01, sy + sq * 0.58, sq * 0.10, sq * 0.17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(sx + sq * 0.99, sy + sq * 0.58, sq * 0.10, sq * 0.17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.red; ctx.beginPath(); ctx.ellipse(sx + sq * 0.5, sy + sq * 1.02, sq * 0.16, sq * 0.09, 0, Math.PI, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.strokeRect(sx, sy, sq, sq);

      const px = sx + sq + Math.round(base * 0.035);
      const pw = Math.max(base * 0.35, iw - sq - Math.round(base * 0.035));
      ctx.fillStyle = isDarkSnow ? 'rgba(255,255,255,0.05)' : '#FFFFFF';
      ctx.strokeStyle = isDarkSnow ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(px, sy, pw, sq); ctx.strokeRect(px, sy, pw, sq);

      const pIn = Math.round(sq * 0.16);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.red;
      ctx.font = `600 ${Math.round(base * 0.015 * fS)}px ${mono}`;
      ctx.fillText('NAIWAA · NOËL EDITION', px + pIn, sy + sq * 0.24, pw - pIn * 2);
      ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  '), px + pIn, sy + sq * 0.53, pw - pIn * 2);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), px + pIn, sy + sq * 0.80, pw - pIn * 2);
      return true;
    }

    // 10. 圣诞四色 · 瑞士网格
    if (frameId === 'nx_swiss') {
      const side = Math.round(base * (0.06 + pR * 0.4));
      const bot = Math.round(base * (0.19 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.snow; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, isDarkSnow);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const ruleY = side + ih + Math.round(bot * 0.22);
      ctx.strokeStyle = isDarkSnow ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.14)';
      ctx.lineWidth = Math.max(1, base * 0.002);
      ctx.beginPath(); ctx.moveTo(side, ruleY); ctx.lineTo(side + iw, ruleY); ctx.stroke();

      const dotR = Math.round(base * 0.013);
      [pal.y, pal.pine, pal.red, pal.gold].forEach((c, i) => {
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(side + dotR + i * dotR * 2.8, ruleY + bot * 0.34, dotR, 0, Math.PI * 2); ctx.fill();
      });
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText(camStr || 'SWISS NOËL 04', side, ruleY + bot * 0.62, iw * 0.48);

      ctx.textAlign = 'right';
      ctx.fillStyle = pal.ink;
      ctx.font = `500 ${Math.round(base * 0.019 * fS)}px ${mono}`;
      ctx.fillText([paramStr, filmStr].filter(Boolean).join('  /  '), side + iw, ruleY + bot * 0.36, iw * 0.56);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), side + iw, ruleY + bot * 0.62, iw * 0.56);
      return true;
    }

    // 11. 茫然平安夜 · 构成主义
    if (frameId === 'nx_construct') {
      const side = Math.round(base * (0.065 + pR * 0.35));
      const bot = Math.round(base * (0.21 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkSnow ? '#14171A' : '#EFE9DA';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.beginPath(); ctx.rect(0, side + ih, canvas.width, bot); ctx.clip();
      ctx.fillStyle = pal.red;
      ctx.beginPath(); ctx.moveTo(0, side + ih); ctx.lineTo(canvas.width * 0.26, side + ih); ctx.lineTo(canvas.width * 0.12, canvas.height); ctx.lineTo(0, canvas.height); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.pine;
      ctx.beginPath(); ctx.moveTo(canvas.width * 0.22, side + ih); ctx.lineTo(canvas.width * 0.28, side + ih); ctx.lineTo(canvas.width * 0.14, canvas.height); ctx.lineTo(canvas.width * 0.08, canvas.height); ctx.closePath(); ctx.fill();
      ctx.restore();

      ctx.fillStyle = pal.pine; ctx.fillRect(side - 3, side - 3, iw + 6, ih + 6);
      ctx.drawImage(img, side, side, iw, ih);

      // Constructivist holiday eye + gold star
      const cy = side + ih + bot * 0.5, ex = side + bot * 0.34, er = bot * 0.25;
      ctx.fillStyle = pal.y; ctx.beginPath(); ctx.arc(ex, cy, er, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.g; ctx.beginPath(); ctx.arc(ex + er * 0.18, cy, er * 0.52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#141416'; ctx.beginPath(); ctx.arc(ex + er * 0.24, cy, er * 0.26, 0, Math.PI * 2); ctx.fill();
      drawStar(ctx, ex - er * 0.55, cy - er * 0.72, er * 0.32, pal.gold);

      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `800 ${Math.round(base * 0.025 * fS)}px ${sans}`;
      ctx.fillText((camStr || 'CONSTRUCT NOËL').toUpperCase(), side + iw, cy - bot * 0.14, iw * 0.66);
      ctx.fillStyle = pal.red;
      ctx.font = `700 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
      ctx.fillText([paramStr, filmStr].filter(Boolean).join('  //  '), side + iw, cy + bot * 0.09, iw * 0.66);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), side + iw, cy + bot * 0.28, iw * 0.66);
      return true;
    }

    // 12. 几何蛙树 · 极简构成
    if (frameId === 'nx_tree') {
      const side = Math.round(base * (0.07 + pR * 0.4));
      const bot = Math.round(base * (0.21 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.pine; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, true);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Minimalist 3-tier geometric pine tree topped with golden Naiwa eye orb
      const tx = side + bot * 0.3, cy = side + ih + bot * 0.54, hT = bot * 0.56;
      ctx.fillStyle = pal.g;
      for (let i = 0; i < 3; i++) {
        const y0 = cy - hT * 0.45 + i * hT * 0.24;
        const hw = hT * (0.18 + i * 0.11);
        ctx.beginPath(); ctx.moveTo(tx, y0); ctx.lineTo(tx - hw, y0 + hT * 0.3); ctx.lineTo(tx + hw, y0 + hT * 0.3); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = pal.y; ctx.beginPath(); ctx.arc(tx, cy - hT * 0.52, hT * 0.16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#141416'; ctx.beginPath(); ctx.arc(tx + hT * 0.05, cy - hT * 0.52, hT * 0.06, 0, Math.PI * 2); ctx.fill();

      const lx = tx + hT * 0.72;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6F4EE';
      ctx.font = `700 ${Math.round(base * 0.025 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'GEOMETRIC PINE', lx, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = pal.gold;
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), lx, cy + bot * 0.16, iw * 0.72);
      return true;
    }

    // 13. 红帽单线 · 一笔抽象
    if (frameId === 'nx_monoline') {
      const side = Math.round(base * (0.075 + pR * 0.45));
      const bot = Math.round(base * (0.19 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.snow; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, isDarkSnow);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.54, sx = side + base * 0.042, u = bot * 0.27;
      ctx.save();
      ctx.strokeStyle = pal.ink; ctx.lineWidth = Math.max(1.5, base * 0.003); ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx - u * 0.65, cy + u * 0.65);
      ctx.bezierCurveTo(sx - u * 0.55, cy - u * 0.85, sx + u * 0.55, cy - u * 0.85, sx + u * 0.8, cy + u * 0.6);
      ctx.stroke();
      // Minimalist geometric crimson triangle hat on top
      ctx.fillStyle = pal.red;
      ctx.beginPath(); ctx.moveTo(sx - u * 0.42, cy - u * 0.52); ctx.lineTo(sx + u * 0.05, cy - u * 1.18); ctx.lineTo(sx + u * 0.46, cy - u * 0.48); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.y; ctx.beginPath(); ctx.arc(sx + u * 0.12, cy - u * 0.14, u * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.ink; ctx.beginPath(); ctx.arc(sx + u * 0.14, cy - u * 0.14, u * 0.07, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      const tx = sx + u * 1.6;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `600 ${Math.round(base * 0.023 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'WINTER MONOLINE', tx, cy - bot * 0.11, iw * 0.72);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), tx, cy + bot * 0.15, iw * 0.72);
      return true;
    }

    // 14. 雪夜凝视 · 罗斯科色域
    if (frameId === 'nx_rothko') {
      const side = Math.round(base * (0.065 + pR * 0.4));
      const bot = Math.round(base * (0.22 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#0D1312'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = pal.pine; ctx.globalAlpha = 0.75; ctx.fillRect(side * 0.35, side * 0.4, iw + side * 1.3, ih + side * 0.7);
      ctx.fillStyle = pal.red; ctx.globalAlpha = 0.35; ctx.fillRect(side * 0.35, side + ih + bot * 0.14, iw + side * 1.3, bot * 0.72);
      ctx.globalAlpha = 1;
      if (grain) drawGrain(ctx, canvas.width, canvas.height, true);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.5;
      ctx.fillStyle = pal.y; ctx.fillRect(canvas.width / 2 - base * 0.04, cy - bot * 0.24, base * 0.08, Math.max(2, base * 0.005));
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F7F4EC';
      ctx.font = `600 ${Math.round(base * 0.024 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('   ·   ') || 'WINTER GAZE · ROTHKO', canvas.width / 2, cy + bot * 0.02, iw * 0.9);
      ctx.fillStyle = 'rgba(247,244,236,0.7)';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.24, iw * 0.9);
      return true;
    }

    // 15. 岁寒奶印 · 宣纸朱砂
    if (frameId === 'nx_seal') {
      const side = Math.round(base * (0.085 + pR * 0.45));
      const bot = Math.round(base * (0.21 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkSnow ? '#141513' : '#F4F0E6';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, isDarkSnow);

      ctx.strokeStyle = pal.gold; ctx.lineWidth = Math.max(1, base * 0.002);
      ctx.strokeRect(side - 6, side - 6, iw + 12, ih + 12);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const sealS = Math.round(bot * 0.35);
      const sx = side + iw - sealS, sy = side + ih + Math.round((bot - sealS) * 0.5);
      ctx.fillStyle = pal.red; rrect(ctx, sx, sy, sealS, sealS, Math.max(2, sealS * 0.12)); ctx.fill();
      ctx.fillStyle = '#FAF5EA';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(sealS * 0.38)}px "Songti SC", Georgia, serif`;
      ctx.fillText('岁寒', sx + sealS / 2, sy + sealS / 2 + 1);

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `600 ${Math.round(base * 0.025 * fS)}px "Songti SC", Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || '岁寒清赏', side, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.16, iw * 0.72);
      return true;
    }

    // 16. 包豪斯圣诞奶谱 · 宽幅
    if (frameId === 'nx_bauhaus') {
      const side = Math.round(base * (0.065 + pR * 0.35));
      const bot = Math.round(base * (0.21 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.pine; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawGrain(ctx, canvas.width, canvas.height, true);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const scoreY = side + ih + Math.round(bot * 0.28);
      ctx.strokeStyle = 'rgba(212,175,90,0.35)';
      ctx.lineWidth = Math.max(1, base * 0.0022);
      ctx.beginPath(); ctx.moveTo(side, scoreY); ctx.lineTo(side + iw, scoreY); ctx.stroke();

      const u = Math.round(base * 0.02);
      ctx.fillStyle = pal.y; ctx.fillRect(side, scoreY - u * 0.5, u * 2.2, u);
      ctx.fillStyle = pal.red; ctx.beginPath(); ctx.moveTo(side + u * 3.0, scoreY + u * 0.55); ctx.lineTo(side + u * 3.7, scoreY - u * 0.65); ctx.lineTo(side + u * 4.4, scoreY + u * 0.55); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.g; ctx.beginPath(); ctx.arc(side + u * 5.6, scoreY, u * 0.55, 0, Math.PI * 2); ctx.fill();
      drawStar(ctx, side + u * 7.2, scoreY, u * 0.6, pal.gold);

      const ty = side + ih + Math.round(bot * 0.68);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F7F4EC';
      ctx.font = `700 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  /  ') || 'BAUHAUS NOËL', side, ty, iw * 0.52);
      ctx.textAlign = 'right';
      ctx.fillStyle = pal.gold;
      ctx.font = `500 ${Math.round(base * 0.021 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side + iw, ty, iw * 0.46);
      return true;
    }

    return false;
  }

  root.FrameEXIFXmas16 = { frames: XMAS_FRAMES, palettes: XMAS_PALETTES, render: renderXmasFrame };
})(typeof window !== 'undefined' ? window : globalThis);