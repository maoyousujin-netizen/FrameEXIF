(function (root) {
  const NAIWA_PALETTES = {
    orig:    { name: '原典明黄', y: '#F6C915', g: '#5FA038', r: '#A8261E', k: '#141416', paper: '#F7F5EE', ink: '#18181A', mut: '#6E6D68' },
    constr:  { name: '构成红黄黑', y: '#F4BE18', g: '#4B7F32', r: '#C8221D', k: '#111113', paper: '#F1EAD8', ink: '#121214', mut: '#665E52' },
    morandi: { name: '莫兰迪美术馆', y: '#DEC372', g: '#748E68', r: '#9C594F', k: '#2A2B2E', paper: '#F2F0EA', ink: '#252629', mut: '#7B7A74' },
    noir:    { name: '暗夜黑金', y: '#EAB938', g: '#6D9E4F', r: '#C9443A', k: '#0B0B0D', paper: '#121215', ink: '#EFECE3', mut: '#8D8B84' }
  };

  const NAIWA_ART_FRAMES = [
    // 展厅 1：极简展馆 (4)
    { id: 'art_astonish', group: 'naiwa', cat: 'minimal', name: '《错愕 · 展签》', desc: '方画绿环裁切符号 · 墙面策展手写卡', wide: false },
    { id: 'art_swiss', group: 'naiwa', cat: 'minimal', name: '《四色基因 · 瑞士网格》', desc: '黄绿赭黑四原色点阵 · 理性比例分割', wide: false },
    { id: 'art_monoline', group: 'naiwa', cat: 'minimal', name: '《流动单线 · 极简廓》', desc: '一笔极细矢量弧线 · 克制展陈留白', wide: false },
    { id: 'art_rothko', group: 'naiwa', cat: 'minimal', name: '《凝视 · 罗斯科色域》', desc: '暖黄与深橄榄叠层色带 · 沉静冥想感', wide: false },

    // 展厅 2：构成波普 (4)
    { id: 'art_construct', group: 'naiwa', cat: 'construct', name: '《茫然 · 构成主义》', desc: '斜角红黑构成钢梁 · 先锋俄派几何', wide: false },
    { id: 'art_pop_trio', group: 'naiwa', cat: 'construct', name: '《三幻神 · 波普印刷》', desc: '三联几何色块徽记 · 丝网印刷错位感', wide: false },
    { id: 'art_mondrian', group: 'naiwa', cat: 'construct', name: '《格律 · 蒙德里安》', desc: '黑线黄金分割格 · 黄红绿三点平衡', wide: false },
    { id: 'art_cyber', group: 'naiwa', cat: 'construct', name: '《赛博解构 · 坐标》', desc: '暗底技术标尺刻度 · 荧光黄绿视窗符', wide: false },

    // 展厅 3：名画东方 (4)
    { id: 'art_sunflower', group: 'naiwa', cat: 'eastern', name: '《金黄向日葵 · 厚涂》', desc: '金黄放射笔触意象 · 印象派暖调相纸', wide: false },
    { id: 'art_starry', group: 'naiwa', cat: 'eastern', name: '《星夜漩涡 · 靛黄》', desc: '深靛夜空同心弧流 · 暖黄月轮呼应', wide: false },
    { id: 'art_ink_seal', group: 'naiwa', cat: 'eastern', name: '《水墨留白 · 朱砂章》', desc: '生宣淡墨留白 · 竖排题跋与朱砂奶印', wide: false },
    { id: 'art_terracotta', group: 'naiwa', cat: 'eastern', name: '《素陶器韵 · 暗馆》', desc: '博物馆黑绒展柜 · 陶土暖赭器物铭牌', wide: false },

    // 展厅 4：宽幅典藏 (4)
    { id: 'art_bauhaus_wide', group: 'naiwa', cat: 'collector', name: '《包豪斯奶谱 · 宽幅》', desc: '横贯几何音符谱带 · 宽幅建筑感构图', wide: true },
    { id: 'art_sigma', group: 'naiwa', cat: 'collector', name: '《西格玛 · 冷峻几何》', desc: '高反差棱角切面 · 极简暗夜雕塑感', wide: false },
    { id: 'art_exhibition', group: 'naiwa', cat: 'collector', name: '《当代策展 · 编目卡》', desc: 'NO.01 馆藏编目编号 · 专业双栏排印', wide: false },
    { id: 'art_cinema_gold', group: 'naiwa', cat: 'collector', name: '《暗金宽银幕 · 奶印》', desc: '2.39:1 电影遮幅 · 极细明黄水平线', wide: true }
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

  // Deterministic subtle paper grain (fast, safe)
  function drawPaperGrain(ctx, w, h, isDark) {
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.028)' : 'rgba(20,18,14,0.025)';
    let seed = 1337;
    const step = Math.max(12, Math.round(Math.min(w, h) / 48));
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        seed = (seed * 16807) % 2147483647;
        if ((seed & 3) === 0) {
          const ox = (seed % step), oy = ((seed >> 4) % step);
          ctx.fillRect(x + ox, y + oy, 1.5, 1.5);
        }
      }
    }
    ctx.restore();
  }

  // Iconic cropped square Naiwa symbol (inspired by modern gallery placard)
  function drawAstonishSquare(ctx, x, y, s, pal) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, s, s); ctx.clip();
    ctx.fillStyle = pal.y; ctx.fillRect(x, y, s, s);
    // Left cropped olive-ring eye
    ctx.fillStyle = pal.g; ctx.beginPath(); ctx.ellipse(x + s * 0.04, y + s * 0.48, s * 0.18, s * 0.29, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.k; ctx.beginPath(); ctx.ellipse(x + s * 0.01, y + s * 0.48, s * 0.11, s * 0.21, 0, 0, Math.PI * 2); ctx.fill();
    // Right cropped olive-ring eye
    ctx.fillStyle = pal.g; ctx.beginPath(); ctx.ellipse(x + s * 0.96, y + s * 0.48, s * 0.18, s * 0.29, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.k; ctx.beginPath(); ctx.ellipse(x + s * 0.99, y + s * 0.48, s * 0.11, s * 0.21, 0, 0, Math.PI * 2); ctx.fill();
    // Bottom crimson mouth arc
    ctx.fillStyle = pal.r; ctx.beginPath(); ctx.ellipse(x + s * 0.5, y + s * 1.02, s * 0.18, s * 0.11, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = Math.max(1, s * 0.02); ctx.strokeRect(x, y, s, s);
  }

  // Abstract constructivist geometric eye emblem
  function drawConstructEye(ctx, cx, cy, r, pal) {
    ctx.save();
    ctx.fillStyle = pal.y; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.g; ctx.beginPath(); ctx.arc(cx + r * 0.18, cy - r * 0.05, r * 0.54, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.k; ctx.beginPath(); ctx.arc(cx + r * 0.24, cy - r * 0.05, r * 0.30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.k; ctx.fillRect(cx - r * 0.65, cy + r * 0.36, r * 0.85, Math.max(1.5, r * 0.14));
    ctx.restore();
  }

  function renderNaiwaArtFrame(canvas, img, frameId, opts) {
    const { meta, show, pad = 10, fontScale = 100, radius = 0, palette = 'orig', grain = true, forceDark = false } = opts;
    const basePal = NAIWA_PALETTES[palette] || NAIWA_PALETTES.orig;
    const pal = forceDark ? { ...basePal, paper: '#111215', ink: '#EFECE3', mut: '#8E8C84' } : basePal;
    const isDarkPaper = pal.paper.toLowerCase().startsWith('#0') || pal.paper.toLowerCase().startsWith('#1') || pal.paper.toLowerCase().startsWith('#2');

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
    const customTitle = (opts.customTitle || meta.title || '').trim();
    const dateSig = show.date ? [customTitle, meta.date, meta.signature].filter(Boolean).join('  ·  ') : customTitle;
    const sans = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
    const mono = '"SF Mono", ui-monospace, Menlo, Consolas, monospace';

    // 1. 错愕 · 展签
    if (frameId === 'art_astonish') {
      const side = Math.round(base * (0.075 + pR * 0.45));
      const bot = Math.round(base * (0.25 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.paper; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const sq = Math.round(bot * 0.42);
      const sx = side, sy = side + ih + Math.round((bot - sq) * 0.5);
      drawAstonishSquare(ctx, sx, sy, sq, pal);

      // Gallery wall placard box next to square
      const px = sx + sq + Math.round(base * 0.035);
      const pw = Math.max(base * 0.35, iw - sq - Math.round(base * 0.035));
      ctx.fillStyle = isDarkPaper ? 'rgba(255,255,255,0.04)' : '#FFFFFF';
      ctx.strokeStyle = isDarkPaper ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.09)';
      ctx.lineWidth = Math.max(1, base * 0.002);
      ctx.fillRect(px, sy, pw, sq); ctx.strokeRect(px, sy, pw, sq);

      const padIn = Math.round(sq * 0.16);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.mut;
      ctx.font = `600 ${Math.round(base * 0.015 * fS)}px ${mono}`;
      ctx.fillText('NAIWAA · ASTONISHMENT NO.1', px + padIn, sy + sq * 0.24, pw - padIn * 2);
      ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'EXHIBITION PRINT', px + padIn, sy + sq * 0.53, pw - padIn * 2);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), px + padIn, sy + sq * 0.80, pw - padIn * 2);
      return true;
    }

    // 2. 四色基因 · 瑞士网格
    if (frameId === 'art_swiss') {
      const side = Math.round(base * (0.06 + pR * 0.4));
      const bot = Math.round(base * (0.19 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.paper; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const ruleY = side + ih + Math.round(bot * 0.22);
      ctx.strokeStyle = isDarkPaper ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.14)';
      ctx.lineWidth = Math.max(1, base * 0.002);
      ctx.beginPath(); ctx.moveTo(side, ruleY); ctx.lineTo(side + iw, ruleY); ctx.stroke();

      // 4 genetic color dots (Yellow, Olive, Crimson, Ink)
      const dotR = Math.round(base * 0.013);
      const colors = [pal.y, pal.g, pal.r, pal.k];
      colors.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(side + dotR + i * dotR * 2.8, ruleY + bot * 0.34, dotR, 0, Math.PI * 2); ctx.fill();
      });

      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText(camStr || 'SWISS GRID 04', side, ruleY + bot * 0.62, iw * 0.48);

      ctx.textAlign = 'right';
      ctx.fillStyle = pal.ink;
      ctx.font = `500 ${Math.round(base * 0.019 * fS)}px ${mono}`;
      ctx.fillText([paramStr, filmStr].filter(Boolean).join('  /  '), side + iw, ruleY + bot * 0.36, iw * 0.56);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), side + iw, ruleY + bot * 0.62, iw * 0.56);
      return true;
    }

    // 3. 流动单线 · 极简廓
    if (frameId === 'art_monoline') {
      const side = Math.round(base * (0.075 + pR * 0.45));
      const bot = Math.round(base * (0.19 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.paper; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Single continuous calligraphic abstract arc (eyes + fluid neck curve)
      const cy = side + ih + bot * 0.52;
      const sx = side + base * 0.04;
      const u = bot * 0.28;
      ctx.save();
      ctx.strokeStyle = pal.ink; ctx.lineWidth = Math.max(1.5, base * 0.0032); ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx - u * 0.7, cy + u * 0.7);
      ctx.bezierCurveTo(sx - u * 0.6, cy - u * 0.9, sx + u * 0.6, cy - u * 0.9, sx + u * 0.85, cy + u * 0.65);
      ctx.stroke();
      // Minimal olive/yellow eye dots
      ctx.fillStyle = pal.y; ctx.beginPath(); ctx.arc(sx + u * 0.1, cy - u * 0.15, u * 0.26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.g; ctx.beginPath(); ctx.arc(sx + u * 0.1, cy - u * 0.15, u * 0.14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.ink; ctx.beginPath(); ctx.arc(sx + u * 0.12, cy - u * 0.15, u * 0.07, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      const tx = sx + u * 1.6;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `600 ${Math.round(base * 0.023 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'FLUID MONOLINE', tx, cy - bot * 0.11, iw * 0.72);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), tx, cy + bot * 0.15, iw * 0.72);
      return true;
    }

    // 4. 凝视 · 罗斯科色域
    if (frameId === 'art_rothko') {
      const side = Math.round(base * (0.065 + pR * 0.4));
      const bot = Math.round(base * (0.22 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#18181A'; ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Soft Rothko color fields behind photo & footer
      const fy1 = Math.round(side * 0.45), fh1 = Math.round(ih + side * 0.8);
      ctx.fillStyle = pal.y; ctx.globalAlpha = 0.22; ctx.fillRect(side * 0.4, fy1, iw + side * 1.2, fh1);
      ctx.fillStyle = pal.g; ctx.globalAlpha = 0.26; ctx.fillRect(side * 0.4, side + ih + bot * 0.14, iw + side * 1.2, bot * 0.72);
      ctx.globalAlpha = 1;
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Subtle golden gaze bar
      const cy = side + ih + bot * 0.5;
      ctx.fillStyle = pal.y; ctx.fillRect(canvas.width / 2 - base * 0.04, cy - bot * 0.24, base * 0.08, Math.max(2, base * 0.005));
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5F1E6';
      ctx.font = `600 ${Math.round(base * 0.024 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('   ·   ') || 'COLOR FIELD · GAZE', canvas.width / 2, cy + bot * 0.02, iw * 0.9);
      ctx.fillStyle = 'rgba(245,241,230,0.68)';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.24, iw * 0.9);
      return true;
    }

    // 5. 茫然 · 构成主义
    if (frameId === 'art_construct') {
      const side = Math.round(base * (0.065 + pR * 0.35));
      const bot = Math.round(base * (0.21 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkPaper ? '#141312' : '#EFE7D4';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Constructivist diagonal beams in footer
      ctx.save();
      ctx.beginPath(); ctx.rect(0, side + ih, canvas.width, bot); ctx.clip();
      ctx.fillStyle = pal.r;
      ctx.beginPath(); ctx.moveTo(0, side + ih); ctx.lineTo(canvas.width * 0.28, side + ih); ctx.lineTo(canvas.width * 0.14, canvas.height); ctx.lineTo(0, canvas.height); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.k;
      ctx.beginPath(); ctx.moveTo(canvas.width * 0.22, side + ih); ctx.lineTo(canvas.width * 0.255, side + ih); ctx.lineTo(canvas.width * 0.115, canvas.height); ctx.lineTo(canvas.width * 0.08, canvas.height); ctx.closePath(); ctx.fill();
      ctx.restore();

      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);
      // Heavy constructivist border line around photo
      ctx.fillStyle = pal.k; ctx.fillRect(side - 3, side - 3, iw + 6, ih + 6);
      ctx.drawImage(img, side, side, iw, ih);

      const cy = side + ih + bot * 0.5;
      drawConstructEye(ctx, side + bot * 0.32, cy, bot * 0.26, pal);

      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDarkPaper ? '#F4EFE4' : '#121214';
      ctx.font = `800 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      ctx.fillText((camStr || 'CONSTRUCTIVISM').toUpperCase(), side + iw, cy - bot * 0.14, iw * 0.68);
      ctx.fillStyle = pal.r;
      ctx.font = `700 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
      ctx.fillText([paramStr, filmStr].filter(Boolean).join('  //  '), side + iw, cy + bot * 0.09, iw * 0.68);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), side + iw, cy + bot * 0.28, iw * 0.68);
      return true;
    }

    // 6. 三幻神 · 波普印刷
    if (frameId === 'art_pop_trio') {
      const side = Math.round(base * (0.06 + pR * 0.35));
      const bot = Math.round(base * (0.21 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#111113'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // 3 abstract pop mini-cards in footer left
      const cw = Math.round(bot * 0.32), ch = Math.round(bot * 0.44);
      const by = side + ih + Math.round((bot - ch) * 0.5);
      const fills = [pal.y, '#F5B82E', '#E8D94A'];
      fills.forEach((fc, idx) => {
        const cx = side + idx * (cw + Math.round(base * 0.014));
        ctx.fillStyle = fc; ctx.fillRect(cx, by, cw, ch);
        ctx.fillStyle = idx === 0 ? pal.g : pal.k;
        ctx.beginPath(); ctx.arc(cx + cw * 0.26, by + ch * 0.34, cw * 0.14, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + cw * 0.74, by + ch * 0.34, cw * 0.14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = idx === 2 ? pal.r : pal.k;
        ctx.fillRect(cx + cw * 0.32, by + ch * 0.64, cw * 0.36, Math.max(2, ch * 0.08));
      });

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.y;
      ctx.font = `700 ${Math.round(base * 0.024 * fS)}px ${sans}`;
      ctx.fillText((camStr || 'YELLOW CREATURES').toUpperCase(), side + iw, cy - bot * 0.13, iw * 0.56);
      ctx.fillStyle = '#D4D4D8';
      ctx.font = `500 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
      ctx.fillText([paramStr, filmStr].filter(Boolean).join('  ·  '), side + iw, cy + bot * 0.09, iw * 0.56);
      ctx.fillStyle = '#71717A';
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, dateSig].filter(Boolean).join('  ·  '), side + iw, cy + bot * 0.28, iw * 0.56);
      return true;
    }

    // 7. 格律 · 蒙德里安
    if (frameId === 'art_mondrian') {
      const side = Math.round(base * (0.055 + pR * 0.35));
      const bot = Math.round(base * (0.19 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.paper; ctx.fillRect(0, 0, canvas.width, canvas.height);
      const lw = Math.max(2, Math.round(base * 0.005));

      // Mondrian grid blocks inside footer
      const fy = side + ih;
      const split1 = side + Math.round(iw * 0.18);
      const split2 = side + Math.round(iw * 0.84);
      ctx.fillStyle = pal.y; ctx.fillRect(side, fy, split1 - side, bot * 0.56);
      ctx.fillStyle = pal.g; ctx.fillRect(split2, fy, side + iw - split2, bot * 0.56);
      ctx.fillStyle = pal.r; ctx.fillRect(split2, fy + bot * 0.56, side + iw - split2, bot * 0.44 - side * 0.4);

      ctx.strokeStyle = pal.k; ctx.lineWidth = lw;
      ctx.strokeRect(side, side, iw, ih);
      ctx.strokeRect(side, fy, iw, bot - side * 0.4);
      ctx.beginPath();
      ctx.moveTo(split1, fy); ctx.lineTo(split1, canvas.height - side * 0.4);
      ctx.moveTo(split2, fy); ctx.lineTo(split2, canvas.height - side * 0.4);
      ctx.moveTo(side, fy + bot * 0.56); ctx.lineTo(side + iw, fy + bot * 0.56);
      ctx.stroke();

      ctx.drawImage(img, side, side, iw, ih);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.022 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'DE STIJL · GRID', (split1 + split2) / 2, fy + bot * 0.28, (split2 - split1) * 0.9);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([paramStr, lensStr].filter(Boolean).join('  |  '), (split1 + split2) / 2, fy + bot * 0.74, (split2 - split1) * 0.9);
      return true;
    }

    // 8. 赛博解构 · 坐标
    if (frameId === 'art_cyber') {
      const side = Math.round(base * (0.065 + pR * 0.35));
      const bot = Math.round(base * (0.18 + pR * 0.2));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#0A0B0E'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Technical ruler ticks along bottom edge
      const ty = side + ih + Math.round(bot * 0.16);
      ctx.strokeStyle = 'rgba(246,201,21,0.35)';
      ctx.lineWidth = Math.max(1, base * 0.0018);
      for (let x = side; x <= side + iw; x += Math.max(12, Math.round(iw / 40))) {
        const tall = ((x - side) % (Math.max(12, Math.round(iw / 40)) * 5)) === 0;
        ctx.beginPath(); ctx.moveTo(x, ty); ctx.lineTo(x, ty + (tall ? base * 0.018 : base * 0.009)); ctx.stroke();
      }
      // Corner HUD brackets
      ctx.strokeStyle = pal.y; ctx.lineWidth = Math.max(1.2, base * 0.0025);
      const bk = Math.round(base * 0.026);
      [[side - 6, side - 6, 1, 1], [side + iw + 6, side - 6, -1, 1], [side - 6, side + ih + 6, 1, -1], [side + iw + 6, side + ih + 6, -1, -1]].forEach(([x, y, dx, dy]) => {
        ctx.beginPath(); ctx.moveTo(x + dx * bk, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * bk); ctx.stroke();
      });

      const cy = side + ih + bot * 0.62;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.y;
      ctx.font = `700 ${Math.round(base * 0.022 * fS)}px ${mono}`;
      ctx.fillText(`[ ${(camStr || 'UNIT-01').toUpperCase()} ]`, side, cy - bot * 0.1, iw * 0.5);
      ctx.fillStyle = pal.g;
      ctx.font = `500 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([filmStr, lensStr].filter(Boolean).join(' // '), side, cy + bot * 0.16, iw * 0.56);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#E4E4E7';
      ctx.font = `500 ${Math.round(base * 0.019 * fS)}px ${mono}`;
      ctx.fillText(paramStr || '35MM F/2.8', side + iw, cy - bot * 0.08, iw * 0.42);
      ctx.fillStyle = '#71717A';
      ctx.font = `400 ${Math.round(base * 0.015 * fS)}px ${mono}`;
      ctx.fillText(dateSig || 'SYS.LOCAL.EXIF', side + iw, cy + bot * 0.16, iw * 0.42);
      return true;
    }

    // 9. 金黄向日葵 · 厚涂
    if (frameId === 'art_sunflower') {
      const side = Math.round(base * (0.07 + pR * 0.4));
      const bot = Math.round(base * (0.20 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkPaper ? '#1B1810' : '#FBF4DC';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Abstract impasto sunflower emblem (radiating golden petals + olive eyes)
      const cx = side + bot * 0.34, cy = side + ih + bot * 0.52, r = bot * 0.24;
      ctx.save();
      for (let i = 0; i < 12; i++) {
        const ang = (Math.PI * 2 * i) / 12;
        ctx.fillStyle = i % 2 === 0 ? pal.y : '#E39D1A';
        ctx.beginPath();
        ctx.ellipse(cx + Math.cos(ang) * r * 0.85, cy + Math.sin(ang) * r * 0.85, r * 0.36, r * 0.18, ang, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#F6C915'; ctx.beginPath(); ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.g;
      ctx.beginPath(); ctx.arc(cx - r * 0.24, cy - r * 0.08, r * 0.14, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + r * 0.24, cy - r * 0.08, r * 0.14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.k;
      ctx.beginPath(); ctx.arc(cx - r * 0.24, cy - r * 0.08, r * 0.07, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + r * 0.24, cy - r * 0.08, r * 0.07, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(cx - r * 0.16, cy + r * 0.22, r * 0.32, Math.max(1.5, r * 0.08));
      ctx.restore();

      const tx = cx + r * 1.6;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDarkPaper ? '#F8EED2' : '#2D2414';
      ctx.font = `italic 700 ${Math.round(base * 0.026 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'GOLDEN SUNFLOWER', tx, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = isDarkPaper ? '#A89F88' : '#7A6B4F';
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), tx, cy + bot * 0.15, iw * 0.72);
      return true;
    }

    // 10. 星夜漩涡 · 靛黄
    if (frameId === 'art_starry') {
      const side = Math.round(base * (0.065 + pR * 0.4));
      const bot = Math.round(base * (0.19 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle concentric golden star swirl arcs in footer
      ctx.save();
      ctx.strokeStyle = 'rgba(246,201,21,0.22)';
      ctx.lineWidth = Math.max(1.2, base * 0.0025);
      const scx = side + iw - bot * 0.42, scy = side + ih + bot * 0.5;
      [0.16, 0.28, 0.40].forEach(k => {
        ctx.beginPath(); ctx.arc(scx, scy, bot * k, 0.2, Math.PI * 1.65); ctx.stroke();
      });
      ctx.fillStyle = pal.y; ctx.beginPath(); ctx.arc(scx, scy, bot * 0.09, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F8FAFC';
      ctx.font = `600 ${Math.round(base * 0.025 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || 'STARRY NOCTURNE', side, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = '#94A3B8';
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.15, iw * 0.72);
      return true;
    }

    // 11. 水墨留白 · 朱砂章
    if (frameId === 'art_ink_seal') {
      const side = Math.round(base * (0.085 + pR * 0.45));
      const bot = Math.round(base * (0.21 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkPaper ? '#151412' : '#F4EFE4';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);

      // Subtle silk-mount inner rule
      ctx.strokeStyle = isDarkPaper ? 'rgba(255,255,255,0.12)' : 'rgba(40,36,28,0.16)';
      ctx.lineWidth = Math.max(1, base * 0.002);
      ctx.strokeRect(side - 6, side - 6, iw + 12, ih + 12);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Vermilion seal stamp on right
      const sealS = Math.round(bot * 0.34);
      const sx = side + iw - sealS, sy = side + ih + Math.round((bot - sealS) * 0.5);
      ctx.fillStyle = '#B3281E';
      rrect(ctx, sx, sy, sealS, sealS, Math.max(2, sealS * 0.12)); ctx.fill();
      ctx.fillStyle = '#F7F1E3';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(sealS * 0.42)}px "Songti SC", "STSong", Georgia, serif`;
      ctx.fillText('奶印', sx + sealS / 2, sy + sealS / 2 + 1);

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDarkPaper ? '#EAE3D2' : '#23201B';
      ctx.font = `600 ${Math.round(base * 0.025 * fS)}px "Songti SC", Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  ') || '宣纸素墨', side, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.16, iw * 0.72);
      return true;
    }

    // 12. 素陶器韵 · 暗馆
    if (frameId === 'art_terracotta') {
      const side = Math.round(base * (0.08 + pR * 0.45));
      const bot = Math.round(base * (0.20 + pR * 0.25));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#0C0B0A'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      // Warm terracotta hairline frame
      ctx.strokeStyle = 'rgba(198,139,98,0.38)';
      ctx.lineWidth = Math.max(1, base * 0.0022);
      ctx.strokeRect(side - 5, side - 5, iw + 10, ih + 10);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#C9956B';
      ctx.font = `600 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText('TERRACOTTA ARCHIVE  //  COLLECTION', canvas.width / 2, cy - bot * 0.22);
      ctx.fillStyle = '#EFE9DF';
      ctx.font = `600 ${Math.round(base * 0.024 * fS)}px Georgia, serif`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.02, iw * 0.9);
      ctx.fillStyle = '#8C8479';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, cy + bot * 0.24, iw * 0.9);
      return true;
    }

    // 13. 包豪斯奶谱 · 宽幅
    if (frameId === 'art_bauhaus_wide') {
      const side = Math.round(base * (0.065 + pR * 0.35));
      const bot = Math.round(base * (0.21 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.paper; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Horizontal Bauhaus geometric score bar
      const scoreY = side + ih + Math.round(bot * 0.28);
      ctx.strokeStyle = isDarkPaper ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.18)';
      ctx.lineWidth = Math.max(1, base * 0.0022);
      ctx.beginPath(); ctx.moveTo(side, scoreY); ctx.lineTo(side + iw, scoreY); ctx.stroke();

      const u = Math.round(base * 0.02);
      ctx.fillStyle = pal.y; ctx.fillRect(side, scoreY - u * 0.5, u * 2.4, u);
      ctx.fillStyle = pal.g; ctx.beginPath(); ctx.arc(side + u * 3.6, scoreY, u * 0.55, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.r; ctx.beginPath(); ctx.moveTo(side + u * 5.0, scoreY - u * 0.55); ctx.lineTo(side + u * 6.1, scoreY + u * 0.55); ctx.lineTo(side + u * 5.0, scoreY + u * 0.55); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.k; ctx.fillRect(side + u * 6.9, scoreY - u * 0.45, u * 0.9, u * 0.9);

      const ty = side + ih + Math.round(bot * 0.68);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      ctx.fillText([camStr, filmStr].filter(Boolean).join('  /  ') || 'BAUHAUS SCORE', side, ty, iw * 0.52);
      ctx.textAlign = 'right';
      ctx.fillStyle = pal.mut;
      ctx.font = `500 ${Math.round(base * 0.021 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side + iw, ty, iw * 0.46);
      return true;
    }

    // 14. 西格玛 · 冷峻几何
    if (frameId === 'art_sigma') {
      const side = Math.round(base * (0.06 + pR * 0.35));
      const bot = Math.round(base * (0.18 + pR * 0.2));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#0D0E10'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Angular sigma chevron emblem
      const cy = side + ih + bot * 0.5;
      const sx = side, u = bot * 0.24;
      ctx.save();
      ctx.strokeStyle = pal.y; ctx.lineWidth = Math.max(2, base * 0.004);
      ctx.beginPath();
      ctx.moveTo(sx + u * 1.1, cy - u * 0.8);
      ctx.lineTo(sx, cy - u * 0.8);
      ctx.lineTo(sx + u * 0.65, cy);
      ctx.lineTo(sx, cy + u * 0.8);
      ctx.lineTo(sx + u * 1.1, cy + u * 0.8);
      ctx.stroke();
      ctx.restore();

      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4F4F6';
      ctx.font = `800 ${Math.round(base * 0.025 * fS)}px ${sans}`;
      ctx.fillText((camStr || 'SIGMA GEOMETRY').toUpperCase(), side + u * 1.8, cy - bot * 0.11, iw * 0.48);
      ctx.fillStyle = '#71717A';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, filmStr].filter(Boolean).join('  ·  '), side + u * 1.8, cy + bot * 0.16, iw * 0.48);

      ctx.textAlign = 'right';
      ctx.fillStyle = pal.y;
      ctx.font = `600 ${Math.round(base * 0.02 * fS)}px ${mono}`;
      ctx.fillText(paramStr || '35MM F/2.8', side + iw, cy, iw * 0.36);
      return true;
    }

    // 15. 当代策展 · 编目卡
    if (frameId === 'art_exhibition') {
      const side = Math.round(base * (0.075 + pR * 0.45));
      const bot = Math.round(base * (0.21 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = pal.paper; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const fy = side + ih + Math.round(bot * 0.22);
      ctx.strokeStyle = pal.ink; ctx.lineWidth = Math.max(1.2, base * 0.0024);
      ctx.beginPath(); ctx.moveTo(side, fy); ctx.lineTo(side + iw, fy); ctx.stroke();

      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.021 * fS)}px ${mono}`;
      ctx.fillText('CAT. NO. 01 / ARCHIVE', side, fy + bot * 0.26);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.017 * fS)}px ${sans}`;
      ctx.fillText([camStr, lensStr].filter(Boolean).join('  ·  '), side, fy + bot * 0.54, iw * 0.56);

      // Tiny accent square on right
      const sq = Math.round(base * 0.024);
      ctx.fillStyle = pal.y; ctx.fillRect(side + iw - sq, fy + bot * 0.26 - sq / 2, sq, sq);
      ctx.fillStyle = pal.g; ctx.fillRect(side + iw - sq * 2.3, fy + bot * 0.26 - sq / 2, sq, sq);

      ctx.textAlign = 'right';
      ctx.fillStyle = pal.ink;
      ctx.font = `500 ${Math.round(base * 0.0175 * fS)}px ${mono}`;
      ctx.fillText([filmStr, paramStr].filter(Boolean).join('  |  '), side + iw, fy + bot * 0.54, iw * 0.44);
      return true;
    }

    // 16. 暗金宽银幕 · 奶印
    if (frameId === 'art_cinema_gold') {
      const barH = Math.round(base * (0.165 + pR * 0.2));
      canvas.width = iw; canvas.height = ih + barH * 2;
      ctx.fillStyle = '#070709'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, barH, iw, ih);

      // Ultra-thin golden horizon rule
      const ry = ih + barH + Math.round(barH * 0.22);
      ctx.fillStyle = pal.y;
      ctx.fillRect(iw * 0.38, ry, iw * 0.24, Math.max(1.5, base * 0.003));

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EFE4';
      ctx.font = `500 ${Math.round(base * 0.024 * fS)}px ${mono}`;
      ctx.fillText([camStr, lensStr, filmStr, paramStr].filter(Boolean).join('   ·   ') || 'CINEMA ARCHIVE 2.39:1', iw / 2, ih + barH * 1.62, iw * 0.92);
      return true;
    }

    return false;
  }

  root.FrameEXIFNaiwaArt16 = { frames: NAIWA_ART_FRAMES, palettes: NAIWA_PALETTES, render: renderNaiwaArtFrame };
})(typeof window !== 'undefined' ? window : globalThis);
;
/**
 * FrameEXIF Pro — 16 Christmas Limited Gallery Frames Renderer
 * 8 Regular Christmas Classics + 8 Naiwa Christmas Abstract Art frames.
 * Safe Canvas 2D implementation (no ctx.roundRect / unstable ctx.filter).
 */