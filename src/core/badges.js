// ============================================================================
// FrameEXIF Pro 5.0 - 45+ High-DPI Canvas Vector Brand Badges
// ============================================================================
// ===================== 45+ 高清 Canvas 彩色矢量品牌徽标 =====================
function drawBadgeVariant(ctx, variantId, x, y, h, isDarkBg) {
  if (!variantId || variantId === 'none') return 0;
  ctx.save();
  const fg = isDarkBg ? '#ffffff' : '#111111';
  let w = h;

  switch (variantId) {
    case 'zeiss_blue':
      w = h * 1.02;
      ctx.fillStyle = '#0055b8';
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h * 0.92);
      ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.72, x, y + h * 0.92);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${h * 0.34}px "Arial Black", "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('ZEISS', x + w / 2, y + h * 0.42);
      break;
    case 'zeiss_tstar':
      w = h * 1.95;
      ctx.fillStyle = '#0055b8';
      ctx.font = `900 ${h * 0.46}px "Arial Black", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('ZEISS', x, y + h * 0.52);
      ctx.fillStyle = '#e30613';
      ctx.font = `800 ${h * 0.48}px Georgia, serif`;
      ctx.fillText('T*', x + h * 1.42, y + h * 0.52);
      break;
    case 'vivo_word':
      w = h * 1.65;
      ctx.fillStyle = '#415fff';
      ctx.font = `800 ${h * 0.58}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('vivo', x, y + h * 0.52);
      break;
    case 'sony_alpha':
      w = h * 1.1;
      ctx.fillStyle = '#ff5500';
      ctx.font = `italic 800 ${h * 0.96}px Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('α', x + w / 2, y + h * 0.5);
      break;
    case 'sony_gm':
      w = h * 1.05;
      roundRect(ctx, x, y + h * 0.05, w, h * 0.9, h * 0.16);
      ctx.fillStyle = '#f25c05'; ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${h * 0.56}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('G', x + w / 2, y + h * 0.52);
      break;
    case 'sony_word':
      w = h * 1.9;
      ctx.fillStyle = fg;
      ctx.font = `800 ${h * 0.52}px Georgia, "Times New Roman", serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      w=ctx.measureText('SONY').width;ctx.fillText('SONY', x, y + h * 0.52);
      break;
    case 'leica_red':
      w = h;
      ctx.fillStyle = '#e30613';
      ctx.beginPath(); ctx.arc(x + h / 2, y + h / 2, h * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = `italic 700 ${h * 0.31}px Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Leica', x + h / 2, y + h * 0.52);
      break;
    case 'leica_word':
      w = h * 1.9;
      ctx.fillStyle = fg;
      ctx.font = `700 ${h * 0.52}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('LEICA', x, y + h * 0.52);
      break;
    case 'leica_summilux':
      w = h * 2.5;
      ctx.fillStyle = '#e30613';
      ctx.beginPath(); ctx.arc(x + h * 0.22, y + h * 0.5, h * 0.16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = fg;
      ctx.font = `600 ${h * 0.36}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('SUMMILUX', x + h * 0.5, y + h * 0.52);
      break;
    case 'fuji_film':
      w = h * 2.65;
      ctx.fillStyle = fg;
      ctx.font = `900 ${h * 0.45}px "Arial Black", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('FUJI', x, y + h * 0.52);
      ctx.fillStyle = '#e60012'; ctx.fillRect(x + h * 1.24, y + h * 0.24, h * 0.14, h * 0.52);
      ctx.fillStyle = fg; ctx.fillText('FILM', x + h * 1.44, y + h * 0.52);
      break;
    case 'fuji_x':
      w = h * 1.05;
      ctx.strokeStyle = fg; ctx.lineWidth = Math.max(2, h * 0.08);
      ctx.strokeRect(x + 2, y + h * 0.08, w - 4, h * 0.84);
      ctx.fillStyle = fg;
      ctx.font = `900 ${h * 0.56}px Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('X', x + w / 2, y + h * 0.52);
      break;
    case 'fuji_gfx':
      w = h * 1.75;
      ctx.fillStyle = fg;
      ctx.font = `900 ${h * 0.5}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('GFX', x, y + h * 0.52);
      ctx.fillStyle = '#e60012'; ctx.fillRect(x, y + h * 0.78, w * 0.68, h * 0.09);
      break;
    case 'canon_red':
      w = h * 1.85;
      ctx.fillStyle = isDarkBg?'#ff7772':'#bc0024';
      ctx.font = `900 ${h * 0.52}px Georgia, serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('Canon', x, y + h * 0.52);
      break;
    case 'canon_eos':
      w = h * 1.5;
      ctx.fillStyle = fg;
      ctx.font = `italic 900 ${h * 0.54}px "Arial Black", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('EOS', x, y + h * 0.52);
      break;
    case 'canon_eosr':
      w = h * 1.85;
      ctx.fillStyle = fg;
      ctx.font = `italic 900 ${h * 0.5}px "Arial Black", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('EOS', x, y + h * 0.52);
      ctx.fillStyle = isDarkBg?'#ff7772':'#bc0024'; ctx.fillText('R', x + h * 1.28, y + h * 0.52);
      break;
    case 'nikon_yellow':
      w = h;
      ctx.fillStyle = '#ffe100'; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#111111';
      ctx.font = `italic 900 ${h * 0.32}px "Arial Black", sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Nikon', x + w / 2, y + h * 0.52);
      break;
    case 'nikon_z':
      w = h * 1.05;
      ctx.fillStyle = '#111'; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#ffe100';
      ctx.font = `italic 900 ${h * 0.62}px "Arial Black", sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Z', x + w / 2, y + h * 0.52);
      break;
    case 'nikon_nikkor':
      w = h * 2.1;
      ctx.fillStyle = fg;
      ctx.font = `800 ${h * 0.44}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('NIKKOR', x, y + h * 0.48);
      ctx.fillStyle = '#eab308'; ctx.fillRect(x, y + h * 0.74, w * 0.92, h * 0.09);
      break;
    case 'hassel_h':
      w = h * 0.9;
      ctx.fillStyle = '#ff6a00';
      ctx.font = `900 ${h * 0.88}px "Helvetica Neue", Arial, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('H', x + w / 2, y + h * 0.53);
      break;
    case 'hassel_word': {
      ctx.font='italic 700 '+h*.61+'px Georgia, serif';ctx.fillStyle=fg;
      ctx.textBaseline='middle';ctx.textAlign='left';
      w=0;for(const ch of 'HASSELBLAD'){if(w)w+=h*.14;ctx.fillText(ch,x+w,y+h*.54);w+=ctx.measureText(ch).width}break;
    }
    case 'mi_orange':
      w = h;
      roundRect(ctx, x, y + h * 0.05, h * 0.9, h * 0.9, h * 0.28);
      ctx.fillStyle = '#ff6900'; ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `800 ${h * 0.45}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('MI', x + h * 0.45, y + h * 0.52);
      break;
    case 'mi_leica':
      w = h * 2.05;
      roundRect(ctx, x, y + h * 0.08, h * 0.84, h * 0.84, h * 0.24);
      ctx.fillStyle = '#ff6900'; ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `800 ${h * 0.4}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('MI', x + h * 0.42, y + h * 0.52);
      ctx.fillStyle = '#e30613';
      ctx.beginPath(); ctx.arc(x + h * 1.5, y + h * 0.5, h * 0.44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `italic 700 ${h * 0.28}px Georgia, serif`;
      ctx.fillText('Leica', x + h * 1.5, y + h * 0.52);
      break;
    case 'oppo_word':
      w = h * 1.75;
      ctx.fillStyle = '#008c46';
      ctx.font = `800 ${h * 0.5}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('OPPO', x, y + h * 0.52);
      break;
    case 'oneplus_box':
      w = h;
      ctx.strokeStyle = '#eb0028'; ctx.lineWidth = Math.max(2, h * 0.08);
      ctx.strokeRect(x + h * 0.08, y + h * 0.08, h * 0.84, h * 0.84);
      ctx.fillStyle = '#eb0028';
      ctx.font = `800 ${h * 0.52}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('1+', x + h * 0.5, y + h * 0.54);
      break;
    case 'huawei_xmage':
      w = h * 1.85;
      ctx.fillStyle = '#cf0a2c';
      ctx.font = `800 ${h * 0.46}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('XMAGE', x, y + h * 0.52);
      break;
    case 'huawei_word':
      w = h * 2.1;
      ctx.fillStyle = fg;
      ctx.font = `700 ${h * 0.42}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('HUAWEI', x, y + h * 0.52);
      break;
    case 'honor_grad':
      w = h * 1.85;
      const g = ctx.createLinearGradient(x, y, x + w, y);
      g.addColorStop(0, '#00a1e9'); g.addColorStop(0.5, '#7c3aed'); g.addColorStop(1, '#ec4899');
      ctx.fillStyle = g;
      ctx.font = `800 ${h * 0.46}px "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('HONOR', x, y + h * 0.52);
      break;
    case 'samsung_blue':
      w = h * 1.9;
      ctx.fillStyle = '#1428a0';
      ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w * 0.48, h * 0.36, -0.12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `800 ${h * 0.28}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('SAMSUNG', x + w / 2, y + h * 0.52);
      break;
    case 'samsung_galaxy':
      w = h * 1.85;
      ctx.fillStyle = fg;
      ctx.font = `600 ${h * 0.48}px -apple-system, sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('Galaxy', x, y + h * 0.52);
      break;
    case 'google_g':
      w = h;
      const cx = x + h / 2, cy = y + h / 2, r = h * 0.42, lw = Math.max(2, h * 0.16);
      ctx.lineWidth = lw;
      [
        ['#ea4335', -Math.PI * 0.78, -Math.PI * 0.2],
        ['#fbbc05', Math.PI * 0.78, Math.PI * 1.22],
        ['#34a853', Math.PI * 0.2, Math.PI * 0.78],
        ['#4285f4', -Math.PI * 0.05, Math.PI * 0.25]
      ].forEach(([col, a1, a2]) => { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(cx, cy, r, a1, a2); ctx.stroke(); });
      ctx.strokeStyle = '#4285f4'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r + lw * 0.3, cy); ctx.stroke();
      break;
    case 'google_pixel':
      w = h * 1.5;
      ctx.fillStyle = fg;
      ctx.font = `600 ${h * 0.5}px -apple-system, sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('Pixel', x, y + h * 0.52);
      break;
    case 'ricoh_gr':
      w = h * 1.1;
      ctx.strokeStyle = fg; ctx.lineWidth = Math.max(2, h * 0.07);
      ctx.strokeRect(x + 2, y + h * 0.1, w - 4, h * 0.8);
      ctx.fillStyle = fg;
      ctx.font = `900 ${h * 0.52}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('GR', x + w / 2, y + h * 0.52);
      break;
    case 'ricoh_word':
      w = h * 1.9;
      ctx.fillStyle = '#cf0a2c';
      ctx.font = `900 ${h * 0.48}px "Arial Black", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('RICOH', x, y + h * 0.52);
      break;
    case 'pentax_red':
      w = h * 1.95;
      ctx.fillStyle = '#c8102e';
      ctx.font = `900 ${h * 0.45}px "Arial Black", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('PENTAX', x, y + h * 0.52);
      break;
    case 'lumix_red':
      w = h * 1.8;
      ctx.fillStyle = '#c8102e';
      ctx.font = `900 ${h * 0.46}px sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('LUMIX', x, y + h * 0.52);
      break;
    case 'lumix_l2':
      w = h * 1.1;
      ctx.strokeStyle = fg; ctx.lineWidth = Math.max(2, h * 0.07);
      ctx.strokeRect(x + 2, y + h * 0.08, w - 4, h * 0.84);
      ctx.fillStyle = fg;
      ctx.font = `800 ${h * 0.52}px Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('L²', x + w / 2, y + h * 0.54);
      break;
    case 'om_sys':
      w = h * 1.5;
      ctx.fillStyle = '#0055a5';
      ctx.font = `900 ${h * 0.5}px sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('OM', x, y + h * 0.52);
      break;
    case 'olympus_gold':
      w = h * 2.15;
      ctx.fillStyle = '#003c71';
      ctx.font = `800 ${h * 0.4}px sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('OLYMPUS', x, y + h * 0.44);
      ctx.fillStyle = '#eab308'; ctx.fillRect(x, y + h * 0.72, w * 0.95, h * 0.1);
      break;
    case 'sigma_sym':
      w = h * 0.9;
      ctx.fillStyle = fg;
      ctx.font = `700 ${h * 0.82}px Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Σ', x + w / 2, y + h * 0.52);
      break;
    case 'sigma_art':
      w = h;
      ctx.strokeStyle = fg; ctx.lineWidth = Math.max(2, h * 0.07);
      ctx.beginPath(); ctx.arc(x + h / 2, y + h / 2, h * 0.44, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = fg;
      ctx.font = `800 ${h * 0.52}px Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('A', x + h / 2, y + h * 0.54);
      break;
    case 'apple_logo':
      w = h * 0.9;
      ctx.fillStyle = fg;
      ctx.font = `700 ${h * 0.78}px -apple-system, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('iPhone', x + w / 2, y + h * 0.52);
      break;
    case 'apple_shot':
      w = h * 2.7;
      ctx.fillStyle = fg;
      ctx.font = `600 ${h * 0.34}px -apple-system, sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('Shot on iPhone', x, y + h * 0.52);
      break;
    case 'dji_word':
      w = h * 1.25;
      ctx.fillStyle = fg;
      ctx.font = `italic 900 ${h * 0.58}px sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('DJI', x, y + h * 0.52);
      break;
    case 'gopro_bars':
      w = h * 1.85;
      ctx.fillStyle = fg;
      ctx.font = `800 ${h * 0.42}px sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('GoPro', x, y + h * 0.36);
      ['#009fdf', '#005eb8', '#003087', '#94a3b8'].forEach((c, i) => {
        ctx.fillStyle = c; ctx.fillRect(x + i * (h * 0.36), y + h * 0.65, h * 0.3, h * 0.2);
      });
      break;
    case 'insta360_yellow':
      w = h * 2.1;
      ctx.fillStyle = '#facc15';
      roundRect(ctx, x, y + h * 0.15, w, h * 0.7, h * 0.16); ctx.fill();
      ctx.fillStyle = '#111';
      ctx.font = `800 ${h * 0.38}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Insta360', x + w / 2, y + h * 0.52);
      break;
    case 'phaseone_word':
      w = h * 2.3;
      ctx.fillStyle = fg;
      ctx.font = `700 ${h * 0.36}px sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('PHASE ONE', x, y + h * 0.52);
      break;
    case 'kodak_k':
      w = h;
      ctx.fillStyle = '#ffb800'; ctx.fillRect(x, y, h, h);
      ctx.fillStyle = '#e30613';
      ctx.font = `900 ${h * 0.55}px "Arial Black", sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('K', x + h * 0.5, y + h * 0.53);
      break;
    case 'kodak_word':
      w = h * 2.0;
      ctx.fillStyle = '#e30613';
      ctx.font = `900 ${h * 0.48}px "Arial Black", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('KODAK', x, y + h * 0.52);
      break;
    case 'polaroid_rainbow':
      w = h * 1.1;
      ['#3b82f6', '#22c55e', '#facc15', '#f97316', '#ef4444'].forEach((c, i) => {
        ctx.fillStyle = c; ctx.fillRect(x, y + h * 0.1 + i * (h * 0.16), w, h * 0.16);
      });
      break;
    default:
      w = 0;
  }
  ctx.restore();
  return w;
}

function measureBadgeWidth(variantId, h) {
  if (!variantId || variantId === 'none') return 0;
  const tmp = document.createElement('canvas');
  tmp.width = 4; tmp.height = 4;
  return drawBadgeVariant(tmp.getContext('2d'), variantId, 0, 0, h, false);
}

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

const exposure408=['focal','aperture','shutter','iso'];

function getBrandVariants(brandId) {
  const b = BRANDS.find(x => x.id === brandId);
  return b ? b.variants : [{ id: 'none', label: '无徽标' }];
}
