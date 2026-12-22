// ============================================================================
// FrameEXIF Pro 5.0 - Pure Binary EXIF + XMP Parser (JPEG / PNG / WebP)
// ============================================================================
// ===================== 纯原生二进制 EXIF + XMP 解析器 =====================
async function metadata403(file){
 const out={};
 const chunk=async(pos,size)=>new DataView(await file.slice(pos,pos+size).arrayBuffer());
 try{
  const head=await chunk(0,32);
  if(head.byteLength<12)return out;
  const png=head.getUint32(0)===0x89504e47,web=readAscii(head,0,4)==='RIFF'&&readAscii(head,8,4)==='WEBP';
  const jpeg=head.getUint16(0)===0xffd8;
  if(!png&&!web&&!jpeg)return out;
  let pos=png?8:web?12:2,budget=8388608;
  for(let i=0;i<2048&&pos+4<=file.size&&budget>0;i++){
   const h=await chunk(pos,8);
   let length,start,kind;
   if(jpeg){
    if(h.getUint8(0)!==255)break;
    const m=h.getUint8(1);
    if(m===255){pos++;continue}
    if(m===218||m===217)break;
    if(m>=208&&m<=216||m===1){pos+=2;continue}
    length=h.getUint16(2)-2;start=pos+4;pos=start+length;
    if(length<0||pos>file.size)break;
    if(m!==225)continue;
    kind='APP1'
   }else{
    if(h.byteLength<8)break;
    kind=readAscii(h,png?4:0,4);
    if(kind==='IEND')break;
    length=h.getUint32(png?0:4,web);start=pos+8;pos=start+length+(png?4:length%2);
    if(start+length>file.size)break;
    if(!['eXIf','EXIF','XMP ','iTXt'].includes(kind))continue
   }
   if(!length||length>budget)continue;
   budget-=length;
   const data=await chunk(start,length);
   const isExif=readAscii(data,0,6)==='Exif\0\0';
   if(isExif||kind==='EXIF'||kind==='eXIf'){
    try{parseTiff(data,isExif?6:0,out)}catch{}
   }else if(kind!=='iTXt'||readAscii(data,0,22).startsWith('XML:com.adobe.xmp')){
    parseXmpFallback(decodeUtf8(new Uint8Array(data.buffer)),out)
   }
  }
 }catch{out.failed=true}
 for(const k of ['FNumber','ExposureTime','ISO','FocalLength','FocalLength35'])if(!Number.isFinite(out[k])||out[k]<=0)delete out[k];
 return out
}

function readAscii(view, start, length) {
  let s = '';
  const end = Math.min(view.byteLength, start + length);
  for (let i = start; i < end; i++) {
    const c = view.getUint8(i);
    if (c === 0 && length > 6) break;
    s += String.fromCharCode(c);
  }
  return s;
}
function decodeUtf8(bytes) { try { return new TextDecoder('utf-8').decode(bytes); } catch { return ''; } }

function parseTiff(view, tiffStart, out) {
  if (tiffStart + 8 > view.byteLength) return;
  const byteOrder = view.getUint16(tiffStart, false);
  const le = byteOrder === 0x4949;
  if (!le && byteOrder !== 0x4D4D) return;
  if (view.getUint16(tiffStart + 2, le) !== 0x002A) return;
  const ifd0Offset = view.getUint32(tiffStart + 4, le);

  const visited=new Set();const readIfd = (dirOffset) => {if(!dirOffset||visited.has(dirOffset)||visited.size>=6)return;visited.add(dirOffset);
    const pos = tiffStart + dirOffset;
    if (pos + 2 > view.byteLength) return;
    const count = view.getUint16(pos, le);
    for (let i = 0; i < count; i++) {
      const entry = pos + 2 + i * 12;
      if (entry + 12 > view.byteLength) break;
      const tag = view.getUint16(entry, le);
      const type = view.getUint16(entry + 2, le);
      const num = view.getUint32(entry + 4, le);
      const valOff = entry + 8;
      if (tag === 0x8769) { readIfd(view.getUint32(valOff, le)); continue; }
      const val = readTagValue(view, tiffStart, type, num, valOff, le);
      if (val === null || val === undefined) continue;

      if (tag === 0x010F) out.Make = String(val).trim();
      else if (tag === 0x0110) out.Model = String(val).trim();
      else if (tag === 0x829A) out.ExposureTime = val;
      else if (tag === 0x829D) out.FNumber = val;
      else if (tag === 0x8827) out.ISO = Array.isArray(val) ? val[0] : val;
      else if (tag === 0x920A) out.FocalLength = val;
      else if (tag === 0xA405) out.FocalLength35 = val;
      else if (tag === 0xA434) out.LensModel = String(val).trim();
      else if (tag === 0x9003) out.DateTimeOriginal = String(val).trim();
      else if (tag === 0x0132 && !out.DateTimeOriginal) out.DateTimeOriginal = String(val).trim();
    }
  };
  readIfd(ifd0Offset);
}

function readTagValue(view, tiffStart, type, num, valOff, le) {
  const sizes = { 1:1, 2:1, 3:2, 4:4, 5:8, 7:1, 9:4, 10:8 };
  const unit = sizes[type];
  if (!unit||!num||num>8192) return null;
  const total = unit * num;
  const dataPos = total <= 4 ? valOff : tiffStart + view.getUint32(valOff, le);
  if (dataPos < 0 || dataPos + total > view.byteLength) return null;
  if (type === 2) {
    let s = '';
    for (let i = 0; i < num; i++) { const c = view.getUint8(dataPos + i); if (c === 0) break; s += String.fromCharCode(c); }
    return s;
  }
  if (type === 3) return view.getUint16(dataPos, le);
  if (type === 4) return view.getUint32(dataPos, le);
  if (type === 5) { const n = view.getUint32(dataPos, le), d = view.getUint32(dataPos + 4, le); return d ? n / d : null; }
  if (type === 10) { const n = view.getInt32(dataPos, le), d = view.getInt32(dataPos + 4, le); return d ? n / d : null; }
  return null;
}

function parseXmpFallback(str, out) {
  const get = (re) => { const m = str.match(re); return m ? m[1].trim() : null; };
  if (!out.Make) out.Make = get(/tiff:Make="([^"]+)"/) || get(/<tiff:Make>([^<]+)<\/tiff:Make>/);
  if (!out.Model) out.Model = get(/tiff:Model="([^"]+)"/) || get(/<tiff:Model>([^<]+)<\/tiff:Model>/);
  if (!out.LensModel) out.LensModel = get(/aux:Lens="([^"]+)"/) || get(/exifEX:LensModel="([^"]+)"/);
  if (!out.ISO) { const v = get(/exif:ISOSpeedRatings[^>]*>[\s\S]*?<rdf:li>(\d+)<\/rdf:li>/); if (v) out.ISO = +v; }
  if (!out.FNumber) { const v = get(/exif:FNumber="([^"]+)"/); if (v) out.FNumber = evalFrac(v); }
  if (!out.ExposureTime) { const v = get(/exif:ExposureTime="([^"]+)"/); if (v) out.ExposureTime = evalFrac(v); }
  if (!out.FocalLength) { const v = get(/exif:FocalLength="([^"]+)"/); if (v) out.FocalLength = evalFrac(v); }
}
function evalFrac(s) { if (s.includes('/')) { const [a,b] = s.split('/').map(Number); return b ? a/b : null; } return Number(s) || null; }
function formatShutter(t) { if (!t || t <= 0) return ''; if (t >= 0.5) return `${Number(t.toFixed(1))}s`; return `1/${Math.round(1/t)}s`; }

function matchBrandId(makeStr, modelStr) {
  const txt = `${makeStr || ''} ${modelStr || ''}`.toUpperCase();
  if (txt.includes('SONY') || txt.includes('ILCE') || txt.includes('DSC-')) return 'SONY';
  if (txt.includes('VIVO') || txt.includes('IQOO')) return 'vivo';
  if (txt.includes('FUJI')) return 'FUJIFILM';
  if (txt.includes('LEICA')) return 'LEICA';
  if (txt.includes('CANON')) return 'Canon';
  if (txt.includes('NIKON')) return 'Nikon';
  if (txt.includes('HASSELBLAD')) return 'HASSELBLAD';
  if (txt.includes('APPLE') || txt.includes('IPHONE')) return 'Apple';
  if (txt.includes('XIAOMI') || txt.includes('REDMI')) return 'Xiaomi';
  if (txt.includes('ONEPLUS')) return 'OnePlus';
  if (txt.includes('OPPO') || txt.includes('REALME')) return 'OPPO';
  if (txt.includes('HUAWEI')) return 'HUAWEI';
  if (txt.includes('HONOR')) return 'HONOR';
  if (txt.includes('SAMSUNG') || txt.includes('SM-')) return 'Samsung';
  if (txt.includes('GOOGLE') || txt.includes('PIXEL')) return 'Google';
  if (txt.includes('PENTAX')) return 'PENTAX';
  if (txt.includes('RICOH')) return 'RICOH';
  if (txt.includes('PANASONIC') || txt.includes('LUMIX')) return 'LUMIX';
  if (txt.includes('OM DIGITAL') || txt.includes('OM SYSTEM')) return 'OM SYSTEM';
  if (txt.includes('OLYMPUS')) return 'OLYMPUS';
  if (txt.includes('SIGMA')) return 'SIGMA';
  if (txt.includes('DJI') || txt.includes('FC3') || txt.includes('OSMO')) return 'DJI';
  if (txt.includes('GOPRO') || txt.includes('HERO')) return 'GoPro';
  if (txt.includes('INSTA360')) return 'Insta360';
  if (txt.includes('PHASE ONE')) return 'Phase One';
  if (txt.includes('KODAK')) return 'Kodak';
  if (txt.includes('POLAROID')) return 'Polaroid';
  if (txt.includes('ZEISS')) return 'ZEISS';
  return 'CUSTOM';
}

function getDefaultVariant(brandId) {
  const b = BRAND_MAP[brandId];
  return (b && b.variants && b.variants[0]) ? b.variants[0].id : 'none';
}


function formatExposureInput(key, val) {
  const v = String(val || '').trim();
  if (!v) return '';
  if (!/^\d+(?:\.\d+|\/\d+)?$/.test(v)) return v;
  if (key === 'focal') return v + 'mm';
  if (key === 'aperture') return 'F' + v;
  if (key === 'iso') return 'ISO' + v;
  if (key === 'shutter') return v + 's';
  return v;
}

async function parsePhotoMetadata(file) {
  const raw = await metadata403(file);
  const res = {
    brand: 'CUSTOM',
    badgeVariant: 'none',
    model: '',
    focal: '',
    aperture: '',
    shutter: '',
    iso: '',
    lens: '',
    date: '',
    detectedCount: 0,
    metadataError: !!raw.failed
  };
  let count = 0;
  if (raw.Make || raw.Model) {
    res.brand = matchBrandId(raw.Make || '', raw.Model || '');
    res.badgeVariant = getDefaultVariant(res.brand);
    if (raw.Model) {
      res.model = String(raw.Model).trim();
      count++;
    } else if (res.brand !== 'CUSTOM') {
      count++;
    }
  }
  const fl = raw.FocalLength35 || raw.FocalLength;
  if (fl) { res.focal = Math.round(fl) + 'mm'; count++; }
  if (raw.FNumber) { res.aperture = 'F' + Number(raw.FNumber.toFixed(1)); count++; }
  if (raw.ExposureTime) { res.shutter = formatShutter(raw.ExposureTime); count++; }
  if (raw.ISO) { res.iso = 'ISO' + Math.round(raw.ISO); count++; }
  if (raw.LensModel) { res.lens = String(raw.LensModel).trim(); count++; }
  if (raw.DateTimeOriginal) {
    const m = String(raw.DateTimeOriginal).match(/(\d{4})[:\/-](\d{2})[:\/-](\d{2})/);
    if (m) { res.date = m[1] + '.' + m[2] + '.' + m[3]; count++; }
  }
  res.detectedCount = count;
  return res;
}
