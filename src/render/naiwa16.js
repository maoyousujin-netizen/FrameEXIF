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
    { id: 'art_cinema_gold', group: 'naiwa', cat: 'collector', name: '《暗金宽银幕 · 奶印》', desc: '2.39:1 电影遮幅 · 极细明黄水平线', wide: true },

    // 展厅 5：奶蛙艺术史名画解构 (10款精选)
    { id: 'art_picasso',   group: 'naiwa', cat: 'museum', name: '《立体解构 · 毕加索奶蛙》', desc: '多面体错位双眸解构 · 立体主义美术馆', wide: false },
    { id: 'art_ukiyoe',    group: 'naiwa', cat: 'museum', name: '《浮世巨浪 · 神奈川蛙》',   desc: '江户和纸普鲁士蓝浪花 · 浪尖淡定初代奶蛙', wide: false },
    { id: 'art_kandinsky', group: 'naiwa', cat: 'museum', name: '《点线狂想 · 康定斯基》',   desc: '几何交响斜线与双眸同心环 · 热抽象画框', wide: false },
    { id: 'art_kusama',    group: 'naiwa', cat: 'museum', name: '《无限波点 · 草间黄黑》',   desc: '明黄画纸渐进墨黑波点 · 前卫波普美术馆', wide: false },
    { id: 'art_vermeer',   group: 'naiwa', cat: 'museum', name: '《珍珠凝视 · 维米尔暗光》', desc: '暗黑天鹅绒与群青头巾 · 戴珍珠耳环的奶蛙', wide: false },
    { id: 'art_glitch',    group: 'naiwa', cat: 'museum', name: '《AI 崩坏 · 故障档案》',    desc: '致敬奶蛙起源 · RGB 色差故障切片奶蛙', wide: false },
    { id: 'art_matisse',   group: 'naiwa', cat: 'museum', name: '《野兽剪纸 · 马蒂斯蓝黄》', desc: '钴蓝明黄手工水粉剪纸 · 剪纸奶蛙画廊风', wide: false },
    { id: 'art_warhol',    group: 'naiwa', cat: 'museum', name: '《四联波普 · 沃霍尔丝印》', desc: '四色高饱和丝网印奶蛙阵列 · 现代波普展', wide: false },
    { id: 'art_memphis',   group: 'naiwa', cat: 'museum', name: '《孟菲斯狂欢 · 80s 几何》', desc: '80年代锯齿波纹撞色 · 复古奶蛙徽章投影框', wide: false },
    { id: 'art_dali',      group: 'naiwa', cat: 'museum', name: '《融化时刻 · 超现实达利》', desc: '暮蓝荒漠地平线 · 挂在相框边缘的融化奶蛙钟', wide: false },

    // 展厅 6：奶蛙家族角色专属框 (6款：初代抱胸奶蛙、幼体小奶蛙、招手奶鼠、原味奶蛋、端坐奶猫、狂笑奶狗)
    { id: 'art_char_naiwa',     group: 'naiwa', cat: 'family', name: '《初代奶蛙 · 标本图鉴》', desc: '经典摸肚初代奶蛙 · 明黄深蛙绿撞色标尺框', wide: false },
    { id: 'art_char_babynaiwa', group: 'naiwa', cat: 'family', name: '《小奶蛙 · 开心蹦迪签》', desc: '张臂踢腿张嘴大笑幼体小奶蛙 · 点阵手帐框', wide: false },
    { id: 'art_char_naishu',    group: 'naiwa', cat: 'family', name: '《奶鼠 · 招手叉腰框》',   desc: '大圆立耳招手叉腰长尾奶鼠 · 芝士波点画框', wide: false },
    { id: 'art_char_naidan',    group: 'naiwa', cat: 'family', name: '《原味奶蛋 · 已老实框》', desc: '无四肢光滑直立大眼奶蛋 · 极简禅意蛋窗框', wide: false },
    { id: 'art_char_naimao',    group: 'naiwa', cat: 'family', name: '《奶猫 · 乖巧端坐框》',   desc: '无鼻无须肉团端坐大橘奶猫 · 暗咖撞色展廊', wide: false },
    { id: 'art_char_naigou',    group: 'naiwa', cat: 'family', name: '《奶狗 · 狂笑露齿框》',   desc: '棕耳眯眼露大白牙狂笑奶狗 · 复古皮质缝线框', wide: false }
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

    // ==================== 展厅 5：精选 10 款奶蛙艺术史抽象画框（深度贴合真实奶蛙神韵） ====================

    function drawNaiwaSprite(ctx, key, cx, cy, maxW, maxH, shadowColor = 'rgba(0,0,0,0.22)') {
      const sp = (typeof NAIWA_SPRITES !== 'undefined') ? NAIWA_SPRITES[key] : null;
      if (!sp || !sp.complete || !sp.naturalWidth) return false;
      const sc = Math.min(maxW / sp.naturalWidth, maxH / sp.naturalHeight);
      const dw = Math.round(sp.naturalWidth * sc);
      const dh = Math.round(sp.naturalHeight * sc);
      ctx.save();
      if (shadowColor) {
        ctx.shadowColor = shadowColor;
        ctx.shadowBlur = Math.max(4, Math.round(Math.min(dw, dh) * 0.1));
        ctx.shadowOffsetY = Math.max(2, Math.round(dh * 0.04));
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sp, Math.round(cx - dw / 2), Math.round(cy - dh / 2), dw, dh);
      ctx.restore();
      return true;
    }

    function drawNaiwaEye(ctx, x, y, r, ringCol = '#84AD58') {
      ctx.fillStyle = ringCol; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#111211'; ctx.beginPath(); ctx.arc(x, y, r * 0.58, 0, Math.PI * 2); ctx.fill();
    }

    // 17. 立体解构 · 毕加索奶蛙 (Cubist fractured pear-shaped Naiwa with staggered wide pale-green eyes + cream belly facet!)
    if (frameId === 'art_picasso') {
      const side = Math.round(base * (0.075 + pR * 0.38));
      const bot = Math.round(base * (0.26 + pR * 0.22));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkPaper ? '#141315' : '#F3ECE0';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);

      ctx.save();
      ctx.fillStyle = '#255C99'; ctx.fillRect(0, 0, Math.round(side * 0.45), Math.round(canvas.height * 0.36));
      ctx.fillStyle = pal.y; ctx.fillRect(0, Math.round(canvas.height * 0.36), Math.round(side * 0.45), Math.round(canvas.height * 0.28));
      ctx.fillStyle = pal.r; ctx.fillRect(0, Math.round(canvas.height * 0.64), Math.round(side * 0.45), canvas.height);
      ctx.restore();

      ctx.fillStyle = pal.k; ctx.fillRect(side - 3, side - 3, iw + 6, ih + 6);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      // Cubist-fractured Naiwa portrait medallion (NO human nose/mouth — pure butter-yellow, cream belly facet, olive-brown hand facet, staggered pale-green eyes!)
      const sq = Math.round(bot * 0.66);
      const sx = side, sy = side + ih + Math.round((bot - sq) * 0.5);
      ctx.save();
      ctx.beginPath(); ctx.rect(sx, sy, sq, sq); ctx.clip();
      ctx.fillStyle = '#224F8A'; ctx.fillRect(sx, sy, sq, sq);
      // Diagonal cubist crimson & golden-ochre background split
      ctx.fillStyle = '#B8332A';
      ctx.beginPath(); ctx.moveTo(sx + sq * 0.55, sy); ctx.lineTo(sx + sq, sy); ctx.lineTo(sx + sq, sy + sq * 0.52); ctx.closePath(); ctx.fill();
      // Fractured cubist pear-shaped butter-yellow Naiwa body + cream belly polygon
      ctx.fillStyle = pal.y;
      ctx.beginPath();
      ctx.moveTo(sx + sq * 0.48, sy + sq * 0.08);
      ctx.lineTo(sx + sq * 0.72, sy + sq * 0.2);
      ctx.lineTo(sx + sq * 0.86, sy + sq * 0.96);
      ctx.lineTo(sx + sq * 0.14, sy + sq * 0.96);
      ctx.lineTo(sx + sq * 0.24, sy + sq * 0.22);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FBE9B6';
      ctx.beginPath(); ctx.moveTo(sx + sq * 0.26, sy + sq * 0.62); ctx.lineTo(sx + sq * 0.68, sy + sq * 0.54); ctx.lineTo(sx + sq * 0.72, sy + sq * 0.96); ctx.lineTo(sx + sq * 0.2, sy + sq * 0.96); ctx.closePath(); ctx.fill();
      // Cubist olive-brown Naiwa hand facet crossing belly!
      ctx.fillStyle = '#5C4A22';
      ctx.beginPath(); ctx.moveTo(sx + sq * 0.42, sy + sq * 0.68); ctx.lineTo(sx + sq * 0.62, sy + sq * 0.64); ctx.lineTo(sx + sq * 0.6, sy + sq * 0.8); ctx.lineTo(sx + sq * 0.38, sy + sq * 0.78); ctx.closePath(); ctx.fill();
      // Cubist split contour line + staggered pale-green-ringed Naiwa eyes + flat deadpan mouth!
      ctx.strokeStyle = '#141416'; ctx.lineWidth = Math.max(1.6, sq * 0.028);
      ctx.beginPath(); ctx.moveTo(sx + sq * 0.48, sy + sq * 0.08); ctx.lineTo(sx + sq * 0.52, sy + sq * 0.56); ctx.stroke();
      drawNaiwaEye(ctx, sx + sq * 0.32, sy + sq * 0.34, sq * 0.125, '#86B356');
      drawNaiwaEye(ctx, sx + sq * 0.68, sy + sq * 0.26, sq * 0.105, '#86B356');
      ctx.strokeStyle = '#3B2C12'; ctx.lineWidth = Math.max(1.5, sq * 0.028);
      ctx.beginPath(); ctx.moveTo(sx + sq * 0.36, sy + sq * 0.48); ctx.lineTo(sx + sq * 0.6, sy + sq * 0.44); ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = pal.k; ctx.lineWidth = Math.max(1.5, base * 0.0028); ctx.strokeRect(sx, sy, sq, sq);

      const tx = sx + sq + Math.round(base * 0.04);
      const tw = iw - sq - Math.round(base * 0.04);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.r;
      ctx.font = `700 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText('CUBISM · NAIWA DECONSTRUCTION', tx, sy + sq * 0.2, tw);
      ctx.fillStyle = pal.ink;
      ctx.font = `800 ${Math.round(base * 0.026 * fS)}px Georgia, serif`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'LE NAIWA CUBISTE', tx, sy + sq * 0.52, tw);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), tx, sy + sq * 0.82, tw);
      return true;
    }

    // 19. 浮世巨浪 · 神奈川蛙 (Authentic 初代奶蛙 serenely rising out of Hokusai's Great Wave!)
    if (frameId === 'art_ukiyoe') {
      const sideL = Math.round(base * (0.075 + pR * 0.32));
      const sideR = Math.round(base * (0.145 + pR * 0.22));
      const topH = Math.round(base * (0.075 + pR * 0.25));
      const botH = Math.round(base * 0.25);
      canvas.width = iw + sideL + sideR; canvas.height = ih + topH + botH;
      ctx.fillStyle = isDarkPaper ? '#121922' : '#EFE6D2';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);

      const m = Math.round(base * 0.024);
      ctx.strokeStyle = '#1D426E'; ctx.lineWidth = Math.max(1.8, base * 0.003);
      ctx.strokeRect(m, m, canvas.width - m * 2, canvas.height - m * 2);
      drawImgRounded(ctx, img, sideL, topH, iw, ih, rPx);
      ctx.strokeStyle = '#1D426E'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.strokeRect(sideL, topH, iw, ih);

      const cW = Math.round(sideR * 0.44), cH = Math.min(ih * 0.56, Math.round(base * 0.44));
      const cx = sideL + iw + Math.round((sideR - cW) * 0.45), cy0 = topH;
      ctx.fillStyle = '#D9B664'; ctx.fillRect(cx, cy0, cW, cH);
      ctx.strokeStyle = '#1D426E'; ctx.lineWidth = Math.max(1.4, base * 0.0022); ctx.strokeRect(cx, cy0, cW, cH);
      ctx.fillStyle = '#B82B23'; ctx.fillRect(cx, cy0, cW, Math.round(cH * 0.22));
      ctx.fillStyle = '#182436'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const vFs = Math.round(cW * 0.56 * fS);
      ctx.font = `700 ${vFs}px "Songti SC", "STSong", Georgia, serif`;
      ['浮', '世', '奶', '蛙'].forEach((ch, idx) => {
        ctx.fillText(ch, cx + cW / 2, cy0 + cH * 0.34 + idx * (cH * 0.16));
      });

      const wy = topH + ih + botH * 0.66;
      ctx.save();
      ctx.beginPath(); ctx.rect(m + 2, topH + ih + 2, canvas.width - m * 2 - 4, botH - m - 2); ctx.clip();
      // Authentic 初代奶蛙 rising stoically from behind the Edo Prussian-blue wave!
      drawNaiwaSprite(ctx, 'naiwa', sideL + iw * 0.11, topH + ih + botH * 0.68, botH * 0.92, botH * 1.15, null);

      const waveCols = ['#1D426E', '#336599', '#F8F4EA'];
      waveCols.forEach((wc, layer) => {
        ctx.fillStyle = wc;
        ctx.beginPath();
        ctx.moveTo(m, canvas.height);
        for (let x = m; x <= canvas.width - m; x += 6) {
          const y = wy + layer * (botH * 0.11) + Math.sin(x / (base * 0.085) + layer * 1.1) * (botH * 0.12);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width - m, canvas.height); ctx.closePath(); ctx.fill();
      });
      ctx.restore();

      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDarkPaper ? '#EFE6D2' : '#1D334D';
      ctx.font = `700 ${Math.round(base * 0.022 * fS)}px Georgia, serif`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'THE GREAT WAVE OF NAIWA', sideL + iw, topH + ih + botH * 0.25, iw * 0.7);
      ctx.fillStyle = isDarkPaper ? '#9DB4CC' : '#586B7D';
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), sideL + iw, topH + ih + botH * 0.47, iw * 0.72);
      return true;
    }

    // 20. 点线狂想 · 康定斯基 (Kandinsky Geometric Symphony with Twin Naiwa Concentric Eye Planets!)
    if (frameId === 'art_kandinsky') {
      const side = Math.round(base * (0.075 + pR * 0.36));
      const topH = Math.round(base * 0.13);
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = isDarkPaper ? '#141418' : '#F4EFE4';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);

      ctx.save();
      ctx.strokeStyle = pal.ink; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.beginPath(); ctx.moveTo(side * 0.4, topH * 0.78); ctx.lineTo(canvas.width - side * 0.4, topH * 0.28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(side * 0.4, topH * 0.32); ctx.lineTo(side + iw * 0.48, topH * 0.85); ctx.stroke();
      // Twin Kandinsky-Naiwa wide-set concentric eye planets on butter-yellow geometric plane!
      const kr = Math.round(topH * 0.28);
      const kx = side + kr * 1.4, ky = topH * 0.5;
      ctx.fillStyle = pal.y; rrect(ctx, kx - kr * 1.15, ky - kr * 1.15, kr * 4.5, kr * 2.3, kr * 1.15); ctx.fill();
      ctx.strokeStyle = pal.k; ctx.lineWidth = Math.max(1.3, kr * 0.09); ctx.stroke();
      drawNaiwaEye(ctx, kx, ky, kr * 0.68, '#7CA84E');
      drawNaiwaEye(ctx, kx + kr * 2.2, ky, kr * 0.68, '#7CA84E');
      ctx.strokeStyle = pal.k; ctx.lineWidth = Math.max(1.3, kr * 0.09);
      ctx.beginPath(); ctx.moveTo(kx + kr * 0.85, ky + kr * 0.32); ctx.lineTo(kx + kr * 1.35, ky + kr * 0.32); ctx.stroke();
      // Floating triangle & crimson circle top-right
      const rx = canvas.width - side - kr * 1.2;
      ctx.fillStyle = '#255C99';
      ctx.beginPath(); ctx.moveTo(rx - kr * 1.6, topH * 0.78); ctx.lineTo(rx - kr * 0.6, topH * 0.18); ctx.lineTo(rx - kr * 0.1, topH * 0.78); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.r; ctx.beginPath(); ctx.arc(rx + kr * 0.35, topH * 0.46, kr * 0.52, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      drawImgRounded(ctx, img, side, topH, iw, ih, rPx);
      ctx.strokeStyle = pal.ink; ctx.lineWidth = Math.max(1.2, base * 0.002);
      ctx.strokeRect(side, topH, iw, ih);

      const cy = topH + ih + botH * 0.52;
      ctx.strokeStyle = pal.ink; ctx.lineWidth = Math.max(1.2, base * 0.002);
      ctx.beginPath(); ctx.moveTo(side, topH + ih + botH * 0.2); ctx.lineTo(side + iw, topH + ih + botH * 0.2); ctx.stroke();
      ctx.fillStyle = pal.y; ctx.beginPath(); ctx.arc(side + base * 0.02, cy + botH * 0.08, base * 0.022, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.r; ctx.fillRect(side + base * 0.052, cy - botH * 0.04, base * 0.022, base * 0.022);
      ctx.fillStyle = pal.g; ctx.beginPath(); ctx.arc(side + base * 0.095, cy + botH * 0.08, base * 0.015, 0, Math.PI * 2); ctx.fill();

      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `700 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'COMPOSITION VIII · NAIWA', side + iw, cy - botH * 0.02, iw * 0.72);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side + iw, cy + botH * 0.24, iw * 0.76);
      return true;
    }

    // 21. 无限波点 · 草间黄黑 (Kusama Infinity Yellow-Black Polka Dots + subtle Naiwa green-eye rivets on plaque!)
    if (frameId === 'art_kusama') {
      const side = Math.round(base * (0.11 + pR * 0.35));
      const bot = Math.round(base * (0.24 + pR * 0.2));
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkPaper ? '#141416' : pal.y;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const dotColor = isDarkPaper ? pal.y : '#111113';
      const step = Math.round(base * 0.068);
      ctx.fillStyle = dotColor;
      for (let row = 0, y = step * 0.45; y < canvas.height + step; row++, y += step * 0.88) {
        const xOff = (row % 2) * (step * 0.5);
        for (let x = -step * 0.2 + xOff; x < canvas.width + step; x += step) {
          if (x > side - step * 0.1 && x < side + iw + step * 0.1 && y > side - step * 0.1 && y < side + ih + step * 0.1) continue;
          const distEdge = Math.min(x, canvas.width - x, y, canvas.height - y) / (side * 1.4);
          const rad = Math.max(base * 0.01, base * (0.023 - Math.min(0.65, distEdge) * 0.012));
          ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
        }
      }
      const mat = Math.round(base * 0.022);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(side - mat, side - mat, iw + mat * 2, ih + mat * 2);
      ctx.strokeStyle = '#111113'; ctx.lineWidth = Math.max(2, base * 0.0036);
      ctx.strokeRect(side - mat, side - mat, iw + mat * 2, ih + mat * 2);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const pw = Math.round(iw * 0.78), ph = Math.round(bot * 0.54);
      const px = (canvas.width - pw) / 2, py = side + ih + mat + Math.round((bot - mat - ph) * 0.5);
      ctx.fillStyle = '#111113'; ctx.fillRect(px, py, pw, ph);
      ctx.strokeStyle = pal.y; ctx.lineWidth = Math.max(1.5, base * 0.0024); ctx.strokeRect(px + 4, py + 4, pw - 8, ph - 8);
      // Subtle twin Naiwa olive-green eye rivets on left & right of gallery plaque!
      drawNaiwaEye(ctx, px + ph * 0.42, py + ph * 0.5, ph * 0.16, '#82AE54');
      drawNaiwaEye(ctx, px + pw - ph * 0.42, py + ph * 0.5, ph * 0.16, '#82AE54');
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.y;
      ctx.font = `800 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'INFINITY DOTS · NAIWA', canvas.width / 2, py + ph * 0.38, pw * 0.74);
      ctx.fillStyle = '#E8E5DC';
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2, py + ph * 0.72, pw * 0.76);
      return true;
    }

    // 23. 珍珠凝视 · 维米尔暗光 ("戴珍珠耳环的奶蛙" — Iconic Ultramarine Turban + Pearl Drop on authentic Naiwa!)
    if (frameId === 'art_vermeer') {
      const side = Math.round(base * (0.085 + pR * 0.38));
      const bot = Math.round(base * 0.25);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = '#0D0F13'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      const g1 = Math.round(base * 0.012);
      ctx.strokeStyle = 'rgba(214, 178, 96, 0.58)'; ctx.lineWidth = Math.max(1.5, base * 0.0026);
      ctx.strokeRect(side - g1, side - g1, iw + g1 * 2, ih + g1 * 2);
      ctx.strokeStyle = 'rgba(214, 178, 96, 0.24)'; ctx.lineWidth = Math.max(1, base * 0.0014);
      ctx.strokeRect(side - g1 * 2, side - g1 * 2, iw + g1 * 4, ih + g1 * 4);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.52;
      const r = Math.round(bot * 0.33);
      const mx = side + r;
      ctx.save();
      ctx.beginPath(); ctx.arc(mx, cy, r, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#12151C'; ctx.fillRect(mx - r, cy - r, r * 2, r * 2);
      // Draw real 初代奶蛙 cropped to upper bust inside Vermeer dark chiaroscuro medallion + Ultramarine Turban + Luminous Pearl Earring!
      drawNaiwaSprite(ctx, 'naiwa', mx - r * 0.04, cy + r * 0.62, r * 2.1, r * 2.55, null);
      // Iconic Vermeer Ultramarine Blue headscarf wrapping crown + golden trailing tail
      ctx.fillStyle = '#1D50A3';
      ctx.beginPath(); ctx.ellipse(mx + r * 0.08, cy - r * 0.46, r * 0.58, r * 0.36, 0.22, Math.PI * 0.9, Math.PI * 2.15); ctx.fill();
      ctx.fillStyle = '#D9B14C';
      ctx.beginPath(); ctx.ellipse(mx + r * 0.52, cy - r * 0.14, r * 0.22, r * 0.42, -0.18, 0, Math.PI * 2); ctx.fill();
      // Luminous Pearl Earring drop right beside cheek!
      const pg = ctx.createRadialGradient(mx + r * 0.34, cy + r * 0.14, 1, mx + r * 0.38, cy + r * 0.18, r * 0.18);
      pg.addColorStop(0, '#FFFFFF'); pg.addColorStop(0.55, '#E4DEC9'); pg.addColorStop(1, '#7D7664');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(mx + r * 0.38, cy + r * 0.18, r * 0.17, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#D6B260'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.beginPath(); ctx.arc(mx, cy, r, 0, Math.PI * 2); ctx.stroke();

      const tx = mx + r + Math.round(base * 0.042);
      const tw = iw - r * 2 - Math.round(base * 0.042);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#D6B260';
      ctx.font = `600 ${Math.round(base * 0.015 * fS)}px ${mono}`;
      ctx.fillText('MAURITSHUIS · FROG WITH A PEARL EARRING', tx, cy - bot * 0.24, tw);
      ctx.fillStyle = '#F5EFE0';
      ctx.font = `italic 600 ${Math.round(base * 0.026 * fS)}px Georgia, serif`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'Chiaroscuro Study, c. 1665', tx, cy + bot * 0.04, tw);
      ctx.fillStyle = '#8C887D';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), tx, cy + bot * 0.3, tw);
      return true;
    }

    // 24. AI 崩坏 · 故障档案 (RGB Glitch-Sliced 初代奶蛙 Homage to AI-Origin!)
    if (frameId === 'art_glitch') {
      const side = Math.round(base * (0.06 + pR * 0.3));
      const topH = Math.round(base * 0.09);
      const botH = Math.round(base * 0.22);
      canvas.width = iw + side * 2; canvas.height = ih + topH + botH;
      ctx.fillStyle = '#0A0B0F'; ctx.fillRect(0, 0, canvas.width, canvas.height);

      const off = Math.max(3, Math.round(base * 0.006));
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.72)'; ctx.lineWidth = Math.max(1.4, base * 0.0024);
      ctx.strokeRect(side - off, topH - off * 0.5, iw, ih);
      ctx.strokeStyle = 'rgba(255, 42, 133, 0.72)';
      ctx.strokeRect(side + off, topH + off * 0.5, iw, ih);
      drawImgRounded(ctx, img, side, topH, iw, ih, 0);

      ctx.fillStyle = pal.y; ctx.fillRect(0, topH + ih * 0.22, side * 0.7, Math.max(4, base * 0.008));
      ctx.fillStyle = '#00F0FF'; ctx.fillRect(canvas.width - side * 0.8, topH + ih * 0.68, side * 0.8, Math.max(3, base * 0.006));
      ctx.fillStyle = '#FF2A85'; ctx.fillRect(canvas.width - side * 0.55, topH + ih * 0.71, side * 0.55, Math.max(2, base * 0.004));

      ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.y; ctx.textAlign = 'left';
      ctx.font = `700 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText('ERR_AI_MUTATION // NAIWA_ORIGIN.RAW', side, topH * 0.52);
      ctx.fillStyle = '#00F0FF'; ctx.textAlign = 'right';
      ctx.fillText('SEED #404-NAIWA', canvas.width - side, topH * 0.52);

      // Glitch-sliced real 初代奶蛙 with RGB horizontal scan-bars in footer right!
      const cy = topH + ih + botH * 0.52;
      const spH = Math.round(botH * 0.78);
      const gx = canvas.width - side - spH * 0.45;
      ctx.fillStyle = 'rgba(0,240,255,0.58)'; ctx.fillRect(gx - spH * 0.42 - off * 1.5, cy - spH * 0.25, spH * 0.85, spH * 0.16);
      ctx.fillStyle = 'rgba(255,42,133,0.58)'; ctx.fillRect(gx - spH * 0.42 + off * 1.5, cy + spH * 0.08, spH * 0.85, spH * 0.16);
      drawNaiwaSprite(ctx, 'naiwa', gx, cy, spH, spH, null);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#F5F7FA';
      ctx.font = `700 ${Math.round(base * 0.023 * fS)}px ${mono}`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  //  ') || 'GLITCH_ARCHIVE', side, cy - botH * 0.14, iw * 0.74);
      ctx.fillStyle = '#8F96A8';
      ctx.font = `400 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + botH * 0.18, iw * 0.74);
      return true;
    }

    // 25. 野兽剪纸 · 马蒂斯蓝黄 (Matisse Gouache Paper Cut-Outs + Cutout Naiwa Silhouette!)
    if (frameId === 'art_matisse') {
      const side = Math.round(base * (0.09 + pR * 0.35));
      const bot = Math.round(base * 0.24);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkPaper ? '#15171D' : '#F8F4EA';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);

      ctx.save();
      ctx.fillStyle = '#1E57B8';
      ctx.beginPath();
      ctx.moveTo(0, side * 1.8); ctx.quadraticCurveTo(side * 0.85, side * 0.2, side * 2.1, 0);
      ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.y;
      ctx.beginPath();
      ctx.ellipse(canvas.width - side * 0.8, canvas.height - bot * 0.35, side * 1.35, bot * 0.68, -0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.g;
      ctx.beginPath();
      ctx.ellipse(canvas.width - side * 0.35, side * 0.55, side * 0.42, side * 0.22, 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#E04D36';
      ctx.beginPath();
      ctx.arc(side * 0.45, side + ih + bot * 0.52, base * 0.022, 0, Math.PI * 2); ctx.fill();
      // Playful Matisse Cobalt Paper-Cutout Pear Naiwa perched on the yellow gouache blob bottom-right!
      const mx = side + iw - base * 0.04, my = side + ih + bot * 0.52, mr = bot * 0.32;
      ctx.fillStyle = '#1E57B8';
      ctx.beginPath();
      ctx.moveTo(mx, my - mr);
      ctx.bezierCurveTo(mx + mr * 0.45, my - mr, mx + mr * 0.85, my + mr * 0.2, mx + mr * 0.68, my + mr * 0.9);
      ctx.quadraticCurveTo(mx, my + mr * 1.05, mx - mr * 0.68, my + mr * 0.9);
      ctx.bezierCurveTo(mx - mr * 0.85, my + mr * 0.2, mx - mr * 0.45, my - mr, mx, my - mr);
      ctx.closePath(); ctx.fill();
      drawNaiwaEye(ctx, mx - mr * 0.25, my - mr * 0.5, mr * 0.16, '#F8F4EA');
      drawNaiwaEye(ctx, mx + mr * 0.25, my - mr * 0.5, mr * 0.16, '#F8F4EA');
      ctx.restore();

      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + bot * 0.52;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDarkPaper ? '#F6F3EB' : '#1B2740';
      ctx.font = `700 ${Math.round(base * 0.026 * fS)}px Georgia, serif`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'MATISSE · CUT-OUT NAIWA', side, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = isDarkPaper ? '#A1AABF' : '#5C677D';
      ctx.font = `400 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + bot * 0.18, iw * 0.72);
      return true;
    }

    // 26. 四联波普 · 沃霍尔丝印 (Warhol 4-Color Silkscreen Strip with authentic Naiwa gaze!)
    if (frameId === 'art_warhol') {
      const side = Math.round(base * (0.065 + pR * 0.35));
      const bot = Math.round(base * 0.26);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkPaper ? '#121216' : '#F8F7F2';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, isDarkPaper);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const warholPals = [
        { bg: '#FFE600', eye: '#67A83B', k: '#111111' },
        { bg: '#00E5FF', eye: '#FF4081', k: '#1A0033' },
        { bg: '#FF6D00', eye: '#7C4DFF', k: '#121212' },
        { bg: '#FF4081', eye: '#C6FF00', k: '#111111' }
      ];
      const sq = Math.round(bot * 0.58);
      const gap = Math.round(sq * 0.14);
      const sy = side + ih + Math.round((bot - sq) * 0.5);
      warholPals.forEach((wp, i) => {
        const x = side + i * (sq + gap);
        ctx.fillStyle = wp.bg; ctx.fillRect(x, sy, sq, sq);
        drawNaiwaEye(ctx, x + sq * 0.2, sy + sq * 0.42, sq * 0.16, wp.eye);
        drawNaiwaEye(ctx, x + sq * 0.8, sy + sq * 0.42, sq * 0.16, wp.eye);
        ctx.strokeStyle = wp.k; ctx.lineWidth = Math.max(1.6, sq * 0.042); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x + sq * 0.36, sy + sq * 0.58); ctx.quadraticCurveTo(x + sq * 0.5, sy + sq * 0.64, x + sq * 0.64, sy + sq * 0.58); ctx.stroke();
        ctx.strokeStyle = 'rgba(0,0,0,0.16)'; ctx.lineWidth = 1.2; ctx.strokeRect(x, sy, sq, sq);
      });

      const tx = side + 4 * sq + 3 * gap + Math.round(base * 0.036);
      const tw = Math.max(base * 0.25, side + iw - tx);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.font = `800 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText(customTitle || (camStr || 'POP FACTORY · 4X').toUpperCase(), side + iw, sy + sq * 0.28, tw);
      ctx.fillStyle = pal.r;
      ctx.font = `700 ${Math.round(base * 0.0165 * fS)}px ${mono}`;
      ctx.fillText([filmStr, paramStr].filter(Boolean).join(' / ') || 'SILKSCREEN EDITION', side + iw, sy + sq * 0.56, tw);
      ctx.fillStyle = pal.mut;
      ctx.font = `400 ${Math.round(base * 0.015 * fS)}px ${mono}`;
      ctx.fillText([lensStr, dateSig].filter(Boolean).join(' · '), side + iw, sy + sq * 0.82, tw);
      return true;
    }

    // 27. 孟菲斯狂欢 · 80s 几何 (Memphis Postmodern Color-Clash + Framed Pop Naiwa Badge!)
    if (frameId === 'art_memphis') {
      const side = Math.round(base * (0.09 + pR * 0.32));
      const bot = Math.round(base * 0.25);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      ctx.fillStyle = isDarkPaper ? '#161822' : '#FAF3E6';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.strokeStyle = '#FF5C8A'; ctx.lineWidth = Math.max(2.5, base * 0.0055); ctx.lineJoin = 'miter';
      ctx.beginPath();
      const zx = side * 0.35, zy = side * 0.42, zw = base * 0.022;
      for (let i = 0; i <= 6; i++) {
        const px = zx + i * zw, py = zy + (i % 2 === 0 ? -zw * 0.5 : zw * 0.5);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = '#38D9A9';
      ctx.beginPath(); ctx.moveTo(canvas.width - side * 0.25, side * 0.22); ctx.lineTo(canvas.width - side * 0.72, side * 0.62); ctx.lineTo(canvas.width - side * 0.15, side * 0.72); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#4C6EF5';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        ctx.beginPath();
        ctx.arc(canvas.width - side * 0.9 + c * (base * 0.015), side + ih + bot * 0.65 + r * (base * 0.015), Math.max(2, base * 0.004), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      const sh = Math.round(base * 0.018);
      ctx.fillStyle = '#111113'; ctx.fillRect(side + sh, side + sh, iw, ih);
      drawImgRounded(ctx, img, side, side, iw, ih, 0);
      ctx.strokeStyle = '#111113'; ctx.lineWidth = Math.max(2.2, base * 0.004);
      ctx.strokeRect(side, side, iw, ih);

      // Chunky 80s Memphis Cobalt-Blue Framed Naiwa Sticker Badge bottom-left!
      const bS = Math.round(bot * 0.64), bX = side, bY = side + ih + sh + Math.round((bot - sh - bS) * 0.5);
      ctx.fillStyle = '#111113'; ctx.fillRect(bX + 5, bY + 5, bS, bS);
      ctx.fillStyle = '#4C6EF5'; ctx.fillRect(bX, bY, bS, bS);
      ctx.strokeStyle = '#111113'; ctx.lineWidth = Math.max(2, base * 0.0032); ctx.strokeRect(bX, bY, bS, bS);
      drawNaiwaSprite(ctx, 'naiwa', bX + bS / 2, bY + bS / 2, bS * 0.88, bS * 0.88, null);

      const cy = bY + bS / 2;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isDarkPaper ? '#FAF3E6' : '#111113';
      ctx.font = `900 ${Math.round(base * 0.025 * fS)}px ${sans}`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'MEMPHIS NAIWA 1984', canvas.width / 2 + bS * 0.25, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = isDarkPaper ? '#9BA3B8' : '#5B5E6B';
      ctx.font = `600 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), canvas.width / 2 + bS * 0.25, cy + bot * 0.18, iw * 0.74);
      return true;
    }

    // 28. 融化时刻 · 超现实达利 (Surrealist Melting Pear-Shaped Naiwa Clock!)
    if (frameId === 'art_dali') {
      const side = Math.round(base * (0.08 + pR * 0.35));
      const bot = Math.round(base * 0.25);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;

      const horizY = Math.round(side + ih * 0.62);
      const sky = ctx.createLinearGradient(0, 0, 0, horizY);
      sky.addColorStop(0, '#162442'); sky.addColorStop(1, '#3D5B7D');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, canvas.width, horizY);
      const sand = ctx.createLinearGradient(0, horizY, 0, canvas.height);
      sand.addColorStop(0, '#D6A667'); sand.addColorStop(1, '#9E6D3B');
      ctx.fillStyle = sand; ctx.fillRect(0, horizY, canvas.width, canvas.height - horizY);
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, false);

      drawImgRounded(ctx, img, side, side, iw, ih, rPx);
      ctx.strokeStyle = 'rgba(255,248,230,0.45)'; ctx.lineWidth = Math.max(1.2, base * 0.0022);
      ctx.strokeRect(side, side, iw, ih);

      // Melting Dalí butter-yellow Naiwa clock draped over the bottom photo edge (twin wide pale-green eyes + melting cream belly dial!)
      const mx = side + iw * 0.16, my = side + ih;
      const mw = Math.round(base * 0.105), mh = Math.round(bot * 0.62);
      ctx.save();
      ctx.fillStyle = pal.y;
      ctx.beginPath();
      ctx.moveTo(mx - mw * 0.42, my - mh * 0.28);
      ctx.quadraticCurveTo(mx, my - mh * 0.42, mx + mw * 0.42, my - mh * 0.26);
      ctx.bezierCurveTo(mx + mw * 0.62, my + mh * 0.32, mx + mw * 0.42, my + mh * 0.92, mx + mw * 0.06, my + mh * 0.92);
      ctx.bezierCurveTo(mx - mw * 0.42, my + mh * 0.92, mx - mw * 0.56, my + mh * 0.36, mx - mw * 0.42, my - mh * 0.28);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#3B2814'; ctx.lineWidth = Math.max(1.6, base * 0.0028); ctx.stroke();
      // Twin wide pale-green Naiwa eyes at top of melting clock
      drawNaiwaEye(ctx, mx - mw * 0.22, my - mh * 0.06, mw * 0.11, '#84AD58');
      drawNaiwaEye(ctx, mx + mw * 0.22, my - mh * 0.06, mw * 0.11, '#84AD58');
      // Drooping pale-cream belly clock-face with hands!
      ctx.fillStyle = '#FFF3C8'; ctx.beginPath(); ctx.ellipse(mx, my + mh * 0.46, mw * 0.34, mh * 0.34, 0.06, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#141416'; ctx.lineWidth = Math.max(1.5, base * 0.0025);
      ctx.beginPath(); ctx.moveTo(mx, my + mh * 0.46); ctx.lineTo(mx, my + mh * 0.26);
      ctx.moveTo(mx, my + mh * 0.46); ctx.lineTo(mx + mw * 0.2, my + mh * 0.52); ctx.stroke();
      ctx.restore();

      const cy = side + ih + bot * 0.54;
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#24180B';
      ctx.font = `italic 700 ${Math.round(base * 0.025 * fS)}px Georgia, serif`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'The Persistence of Naiwa', side + iw, cy - bot * 0.12, iw * 0.72);
      ctx.fillStyle = '#4B3319';
      ctx.font = `500 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side + iw, cy + bot * 0.18, iw * 0.72);
      return true;
    }

    // ==================== 展厅 6：奶蛙家族 6 大角色专属画框（高反差撞色 + 1:1 精准原画） ====================

    // 29. 抱胸奶蛙 · 审视图鉴 (标志性撞色：明黄 × 深蛙绿 × 炭黑 标本海报)
    if (frameId === 'art_char_naiwa') {
      const sideL = Math.round(base * (0.07 + pR * 0.3));
      const sideR = Math.round(base * 0.105);
      const topH = Math.round(base * 0.115);
      const bot = Math.round(base * 0.28);
      canvas.width = iw + sideL + sideR; canvas.height = ih + topH + bot;
      // Bold Moss-Green outer body + Butter-Yellow top bar + Stark Black footer strip!
      ctx.fillStyle = '#254D20'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = pal.y; ctx.fillRect(0, 0, canvas.width, Math.round(topH * 0.68));
      ctx.fillStyle = '#121314'; ctx.fillRect(0, topH + ih + Math.round(bot * 0.08), canvas.width, bot);
      ctx.fillStyle = pal.y; ctx.fillRect(0, topH + ih + Math.round(bot * 0.08), canvas.width, Math.max(4, Math.round(base * 0.008)));

      ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      ctx.fillStyle = '#121314';
      ctx.font = `900 ${Math.round(base * 0.024 * fS)}px ${mono}`;
      ctx.fillText('NAIWA SPECIMEN // NO.01 初代奶蛙本尊', sideL, topH * 0.35);
      ctx.textAlign = 'right';
      ctx.font = `700 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText('STATUS: 已老实', canvas.width - sideL * 0.7, topH * 0.35);

      ctx.strokeStyle = 'rgba(246, 201, 21, 0.58)';
      ctx.lineWidth = Math.max(1.2, base * 0.0022);
      const rx = sideL + iw + Math.round(sideR * 0.25);
      for (let i = 0; i <= 16; i++) {
        const ry = topH + (ih / 16) * i;
        const len = i % 4 === 0 ? sideR * 0.44 : sideR * 0.22;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + len, ry); ctx.stroke();
      }

      ctx.strokeStyle = pal.y; ctx.lineWidth = Math.max(2.4, base * 0.004);
      ctx.strokeRect(sideL - 2, topH - 2, iw + 4, ih + 4);
      drawImgRounded(ctx, img, sideL, topH, iw, ih, rPx);

      const footTop = topH + ih + Math.round(bot * 0.08) + Math.max(4, Math.round(base * 0.008));
      const footH = canvas.height - footTop;
      const boxS = Math.round(footH * 0.84);
      const boxX = sideL, boxY = footTop + Math.round((footH - boxS) * 0.5);
      ctx.fillStyle = '#254D20'; ctx.fillRect(boxX, boxY, boxS, boxS);
      ctx.strokeStyle = pal.y; ctx.lineWidth = Math.max(2, base * 0.0032); ctx.strokeRect(boxX, boxY, boxS, boxS);
      drawNaiwaSprite(ctx, 'naiwa', boxX + boxS / 2, boxY + boxS / 2, boxS * 0.92, boxS * 0.92, 'rgba(0,0,0,0.45)');

      const tx = boxX + boxS + Math.round(base * 0.042), tw = sideL + iw - tx;
      const my = footTop + footH * 0.5;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.y;
      ctx.font = `800 ${Math.round(base * 0.027 * fS)}px ${sans}`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'NAIWA ARCHIVE', tx, my - footH * 0.16, tw);
      ctx.fillStyle = '#D5D8CE';
      ctx.font = `500 ${Math.round(base * 0.017 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), tx, my + footH * 0.18, tw);
      return true;
    }

    // 30. 小奶蛙 · 开心蹦迪签 (标志性撞色：蛙绿 × 明黄 × 朱红 波普手帐框)
    if (frameId === 'art_char_babynaiwa') {
      const side = Math.round(base * (0.095 + pR * 0.34));
      const topH = Math.round(base * 0.11);
      const bot = Math.round(base * 0.34);
      canvas.width = iw + side * 2; canvas.height = ih + topH + bot;
      // Vibrant Frog-Green outer canvas + Butter-Yellow diagonal color-block corner!
      ctx.fillStyle = '#4B9632'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#F6C915';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(canvas.width * 0.42, 0); ctx.lineTo(0, canvas.height * 0.34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#141512';
      ctx.fillRect(0, canvas.height - Math.round(bot * 0.36), canvas.width, Math.round(bot * 0.36));

      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      const dStep = Math.round(base * 0.05);
      for (let y = dStep * 0.5; y < canvas.height - bot * 0.36; y += dStep) {
        for (let x = dStep * 0.5; x < canvas.width; x += dStep) {
          ctx.beginPath(); ctx.arc(x, y, Math.max(1.4, base * 0.0028), 0, Math.PI * 2); ctx.fill();
        }
      }

      const padW = Math.round(base * 0.02);
      ctx.save();
      ctx.fillStyle = '#141512';
      rrect(ctx, side - padW + 8, topH - padW + 8, iw + padW * 2, ih + padW * 2, Math.max(10, rPx + 6)); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      rrect(ctx, side - padW, topH - padW, iw + padW * 2, ih + padW * 2, Math.max(10, rPx + 6)); ctx.fill();
      ctx.restore();
      drawImgRounded(ctx, img, side, topH, iw, ih, Math.max(6, rPx));

      // Bold Crimson & Yellow pop masking tape strips!
      ctx.save();
      ctx.fillStyle = '#E0352B';
      ctx.translate(side + base * 0.01, topH - padW * 0.4); ctx.rotate(-0.48);
      ctx.fillRect(-base * 0.068, -base * 0.018, base * 0.136, base * 0.034);
      ctx.restore();
      ctx.save();
      ctx.fillStyle = '#F6C915';
      ctx.translate(side + iw - base * 0.01, topH - padW * 0.4); ctx.rotate(0.48);
      ctx.fillRect(-base * 0.068, -base * 0.018, base * 0.136, base * 0.034);
      ctx.restore();

      const bx = canvas.width / 2, spH = Math.round(bot * 0.58);
      const cy = topH + ih + padW + Math.round(spH * 0.52);
      drawNaiwaSprite(ctx, 'babynaiwa', bx, cy, spH * 1.15, spH, 'rgba(10,25,8,0.38)');

      const ty = canvas.height - Math.round(bot * 0.22);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6C915';
      ctx.font = `800 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText(customTitle || '幼体小奶蛙 · ' + ([camStr, filmStr].filter(Boolean).join(' · ') || 'BABY NAIWA'), bx, ty, iw * 0.92);
      ctx.fillStyle = '#C7D9B8';
      ctx.font = `400 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), bx, ty + bot * 0.11, iw * 0.92);
      return true;
    }

    // 31. 奶鼠 · 招手叉腰框 (标志性撞色：明黄 × 钴蓝 × 极黑 芝士波普框)
    if (frameId === 'art_char_naishu') {
      const side = Math.round(base * (0.09 + pR * 0.32));
      const bot = Math.round(base * 0.3);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      // Vivid Butter-Yellow + Electric Cobalt-Blue left color-clash bar!
      ctx.fillStyle = '#F6CE3B'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#1A4CD6'; ctx.fillRect(0, 0, Math.round(side * 0.52), canvas.height);
      ctx.fillStyle = '#141416'; ctx.fillRect(Math.round(side * 0.52), 0, Math.max(3, base * 0.005), canvas.height);

      ctx.save();
      ctx.fillStyle = '#DFAA18';
      [
        [canvas.width - side * 0.4, side * 0.55, base * 0.042],
        [canvas.width - side * 0.36, side + ih * 0.38, base * 0.032],
        [side * 0.85, side * 0.42, base * 0.022],
        [canvas.width - side * 0.45, side + ih * 0.78, base * 0.026]
      ].forEach(([hx, hy, hr]) => { ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore();

      const mat = Math.round(base * 0.016);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(side - mat, side - mat, iw + mat * 2, ih + mat * 2);
      ctx.strokeStyle = '#141416'; ctx.lineWidth = Math.max(2.6, base * 0.0044);
      ctx.strokeRect(side - mat, side - mat, iw + mat * 2, ih + mat * 2);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const cy = side + ih + mat + Math.round((bot - mat) * 0.5);
      const spH = Math.round((bot - mat) * 0.88);
      const bx = side + iw - Math.round(spH * 0.46);

      const pillW = Math.max(base * 0.4, iw - spH * 1.05), pillH = Math.round(bot * 0.56);
      const pillY = cy - pillH / 2;
      ctx.fillStyle = '#141416';
      rrect(ctx, side - mat, pillY, pillW, pillH, Math.round(pillH * 0.14)); ctx.fill();
      ctx.fillStyle = '#1A4CD6'; ctx.fillRect(side - mat, pillY, Math.max(8, base * 0.016), pillH);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6CE3B';
      ctx.font = `700 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText('NO.03 // NAISHU · 招手叉腰立耳奶鼠', side + base * 0.018, pillY + pillH * 0.24, pillW - base * 0.05);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 ${Math.round(base * 0.023 * fS)}px ${sans}`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'HELLO MILK MOUSE', side + base * 0.018, pillY + pillH * 0.56, pillW - base * 0.05);
      ctx.fillStyle = '#B8C4E0';
      ctx.font = `400 ${Math.round(base * 0.0145 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side + base * 0.018, pillY + pillH * 0.83, pillW - base * 0.05);

      // Cobalt-blue circular pop pedestal behind yellow Naishu so the mouse pops with crisp contrast!
      ctx.save();
      ctx.fillStyle = '#1A4CD6';
      ctx.beginPath(); ctx.arc(bx, cy, Math.round(spH * 0.48), 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#141416'; ctx.lineWidth = Math.max(2, base * 0.0036); ctx.stroke();
      ctx.restore();
      drawNaiwaSprite(ctx, 'naishu', bx, cy, spH * 0.96, spH * 0.96, 'rgba(10, 18, 45, 0.35)');
      return true;
    }

    // 32. 原味奶蛋 · 已老实框 (标志性撞色：朱砂红 × 炭黑 × 明黄 蛋形画窗框 — 极高反差凸显奶蛋!)
    if (frameId === 'art_char_naidan') {
      const side = Math.round(base * (0.11 + pR * 0.34));
      const topH = Math.round(base * 0.11);
      const bot = Math.round(base * 0.35);
      canvas.width = iw + side * 2; canvas.height = ih + topH + bot;
      ctx.fillStyle = '#C62822'; ctx.fillRect(0, 0, canvas.width, topH + ih + Math.round(bot * 0.14));
      ctx.fillStyle = '#151412'; ctx.fillRect(0, topH + ih + Math.round(bot * 0.14), canvas.width, bot);
      ctx.fillStyle = '#F6C915'; ctx.fillRect(0, topH + ih + Math.round(bot * 0.14), canvas.width, Math.max(5, Math.round(base * 0.01)));
      if (grain) drawPaperGrain(ctx, canvas.width, canvas.height, true);

      const archR = Math.round(Math.min(iw, ih) * 0.24);
      ctx.save();
      rrect(ctx, side, topH, iw, ih, archR);
      ctx.save(); ctx.clip();
      ctx.drawImage(img, side, topH, iw, ih);
      ctx.restore();
      ctx.strokeStyle = '#F6C915'; ctx.lineWidth = Math.max(3, base * 0.0055);
      ctx.stroke();
      ctx.restore();

      const bx = canvas.width / 2, spH = Math.round(bot * 0.56);
      const cy = topH + ih + Math.round(bot * 0.44);
      drawNaiwaSprite(ctx, 'naidan', bx, cy, spH, spH, 'rgba(0, 0, 0, 0.55)');

      const ty = topH + ih + Math.round(bot * 0.81);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6C915';
      ctx.font = `800 ${Math.round(base * 0.024 * fS)}px ${sans}`;
      ctx.fillText(customTitle || '原味光滑奶蛋 · ' + ([camStr, filmStr].filter(Boolean).join(' · ') || 'CPU 干烧中'), bx, ty, iw * 0.9);
      ctx.fillStyle = '#B8B0A0';
      ctx.font = `500 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), bx, ty + bot * 0.11, iw * 0.92);
      return true;
    }

    // 33. 奶猫 · 乖巧端坐框 (标志性撞色：炭黑 × 明黄 × 深蛙绿 右侧高反差展框!)
    if (frameId === 'art_char_naimao') {
      const side = Math.round(base * (0.075 + pR * 0.34));
      const bot = Math.round(base * 0.29);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      const splitY = side + ih + Math.round(bot * 0.12);
      ctx.fillStyle = '#141517'; ctx.fillRect(0, 0, canvas.width, splitY);
      ctx.fillStyle = '#F6C915'; ctx.fillRect(0, splitY, canvas.width, bot);
      ctx.fillStyle = '#254D20'; ctx.fillRect(0, splitY, canvas.width, Math.max(6, Math.round(base * 0.012)));

      ctx.strokeStyle = '#F6C915'; ctx.lineWidth = Math.max(2, base * 0.0036);
      ctx.strokeRect(side - 4, side - 4, iw + 8, ih + 8);
      drawImgRounded(ctx, img, side, side, iw, ih, rPx);

      const footTop = splitY + Math.max(6, Math.round(base * 0.012));
      const footH = canvas.height - footTop;
      const cy = footTop + Math.round(footH * 0.5);
      const spH = Math.round(footH * 0.88);
      const bx = side + iw - Math.round(spH * 0.5);
      // Deep moss-green contrast block behind yellow Naimao so the sitting loaf pops cleanly!
      ctx.fillStyle = '#254D20';
      rrect(ctx, bx - spH * 0.54, cy - spH * 0.48, spH * 1.08, spH * 0.96, Math.round(spH * 0.16)); ctx.fill();
      ctx.strokeStyle = '#141517'; ctx.lineWidth = Math.max(2, base * 0.0032); ctx.stroke();
      drawNaiwaSprite(ctx, 'naimao', bx, cy, spH * 0.92, spH * 0.9, 'rgba(0, 0, 0, 0.4)');

      const tw = iw - spH * 1.1;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#254D20';
      ctx.font = `800 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText('NO.05 // NAIMAO · 乖巧端坐大橘奶猫', side, cy - footH * 0.24, tw);
      ctx.fillStyle = '#141517';
      ctx.font = `900 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'POLITE MILK CAT', side, cy + footH * 0.04, tw);
      ctx.fillStyle = '#5C4810';
      ctx.font = `600 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), side, cy + footH * 0.29, tw);
      return true;
    }

    // 34. 奶狗 · 狂笑露齿框 (标志性撞色：焦糖橙棕 × 亮明黄 × 炭黑 复古缝线框!)
    if (frameId === 'art_char_naigou') {
      const side = Math.round(base * (0.08 + pR * 0.32));
      const bot = Math.round(base * 0.31);
      canvas.width = iw + side * 2; canvas.height = ih + side + bot;
      // Rich Caramel-Orange outer collar + Stark Black inner card + Butter-Yellow stitch & divider!
      ctx.fillStyle = '#B85418'; ctx.fillRect(0, 0, canvas.width, canvas.height);

      const inM = Math.round(side * 0.4);
      ctx.fillStyle = '#171514';
      rrect(ctx, inM, inM, canvas.width - inM * 2, canvas.height - inM * 2, Math.round(base * 0.026));
      ctx.fill();

      ctx.strokeStyle = '#F6C915'; ctx.lineWidth = Math.max(1.8, base * 0.0028);
      ctx.setLineDash([Math.round(base * 0.014), Math.round(base * 0.009)]);
      rrect(ctx, inM + 8, inM + 8, canvas.width - (inM + 8) * 2, canvas.height - (inM + 8) * 2, Math.round(base * 0.02));
      ctx.stroke(); ctx.setLineDash([]);

      ctx.strokeStyle = '#F6C915'; ctx.lineWidth = Math.max(2, base * 0.0034);
      rrect(ctx, side - 2, side - 2, iw + 4, ih + 4, Math.max(8, rPx)); ctx.stroke();
      drawImgRounded(ctx, img, side, side, iw, ih, Math.max(8, rPx));

      const footH = bot - inM;
      const cy = side + ih + Math.round(footH * 0.5);
      const spH = Math.round(footH * 0.88);
      const bx = side + Math.round(spH * 0.52);
      drawNaiwaSprite(ctx, 'naigou', bx, cy, spH * 1.05, spH, 'rgba(0, 0, 0, 0.55)');

      const tx = side + Math.round(spH * 1.14), tw = side + iw - tx;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F28E36';
      ctx.font = `700 ${Math.round(base * 0.0155 * fS)}px ${mono}`;
      ctx.fillText('NO.06 // NAIGOU · 狂笑露齿大奶狗', tx, cy - footH * 0.22, tw);
      ctx.fillStyle = '#F6C915';
      ctx.font = `900 ${Math.round(base * 0.026 * fS)}px ${sans}`;
      ctx.fillText(customTitle || [camStr, filmStr].filter(Boolean).join('  ·  ') || 'LAUGHING MILK DOG', tx, cy + footH * 0.05, tw);
      ctx.fillStyle = '#C9C0B5';
      ctx.font = `500 ${Math.round(base * 0.016 * fS)}px ${mono}`;
      ctx.fillText([lensStr, paramStr, dateSig].filter(Boolean).join('  ·  '), tx, cy + footH * 0.3, tw);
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