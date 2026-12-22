
// ===================== 28+ 品牌与「同品牌多标识」配置 =====================
const BRANDS = [
  { id: 'SONY', label: 'SONY (索尼)', variants: [
    { id: 'sony_alpha', label: '朱红 α 标' },
    { id: 'sony_gm', label: 'G Master 橙标' },
    { id: 'zeiss_blue', label: 'ZEISS 蓝标' },
    { id: 'sony_word', label: 'SONY 字标' }
  ]},
  { id: 'vivo', label: 'vivo (蔡司联名)', variants: [
    { id: 'zeiss_blue', label: 'ZEISS 蓝标' },
    { id: 'zeiss_tstar', label: 'ZEISS T* 红标' },
    { id: 'vivo_word', label: 'vivo 经典标' }
  ]},
  { id: 'FUJIFILM', label: 'FUJIFILM (富士)', variants: [
    { id: 'fuji_film', label: 'FUJIFILM 红杠' },
    { id: 'fuji_x', label: 'X-Series 标' },
    { id: 'fuji_gfx', label: 'GFX 中画幅' }
  ]},
  { id: 'LEICA', label: 'LEICA (徕卡)', variants: [
    { id: 'leica_red', label: '徕卡可乐红标' },
    { id: 'leica_word', label: 'LEICA 经典字标' },
    { id: 'leica_summilux', label: 'SUMMILUX 铭文' }
  ]},
  { id: 'Canon', label: 'Canon (佳能)', variants: [
    { id: 'canon_red', label: 'Canon 红标' },
    { id: 'canon_eos', label: 'EOS 经典标' },
    { id: 'canon_eosr', label: 'EOS R 红线标' }
  ]},
  { id: 'Nikon', label: 'Nikon (尼康)', variants: [
    { id: 'nikon_yellow', label: '尼康黄黑标' },
    { id: 'nikon_z', label: 'Nikon Z 标' },
    { id: 'nikon_nikkor', label: 'NIKKOR 尼克尔' }
  ]},
  { id: 'HASSELBLAD', label: 'HASSELBLAD (哈苏)', variants: [
    { id: 'hassel_h', label: '哈苏橙 H 标' },
    { id: 'hassel_word', label: 'HASSELBLAD 字标' }
  ]},
  { id: 'Xiaomi', label: 'Xiaomi (小米徕卡)', variants: [
    { id: 'mi_leica', label: 'Xiaomi × Leica' },
    { id: 'mi_orange', label: 'MI 橙色方标' },
    { id: 'leica_red', label: '徕卡红圆标' }
  ]},
  { id: 'OPPO', label: 'OPPO (哈苏联名)', variants: [
    { id: 'hassel_h', label: '哈苏橙 H 标' },
    { id: 'oppo_word', label: 'OPPO 经典标' }
  ]},
  { id: 'OnePlus', label: 'OnePlus (一加)', variants: [
    { id: 'oneplus_box', label: '1+ 红框标' },
    { id: 'hassel_h', label: '哈苏橙 H 标' }
  ]},
  { id: 'HUAWEI', label: 'HUAWEI (华为)', variants: [
    { id: 'huawei_xmage', label: 'XMAGE 红标' },
    { id: 'huawei_word', label: 'HUAWEI 标' },
    { id: 'leica_red', label: '徕卡联名红标' }
  ]},
  { id: 'Apple', label: 'Apple (iPhone)', variants: [
    { id: 'apple_logo', label: ' 苹果标' },
    { id: 'apple_shot', label: 'Shot on iPhone' }
  ]},
  { id: 'HONOR', label: 'HONOR (荣耀)', variants: [
    { id: 'honor_grad', label: 'HONOR 渐变标' }
  ]},
  { id: 'Samsung', label: 'Samsung (三星)', variants: [
    { id: 'samsung_blue', label: 'Samsung 蓝椭圆' },
    { id: 'samsung_galaxy', label: 'Galaxy 字标' }
  ]},
  { id: 'Google', label: 'Google (Pixel)', variants: [
    { id: 'google_g', label: 'Google 四色 G' },
    { id: 'google_pixel', label: 'Pixel 字标' }
  ]},
  { id: 'RICOH', label: 'RICOH (理光 GR)', variants: [
    { id: 'ricoh_gr', label: 'GR 经典方框' },
    { id: 'ricoh_word', label: 'RICOH 红标' }
  ]},
  { id: 'PENTAX', label: 'PENTAX (宾得)', variants: [
    { id: 'pentax_red', label: 'PENTAX 红标' }
  ]},
  { id: 'LUMIX', label: 'LUMIX (松下)', variants: [
    { id: 'lumix_red', label: 'LUMIX 红标' },
    { id: 'lumix_l2', label: 'L² 徕卡联盟' }
  ]},
  { id: 'OM SYSTEM', label: 'OM SYSTEM (奥之心)', variants: [
    { id: 'om_sys', label: 'OM SYSTEM 标' },
    { id: 'olympus_gold', label: 'OLYMPUS 金线' }
  ]},
  { id: 'OLYMPUS', label: 'OLYMPUS (奥林巴斯)', variants: [
    { id: 'olympus_gold', label: 'OLYMPUS 金线' },
    { id: 'om_sys', label: 'OM SYSTEM 标' }
  ]},
  { id: 'SIGMA', label: 'SIGMA (适马)', variants: [
    { id: 'sigma_sym', label: 'Σ 适马标' },
    { id: 'sigma_art', label: 'SIGMA Art 标' }
  ]},
  { id: 'DJI', label: 'DJI (大疆)', variants: [
    { id: 'dji_word', label: 'DJI 斜体标' },
    { id: 'hassel_h', label: '哈苏联合标' }
  ]},
  { id: 'GoPro', label: 'GoPro (运动相机)', variants: [
    { id: 'gopro_bars', label: 'GoPro 蓝灰格' }
  ]},
  { id: 'Insta360', label: 'Insta360 (影石)', variants: [
    { id: 'insta360_yellow', label: 'Insta360 黄标' }
  ]},
  { id: 'Phase One', label: 'Phase One (飞思)', variants: [
    { id: 'phaseone_word', label: 'PHASE ONE 标' }
  ]},
  { id: 'Kodak', label: 'Kodak (柯达)', variants: [
    { id: 'kodak_k', label: 'Kodak 红黄 K' },
    { id: 'kodak_word', label: 'KODAK 字标' }
  ]},
  { id: 'Polaroid', label: 'Polaroid (拍立得)', variants: [
    { id: 'polaroid_rainbow', label: '彩虹五色标' }
  ]},
  { id: 'ZEISS', label: 'ZEISS (纯蔡司)', variants: [
    { id: 'zeiss_blue', label: 'ZEISS 蓝标' },
    { id: 'zeiss_tstar', label: 'ZEISS T* 红标' }
  ]},
  { id: 'CUSTOM', label: '自定义 / 无品牌', variants: [
    { id: 'none', label: '无徽标' }
  ]}
];

const uniqueMarks=new Map();
for(const b of BRANDS)for(const v of b.variants){
 const row=uniqueMarks.get(v.id)||{...v,keys:[]};
 row.keys.push(b.label,v.label);
 uniqueMarks.set(v.id,row);
}
function setupPicker(){
 const sheet=document.createElement('dialog');sheet.id='markSheet';
 sheet.innerHTML='<header><strong id="markTitle"></strong><small id="markCount"></small><button aria-label="关闭">×</button></header><input type="search" placeholder="搜索品牌或徽标" aria-label="搜索品牌或徽标"><div id="markList"></div>';
 sheet.setAttribute('aria-labelledby','markTitle');document.body.append(sheet);
 const query=sheet.querySelector('input'),grid=$('markList');
 sheet.querySelector('button').onclick=()=>sheet.close();
 sheet.onclick=e=>{if(e.target===sheet&&e.clientY<sheet.getBoundingClientRect().top)sheet.close()};
 const norm=s=>s.toLowerCase().replace(/[\s_·-]/g,'');
 for(const key of ['badgeSelect','inBrand']){
  const sel=$(key),marks=key==='badgeSelect',btn=document.createElement('button');
  sel.style.setProperty('display','none','important');
  btn.id=key+'Open';btn.className='pickOpen';btn.setAttribute('aria-haspopup','dialog');sel.after(btn);
  const rows=marks?[...uniqueMarks.values()]:BRANDS;
  btn.onclick=()=>{
   $('markTitle').textContent=marks?'选择徽标':'相机品牌';
   query.value='';query.placeholder=marks?'搜索当前品牌徽标':'搜索相机品牌';
   function build(){
    grid.replaceChildren();
    const list=rows.filter(r=>!marks||BRAND_MAP[current401().make]?.variants.some(v=>v.id===r.id)).filter(r=>norm([r.label,r.id,...(r.keys||[]),['om_sys','olympus_gold','OM SYSTEM','OLYMPUS'].includes(r.id)?'奥巴 奥林巴斯 奥之心 Olympus OM System':''].join(' ')).includes(norm(query.value)));
    $('markCount').textContent=list.length+(marks?' 款':' 项');
    for(const r of list){
     const cell=document.createElement('button');cell.dataset.pick=r.id;
     cell.setAttribute('aria-pressed',r.id===sel.value);
     const id=marks?r.id:r.variants.find(v=>v.id!=='zeiss_blue'&&v.id!=='zeiss_tstar'&&v.id!=='hassel_h')?.id||r.variants[0].id;
     if(id!=='none'){
      const cv=surface(360,108),ctx=cv.getContext('2d'),w=measureBadgeWidth(id,66);
      const k=Math.min(1,310/Math.max(1,w));ctx.translate(180,54);ctx.scale(k,k);
      drawBadgeVariant(ctx,id,-w/2,-33,66,false);cell.append(cv);
     }else cell.append('—');
     const label=document.createElement('span');label.textContent=r.label.replace(' ','');cell.append(label);
     cell.onclick=()=>{sel.value=r.id;sel.dispatchEvent(new Event('change',{bubbles:true}));syncPick();sheet.close()};
     grid.append(cell)
    }
    grid.scrollTop=0;
    if(!list.length)grid.innerHTML='<p>没有匹配项，试试其他品牌名</p>';
   }
   query.oninput=build;build();sheet.showModal();
   grid.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
  };
 }
 syncPick()
}
function syncPick(){sync401()}
const BRAND_MAP = Object.fromEntries(BRANDS.map(b => [b.id, b]));

// ===================== 18 款经典相框风格 =====================
const creative = [
  ['palette','影像色卡','● ● ● ●','#f7f4ed','#876650'],
  ['halo','拾色光晕','AURA','linear-gradient(120deg,#234654,#c78669)'],
  ['stamp','旅行邮票','POST','#eadfc5','#874630'],
  ['ticket','电影票根','TICKET','#f7cd83','#342625'],
  ['paper','手撕相纸','PAPER','#475544'],
  ['finder','取景器','⌜  +  ⌟','#171919','#b5fa86'],
  ['mat','立体卡纸','MAT','#ded9ce','#504437'],
  ['slide','幻灯片框','SLIDE','#a33020'],
  ['spine','书脊侧标','FOLIO','#132d49'],
  ['story','光影故事','9 : 16','linear-gradient(145deg,#80466c,#1d182c)']
].map(([id,name,tag,bg,color]) => ({id,name,tag,bg,color,cat:'creative'}));

const collection = [
  ['airmail','航空信封','AIR MAIL','#fff7e4','#aa3735'],
  ['rings','线圈手帐','NOTES','#f6ede1','#493a2f'],
  ['draft','建筑蓝图','GRID','#144778'],
  ['deco','黑金装饰画','◆ ART ◆','#191921','#dbc082'],
  ['strip','暗房接触印相','CONTACT','#24201c','#ffbe62'],
  ['mirror','镜像延展','MIRROR','#384045'],
  ['player','音乐封面','▶ ━━●─','#191b22','#96eebb'],
  ['stitch','牛仔缝线','DENIM','#314962','#f4d198'],
  ['sunset','落日渐层','DUSK','linear-gradient(125deg,#44336c,#e68b68)'],
  ['peak','红日山印','●  PEAK','#f9f8f3','#bd351c'],
  ['tape','和纸胶带','WASHI','#ebe2ce','#374b43'],
  ['spectrum','彩虹线谱','PRISM','#151417','#ffb4cd']
].map(([id,name,tag,bg,color]) => ({id,name,tag,bg,color,cat:'collection'}));

function decoratePrint(c,item,x,y,w,h,pad) {
  const id=state.style;
  const {width,height}=c.canvas;
  const unit=Math.min(w,h);
  c.save();
  function line(x1,y1,x2,y2,color,weight) {
    c.beginPath();
    c.moveTo(x1,y1);
    c.lineTo(x2,y2);
    c.strokeStyle=color;
    c.lineWidth=weight;
    c.stroke();
  }
  function circle(cx,cy,r,color) {
    c.fillStyle=color;
    c.beginPath();
    c.arc(cx,cy,r,0,2*Math.PI);
    c.fill();
  }
  function border(inset,color,weight) {
    c.strokeStyle=color;
    c.lineWidth=weight;
    c.strokeRect(inset,inset,width-2*inset,height-2*inset);
  }
  if(id==='airmail') {
    for(let i=0;i<4;i++){
      const length=i%2?height:width;
      for(let j=0;j<length/(unit*.085);j++){
        const left=j*unit*.085;
        line(left,0,left+pad*.26,pad*.26,j%2?'#244e87':'#c84b42',unit*.032);
      }
      c.translate(length,0);
      c.rotate(Math.PI/2);
    }
  }
  if(id==='rings'){
    line(x*.8,0,x*.8,height,'#cf8e82',unit*.002);
    const count=Math.max(3,Math.round(h/(unit*.09)));
    for(let i=0;i<count;i++){
      const cy=y+h*(i+.5)/count;
      circle(x*.49,cy,unit*.019,'#463d34');
      c.lineCap='round';
      line(0,cy,x*.49,cy,'#957452',unit*.016);
      line(0,cy-unit*.004,x*.49,cy-unit*.004,'#ffe5ac',unit*.005);
    }
  }
  if(id==='draft'){
    const step=unit*.042;
    for(let i=0;i<width/step;i++) line(i*step,0,i*step,height,'#cdfaff33',unit*.0015);
    for(let i=0;i<height/step;i++) line(0,i*step,width,i*step,'#cdfaff33',unit*.0015);
    for(const a of [x,x+w]) for(const b of [y,y+h]){
      line(a-pad*.55,b,a+pad*.55,b,'white',unit*.002);
      line(a,b-pad*.55,a,b+pad*.55,'white',unit*.002);
    }
  }
  if(id==='deco'){
    border(pad*.32,'#caa96c',unit*.004);
    border(pad*.46,'#caa96c',unit*.0015);
    for(const a of [pad*.39,width-pad*.39]) for(const b of [pad*.39,height-pad*.39]){
      c.save();
      c.translate(a,b);
      c.rotate(Math.PI/4);
      c.fillStyle='#efd498';
      c.fillRect(-pad*.16,-pad*.16,pad*.32,pad*.32);
      c.restore();
    }
  }
  if(id==='strip'){
    const thumbH=pad*.7;
    const count=Math.min(60,Math.max(3,Math.floor(w/(thumbH*1.6))));
    const step=w/count;
    const thumbW=Math.min(thumbH*w/h,step*.93);
    const size=Math.min(thumbH,thumbW*h/w);
    for(let i=0;i<count;i++){
      c.drawImage(item.img,x+step*(i+.5)-thumbW/2,(pad-size)/2,thumbW,size);
      c.fillStyle='#efa83b';
      c.fillRect(x+i*step,pad*.9,step*.18,unit*.004);
    }
  }
  if(id==='mirror'){
    c.translate(x,y);
    for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++){
      if(!i&&!j) continue;
      c.save();
      c.translate(i>0?2*w:0,j>0?2*h:0);
      c.scale(i?-1:1,j?-1:1);
      c.drawImage(item.img,0,0,w,h);
      c.restore();
    }
    c.fillStyle='#11131999';
    c.fillRect(-x,-y,width,height);
    c.strokeStyle='white';
    c.lineWidth=unit*.005;
    c.strokeRect(0,0,w,h);
  }
  if(id==='player'){
    const cy=height-pad*.42;
    line(x,cy,x+w,cy,'#565967',unit*.005);
    line(x,cy,x+w*.38,cy,'#97ebbf',unit*.005);
    circle(x+w*.38,cy,unit*.012,'#97ebbf');
    for(let i=-18;i<=18;i++){
      const a=width/2+i*unit*.014;
      const r=pad*(.08+.25*Math.abs(Math.sin(i*.7)*Math.cos(i*.18)));
      line(a,pad/2-r,a,pad/2+r,'#97ebbf',unit*.006);
    }
  }
  if(id==='stitch'){
    c.setLineDash([unit*.014,unit*.009]);
    border(pad*.25,'#ebc485',unit*.003);
    border(pad*.4,'#ebc485',unit*.003);
    for(const a of [pad*.33,width-pad*.33]) for(const b of [pad*.33,height-pad*.33]){
      circle(a,b,unit*.017,'#ad6944');
      circle(a,b,unit*.011,'#e8b681');
    }
  }
  if(id==='sunset'){
    const sky=c.createLinearGradient(0,0,0,height);
    ['#392755','#e47163','#ffaa77','#552945'].forEach((color,i)=>sky.addColorStop(i/3,color));
    c.fillStyle=sky;
    c.fillRect(0,0,width,height);
    circle(width/2,pad*.68,pad*.48,'#ffe2ae');
    for(let i=0;i<4;i++) line(0,pad*(.63+i*.1),width,pad*(.63+i*.1),'#452e56',unit*.003);
  }
  if(id==='peak'){
    circle(width/2+pad*.22,pad*.39,pad*.26,'#e84525');
    c.fillStyle='#191919';
    c.beginPath();
    c.moveTo(width/2-pad,pad*.83);
    c.lineTo(width/2-pad*.12,pad*.28);
    c.lineTo(width/2+pad*.14,pad*.28);
    c.lineTo(width/2+pad,pad*.83);
    c.fill();
    line(x,pad*.8,width/2-pad,pad*.8,'#191919',unit*.002);
    line(width/2+pad,pad*.8,x+w,pad*.8,'#191919',unit*.002);
  }
  if(id==='tape'){
    for(const sign of [-1,1]){
      c.save();
      c.translate(width/2+sign*w*.32,pad*.58);
      c.rotate(sign*.12);
      c.fillStyle=sign<0?'#c8a04b99':'#73958499';
      c.fillRect(-unit*.12,-pad*.21,unit*.24,pad*.42);
      for(let j=-5;j<=5;j++) circle(j*unit*.02,0,unit*.004,'#fff9');
      c.restore();
    }
  }
  if(id==='spectrum'){
    ['#df5b67','#ed9258','#efd063','#63bea2','#6c8ee7','#af82d9'].forEach((color,i)=>{
      const gap=pad*(.19+i*.098);
      border(gap,color,pad*.066);
    });
  }
  c.restore();
}

function sampleColors(img) {
  const tile = document.createElement('canvas');
  tile.width = 5;
  tile.height = 4;
  const sampler = tile.getContext('2d');
  sampler.drawImage(img,0,0,5,4);
  const pixels = sampler.getImageData(0,0,5,4).data;
  const colors = [];
  for (let i=0; i<pixels.length; i+=4) colors.push(Array.from(pixels.slice(i,i+3)));
  const luminance = ([r,g,b]) => 3*r+6*g+b;
  colors.sort((a,b)=>luminance(a)-luminance(b));
  return [0,5,10,14,19].map(i=>'rgb('+colors[i].join(',')+')');
}

function drawCreative(canvas,item,w,h) {
  const id = state.style;
  const unit = id==="story" ? Math.min(w,h,Math.max(w,h)*0.48) : Math.min(w,h);
  const pad = Math.ceil(unit*(0.055+state.pad/200));
  const type = unit*0.032*state.fontScale/100;
  const side = id==='spine' && w>=h;
  const strip = Math.ceil(4.1*type + (id==='palette' || id==='ticket' ? unit*.065 : 0));
  let x=pad, y=pad;
  let width=w+2*pad+(side?strip:0);
  let height=h+2*pad+(side?0:strip);
  if (id==='story') {
    // Limit memory for panoramic inputs by fitting the photo into the story.
    const blocks = Math.ceil(Math.max(Math.max(w,h)/16,(2*pad+unit*.32)/9,(2*pad+strip)/16+1));
    width=9*blocks;
    height=16*blocks;
    const fit=Math.min((width-2*pad)/w,(height-2*pad-strip)/h);
    w=Math.max(1,Math.round(w*fit));
    h=Math.max(1,Math.round(h*fit));
    x=Math.floor((width-w)/2);
    y=Math.floor((height-strip-h)/2);
  }
  canvas.width=width;
  canvas.height=height;
  const c=canvas.getContext('2d');
  const colors=['halo','story','palette'].includes(id)?sampleColors(item.img):null;
  const paper={airmail:'#fff7e4',rings:'#f6ede1',peak:'#f9f8f3',tape:'#ebe2ce',palette:'#faf9f6',stamp:'#fff4d8',ticket:'#ffdf9e',paper:'#f7f3e9',mat:'#ede9df',slide:'#ece7d9'};
  let background=paper[id] || (id==='spine'?'#102943':'#121417');
  if (id==='halo'||id==='story') {
    background=c.createLinearGradient(0,0,width,height);
    background.addColorStop(0,colors[4]);
    background.addColorStop(.48,colors[2]);
    background.addColorStop(1,colors[0]);
  }
  c.fillStyle=background;
  c.fillRect(0,0,width,height);
  const design=collection.find(style=>style.id===id);
  if(design){
    if(id!=='sunset'){
      c.fillStyle=design.bg;
      c.fillRect(0,0,width,height);
    }
    decoratePrint(c,item,x,y,w,h,pad);
  }
  if (id==='stamp'||id==='paper') {
    c.fillStyle=id==='stamp'?'#384c54':'#484f42';
    for (const vertical of [false,true]) {
      const length=vertical?height:width;
      const depth=vertical?width:height;
      c.save();
      if(vertical) c.transform(0,1,1,0,0,0);
      for (const edge of [0,depth]) {
        const count=Math.max(2,Math.round(length/(unit*(id==='stamp'?.044:.009))));
        for(let i=0;i<count;i++){
          const step=length/count;
          if(id==='stamp'){
            c.beginPath();
            c.arc((i+.5)*step,edge,.33*step,0,Math.PI*2);
            c.fill();
          } else {
            const tear=unit*(.018+.006*Math.sin(i*.26)+.006*Math.sin(i*47));
            c.fillRect(i*step,edge,step+1,edge?-tear:tear);
          }
        }
      }
      c.restore();
    }
  }
  if(id==='story'||id==='halo'){
    c.fillStyle='rgba(0,0,0,.42)';
    c.fillRect(0,0,width,height);
  }
  if(id==='mat'||id==='slide'||id==='stamp'){
    c.strokeStyle=id==='stamp'?'#9c5437':'#afa899';
    c.lineWidth=unit*.003;
    c.strokeRect(x-pad*.2,y-pad*.2,w+pad*.4,h+pad*.4);
  }
  if(id==='slide'){
    c.fillStyle='#af301f';
    c.fillRect(0,0,width,pad*.48);
    c.fillRect(0,height-pad*.36,width,pad*.36);
  }
  c.save();
  if(['halo','story','mat','paper'].includes(id)){
    c.shadowBlur=unit*.05*state.shadow/55;
    c.shadowOffsetY=unit*.015;
    c.shadowColor='#0008';
  }
  c.drawImage(item.img,x,y,w,h);
  c.restore();
  if(id==='finder'){
    c.fillStyle='#adf983';
    for(const sx of [-1,1]) for(const sy of [-1,1]){
      const left=sx===1?x-pad*.32:x+w+pad*.32;
      const top=sy===1?y-pad*.32:y+h+pad*.32;
      c.fillRect(left,top,sx*unit*.08,sy*unit*.005);
      c.fillRect(left,top,sx*unit*.005,sy*unit*.08);
    }
    c.fillStyle='#ff503b';
    c.beginPath();
    c.arc(width/2,pad/2,unit*.012,0,Math.PI*2);
    c.fill();
  }
  c.save();
  if(side){
    c.translate(x+w+strip+pad*.5,y);
    c.rotate(Math.PI/2);
  } else c.translate(x,y+h+pad*.5);
  const span=side?h:w;
  let offset=0;
  if(id==='palette'){
    colors.forEach((color,i)=>{
      c.fillStyle=color;
      c.fillRect(i*span/5,0,span/5+0.5,unit*.042);
    });
    offset=unit*.065;
  }
  if(id==='ticket'){
    c.setLineDash([unit*.014,unit*.009]);
    c.strokeStyle='#8a5839';
    c.lineWidth=unit*.002;
    c.beginPath();
    c.moveTo(-pad,unit*.03);
    c.lineTo(span+pad,unit*.03);
    c.stroke();
    c.fillStyle='#32282a';
    for(const end of [-pad,span+pad]){
      c.beginPath();
      c.arc(end,unit*.03,unit*.033,0,Math.PI*2);
      c.fill();
    }
    offset=unit*.065;
  }
  const title=[getBrandModelLabel(item),state.signature.trim()].filter(Boolean).join('   /   ');
  const details=[getParamString(item),getSubString(item)].filter(Boolean).join('   ·   ');
  c.fillStyle=paper[id]?'#302920':'#fff';
  c.textBaseline='middle';
  c.textAlign='center';
  const family=['ticket','finder','slide','draft','strip','player'].includes(id)?'monospace':'serif';
  c.font='bold '+type+'px '+family;
  c.fillText(title,span/2,offset+type*(details?1.28:2),span);
  c.font=(type*.76)+'px sans-serif';
  c.fillText(details,span/2,offset+type*(title?2.86:2),span);
  c.restore();
}

const groups = {
  minimal:['极简摄影','无字纯白','无字纯黑','超细描边','双色嵌套','非对称留白'],
  japan:['日系摄影','日系写真','文库本封面','日历写真','竖排文字','和风明信片'],
  analog:['复古胶片','撕拉片','漏光底片','老照片','半格相机','胶片扫描仪'],
  movie:['电影摄影','双语字幕','电影海报','上下双拼','三联电影','场记板'],
  pro:['专业摄影','极简 EXIF','摄影展签','参数侧栏','器材档案','摄影作品集'],
  art:['艺术创作','水彩晕染','油画画布','墨迹边缘','铅笔素描','宣纸边框'],
  korea:['韩系社交','奶油相纸','四格人生','贴纸拼贴','圆角卡片','复古数码相机'],
  vision:['创意视觉','主体破框','画中画','局部放大','错位叠影','照片堆叠'],
  mount:['实体装裱','实木','胡桃木','金属','亚克力','博物馆浮框'],
  trip:['旅行记录','登机牌','护照印章','地理坐标','地图卡片','旅行日志'],
  retro:['数码复古','CCD 日期','DV 录像','VHS','老式电视','数码取景屏'],
  color:['自然色彩','主色纯色','互补色','渐变取色','圆形色卡','色值标本']
};
const additions=Object.entries(groups).flatMap(([cat,[label,...names]])=>
  names.map((name,i)=>({name,cat,id:cat+i})));
const labels={all:'全部',hot:'热门精选',brand:'品牌水印',film:'胶片系列',...Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v[0]])),
  collection:'设计精选',creative:'创意边框',ins:'INS 社交',classic:'画廊 / 艺术'};
const fields=['ratio','paint','ink','caption','translation','place','coords','layout','source','gap','tolerance'];
const options={};
const strokes=new WeakMap();
const masks=new WeakMap();
function surface(w,h){
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(w));
  canvas.height=Math.max(1,Math.round(h));
  return canvas;
}
function cutout(img){
  const key=options.tolerance;
  if(masks.get(img)?.key===key) return masks.get(img).layer;
  const scale=Math.min(1,768/Math.max(img.width,img.height));
  const layer=surface(img.width*scale,img.height*scale);
  const w=layer.width,h=layer.height;
  const c=layer.getContext('2d');
  c.drawImage(img,0,0,w,h);
  const buffer=c.getImageData(0,0,w,h), data=buffer.data;
  const work=new Int32Array(w*h);
  // Flood from sampled border colors. Bound drift to avoid leaking through gradients.
  for(let i=0;i<=10;i++) for(const start of [Math.floor((w-1)*i/10),w*(h-1)+Math.floor((w-1)*i/10),Math.floor((h-1)*i/10)*w,Math.floor((h-1)*i/10)*w+w-1]){
    if(!data[start*4+3]) continue;
    let end=0;
    function visit(p){
      const j=p*4;
      if(!data[j+3]) return;
      const delta=(data[j]-data[start*4])**2+(data[j+1]-data[start*4+1])**2+(data[j+2]-data[start*4+2])**2;
      if(delta>key*key*2) return;
      data[j+3]=0;
      work[end++]=p;
    }
    visit(start);
    for(let j=0;j<end;j++){
      const p=work[j];
      if(p%w) visit(p-1);
      if(p%w<w-1) visit(p+1);
      if(p>=w) visit(p-w);
      if(p+w<w*h) visit(p+w);
    }
  }
  c.putImageData(buffer,0,0);
  for(const [x,y,keep] of strokes.get(img)||[]){
    c.save();
    c.beginPath();c.arc(x*w,y*h,Math.min(w,h)*.045,0,Math.PI*2);c.clip();
    if(keep)c.drawImage(img,0,0,w,h);
    else c.clearRect(0,0,w,h);
    c.restore();
  }
  masks.set(img,{key,layer});
  return layer;
}
function collage(item,count,edge){
  const idx=queue.indexOf(item.originalItem||item);
  const multi=options.source!=='single' && idx>=0 && queue.length>=count;
  const cols=count===4||state.style==='analog3'&&count===2?2:1;
  const rows=count/cols;
  const img=item.img;
  const scale=Math.min(1,(edge||7680)/Math.max(img.width,img.height));
  const w=img.width*scale,h=img.height*scale;
  const gap=Math.round(Math.min(w,h)*options.gap/100);
  const cw=w/cols,ch=multi&&cols===1?Math.min(w*.85,h):h/rows;
  const sheet=surface(cw*cols+(cols-1)*gap,ch*rows+(rows-1)*gap);
  const c=sheet.getContext('2d');
  c.fillStyle=options.paint==='custom'?options.ink:state.style==='korea1'?'#fff6ec':'#111';
  c.fillRect(0,0,sheet.width,sheet.height);
  for(let i=0;i<count;i++){
    const x=i%cols,y=Math.floor(i/cols),left=x*(cw+gap),top=y*(ch+gap);
    if(multi){
      const source=edited(queue[(idx+i)%queue.length].img,edge);
      const fit=Math.min(cw/source.width,ch/source.height);
      const a=source.width*fit,b=source.height*fit;
      c.drawImage(source,left+(cw-a)/2,top+(ch-b)/2,a,b);
    } else c.drawImage(img,x*img.width/cols,y*img.height/rows,img.width/cols,img.height/rows,left,top,cw,ch);
  }
  return sheet;
}

const coast=[[[-59.6,-80.0],[-59.9,-80.5],[-60.2,-81.0],[-62.3,-80.9],[-64.5,-80.9],[-65.7,-80.6],[-65.7,-80.5],[-66.3,-80.3],[-64.0,-80.3],[-61.9,-80.4],[-61.1,-80.0],[-60.6,-79.6],[-59.6,-80.0]],[[-159.2,-79.5],[-161.1,-79.6],[-162.4,-79.3],[-163.0,-78.9],[-163.1,-78.9],[-163.7,-78.6],[-163.7,-78.6],[-163.1,-78.2],[-161.2,-78.4],[-160.2,-78.7],[-159.5,-79.0],[-159.2,-79.5]],[[-45.2,-78.0],[-43.9,-78.5],[-43.5,-79.1],[-43.4,-79.5],[-43.3,-80.0],[-44.9,-80.3],[-46.5,-80.6],[-48.4,-80.8],[-50.5,-81.0],[-52.9,-81.0],[-54.2,-80.6],[-54.0,-80.2],[-51.9,-79.9],[-51.0,-79.6],[-50.4,-79.2],[-49.9,-78.8],[-49.3,-78.5],[-48.7,-78.0],[-48.7,-78.0],[-48.2,-78.0],[-46.7,-77.8],[-45.2,-78.0]],[[-121.2,-73.5],[-119.9,-73.7],[-118.7,-73.5],[-119.3,-73.8],[-120.2,-74.1],[-121.6,-74.0],[-122.6,-73.7],[-122.6,-73.7],[-122.4,-73.3],[-121.2,-73.5]],[[-125.6,-73.5],[-124.0,-73.9],[-124.6,-73.8],[-125.9,-73.7],[-127.3,-73.5],[-127.3,-73.5],[-126.6,-73.2],[-125.6,-73.5]],[[-99.0,-71.9],[-97.9,-72.1],[-96.8,-72.0],[-96.2,-72.5],[-97.0,-72.4],[-98.2,-72.5],[-99.4,-72.4],[-100.8,-72.5],[-101.8,-72.3],[-102.3,-71.9],[-102.3,-71.9],[-101.7,-71.7],[-100.4,-71.9],[-99.0,-71.9]],[[-68.5,-71.0],[-68.3,-71.4],[-68.5,-71.8],[-68.8,-72.2],[-70.0,-72.3],[-71.1,-72.5],[-72.4,-72.5],[-71.9,-72.1],[-73.1,-72.2],[-74.2,-72.4],[-75.0,-72.1],[-75.0,-71.7],[-73.9,-71.3],[-73.9,-71.3],[-73.2,-71.2],[-72.1,-71.2],[-71.8,-70.7],[-71.7,-70.3],[-71.7,-69.5],[-71.2,-69.0],[-70.3,-68.9],[-69.7,-69.3],[-69.5,-69.6],[-69.1,-70.1],[-68.7,-70.5],[-68.5,-71.0]],[[-58.6,-64.2],[-59.0,-64.4],[-59.8,-64.2],[-60.6,-64.3],[-61.3,-64.5],[-62.0,-64.8],[-62.5,-65.1],[-62.6,-65.5],[-62.6,-65.9],[-62.1,-66.2],[-62.8,-66.4],[-63.7,-66.5],[-64.3,-66.8],[-64.9,-67.2],[-65.5,-67.6],[-65.7,-68.0],[-65.3,-68.4],[-64.8,-68.7],[-64.0,-68.9],[-63.2,-69.2],[-62.8,-69.6],[-62.6,-70.0],[-62.3,-70.4],[-61.8,-70.7],[-61.5,-71.1],[-61.4,-72.0],[-61.1,-72.4],[-61.0,-72.8],[-60.7,-73.2],[-60.8,-73.7],[-61.4,-74.1],[-62.0,-74.4],[-63.3,-74.6],[-63.7,-74.9],[-64.4,-75.3],[-65.9,-75.6],[-67.2,-75.8],[-68.4,-76.0],[-69.8,-76.2],[-70.6,-76.6],[-72.2,-76.7],[-74.0,-76.6],[-75.6,-76.7],[-77.2,-76.7],[-76.9,-77.1],[-75.4,-77.3],[-74.3,-77.6],[-73.7,-77.9],[-74.8,-78.2],[-76.5,-78.1],[-77.9,-78.4],[-78.0,-78.8],[-78.0,-79.2],[-76.8,-79.5],[-76.6,-79.9],[-75.4,-80.3],[-73.2,-80.4],[-71.4,-80.7],[-70.0,-81.0],[-68.2,-81.3],[-65.7,-81.5],[-63.3,-81.7],[-61.6,-82.0],[-59.7,-82.4],[-58.7,-82.8],[-58.2,-83.2],[-57.0,-82.9],[-55.4,-82.6],[-53.6,-82.3],[-51.5,-82.0],[-49.8,-81.7],[-47.3,-81.7],[-44.8,-81.8],[-42.8,-82.1],[-42.2,-81.7],[-40.8,-81.4],[-38.2,-81.3],[-36.3,-81.1],[-34.4,-80.9],[-32.3,-80.8],[-30.1,-80.6],[-28.5,-80.3],[-29.3,-80.0],[-29.7,-79.6],[-29.7,-79.3],[-31.6,-79.3],[-33.7,-79.5],[-35.6,-79.5],[-35.9,-79.1],[-35.8,-78.3],[-35.3,-78.1],[-33.9,-77.9],[-32.2,-77.7],[-31.0,-77.4],[-29.8,-77.1],[-28.9,-76.7],[-27.5,-76.5],[-26.2,-76.4],[-25.5,-76.3],[-23.9,-76.2],[-22.5,-76.1],[-21.2,-75.9],[-20.0,-75.7],[-18.9,-75.4],[-17.5,-75.1],[-16.6,-74.8],[-15.7,-74.5],[-15.4,-74.1],[-16.5,-73.9],[-16.1,-73.5],[-15.4,-73.1],[-14.4,-73.0],[-13.3,-72.7],[-12.3,-72.4],[-11.5,-72.0],[-11.0,-71.5],[-10.3,-71.3],[-9.1,-71.3],[-8.6,-71.7],[-7.4,-71.7],[-7.4,-71.3],[-6.9,-70.9],[-5.8,-71.0],[-5.5,-71.4],[-4.3,-71.5],[-3.0,-71.3],[-1.8,-71.2],[-0.7,-71.2],[-0.2,-71.6],[0.9,-71.3],[1.9,-71.1],[3.0,-71.0],[4.1,-70.9],[5.2,-70.6],[6.3,-70.5],[7.1,-70.2],[7.7,-69.9],[8.5,-70.1],[9.5,-70.0],[10.2,-70.5],[10.8,-70.8],[12.0,-70.6],[12.4,-70.2],[13.4,-70.0],[14.7,-70.0],[15.1,-70.4],[15.9,-70.0],[17.0,-69.9],[18.2,-69.9],[19.3,-69.9],[20.4,-70.0],[21.5,-70.1],[21.9,-70.4],[22.6,-70.7],[23.7,-70.5],[24.8,-70.5],[26.0,-70.5],[27.1,-70.5],[28.1,-70.3],[29.2,-70.2],[30.0,-69.9],[31.0,-69.8],[32.0,-69.7],[32.8,-69.4],[33.3,-68.8],[33.9,-68.5],[34.9,-68.7],[35.3,-69.0],[36.2,-69.2],[37.2,-69.2],[37.9,-69.5],[38.6,-69.8],[39.7,-69.5],[40.0,-69.1],[40.9,-68.9],[42.0,-68.6],[42.9,-68.5],[44.1,-68.3],[44.9,-68.1],[45.7,-67.8],[46.5,-67.6],[47.4,-67.7],[48.3,-67.4],[49.0,-67.1],[49.9,-67.1],[50.8,-66.9],[50.9,-66.5],[51.8,-66.2],[52.6,-66.1],[53.6,-65.9],[54.5,-65.8],[55.4,-65.9],[56.4,-66.0],[57.2,-66.2],[57.3,-66.7],[58.1,-67.0],[58.7,-67.3],[59.9,-67.4],[60.6,-67.7],[61.4,-68.0],[62.4,-68.0],[63.2,-67.8],[64.1,-67.4],[65.0,-67.6],[66.0,-67.7],[66.9,-67.9],[67.9,-67.9],[68.9,-67.9],[69.7,-69.0],[69.7,-69.2],[69.6,-69.7],[68.6,-69.9],[67.8,-70.3],[67.9,-70.7],[69.1,-70.7],[68.9,-71.1],[68.4,-71.4],[67.9,-71.9],[68.7,-72.2],[69.9,-72.3],[71.0,-72.1],[71.6,-71.7],[71.9,-71.3],[72.5,-71.0],[73.1,-70.7],[73.3,-70.4],[73.9,-69.9],[74.5,-69.8],[75.6,-69.7],[76.6,-69.6],[77.6,-69.5],[78.1,-69.1],[78.4,-68.7],[79.1,-68.3],[80.1,-68.1],[80.9,-67.9],[81.5,-67.5],[82.1,-67.4],[82.8,-67.2],[83.8,-67.3],[84.7,-67.2],[85.7,-67.1],[86.8,-67.2],[87.5,-66.9],[88.0,-66.2],[88.4,-66.5],[88.8,-67.0],[89.7,-67.2],[90.6,-67.2],[91.6,-67.1],[92.6,-67.2],[93.5,-67.2],[94.2,-67.1],[95.0,-67.2],[95.8,-67.4],[96.7,-67.2],[97.8,-67.2],[98.7,-67.1],[99.7,-67.2],[100.4,-66.9],[100.9,-66.6],[101.6,-66.3],[102.8,-65.6],[103.5,-65.7],[104.2,-66.0],[104.9,-66.3],[106.2,-66.9],[107.2,-67.0],[108.1,-67.0],[109.2,-66.8],[110.2,-66.7],[111.1,-66.4],[111.7,-66.1],[112.9,-66.1],[113.6,-65.9],[114.4,-66.1],[114.9,-66.4],[115.6,-66.7],[116.7,-66.7],[117.4,-66.9],[118.6,-67.2],[119.8,-67.3],[120.9,-67.2],[121.7,-66.9],[122.3,-66.6],[123.2,-66.5],[124.1,-66.6],[125.2,-66.7],[126.1,-66.6],[127.0,-66.6],[127.9,-66.7],[128.8,-66.8],[129.7,-66.6],[130.8,-66.4],[131.8,-66.4],[132.9,-66.4],[133.9,-66.3],[134.8,-66.2],[135.0,-65.7],[135.1,-65.3],[135.7,-65.6],[135.9,-66.0],[136.2,-66.4],[136.6,-66.8],[137.5,-67.0],[138.6,-66.9],[139.9,-66.9],[140.8,-66.8],[142.1,-66.8],[143.1,-66.8],[144.4,-66.8],[145.5,-66.9],[146.2,-67.2],[146.0,-67.6],[146.6,-67.9],[147.7,-68.1],[148.8,-68.4],[150.1,-68.6],[151.5,-68.7],[152.5,-68.9],[153.6,-68.9],[154.3,-68.6],[155.2,-68.8],[155.9,-69.1],[156.8,-69.4],[158.0,-69.5],[159.2,-69.6],[159.7,-70.0],[160.8,-70.2],[161.6,-70.6],[162.7,-70.7],[163.8,-70.7],[164.9,-70.8],[166.1,-70.8],[167.3,-70.8],[168.4,-71.0],[169.5,-71.2],[170.5,-71.4],[171.2,-71.7],[171.1,-72.1],[170.6,-72.4],[170.1,-72.9],[169.8,-73.2],[169.3,-73.7],[168.0,-73.8],[167.4,-74.2],[166.1,-74.4],[165.6,-74.8],[165.0,-75.1],[164.2,-75.5],[163.8,-75.9],[163.6,-76.2],[163.5,-76.7],[163.5,-77.1],[164.1,-77.5],[164.3,-77.8],[164.7,-78.2],[166.6,-78.3],[167.0,-78.8],[165.2,-78.9],[163.7,-79.1],[161.8,-79.2],[160.9,-79.7],[160.7,-80.2],[160.3,-80.6],[159.8,-80.9],[161.1,-81.3],[161.6,-81.7],[162.5,-82.1],[163.7,-82.4],[165.1,-82.7],[166.6,-83.0],[168.9,-83.3],[169.4,-83.8],[172.3,-84.0],[172.5,-84.1],[173.2,-84.4],[176.0,-84.2],[178.3,-84.5],[180,-84.7],[180,-90],[-180,-90],[-180,-84.7],[-179.9,-84.7],[-179.1,-84.1],[-177.3,-84.5],[-177.1,-84.4],[-176.9,-84.3],[-176.5,-84.2],[-176.2,-84.1],[-176.1,-84.1],[-175.9,-84.1],[-175.8,-84.1],[-174.4,-84.5],[-173.1,-84.1],[-172.9,-84.1],[-170.0,-83.9],[-169.0,-84.1],[-168.5,-84.2],[-167.0,-84.6],[-164.2,-84.8],[-161.9,-85.1],[-158.1,-85.4],[-155.2,-85.1],[-150.9,-85.3],[-148.5,-85.6],[-145.9,-85.3],[-143.1,-85.0],[-142.9,-84.6],[-146.8,-84.5],[-150.1,-84.3],[-150.9,-83.9],[-153.6,-83.7],[-153.4,-83.2],[-153.0,-82.8],[-152.7,-82.5],[-152.9,-82.0],[-154.5,-81.8],[-155.3,-81.4],[-156.8,-81.1],[-154.4,-81.2],[-152.1,-81.0],[-150.6,-81.3],[-148.9,-81.0],[-147.2,-80.7],[-146.4,-80.3],[-146.8,-79.9],[-148.1,-79.7],[-149.5,-79.4],[-151.6,-79.3],[-153.4,-79.2],[-155.3,-79.1],[-156.0,-78.7],[-157.3,-78.4],[-158.1,-78.0],[-158.4,-76.9],[-157.9,-77.0],[-157.0,-77.3],[-155.3,-77.2],[-153.7,-77.1],[-152.9,-77.5],[-151.3,-77.4],[-150.0,-77.2],[-148.7,-76.9],[-147.6,-76.6],[-146.1,-76.5],[-146.1,-76.1],[-146.5,-75.7],[-146.2,-75.4],[-144.9,-75.2],[-144.3,-75.5],[-142.8,-75.3],[-141.6,-75.1],[-140.2,-75.1],[-138.9,-75.0],[-137.5,-74.7],[-136.4,-74.5],[-135.2,-74.3],[-134.4,-74.4],[-133.7,-74.4],[-132.3,-74.3],[-130.9,-74.5],[-129.6,-74.5],[-128.2,-74.3],[-126.9,-74.4],[-125.4,-74.5],[-124.0,-74.5],[-122.6,-74.5],[-121.1,-74.5],[-119.7,-74.5],[-118.7,-74.2],[-117.5,-74.0],[-116.2,-74.2],[-115.0,-74.1],[-113.9,-73.7],[-113.3,-74.0],[-112.9,-74.4],[-112.3,-74.7],[-111.3,-74.4],[-110.1,-74.8],[-108.7,-74.9],[-107.6,-75.2],[-106.1,-75.1],[-104.9,-74.9],[-103.4,-75.0],[-102.0,-75.1],[-100.6,-75.3],[-100.1,-74.9],[-100.8,-74.5],[-101.3,-74.2],[-102.5,-74.1],[-103.1,-73.7],[-103.3,-73.4],[-103.7,-72.6],[-102.9,-72.8],[-101.6,-72.8],[-100.3,-72.8],[-99.1,-72.9],[-98.1,-73.2],[-97.7,-73.6],[-96.3,-73.6],[-95.0,-73.5],[-93.7,-73.3],[-92.4,-73.2],[-91.4,-73.4],[-90.1,-73.3],[-89.2,-72.6],[-88.4,-73.0],[-87.3,-73.2],[-86.0,-73.1],[-85.2,-73.5],[-83.9,-73.5],[-82.7,-73.6],[-81.5,-73.9],[-80.7,-73.5],[-80.3,-73.1],[-79.3,-73.5],[-77.9,-73.4],[-76.9,-73.6],[-76.2,-74.0],[-74.9,-73.9],[-73.9,-73.7],[-72.8,-73.4],[-71.6,-73.3],[-70.2,-73.1],[-68.9,-73.0],[-68.0,-72.8],[-67.4,-72.5],[-67.1,-72.0],[-67.3,-71.6],[-67.6,-71.2],[-67.9,-70.9],[-68.2,-70.5],[-68.5,-70.1],[-68.5,-69.7],[-68.4,-69.3],[-68.0,-69.0],[-67.6,-68.5],[-67.4,-68.1],[-67.6,-67.7],[-67.7,-67.3],[-67.3,-66.9],[-66.7,-66.6],[-66.1,-66.2],[-65.4,-65.9],[-64.6,-65.6],[-64.2,-65.2],[-63.6,-64.9],[-63.0,-64.6],[-62.0,-64.6],[-61.4,-64.3],[-60.7,-64.1],[-59.9,-64.0],[-59.2,-63.7],[-58.6,-63.4],[-57.8,-63.3],[-57.2,-63.5],[-57.6,-63.9],[-58.6,-64.2]],[[-67.8,-53.9],[-66.5,-54.5],[-65.0,-54.7],[-65.5,-55.2],[-66.5,-55.2],[-67.0,-54.9],[-67.3,-55.3],[-68.1,-55.6],[-69.2,-55.5],[-70.0,-55.2],[-71.0,-55.1],[-72.3,-54.5],[-73.3,-54.0],[-74.7,-52.8],[-73.8,-53.0],[-72.4,-53.7],[-71.1,-54.1],[-70.6,-53.6],[-70.3,-52.9],[-69.3,-52.5],[-68.6,-52.6],[-68.6,-52.6],[-68.2,-53.1],[-67.8,-53.9]],[[-58.5,-51.1],[-57.8,-51.5],[-58.0,-51.9],[-59.4,-52.2],[-59.9,-51.9],[-60.7,-52.3],[-61.2,-51.9],[-60,-51.2],[-59.1,-51.5],[-58.5,-51.1]],[[70.3,-49.7],[68.7,-49.8],[68.7,-49.2],[68.9,-48.8],[68.9,-48.6],[69.6,-48.9],[70.5,-49.1],[70.6,-49.3],[70.3,-49.7]],[[145.4,-40.8],[146.4,-41.1],[146.9,-41.0],[147.7,-40.8],[148.3,-40.9],[148.4,-42.1],[148.0,-42.4],[147.9,-43.2],[147.6,-42.9],[146.9,-43.6],[146.7,-43.6],[146.0,-43.5],[145.4,-42.7],[145.3,-42.0],[144.7,-41.2],[144.7,-40.7],[145.4,-40.8]],[[173.0,-40.9],[173.2,-41.3],[174.0,-40.9],[174.2,-41.3],[174.2,-41.8],[173.9,-42.2],[173.2,-43.0],[172.7,-43.4],[173.1,-43.9],[172.3,-43.9],[171.5,-44.2],[171.2,-44.9],[170.6,-45.9],[169.8,-46.4],[169.3,-46.6],[168.4,-46.6],[167.8,-46.3],[166.7,-46.2],[166.5,-45.9],[167.0,-45.1],[168.3,-44.1],[168.9,-43.9],[169.7,-43.6],[170.5,-43.0],[171.1,-42.5],[171.6,-41.8],[171.9,-41.5],[172.1,-41.0],[172.8,-40.5],[173.0,-40.9]],[[174.6,-36.2],[175.3,-37.2],[175.4,-36.5],[175.8,-36.8],[176.0,-37.6],[176.8,-37.9],[177.4,-38.0],[178.0,-37.6],[178.5,-37.7],[178.3,-38.6],[178.0,-39.2],[177.2,-39.1],[176.9,-39.4],[177.0,-39.9],[176.9,-40.1],[176.5,-40.6],[176.0,-41.3],[175.2,-41.7],[175.1,-41.4],[174.7,-41.3],[175.2,-40.5],[174.9,-39.9],[173.8,-39.5],[173.9,-39.1],[174.6,-38.8],[174.7,-38.0],[174.7,-37.4],[174.3,-36.7],[174.3,-36.5],[173.8,-36.1],[173.1,-35.2],[172.6,-34.5],[173.0,-34.5],[173.6,-35.0],[174.3,-35.3],[174.6,-36.2]],[[167.1,-22.2],[166.7,-22.4],[166.2,-22.1],[165.5,-21.7],[164.8,-21.1],[164.2,-20.4],[164.0,-20.1],[164.5,-20.1],[165.0,-20.5],[165.5,-20.8],[165.8,-21.1],[166.6,-21.7],[167.1,-22.2]],[[178.4,-17.3],[178.7,-17.6],[178.6,-18.2],[177.9,-18.3],[177.4,-18.2],[177.3,-17.7],[177.7,-17.4],[178.1,-17.5],[178.4,-17.3]],[[179.4,-16.8],[178.7,-17.0],[178.6,-16.6],[179.1,-16.4],[179.4,-16.4],[180,-16.1],[180,-16.6],[179.4,-16.8]],[[-179.9,-16.5],[-180,-16.6],[-180,-16.1],[-179.8,-16.0],[-179.9,-16.5]],[[167.8,-16.5],[167.5,-16.6],[167.2,-16.2],[167.2,-15.9],[167.8,-16.5]],[[167.1,-14.9],[167.3,-15.7],[167.0,-15.6],[166.8,-15.7],[166.6,-15.4],[166.6,-14.6],[167.1,-14.9]],[[50.1,-13.6],[50.2,-14.8],[50.5,-15.2],[50.4,-15.7],[50.2,-16.0],[49.9,-15.4],[49.7,-15.7],[49.9,-16.5],[49.8,-16.9],[49.5,-17.1],[49.4,-18.0],[49.0,-19.1],[48.5,-20.5],[47.9,-22.4],[47.5,-23.8],[47.1,-24.9],[46.3,-25.2],[45.4,-25.6],[44.8,-25.3],[44.0,-25.0],[43.8,-24.5],[43.7,-23.6],[43.3,-22.8],[43.3,-22.1],[43.4,-21.3],[43.9,-21.2],[43.9,-20.8],[44.4,-20.1],[44.5,-19.4],[44.2,-19.0],[44.0,-18.3],[44.0,-17.4],[44.3,-16.9],[44.4,-16.2],[44.9,-16.2],[45.5,-16.0],[45.9,-15.8],[46.3,-15.8],[46.9,-15.2],[47.7,-14.6],[48.0,-14.1],[47.9,-13.7],[48.3,-13.8],[48.8,-13.1],[48.9,-12.5],[49.2,-12.0],[49.5,-12.5],[49.8,-12.9],[50.1,-13.6]],[[143.6,-13.8],[143.9,-14.5],[144.6,-14.2],[144.9,-14.6],[145.4,-15.0],[145.3,-15.4],[145.5,-16.3],[145.6,-16.8],[145.9,-16.9],[146.2,-17.8],[146.1,-18.3],[146.4,-19.0],[147.5,-19.5],[148.2,-20.0],[148.8,-20.4],[148.7,-20.6],[149.3,-21.3],[149.7,-22.3],[150.1,-22.1],[150.5,-22.6],[150.7,-22.4],[150.9,-23.5],[151.6,-24.1],[152.1,-24.5],[152.9,-25.3],[153.1,-26.1],[153.2,-26.6],[153.1,-27.3],[153.6,-28.1],[153.5,-29.0],[153.3,-29.5],[153.1,-30.4],[153.1,-30.9],[152.9,-31.6],[152.5,-32.6],[151.7,-33.0],[151.3,-33.8],[151.0,-34.3],[150.7,-35.2],[150.3,-35.7],[150.1,-36.4],[149.9,-37.1],[150.0,-37.4],[149.4,-37.8],[148.3,-37.8],[147.4,-38.2],[146.9,-38.6],[146.3,-39.0],[145.5,-38.6],[144.9,-38.4],[145.0,-37.9],[144.5,-38.1],[143.6,-38.8],[142.7,-38.5],[142.2,-38.4],[141.6,-38.3],[140.6,-38.0],[140.0,-37.4],[139.8,-36.6],[139.6,-36.1],[139.1,-35.7],[138.1,-35.6],[138.4,-35.1],[138.2,-34.4],[137.7,-35.1],[136.8,-35.3],[137.4,-34.7],[137.5,-34.1],[137.9,-33.6],[137.8,-32.9],[137.0,-33.8],[136.4,-34.1],[136.0,-34.9],[135.2,-34.5],[135.2,-33.9],[134.6,-33.2],[134.1,-32.8],[134.3,-32.6],[133.0,-32.0],[132.3,-32.0],[131.3,-31.5],[129.5,-31.6],[128.2,-31.9],[127.1,-32.3],[126.1,-32.2],[125.1,-32.7],[124.2,-33.0],[124.0,-33.5],[123.7,-33.9],[122.8,-33.9],[122.2,-34.0],[121.3,-33.8],[120.6,-33.9],[119.9,-34.0],[119.3,-34.5],[119.0,-34.5],[118.5,-34.7],[118.0,-35.1],[117.3,-35.0],[116.6,-35.0],[115.6,-34.4],[115.0,-34.2],[115.0,-33.6],[115.5,-33.5],[115.7,-33.3],[115.7,-32.9],[115.8,-32.2],[115.7,-31.6],[115.2,-30.6],[115.0,-30.0],[115.0,-29.5],[114.6,-28.8],[114.6,-28.5],[114.2,-28.1],[114.0,-27.3],[113.5,-26.5],[113.3,-26.1],[113.8,-26.5],[113.4,-25.6],[113.9,-25.9],[114.2,-26.3],[114.2,-25.8],[113.7,-25.0],[113.6,-24.7],[113.4,-24.4],[113.5,-23.8],[113.7,-23.6],[113.8,-23.1],[113.7,-22.5],[114.1,-21.8],[114.2,-22.5],[114.6,-21.8],[115.5,-21.5],[115.9,-21.1],[116.7,-20.7],[117.2,-20.6],[117.4,-20.7],[118.2,-20.4],[118.8,-20.3],[119.0,-20.0],[119.3,-20.0],[119.8,-20.0],[120.9,-19.7],[121.4,-19.2],[121.7,-18.7],[122.2,-18.2],[122.3,-17.8],[122.3,-17.3],[123.0,-16.4],[123.4,-17.3],[123.9,-17.1],[123.5,-16.6],[123.8,-16.1],[124.3,-16.3],[124.4,-15.6],[124.9,-15.1],[125.2,-14.7],[125.7,-14.5],[125.7,-14.2],[126.1,-14.3],[126.1,-14.1],[126.6,-14.0],[127.1,-13.8],[127.8,-14.3],[128.4,-14.9],[129.0,-14.9],[129.6,-15.0],[129.4,-14.4],[129.9,-13.6],[130.3,-13.4],[130.2,-13.1],[130.6,-12.5],[131.2,-12.2],[131.7,-12.3],[132.6,-12.1],[132.6,-11.6],[131.8,-11.3],[132.4,-11.1],[133.0,-11.4],[133.6,-11.8],[134.4,-12.0],[134.7,-11.9],[135.3,-12.2],[135.9,-12.0],[136.3,-12.0],[136.5,-11.9],[137.0,-12.4],[136.7,-12.9],[136.3,-13.3],[136.0,-13.3],[136.1,-13.7],[135.8,-14.2],[135.4,-14.7],[135.5,-15.0],[136.3,-15.6],[137.1,-15.9],[137.6,-16.2],[138.3,-16.8],[138.6,-16.8],[139.1,-17.1],[139.3,-17.4],[140.2,-17.7],[140.9,-17.4],[141.1,-16.8],[141.3,-16.4],[141.4,-15.8],[141.7,-15.0],[141.6,-14.6],[141.6,-14.3],[141.5,-13.7],[141.7,-12.9],[141.8,-12.7],[141.7,-12.4],[141.9,-11.9],[142.1,-11.3],[142.1,-11.0],[142.5,-10.7],[142.8,-11.2],[142.9,-11.8],[143.1,-11.9],[143.2,-12.3],[143.5,-12.8],[143.6,-13.4],[143.6,-13.8]],[[162.1,-10.5],[162.4,-10.8],[161.7,-10.8],[161.3,-10.2],[161.9,-10.4],[162.1,-10.5]],[[120.7,-10.2],[120.3,-10.3],[119.0,-9.6],[119.9,-9.4],[120.4,-9.7],[120.8,-10.0],[120.7,-10.2]],[[160.9,-9.9],[160.5,-9.9],[159.8,-9.8],[159.6,-9.6],[159.7,-9.2],[160.4,-9.4],[160.7,-9.6],[160.9,-9.9]],[[161.7,-9.6],[161.5,-9.8],[160.8,-8.9],[160.6,-8.3],[160.9,-8.3],[161.3,-9.1],[161.7,-9.6]],[[124.4,-10.1],[123.6,-10.4],[123.5,-10.2],[123.6,-9.9],[124.0,-9.3],[125.0,-8.9],[125.1,-8.7],[125.9,-8.4],[126.6,-8.4],[127.0,-8.3],[127.3,-8.4],[127.0,-8.7],[125.9,-9.1],[125.1,-9.4],[124.4,-10.1]],[[117.9,-8.1],[118.3,-8.4],[118.9,-8.3],[119.1,-8.7],[118.0,-8.9],[117.3,-9.0],[116.7,-9.0],[117.1,-8.5],[117.6,-8.4],[117.9,-8.1]],[[122.9,-8.1],[122.8,-8.6],[121.3,-8.9],[119.9,-8.8],[119.9,-8.4],[120.7,-8.2],[121.3,-8.5],[122.0,-8.5],[122.9,-8.1]],[[159.9,-8.3],[159.9,-8.5],[159.1,-8.1],[158.6,-7.8],[158.2,-7.4],[158.4,-7.3],[158.8,-7.6],[159.6,-8.0],[159.9,-8.3]],[[157.5,-7.3],[157.3,-7.4],[156.9,-7.2],[156.5,-6.8],[156.5,-6.6],[157.1,-7.0],[157.5,-7.3]],[[108.6,-6.8],[110.5,-6.9],[110.8,-6.5],[112.6,-6.9],[113.0,-7.6],[114.5,-7.8],[115.7,-8.4],[114.6,-8.8],[113.5,-8.3],[112.6,-8.4],[111.5,-8.3],[110.6,-8.1],[109.4,-7.7],[108.7,-7.6],[108.3,-7.8],[106.5,-7.4],[106.3,-6.9],[105.4,-6.9],[106.1,-5.9],[107.3,-6.0],[108.1,-6.3],[108.5,-6.4],[108.6,-6.8]],[[134.7,-6.2],[134.2,-6.9],[134.1,-6.1],[134.3,-5.8],[134.5,-5.4],[134.7,-5.7],[134.7,-6.2]],[[155.9,-6.8],[155.6,-6.9],[155.2,-6.5],[154.7,-5.9],[154.5,-5.1],[154.7,-5.0],[154.8,-5.3],[155.1,-5.6],[155.5,-6.2],[156.0,-6.5],[155.9,-6.8]],[[152.0,-5.5],[151.5,-5.6],[151.3,-5.8],[150.8,-6.1],[150.2,-6.3],[149.7,-6.3],[148.9,-6.0],[148.3,-5.7],[148.4,-5.4],[149.3,-5.6],[149.8,-5.5],[150.0,-5.0],[150.1,-5.0],[150.2,-5.5],[150.8,-5.5],[151.1,-5.1],[151.6,-4.8],[151.5,-4.2],[152.1,-4.1],[152.3,-4.3],[152.3,-4.9],[152.0,-5.5]],[[127.2,-3.5],[126.9,-3.8],[126.2,-3.6],[126.0,-3.2],[127.0,-3.1],[127.2,-3.5]],[[130.5,-3.1],[130.8,-3.9],[130.0,-3.4],[129.2,-3.4],[128.6,-3.4],[127.9,-3.4],[128.1,-2.8],[129.4,-2.8],[130.5,-3.1]],[[153.1,-4.5],[152.8,-4.8],[152.6,-4.2],[152.4,-3.8],[152.0,-3.5],[151.4,-3.0],[150.7,-2.7],[150.9,-2.5],[151.5,-2.8],[151.8,-3.0],[152.2,-3.2],[152.6,-3.7],[153.0,-4.0],[153.1,-4.5]],[[134.1,-1.2],[134.4,-2.8],[135.5,-3.4],[136.3,-2.3],[137.4,-1.7],[138.3,-1.7],[139.2,-2.1],[139.9,-2.4],[141.0,-2.6],[142.7,-3.3],[144.6,-3.9],[145.3,-4.4],[145.8,-4.9],[146.0,-5.5],[147.6,-6.1],[147.9,-6.6],[147.0,-6.7],[147.2,-7.4],[148.1,-8.0],[148.7,-9.1],[149.3,-9.1],[149.3,-9.5],[150.0,-9.7],[149.7,-9.9],[150.8,-10.3],[150.7,-10.6],[150.0,-10.7],[149.8,-10.4],[148.9,-10.3],[147.9,-10.1],[147.1,-9.5],[146.6,-8.9],[146.0,-8.1],[144.7,-7.6],[143.9,-7.9],[143.3,-8.2],[143.4,-9.0],[142.6,-9.3],[142.1,-9.2],[141.0,-9.1],[140.1,-8.3],[139.1,-8.1],[138.9,-8.4],[137.6,-8.4],[138.0,-7.6],[138.7,-7.3],[138.4,-6.2],[137.9,-5.4],[136.0,-4.5],[135.2,-4.5],[133.7,-3.5],[133.4,-4.0],[133.0,-4.1],[132.8,-3.7],[132.8,-3.3],[132.0,-2.8],[133.1,-2.5],[133.8,-2.5],[133.7,-2.2],[132.2,-2.2],[131.8,-1.6],[130.9,-1.4],[130.5,-0.9],[131.9,-0.7],[132.4,-0.4],[134.0,-0.8],[134.1,-1.2]],[[125.2,1.4],[124.4,0.4],[123.7,0.2],[122.7,0.4],[121.1,0.4],[120.2,0.2],[120.0,-0.5],[120.9,-1.4],[121.5,-1.0],[123.3,-0.6],[123.3,-1.1],[122.8,-0.9],[122.4,-1.5],[121.5,-1.9],[122.5,-3.2],[122.3,-3.5],[123.2,-4.7],[123.2,-5.3],[122.6,-5.6],[122.2,-5.3],[122.7,-4.5],[121.7,-4.9],[121.5,-4.6],[121.6,-4.2],[120.9,-3.6],[121.0,-2.6],[120.3,-2.9],[120.4,-4.1],[120.4,-5.5],[119.8,-5.7],[119.4,-5.4],[119.7,-4.5],[119.5,-3.5],[119.1,-3.5],[118.8,-2.8],[119.2,-2.1],[119.3,-1.4],[119.8,0.2],[120.0,0.6],[120.9,1.3],[121.7,1.0],[122.9,0.9],[124.1,0.9],[125.1,1.6],[125.2,1.4]],[[128.7,1.1],[128.6,0.3],[128.1,0.4],[128.0,-0.3],[128.4,-0.8],[128.1,-0.9],[127.7,-0.3],[127.4,1.0],[127.6,1.8],[127.9,2.2],[128.0,1.6],[128.6,1.5],[128.7,1.1]],[[105.8,-5.9],[104.7,-5.9],[103.9,-5.0],[102.6,-4.2],[102.2,-3.6],[101.4,-2.8],[100.9,-2.1],[100.1,-0.7],[99.3,0.2],[99.0,1.0],[98.6,1.8],[97.7,2.5],[97.2,3.3],[96.4,3.9],[95.4,5.0],[95.3,5.5],[95.9,5.4],[97.5,5.2],[98.4,4.3],[99.1,3.6],[99.7,3.2],[100.6,2.1],[101.7,2.1],[102.5,1.4],[103.1,0.6],[103.8,0.1],[103.4,-0.7],[104.0,-1.1],[104.4,-1.1],[104.5,-1.8],[104.9,-2.3],[105.6,-2.4],[106.1,-3.1],[105.9,-4.3],[105.8,-5.9]],[[117.9,1.8],[119.0,0.9],[117.8,0.8],[117.5,0.1],[117.5,-0.8],[116.6,-1.5],[116.5,-2.5],[116.1,-4.0],[116.0,-3.7],[114.9,-4.1],[114.5,-3.5],[113.8,-3.4],[113.3,-3.1],[112.1,-3.5],[111.7,-3.0],[111.0,-3.0],[110.2,-2.9],[110.1,-1.6],[109.6,-1.3],[109.1,-0.5],[109.0,0.4],[109.1,1.3],[109.7,2.0],[110.4,1.7],[111.2,1.9],[111.4,2.7],[111.8,2.9],[113.0,3.1],[113.7,3.9],[114.2,4.5],[114.6,4.9],[115.5,5.4],[116.2,6.1],[116.7,6.9],[117.1,6.9],[117.6,6.4],[117.7,6.0],[118.3,5.7],[119.2,5.4],[119.1,5.0],[118.4,5.0],[118.6,4.5],[117.9,4.1],[117.3,3.2],[118.0,2.3],[117.9,1.8]],[[126.4,8.4],[126.5,7.8],[126.5,7.2],[126.2,6.3],[125.8,7.3],[125.4,6.8],[125.7,6.0],[125.4,5.6],[124.2,6.2],[123.9,6.9],[124.2,7.4],[123.6,7.8],[123.3,7.4],[122.8,7.5],[122.1,6.9],[121.9,7.2],[122.3,8.0],[122.9,8.3],[123.5,8.7],[123.8,8.2],[124.6,8.5],[124.8,9.0],[125.5,9.0],[125.4,9.8],[126.2,9.3],[126.3,8.8],[126.4,8.4]],[[81.2,6.2],[80.3,6.0],[79.9,6.8],[79.7,8.2],[80.1,9.8],[80.8,9.3],[81.3,8.6],[81.8,7.5],[81.6,6.5],[81.2,6.2]],[[-60.9,10.1],[-61.8,10],[-62.0,10.1],[-61.7,10.4],[-61.7,10.8],[-61.1,10.9],[-60.9,10.9],[-60.9,10.1]],[[124.0,10.3],[123.6,10.0],[123.3,9.3],[123.0,9.0],[122.4,9.7],[122.6,10.0],[122.8,10.3],[122.9,10.9],[123.5,10.9],[123.3,10.3],[124.1,11.2],[124.0,10.3]],[[118.5,9.3],[117.2,8.4],[117.7,9.1],[118.4,9.7],[119.0,10.4],[119.5,11.4],[119.7,10.6],[119.0,10.0],[118.5,9.3]],[[121.9,11.9],[122.5,11.6],[123.1,11.6],[123.1,11.2],[122.6,10.7],[122.0,10.4],[122.0,10.9],[122.0,11.4],[121.9,11.9]],[[125.5,12.2],[125.8,11.0],[125.0,11.3],[125.0,11.0],[125.3,10.4],[124.8,10.1],[124.8,10.8],[124.5,10.9],[124.3,11.5],[124.9,11.4],[124.9,11.8],[124.3,12.6],[125.2,12.5],[125.5,12.2]],[[121.5,13.1],[121.3,12.2],[120.8,12.7],[120.3,13.5],[121.2,13.4],[121.5,13.1]],[[121.3,18.5],[121.9,18.2],[122.2,18.5],[122.3,18.2],[122.2,17.8],[122.5,17.1],[122.3,16.3],[121.7,15.9],[121.5,15.1],[121.7,14.3],[122.3,14.2],[122.7,14.3],[124.0,13.8],[123.9,13.2],[124.2,13.0],[124.1,12.5],[123.3,13.0],[122.9,13.6],[122.7,13.2],[122.0,13.8],[121.1,13.6],[120.6,13.9],[120.7,14.3],[121.0,14.5],[120.7,14.8],[120.6,14.4],[120.1,15.0],[119.9,15.4],[119.9,16.4],[120.3,16.0],[120.4,17.6],[120.7,18.5],[121.3,18.5]],[[-65.6,18.2],[-65.8,18.0],[-66.6,18.0],[-67.2,17.9],[-67.2,18.4],[-67.1,18.5],[-66.3,18.5],[-65.8,18.4],[-65.6,18.2]],[[-76.9,17.9],[-77.2,17.7],[-77.8,17.9],[-78.3,18.2],[-78.2,18.5],[-77.8,18.5],[-77.6,18.5],[-76.9,18.4],[-76.4,18.2],[-76.2,17.9],[-76.9,17.9]],[[-72.6,19.9],[-71.7,19.7],[-71.6,19.9],[-70.8,19.9],[-70.2,19.6],[-70.0,19.6],[-69.8,19.3],[-69.2,19.3],[-69.3,19.0],[-68.8,19.0],[-68.3,18.6],[-68.7,18.2],[-69.2,18.4],[-69.6,18.4],[-70.0,18.4],[-70.1,18.2],[-70.5,18.2],[-70.7,18.4],[-71.0,18.3],[-71.4,17.6],[-71.7,17.8],[-71.7,18.0],[-72.4,18.2],[-72.8,18.1],[-73.5,18.2],[-73.9,18.0],[-74.5,18.3],[-74.4,18.7],[-73.4,18.5],[-72.7,18.4],[-72.3,18.7],[-72.8,19.1],[-72.8,19.5],[-73.4,19.6],[-73.2,19.9],[-72.6,19.9]],[[110.3,18.7],[109.5,18.2],[108.7,18.5],[108.6,19.4],[109.1,19.8],[110.2,20.1],[110.8,20.1],[111.0,19.7],[110.6,19.3],[110.3,18.7]],[[-155.5,19.1],[-155.7,18.9],[-155.9,19.1],[-155.9,19.3],[-156.1,19.7],[-156.0,19.8],[-155.9,20.0],[-155.9,20.2],[-155.9,20.3],[-155.8,20.2],[-155.4,20.1],[-155.2,20.0],[-155.1,19.9],[-154.8,19.5],[-154.8,19.5],[-155.2,19.2],[-155.5,19.1]],[[-156.1,20.6],[-156.4,20.6],[-156.6,20.8],[-156.7,20.9],[-156.7,20.9],[-156.6,21.0],[-156.3,20.9],[-156.0,20.8],[-156.1,20.6]],[[-156.8,21.2],[-156.8,21.1],[-157.3,21.1],[-157.3,21.2],[-156.8,21.2]],[[-157.7,21.3],[-157.7,21.3],[-157.8,21.3],[-158.1,21.3],[-158.3,21.5],[-158.3,21.6],[-158.0,21.7],[-157.9,21.7],[-157.7,21.3]],[[-159.3,22.0],[-159.5,21.9],[-159.8,22.1],[-159.7,22.1],[-159.6,22.2],[-159.4,22.2],[-159.3,22.0]],[[-79.7,22.8],[-79.3,22.4],[-78.3,22.5],[-78.0,22.3],[-77.1,21.7],[-76.5,21.2],[-76.2,21.2],[-75.6,21.0],[-75.7,20.7],[-74.9,20.7],[-74.2,20.3],[-74.3,20.1],[-75.0,19.9],[-75.6,19.9],[-76.3,20.0],[-77.8,19.9],[-77.1,20.4],[-77.5,20.7],[-78.1,20.7],[-78.5,21.0],[-78.7,21.6],[-79.3,21.6],[-80.2,21.8],[-80.5,22.0],[-81.8,22.2],[-82.2,22.4],[-81.8,22.6],[-82.8,22.7],[-83.5,22.2],[-83.9,22.2],[-84.1,21.9],[-84.5,21.8],[-85.0,21.9],[-84.4,22.2],[-84.2,22.6],[-83.8,22.8],[-83.3,23.0],[-82.5,23.1],[-82.3,23.2],[-81.4,23.1],[-80.6,23.1],[-79.7,22.8]],[[-77.5,23.8],[-77.8,23.7],[-78.0,24.3],[-78.4,24.6],[-78.2,25.2],[-77.9,25.2],[-77.5,24.3],[-77.5,23.8]],[[121.2,22.8],[120.7,22.0],[120.2,22.8],[120.1,23.6],[120.7,24.5],[121.5,25.3],[122.0,25.0],[121.8,24.4],[121.2,22.8]],[[-77.8,26.6],[-78.9,26.4],[-79.0,26.8],[-78.5,26.9],[-77.8,26.8],[-77.8,26.6]],[[-77,26.6],[-77.2,25.9],[-77.4,26.0],[-77.3,26.5],[-77.8,26.9],[-77.8,27.0],[-77,26.6]],[[134.6,34.1],[134.8,33.8],[134.2,33.2],[133.8,33.5],[133.3,33.3],[133.0,32.7],[132.4,33.0],[132.4,33.5],[132.9,34.1],[133.5,33.9],[133.9,34.4],[134.6,34.1]],[[34.6,35.7],[33.9,35.2],[34.0,35.1],[34.0,35.0],[33.0,34.6],[32.5,34.7],[32.3,35.1],[32.7,35.1],[32.8,35.1],[32.9,35.4],[33.7,35.4],[34.6,35.7]],[[23.7,35.7],[24.2,35.4],[25.0,35.4],[25.8,35.4],[25.7,35.2],[26.3,35.3],[26.2,35.0],[24.7,34.9],[24.7,35.1],[23.5,35.3],[23.7,35.7]],[[15.5,38.2],[15.2,37.4],[15.3,37.1],[15.1,36.6],[14.3,37.0],[13.8,37.1],[12.4,37.6],[12.6,38.1],[13.7,38.0],[14.8,38.1],[15.5,38.2]],[[9.2,41.2],[9.8,40.5],[9.7,39.2],[9.2,39.2],[8.8,38.9],[8.4,39.2],[8.4,40.4],[8.2,41.0],[8.7,40.9],[9.2,41.2]],[[141.0,37.1],[140.6,36.3],[140.8,35.8],[140.3,35.1],[139.0,34.7],[137.2,34.6],[135.8,33.5],[135.1,33.8],[135.1,34.6],[133.3,34.4],[132.2,33.9],[131.0,33.9],[132.0,33.1],[131.3,31.5],[130.7,31.0],[130.2,31.4],[130.4,32.3],[129.8,32.6],[129.4,33.3],[130.4,33.6],[130.9,34.2],[131.9,34.7],[132.6,35.4],[134.6,35.7],[135.7,35.5],[136.7,37.3],[137.4,36.8],[138.9,37.8],[139.4,38.2],[140.1,39.4],[139.9,40.6],[140.3,41.2],[141.4,41.4],[141.9,40.0],[141.9,39.2],[141.0,38.2],[141.0,37.1]],[[9.6,42.2],[9.2,41.4],[8.8,41.6],[8.5,42.3],[8.7,42.6],[9.4,43.0],[9.6,42.2]],[[143.9,44.2],[144.6,44.0],[145.3,44.4],[145.5,43.3],[144.1,43.0],[143.2,42.0],[141.6,42.7],[141.1,41.6],[140.0,41.6],[139.8,42.6],[140.3,43.3],[141.4,43.4],[141.7,44.8],[142.0,45.6],[143.1,44.5],[143.9,44.2]],[[-63.7,46.6],[-62.9,46.4],[-62.0,46.4],[-62.5,46.0],[-62.9,46.0],[-64.1,46.4],[-64.4,46.7],[-64.0,47.0],[-63.7,46.6]],[[-61.8,49.1],[-62.3,49.1],[-63.6,49.4],[-64.5,49.9],[-64.2,50.0],[-62.9,49.7],[-61.8,49.3],[-61.8,49.1]],[[-123.5,48.5],[-124.0,48.4],[-125.7,48.8],[-126.0,49.2],[-126.9,49.5],[-127.0,49.8],[-128.1,50.0],[-128.4,50.5],[-128.4,50.8],[-127.3,50.6],[-126.7,50.4],[-125.8,50.3],[-125.4,50.0],[-124.9,49.5],[-123.9,49.1],[-123.5,48.5]],[[-56.1,50.7],[-56.8,49.8],[-56.1,50.2],[-55.5,49.9],[-55.8,49.6],[-54.9,49.3],[-54.5,49.6],[-53.5,49.2],[-53.8,48.5],[-53.1,48.7],[-53.0,48.2],[-52.6,47.5],[-53.1,46.7],[-53.5,46.6],[-54.2,46.8],[-54.0,47.6],[-54.2,47.8],[-55.4,46.9],[-56.0,46.9],[-55.3,47.4],[-56.3,47.6],[-57.3,47.6],[-59.3,47.6],[-59.4,47.9],[-58.8,48.3],[-59.2,48.5],[-58.4,49.1],[-57.4,50.7],[-56.7,51.3],[-55.9,51.6],[-55.4,51.6],[-55.6,51.3],[-56.1,50.7]],[[-132.7,54.0],[-132.7,54.0],[-132.7,54.0],[-132.7,54.0],[-131.7,54.1],[-132.0,53.0],[-131.2,52.2],[-131.6,52.2],[-132.2,52.6],[-132.5,53.1],[-133.1,53.4],[-133.2,53.9],[-133.2,54.2],[-132.7,54.0]],[[143.6,50.7],[144.7,49.0],[143.2,49.3],[142.6,47.9],[143.5,46.8],[143.5,46.1],[142.7,46.7],[142.1,46.0],[141.9,46.8],[142.0,47.8],[141.9,48.9],[142.1,49.6],[142.2,51.0],[141.6,51.9],[141.7,53.3],[142.6,53.8],[142.2,54.2],[142.7,54.4],[142.9,53.7],[143.3,52.7],[143.2,51.8],[143.6,50.7]],[[-6.8,52.3],[-8.6,51.7],[-10.0,51.8],[-9.2,52.9],[-9.7,53.9],[-8.3,54.7],[-7.6,55.1],[-6.7,55.2],[-5.7,54.6],[-6.2,53.9],[-6.0,53.2],[-6.8,52.3]],[[12.7,55.6],[12.1,54.8],[11.0,55.4],[10.9,55.8],[12.4,56.1],[12.7,55.6]],[[-153.0,57.1],[-154.0,56.7],[-154.5,57.0],[-154.7,57.5],[-153.8,57.8],[-153.2,58.0],[-152.6,57.9],[-152.1,57.6],[-153.0,57.1]],[[-3.0,58.6],[-4.1,57.6],[-3.1,57.7],[-2.0,57.7],[-2.2,56.9],[-3.1,56.0],[-2.1,55.9],[-1.1,54.6],[-0.4,54.5],[0.2,53.3],[0.5,52.9],[1.7,52.7],[1.6,52.1],[1.1,51.8],[1.4,51.3],[0.6,50.8],[-0.8,50.8],[-2.5,50.5],[-3.0,50.7],[-3.6,50.2],[-4.5,50.3],[-5.2,50.0],[-5.8,50.2],[-4.3,51.2],[-3.4,51.4],[-5.0,51.6],[-5.3,52.0],[-4.2,52.3],[-4.8,52.8],[-4.6,53.5],[-3.1,53.4],[-2.9,54.0],[-3.6,54.6],[-4.8,54.8],[-5.1,55.1],[-4.7,55.5],[-5.0,55.8],[-5.6,55.3],[-5.6,56.3],[-6.1,56.8],[-5.8,57.8],[-5.0,58.6],[-4.2,58.6],[-3.0,58.6]],[[-165.6,59.9],[-166.2,59.8],[-166.8,59.9],[-167.5,60.2],[-166.5,60.4],[-165.7,60.3],[-165.6,59.9]],[[-79.3,62.2],[-79.7,61.6],[-80.1,61.7],[-80.4,62.0],[-80.3,62.1],[-79.9,62.4],[-79.5,62.4],[-79.3,62.2]],[[-81.9,62.7],[-83.1,62.2],[-83.8,62.2],[-84.0,62.5],[-83.3,62.9],[-81.9,62.9],[-81.9,62.7]],[[-171.7,63.8],[-171.1,63.6],[-170.5,63.7],[-169.7,63.4],[-168.7,63.3],[-168.8,63.2],[-169.5,63.0],[-170.3,63.2],[-170.7,63.4],[-171.6,63.3],[-171.8,63.4],[-171.7,63.8]],[[-85.2,65.7],[-85.0,65.2],[-84.5,65.4],[-83.9,65.1],[-82.8,64.8],[-81.6,64.5],[-81.6,64.0],[-80.8,64.1],[-80.1,63.7],[-81.0,63.4],[-82.5,63.7],[-83.1,64.1],[-84.1,63.6],[-85.5,63.1],[-85.9,63.6],[-87.2,63.5],[-86.4,64.0],[-86.2,64.8],[-85.9,65.7],[-85.2,65.7]],[[-14.5,66.5],[-14.7,65.8],[-13.6,65.1],[-14.9,64.4],[-17.8,63.7],[-18.7,63.5],[-20.0,63.6],[-22.8,64.0],[-21.8,64.4],[-24.0,64.9],[-22.2,65.1],[-22.2,65.4],[-24.3,65.6],[-23.7,66.3],[-22.1,66.4],[-20.6,65.7],[-19.1,66.3],[-17.8,66.0],[-16.2,66.5],[-14.5,66.5]],[[-75.9,67.1],[-77.0,67.1],[-77.2,67.6],[-76.8,68.1],[-75.9,68.3],[-75.1,68.0],[-75.1,67.6],[-75.2,67.4],[-75.9,67.1]],[[-175.0,66.6],[-174.3,66.3],[-174.6,67.1],[-171.9,66.9],[-169.9,66.0],[-170.9,65.5],[-172.5,65.4],[-172.6,64.5],[-173.0,64.3],[-173.9,64.3],[-174.7,64.6],[-176.0,64.9],[-176.2,65.4],[-177.2,65.5],[-178.4,65.4],[-178.9,65.7],[-178.7,66.1],[-179.9,65.9],[-179.4,65.4],[-180,65.0],[-180,69.0],[-177.6,68.2],[-174.9,67.2],[-175.0,66.6]],[[-95.6,69.1],[-96.3,68.8],[-97.6,69.1],[-98.4,69.0],[-99.8,69.4],[-98.9,69.7],[-98.2,70.1],[-97.2,69.9],[-96.6,69.7],[-96.3,69.5],[-95.6,69.1]],[[180,70.8],[178.9,70.8],[178.7,71.1],[180,71.5],[180,70.8]],[[-178.7,70.9],[-180,70.8],[-180,71.5],[-179.9,71.6],[-179.0,71.6],[-177.6,71.3],[-177.7,71.1],[-178.7,70.9]],[[-90.5,69.5],[-90.6,68.5],[-89.2,69.3],[-88.0,68.6],[-88.3,67.9],[-87.4,67.2],[-86.3,67.9],[-85.6,68.8],[-85.5,69.9],[-84.1,69.8],[-82.6,69.7],[-81.3,69.2],[-81.2,68.7],[-82.0,68.1],[-81.3,67.6],[-81.4,67.1],[-83.3,66.4],[-84.7,66.3],[-85.8,66.6],[-86.1,66.1],[-87.0,65.2],[-87.3,64.8],[-88.5,64.1],[-89.9,64.0],[-90.7,63.6],[-90.8,63.0],[-91.9,62.8],[-93.2,62.0],[-94.2,60.9],[-94.6,60.1],[-94.7,58.9],[-93.2,58.8],[-92.8,57.8],[-92.3,57.1],[-90.9,57.3],[-89.0,56.9],[-88.0,56.5],[-87.3,56.0],[-86.1,55.7],[-85.0,55.3],[-83.4,55.2],[-82.3,55.1],[-82.4,54.3],[-82.1,53.3],[-81.4,52.2],[-79.9,51.2],[-79.1,51.5],[-78.6,52.6],[-79.1,54.1],[-79.8,54.7],[-78.2,55.1],[-77.1,55.8],[-76.5,56.5],[-76.6,57.2],[-77.3,58.1],[-78.5,58.8],[-77.3,59.9],[-77.8,60.8],[-78.1,62.3],[-77.4,62.6],[-75.7,62.3],[-74.7,62.2],[-73.8,62.4],[-72.9,62.1],[-71.7,61.5],[-71.4,61.1],[-69.6,61.1],[-69.6,60.2],[-69.3,59.0],[-68.4,58.8],[-67.6,58.2],[-66.2,58.8],[-65.2,59.9],[-64.6,60.3],[-63.8,59.4],[-62.5,58.2],[-61.4,57.0],[-61.8,56.3],[-60.5,55.8],[-59.6,55.2],[-58.0,54.9],[-57.3,54.6],[-56.9,53.8],[-56.2,53.6],[-55.8,53.3],[-55.7,52.1],[-56.4,51.8],[-57.1,51.4],[-58.8,51.1],[-60.0,50.2],[-61.7,50.1],[-63.9,50.3],[-65.4,50.3],[-66.4,50.2],[-67.2,49.5],[-68.5,49.1],[-70.0,47.7],[-71.1,46.8],[-70.3,47.0],[-68.7,48.3],[-66.6,49.1],[-65.1,49.2],[-64.2,48.7],[-65.1,48.1],[-64.8,47.0],[-64.5,46.2],[-63.2,45.7],[-61.5,45.9],[-60.5,47.0],[-60.4,46.3],[-59.8,45.9],[-61.0,45.3],[-63.3,44.7],[-64.2,44.3],[-65.4,43.5],[-66.1,43.6],[-66.2,44.5],[-64.4,45.3],[-66.0,45.3],[-67.1,45.1],[-67.0,44.8],[-68.0,44.3],[-69.1,44.0],[-70.1,43.7],[-70.7,43.0],[-70.8,42.9],[-70.8,42.3],[-70.5,41.8],[-70.1,41.8],[-70.2,42.1],[-69.9,41.9],[-70.0,41.6],[-70.6,41.5],[-71.1,41.5],[-71.9,41.3],[-72.3,41.3],[-72.9,41.2],[-73.7,40.9],[-72.2,41.1],[-71.9,40.9],[-73.3,40.6],[-74.0,40.6],[-74.0,40.8],[-74.3,40.5],[-74.0,40.4],[-74.2,39.7],[-74.9,38.9],[-75.0,39.2],[-75.2,39.2],[-75.5,39.5],[-75.3,39.0],[-75.1,38.8],[-75.1,38.4],[-75.4,38.0],[-75.9,37.2],[-76.0,37.3],[-75.7,37.9],[-76.2,38.3],[-76.3,39.2],[-76.5,38.7],[-76.3,38.1],[-77.0,38.2],[-76.3,37.9],[-76.3,37.0],[-76.0,36.9],[-75.9,36.6],[-75.7,35.6],[-76.4,34.8],[-77.4,34.5],[-78.1,33.9],[-78.6,33.9],[-79.1,33.5],[-79.2,33.2],[-80.3,32.5],[-80.9,32.0],[-81.3,31.4],[-81.5,30.7],[-81.3,30.0],[-81.0,29.2],[-80.5,28.5],[-80.5,28.0],[-80.1,26.9],[-80.1,26.2],[-80.1,25.8],[-80.4,25.2],[-80.7,25.1],[-81.2,25.2],[-81.3,25.6],[-81.7,25.9],[-82.2,26.7],[-82.7,27.5],[-82.9,27.9],[-82.7,28.6],[-82.9,29.1],[-83.7,29.9],[-84.1,30.1],[-85.1,29.6],[-85.3,29.7],[-85.8,30.2],[-86.4,30.4],[-87.5,30.3],[-88.4,30.4],[-89.2,30.3],[-89.6,30.2],[-89.4,29.9],[-89.4,29.5],[-89.2,29.3],[-89.4,29.2],[-89.8,29.3],[-90.2,29.1],[-90.9,29.1],[-91.6,29.7],[-92.5,29.6],[-93.2,29.8],[-93.8,29.7],[-94.7,29.5],[-95.6,28.7],[-96.6,28.3],[-97.1,27.8],[-97.4,27.4],[-97.4,26.7],[-97.3,26.2],[-97.1,25.9],[-97.1,25.9],[-97.1,25.9],[-97.5,25.0],[-97.7,24.3],[-97.8,22.9],[-97.9,22.4],[-97.7,21.9],[-97.4,21.4],[-97.2,20.6],[-96.5,19.9],[-96.3,19.3],[-95.9,18.8],[-94.8,18.6],[-94.4,18.1],[-93.5,18.4],[-92.8,18.5],[-92.0,18.7],[-91.4,18.9],[-90.8,19.3],[-90.5,19.9],[-90.5,20.7],[-90.3,21.0],[-89.6,21.3],[-88.5,21.5],[-87.7,21.5],[-87.1,21.5],[-86.8,21.3],[-86.8,20.8],[-87.4,20.3],[-87.6,19.6],[-87.4,19.5],[-87.6,19.0],[-87.8,18.3],[-88.1,18.5],[-88.3,18.5],[-88.3,18.4],[-88.1,18.3],[-88.1,18.1],[-88.3,17.6],[-88.2,17.5],[-88.3,17.1],[-88.2,17.0],[-88.4,16.5],[-88.6,16.3],[-88.7,16.2],[-88.9,15.9],[-88.6,15.7],[-88.5,15.9],[-88.2,15.7],[-88.1,15.7],[-87.9,15.9],[-87.6,15.9],[-87.5,15.8],[-87.4,15.8],[-86.9,15.8],[-86.4,15.8],[-86.1,15.9],[-86.0,16.0],[-85.7,16.0],[-85.4,15.9],[-85.2,15.9],[-85.0,16.0],[-84.5,15.9],[-84.4,15.8],[-84.1,15.6],[-83.8,15.4],[-83.4,15.3],[-83.1,15.0],[-83.2,14.9],[-83.3,14.7],[-83.2,14.3],[-83.4,14.0],[-83.5,13.6],[-83.6,13.1],[-83.5,12.9],[-83.5,12.4],[-83.6,12.3],[-83.7,11.9],[-83.7,11.6],[-83.9,11.4],[-83.8,11.1],[-83.7,10.9],[-83.4,10.4],[-83.0,10.0],[-82.5,9.6],[-82.2,9.2],[-82.2,9.0],[-81.8,9.0],[-81.7,9.0],[-81.4,8.8],[-80.9,8.9],[-80.5,9.1],[-79.9,9.3],[-79.6,9.6],[-79.0,9.6],[-79.1,9.5],[-78.5,9.4],[-78.1,9.2],[-77.7,8.9],[-77.4,8.7],[-76.8,8.6],[-76.1,9.3],[-75.7,9.4],[-75.7,9.8],[-75.5,10.6],[-74.9,11.1],[-74.3,11.1],[-74.2,11.3],[-73.4,11.2],[-72.6,11.7],[-72.2,12.0],[-71.8,12.4],[-71.4,12.4],[-71.1,12.1],[-71.3,11.8],[-71.4,11.5],[-71.9,11.4],[-71.6,11.0],[-71.6,10.4],[-72.1,9.9],[-71.7,9.1],[-71.3,9.1],[-71.0,9.9],[-71.4,10.2],[-71.4,11.0],[-70.2,11.4],[-70.3,11.8],[-69.9,12.2],[-69.6,11.5],[-68.9,11.4],[-68.2,10.9],[-68.2,10.6],[-67.3,10.5],[-66.2,10.6],[-65.7,10.2],[-64.9,10.1],[-64.3,10.4],[-64.3,10.6],[-63.1,10.7],[-61.9,10.7],[-62.7,10.4],[-62.4,9.9],[-61.6,9.9],[-60.8,9.4],[-60.7,8.6],[-60.2,8.6],[-59.8,8.4],[-59.1,8.0],[-58.5,7.3],[-58.5,6.8],[-58.1,6.8],[-57.5,6.3],[-57.1,6.0],[-55.9,5.8],[-55.8,6.0],[-55.0,6.0],[-54.0,5.8],[-53.6,5.6],[-52.9,5.4],[-51.8,4.6],[-51.7,4.2],[-51.3,4.2],[-51.1,3.7],[-50.5,1.9],[-50.0,1.7],[-49.9,1.0],[-50.7,0.2],[-50.4,-0.1],[-48.6,-0.2],[-48.6,-1.2],[-47.8,-0.6],[-46.6,-0.9],[-44.9,-1.6],[-44.4,-2.1],[-44.6,-2.7],[-43.4,-2.4],[-41.5,-2.9],[-40.0,-2.9],[-38.5,-3.7],[-37.2,-4.8],[-36.5,-5.1],[-35.6,-5.1],[-35.2,-5.5],[-34.9,-6.7],[-34.7,-7.3],[-35.1,-9.0],[-35.6,-9.6],[-37.0,-11.0],[-37.7,-12.2],[-38.4,-13.0],[-38.7,-13.1],[-39.0,-13.8],[-38.9,-15.7],[-39.2,-17.2],[-39.3,-17.9],[-39.6,-18.3],[-39.8,-19.6],[-40.8,-20.9],[-40.9,-21.9],[-41.8,-22.4],[-42.0,-23.0],[-43.1,-23.0],[-44.6,-23.4],[-45.4,-23.8],[-46.5,-24.1],[-47.6,-24.9],[-48.5,-25.9],[-48.6,-26.6],[-48.5,-27.2],[-48.7,-28.2],[-48.9,-28.7],[-49.6,-29.2],[-50.7,-31.0],[-51.6,-31.8],[-52.3,-32.2],[-52.7,-33.2],[-53.4,-33.8],[-53.8,-34.4],[-54.9,-35.0],[-55.7,-34.8],[-56.2,-34.9],[-57.1,-34.4],[-57.8,-34.5],[-58.4,-33.9],[-58.5,-34.4],[-57.2,-35.3],[-57.4,-36.0],[-56.7,-36.4],[-56.8,-36.9],[-57.7,-38.2],[-59.2,-38.7],[-61.2,-38.9],[-62.3,-38.8],[-62.1,-39.4],[-62.3,-40.2],[-62.1,-40.7],[-62.7,-41.0],[-63.8,-41.2],[-64.7,-40.8],[-65.1,-41.1],[-65.0,-42.1],[-64.3,-42.4],[-63.8,-42.0],[-63.5,-42.6],[-64.4,-42.9],[-65.2,-43.5],[-65.3,-44.5],[-65.6,-45.0],[-66.5,-45.0],[-67.3,-45.6],[-67.6,-46.3],[-66.6,-47.0],[-65.6,-47.2],[-66.0,-48.1],[-67.2,-48.7],[-67.8,-49.9],[-68.7,-50.3],[-69.1,-50.7],[-68.8,-51.8],[-68.2,-52.3],[-68.6,-52.3],[-69.5,-52.3],[-69.9,-52.5],[-70.8,-52.9],[-71.0,-53.8],[-71.4,-53.9],[-72.6,-53.5],[-73.7,-52.8],[-74.9,-52.3],[-75.3,-51.6],[-75.0,-51.0],[-75.5,-50.4],[-75.6,-48.7],[-75.2,-47.7],[-74.1,-46.9],[-75.6,-46.6],[-74.7,-45.8],[-74.4,-44.1],[-73.2,-44.5],[-72.7,-42.4],[-73.4,-42.1],[-73.7,-43.4],[-74.3,-43.2],[-74.0,-41.8],[-73.7,-39.9],[-73.2,-39.3],[-73.5,-38.3],[-73.6,-37.2],[-73.2,-37.1],[-72.6,-35.5],[-71.9,-33.9],[-71.4,-32.4],[-71.7,-30.9],[-71.4,-30.1],[-71.5,-28.9],[-70.9,-27.6],[-70.7,-25.7],[-70.4,-23.6],[-70.1,-21.4],[-70.2,-19.8],[-70.4,-18.3],[-71.4,-17.8],[-71.5,-17.4],[-73.4,-16.4],[-75.2,-15.3],[-76.0,-14.6],[-76.4,-13.8],[-76.3,-13.5],[-77.1,-12.2],[-78.1,-10.4],[-79.0,-8.4],[-79.4,-7.9],[-79.8,-7.2],[-80.5,-6.5],[-81.2,-6.1],[-80.9,-5.7],[-81.4,-4.7],[-81.1,-4.0],[-80.3,-3.4],[-79.8,-2.7],[-80.0,-2.2],[-80.4,-2.7],[-81.0,-2.2],[-80.8,-2.0],[-80.9,-1.1],[-80.6,-0.9],[-80.4,-0.3],[-80.0,0.4],[-80.1,0.8],[-79.5,1.0],[-78.9,1.4],[-79.0,1.7],[-78.6,1.8],[-78.7,2.3],[-78.4,2.6],[-77.9,2.7],[-77.5,3.3],[-77.1,3.8],[-77.5,4.1],[-77.3,4.7],[-77.5,5.6],[-77.3,5.8],[-77.5,6.7],[-77.9,7.2],[-78.2,7.5],[-78.4,8.1],[-78.2,8.3],[-78.4,8.4],[-78.6,8.7],[-79.1,9.0],[-79.6,8.9],[-79.8,8.6],[-80.2,8.3],[-80.4,8.3],[-80.5,8.1],[-80.0,7.5],[-80.3,7.4],[-80.4,7.3],[-80.9,7.2],[-81.1,7.8],[-81.2,7.6],[-81.5,7.7],[-81.7,8.1],[-82.1,8.2],[-82.4,8.3],[-82.8,8.3],[-82.9,8.1],[-83.0,8.2],[-83.5,8.4],[-83.7,8.7],[-83.6,8.8],[-83.6,9.1],[-83.9,9.3],[-84.3,9.5],[-84.6,9.6],[-84.7,9.9],[-85.0,10.1],[-84.9,9.8],[-85.1,9.6],[-85.3,9.8],[-85.7,9.9],[-85.8,10.1],[-85.8,10.4],[-85.7,10.8],[-85.9,10.9],[-85.7,11.1],[-86.1,11.4],[-86.5,11.8],[-86.7,12.1],[-87.2,12.5],[-87.7,12.9],[-87.6,13.1],[-87.4,12.9],[-87.3,13.0],[-87.5,13.3],[-87.8,13.4],[-87.9,13.1],[-88.5,13.2],[-88.8,13.3],[-89.3,13.5],[-89.8,13.5],[-90.1,13.7],[-90.6,13.9],[-91.2,13.9],[-91.7,14.1],[-92.2,14.5],[-93.4,15.6],[-93.9,15.9],[-94.7,16.2],[-95.3,16.1],[-96.1,15.8],[-96.6,15.7],[-97.3,15.9],[-98.0,16.1],[-98.9,16.6],[-99.7,16.7],[-100.8,17.2],[-101.7,17.6],[-101.9,17.9],[-102.5,18.0],[-103.5,18.3],[-103.9,18.7],[-105.0,19.3],[-105.5,19.9],[-105.7,20.4],[-105.4,20.5],[-105.5,20.8],[-105.3,21.1],[-105.3,21.4],[-105.6,21.9],[-105.7,22.3],[-106.0,22.8],[-106.9,23.8],[-107.9,24.5],[-108.4,25.2],[-109.3,25.6],[-109.4,25.8],[-109.3,26.4],[-109.8,26.7],[-110.4,27.2],[-110.6,27.9],[-111.2,27.9],[-111.8,28.5],[-112.2,29.0],[-112.3,29.3],[-112.8,30.0],[-113.2,30.8],[-113.1,31.2],[-113.9,31.6],[-114.2,31.5],[-114.8,31.8],[-114.9,31.4],[-114.8,30.9],[-114.7,30.2],[-114.3,29.8],[-113.6,29.1],[-113.4,28.8],[-113.3,28.8],[-113.1,28.4],[-113.0,28.4],[-112.8,27.8],[-112.5,27.5],[-112.2,27.2],[-111.6,26.7],[-111.3,25.7],[-111.0,25.3],[-110.7,24.8],[-110.7,24.3],[-110.2,24.3],[-109.8,23.8],[-109.4,23.4],[-109.4,23.2],[-109.9,22.8],[-110.0,22.8],[-110.3,23.4],[-110.9,24.0],[-111.7,24.5],[-112.2,24.7],[-112.1,25.5],[-112.3,26.0],[-112.8,26.3],[-113.5,26.8],[-113.6,26.6],[-113.8,26.9],[-114.5,27.1],[-115.1,27.7],[-115.0,27.8],[-114.6,27.7],[-114.2,28.1],[-114.2,28.6],[-114.9,29.3],[-115.5,29.6],[-115.9,30.2],[-116.3,30.8],[-116.7,31.6],[-117.1,32.5],[-117.3,33.0],[-117.9,33.6],[-118.4,33.7],[-118.5,34.0],[-119.1,34.1],[-119.4,34.3],[-120.4,34.4],[-120.6,34.6],[-120.7,35.2],[-121.7,36.2],[-122.5,37.6],[-122.5,37.8],[-123.0,38.1],[-123.7,39.0],[-123.9,39.8],[-124.4,40.3],[-124.2,41.1],[-124.2,42.0],[-124.5,42.8],[-124.1,43.7],[-123.9,45.5],[-124.1,46.9],[-124.4,47.7],[-124.7,48.2],[-124.6,48.4],[-123.1,48.0],[-122.6,47.1],[-122.3,47.4],[-122.5,48.2],[-122.8,49.0],[-123.0,49.0],[-124.9,50.0],[-125.6,50.4],[-127.4,50.8],[-128.0,51.7],[-127.9,52.3],[-129.1,52.8],[-129.3,53.6],[-130.5,54.3],[-130.5,54.8],[-131.1,55.2],[-132.0,55.5],[-132.2,56.4],[-133.5,57.2],[-134.1,58.1],[-135.0,58.2],[-136.6,58.2],[-137.8,58.5],[-139.9,59.5],[-140.8,59.7],[-142.6,60.1],[-144.0,60.0],[-145.9,60.5],[-147.1,60.9],[-148.2,60.7],[-148.0,60.0],[-148.6,59.9],[-149.7,59.7],[-150.6,59.4],[-151.7,59.2],[-151.9,59.7],[-151.4,60.7],[-150.3,61.0],[-150.6,61.3],[-151.9,60.7],[-152.6,60.1],[-154.0,59.4],[-153.3,58.9],[-154.2,58.1],[-155.3,57.7],[-156.3,57.4],[-156.6,57.0],[-158.1,56.5],[-158.4,56.0],[-159.6,55.6],[-160.3,55.6],[-161.2,55.4],[-162.2,55.0],[-163.1,54.7],[-164.8,54.4],[-164.9,54.6],[-163.8,55.0],[-162.9,55.3],[-161.8,55.9],[-160.6,56.0],[-160.1,56.4],[-158.7,57.0],[-158.5,57.2],[-157.7,57.6],[-157.6,58.3],[-157.0,58.9],[-158.2,58.6],[-158.5,58.8],[-159.1,58.4],[-159.7,58.9],[-160.0,58.6],[-160.4,59.1],[-161.4,58.7],[-162.0,58.7],[-162.1,59.3],[-161.9,59.6],[-162.5,60.0],[-163.8,59.8],[-164.7,60.3],[-165.3,60.5],[-165.4,61.1],[-166.1,61.5],[-165.7,62.1],[-164.9,62.6],[-164.6,63.1],[-163.8,63.2],[-163.1,63.1],[-162.3,63.5],[-161.5,63.5],[-160.8,63.8],[-161.0,64.2],[-161.5,64.4],[-160.8,64.8],[-161.4,64.8],[-162.5,64.6],[-162.8,64.3],[-163.5,64.6],[-165.0,64.4],[-166.4,64.7],[-166.8,65.1],[-168.1,65.7],[-166.7,66.1],[-164.5,66.6],[-163.7,66.6],[-163.8,66.1],[-161.7,66.1],[-162.5,66.7],[-163.7,67.1],[-164.4,67.6],[-165.4,68.0],[-166.8,68.4],[-166.2,68.9],[-164.4,68.9],[-163.2,69.4],[-162.9,69.9],[-161.9,70.3],[-160.9,70.4],[-159.0,70.9],[-158.1,70.8],[-156.6,71.4],[-155.1,71.1],[-154.3,70.7],[-153.9,70.9],[-152.2,70.8],[-152.3,70.6],[-150.7,70.4],[-149.7,70.5],[-147.6,70.2],[-145.7,70.1],[-144.9,70.0],[-143.6,70.2],[-142.1,69.9],[-141.0,69.7],[-139.1,69.5],[-137.5,69.0],[-136.5,68.9],[-135.6,69.3],[-134.4,69.6],[-132.9,69.5],[-131.4,69.9],[-129.8,70.2],[-129.1,69.8],[-128.4,70.0],[-128.1,70.5],[-127.4,70.4],[-125.8,69.5],[-124.4,70.2],[-124.3,69.4],[-123.1,69.6],[-122.7,69.9],[-121.5,69.8],[-119.9,69.4],[-117.6,69.0],[-116.2,68.8],[-115.2,68.9],[-113.9,68.4],[-115.3,67.9],[-113.5,67.7],[-110.8,67.8],[-109.9,68.0],[-108.9,67.4],[-107.8,67.9],[-108.8,68.3],[-108.2,68.7],[-107.0,68.7],[-106.2,68.8],[-105.3,68.6],[-104.3,68.0],[-103.2,68.1],[-101.5,67.6],[-99.9,67.8],[-98.4,67.8],[-98.6,68.4],[-97.7,68.6],[-96.1,68.2],[-96.1,67.3],[-95.5,68.1],[-94.7,68.1],[-94.2,69.1],[-95.3,69.7],[-96.5,70.1],[-96.4,71.2],[-95.2,71.9],[-93.9,71.8],[-92.9,71.3],[-91.5,70.2],[-92.4,69.7],[-90.5,69.5]],[[-114.2,73.1],[-114.7,72.7],[-112.4,73.0],[-111.1,72.5],[-109.9,73.0],[-109.0,72.6],[-108.2,71.7],[-107.7,72.1],[-108.4,73.1],[-107.5,73.2],[-106.5,73.1],[-105.4,72.7],[-104.8,71.7],[-104.5,71.0],[-102.8,70.5],[-101.0,70.0],[-101.1,69.6],[-102.7,69.5],[-102.1,69.1],[-102.4,68.8],[-104.2,68.9],[-106.0,69.2],[-107.1,69.1],[-109,68.8],[-112.0,68.6],[-113.3,68.5],[-113.9,69.0],[-115.2,69.3],[-116.1,69.2],[-117.3,70.0],[-116.7,70.1],[-115.1,70.2],[-113.7,70.2],[-112.4,70.4],[-114.3,70.6],[-116.5,70.5],[-117.9,70.5],[-118.4,70.9],[-116.1,71.3],[-117.7,71.3],[-119.4,71.6],[-118.6,72.3],[-117.9,72.7],[-115.2,73.3],[-114.2,73.1]],[[-104.5,73.4],[-105.4,72.8],[-106.9,73.5],[-106.6,73.6],[-105.3,73.6],[-104.5,73.4]],[[-76.3,73.1],[-76.3,72.8],[-77.3,72.9],[-78.4,72.9],[-79.5,72.7],[-79.8,72.8],[-80.9,73.3],[-80.8,73.7],[-80.4,73.8],[-78.1,73.7],[-76.3,73.1]],[[-86.6,73.2],[-85.8,72.5],[-84.9,73.3],[-82.3,73.8],[-80.6,72.7],[-80.7,72.1],[-78.8,72.4],[-77.8,72.7],[-75.6,72.2],[-74.2,71.8],[-74.1,71.3],[-72.2,71.6],[-71.2,70.9],[-68.8,70.5],[-67.9,70.1],[-67.0,69.2],[-68.8,68.7],[-66.4,68.1],[-64.9,67.8],[-63.4,66.9],[-61.9,66.9],[-62.2,66.2],[-63.9,65.0],[-65.1,65.4],[-66.7,66.4],[-68.0,66.3],[-68.1,65.7],[-67.1,65.1],[-65.7,64.6],[-65.3,64.4],[-64.7,63.4],[-65.0,62.7],[-66.3,62.9],[-68.8,63.7],[-67.4,62.9],[-66.3,62.3],[-66.2,61.9],[-68.9,62.3],[-71.0,62.9],[-72.2,63.4],[-71.9,63.7],[-73.4,64.2],[-74.8,64.7],[-74.8,64.4],[-77.7,64.2],[-78.6,64.6],[-77.9,65.3],[-76.0,65.3],[-74.0,65.5],[-74.3,65.8],[-73.9,66.3],[-72.7,67.3],[-72.9,67.7],[-73.3,68.1],[-74.8,68.6],[-76.9,68.9],[-76.2,69.1],[-77.3,69.8],[-78.2,69.8],[-79.0,70.2],[-79.5,69.9],[-81.3,69.7],[-84.9,70.0],[-87.1,70.3],[-88.7,70.4],[-89.5,70.8],[-88.5,71.2],[-89.9,71.2],[-90.2,72.2],[-89.4,73.1],[-88.4,73.5],[-85.8,73.8],[-86.6,73.2]],[[-100.4,73.8],[-99.2,73.6],[-97.4,73.8],[-97.1,73.5],[-98.1,73.0],[-96.5,72.6],[-96.7,71.7],[-98.4,71.3],[-99.3,71.4],[-100.0,71.7],[-102.5,72.5],[-102.5,72.8],[-100.4,72.7],[-101.5,73.4],[-100.4,73.8]],[[143.6,73.2],[142.1,73.2],[140.0,73.3],[139.9,73.4],[140.8,73.8],[142.1,73.9],[143.5,73.5],[143.6,73.2]],[[-93.2,72.8],[-94.3,72.0],[-95.4,72.1],[-96.0,72.9],[-96.0,73.4],[-95.5,73.9],[-94.5,74.1],[-92.4,74.1],[-90.5,73.9],[-92.0,73.0],[-93.2,72.8]],[[-120.5,71.4],[-123.1,70.9],[-123.6,71.3],[-125.9,71.9],[-125.6,72.2],[-124.8,73.0],[-123.9,73.7],[-124.9,74.3],[-121.5,74.4],[-120.1,74.2],[-117.6,74.2],[-116.6,73.9],[-115.5,73.5],[-116.8,73.2],[-119.2,72.5],[-120.5,71.8],[-120.5,71.4]],[[150.7,75.1],[149.6,74.7],[148.0,74.8],[146.1,75.2],[146.4,75.5],[148.2,75.3],[150.7,75.1]],[[-93.6,75.0],[-94.2,74.6],[-95.6,74.7],[-96.8,74.9],[-96.3,75.4],[-94.9,75.6],[-94.0,75.3],[-93.6,75.0]],[[145.1,75.6],[144.3,74.8],[140.6,74.8],[139.0,74.6],[137.0,75.3],[137.5,75.9],[138.8,76.1],[141.5,76.1],[145.1,75.6]],[[-98.5,76.7],[-97.7,76.3],[-97.7,75.7],[-98.2,75],[-99.8,74.9],[-100.9,75.1],[-100.9,75.6],[-102.5,75.6],[-102.6,76.3],[-101.5,76.3],[-100.0,76.6],[-98.6,76.6],[-98.5,76.7]],[[-108.2,76.2],[-107.8,75.8],[-106.9,76.0],[-105.9,76.0],[-105.7,75.5],[-106.3,75.0],[-109.7,74.8],[-112.2,74.4],[-113.7,74.4],[-113.9,74.7],[-111.8,75.2],[-116.3,75.0],[-117.7,75.2],[-116.3,76.2],[-115.4,76.5],[-112.6,76.1],[-110.8,75.5],[-109.1,75.5],[-110.5,76.4],[-109.6,76.8],[-108.5,76.7],[-108.2,76.2]],[[57.5,70.7],[56.9,70.6],[53.7,70.8],[53.4,71.2],[51.6,71.5],[51.5,72.0],[52.5,72.2],[52.4,72.8],[54.4,73.6],[53.5,73.7],[55.9,74.6],[55.6,75.1],[57.9,75.6],[61.2,76.3],[64.5,76.4],[66.2,76.8],[68.2,76.9],[68.9,76.5],[68.2,76.2],[64.6,75.7],[61.6,75.3],[58.5,74.3],[57.0,73.3],[55.4,72.4],[55.6,71.5],[57.5,70.7]],[[-94.7,77.1],[-93.6,76.8],[-91.6,76.8],[-90.7,76.4],[-91.0,76.1],[-89.8,75.8],[-89.2,75.6],[-87.8,75.6],[-86.4,75.5],[-84.8,75.7],[-82.8,75.8],[-81.1,75.7],[-80.1,75.3],[-79.8,74.9],[-80.5,74.7],[-81.9,74.4],[-83.2,74.6],[-86.1,74.4],[-88.2,74.4],[-89.8,74.5],[-92.4,74.8],[-92.8,75.4],[-92.9,75.9],[-93.9,76.3],[-96.0,76.4],[-97.1,76.8],[-96.7,77.2],[-94.7,77.1]],[[-116.2,77.6],[-116.3,76.9],[-117.1,76.5],[-118.0,76.5],[-119.9,76.1],[-121.5,75.9],[-122.9,76.1],[-122.9,76.1],[-121.2,76.9],[-119.1,77.5],[-117.6,77.5],[-116.2,77.6]],[[107.0,77.0],[107.2,76.5],[108.2,76.7],[111.1,76.7],[113.3,76.2],[114.1,75.8],[113.9,75.3],[112.8,75.0],[110.2,74.5],[109.4,74.2],[110.6,74.0],[112.1,73.8],[113.0,74.0],[113.5,73.3],[114.0,73.6],[115.6,73.8],[118.8,73.6],[119.0,73.1],[123.2,73.0],[123.3,73.7],[125.4,73.6],[127.0,73.6],[128.6,73.0],[129.1,72.4],[128.5,72.0],[129.7,71.2],[131.3,70.8],[132.3,71.8],[133.9,71.4],[135.6,71.7],[137.5,71.3],[138.2,71.6],[139.9,71.5],[139.1,72.4],[140.5,72.8],[149.5,72.2],[150.4,71.6],[153.0,70.8],[157.0,71.0],[159.0,70.9],[159.8,70.5],[159.7,69.7],[160.9,69.4],[162.3,69.6],[164.1,69.7],[165.9,69.5],[167.8,69.6],[169.6,68.7],[170.8,69.0],[170.0,69.7],[170.5,70.1],[173.6,69.8],[175.7,69.9],[178.6,69.4],[180,69.0],[180,65.0],[180.0,65.0],[178.7,64.5],[177.4,64.6],[178.3,64.1],[178.9,63.3],[179.4,63.0],[179.5,62.6],[179.2,62.3],[177.4,62.5],[174.6,61.8],[173.7,61.7],[172.2,61.0],[170.7,60.3],[170.3,59.9],[168.9,60.6],[166.3,59.8],[165.8,60.2],[164.9,59.7],[163.5,59.9],[163.2,59.2],[162.0,58.2],[162.1,57.8],[163.2,57.6],[163.1,56.2],[162.1,56.1],[161.7,55.3],[162.1,54.9],[160.4,54.3],[160.0,53.2],[158.5,53.0],[158.2,51.9],[156.8,51.0],[156.4,51.7],[156.0,53.2],[155.4,55.4],[155.9,56.8],[156.8,57.4],[156.8,57.8],[158.4,58.1],[160.2,59.3],[161.9,60.3],[163.7,61.1],[164.5,62.6],[163.3,62.5],[162.7,61.6],[160.1,60.5],[159.3,61.8],[156.7,61.4],[154.2,59.8],[155.0,59.1],[152.8,58.9],[151.3,58.8],[151.3,59.5],[149.8,59.7],[148.5,59.2],[145.5,59.3],[142.2,59.0],[139.0,57.1],[135.1,54.7],[136.7,54.6],[137.2,54.0],[138.2,53.8],[138.8,54.3],[139.9,54.2],[141.3,53.1],[141.4,52.2],[140.6,51.2],[140.5,50.0],[140.1,48.4],[138.6,47.0],[138.2,46.3],[136.9,45.1],[135.5,44.0],[134.9,43.4],[133.5,42.8],[132.9,42.8],[132.3,43.3],[130.9,42.6],[130.8,42.2],[130.4,42.3],[130.0,41.9],[129.7,41.6],[129.7,40.9],[129.2,40.7],[129.0,40.5],[128.6,40.2],[128.0,40.0],[127.5,39.8],[127.5,39.3],[127.4,39.2],[127.8,39.1],[128.3,38.6],[129.2,37.4],[129.5,36.8],[129.5,35.6],[129.1,35.1],[128.2,34.9],[127.4,34.5],[126.5,34.4],[126.4,34.9],[126.6,35.7],[126.1,36.7],[126.9,36.9],[126.2,37.7],[125.7,37.9],[125.6,37.8],[125.3,37.7],[125.2,37.9],[125.0,37.9],[124.7,38.1],[125.0,38.5],[125.2,38.7],[125.1,38.8],[125.4,39.4],[125.3,39.6],[124.7,39.7],[124.3,39.9],[122.9,39.6],[122.1,39.2],[121.1,38.9],[121.6,39.4],[121.4,39.8],[122.2,40.4],[121.6,40.9],[120.8,40.6],[119.6,39.9],[119.0,39.3],[118.0,39.2],[117.5,38.7],[118.1,38.1],[118.9,37.9],[118.9,37.4],[119.7,37.2],[120.8,37.9],[121.7,37.5],[122.4,37.5],[122.5,36.9],[121.1,36.7],[120.6,36.1],[119.7,35.6],[119.2,34.9],[120.2,34.4],[120.6,33.4],[121.2,32.5],[121.9,31.7],[121.9,30.9],[121.3,30.7],[121.5,30.1],[122.1,29.8],[121.9,29.0],[121.7,28.2],[121.1,28.1],[120.4,27.1],[119.6,25.7],[118.7,24.5],[117.3,23.6],[115.9,22.8],[114.8,22.7],[114.2,22.2],[113.8,22.5],[113.2,22.1],[111.8,21.6],[110.8,21.4],[110.4,20.3],[109.9,20.3],[109.6,21.0],[109.9,21.4],[108.5,21.7],[108.1,21.6],[106.7,20.7],[105.9,19.8],[105.7,19.1],[106.4,18.0],[107.4,16.7],[108.3,16.1],[108.9,15.3],[109.3,13.4],[109.2,11.7],[108.4,11.0],[107.2,10.4],[106.4,9.5],[105.2,8.6],[104.8,9.2],[105.1,9.9],[104.3,10.5],[103.5,10.6],[103.1,11.2],[102.6,12.2],[101.7,12.6],[100.8,12.6],[101.0,13.4],[100.1,13.4],[100.0,12.3],[99.5,10.8],[99.2,10.0],[99.2,9.2],[99.9,9.2],[100.3,8.3],[100.5,7.4],[101.0,6.9],[101.6,6.7],[102.1,6.2],[102.4,6.1],[103.0,5.5],[103.4,4.9],[103.4,4.2],[103.3,3.7],[103.4,3.4],[103.5,2.8],[103.9,2.5],[104.2,1.6],[104.2,1.3],[103.5,1.2],[102.6,2.0],[101.4,2.8],[101.3,3.3],[100.7,3.9],[100.6,4.8],[100.2,5.3],[100.3,6.0],[100.1,6.5],[99.7,6.8],[99.5,7.3],[99.0,7.9],[98.5,8.4],[98.3,7.8],[98.2,8.4],[98.3,9.0],[98.6,9.9],[98.5,10.7],[98.8,11.4],[98.4,12.0],[98.5,13.1],[98.1,13.6],[97.8,14.8],[97.6,16.1],[97.2,16.9],[96.5,16.4],[95.4,15.7],[94.8,15.8],[94.2,16.0],[94.5,17.3],[94.3,18.2],[93.5,19.4],[93.7,19.7],[93.1,19.9],[92.4,20.7],[92.1,21.2],[92.0,21.7],[91.8,22.2],[91.4,22.8],[90.5,22.8],[90.6,22.4],[90.3,21.8],[89.8,22.0],[89.7,21.9],[89.4,22.0],[89.0,22.1],[88.9,21.7],[88.2,21.7],[87.0,21.5],[87.0,20.7],[86.5,20.2],[85.1,19.5],[83.9,18.3],[83.2,17.7],[82.2,17.0],[82.2,16.6],[81.7,16.3],[80.8,16.0],[80.3,15.9],[80.0,15.1],[80.2,13.8],[80.3,13.0],[79.9,12.1],[79.9,10.4],[79.3,10.3],[78.9,9.5],[79.2,9.2],[78.3,8.9],[77.9,8.3],[77.5,8.0],[76.6,8.9],[76.1,10.3],[75.7,11.3],[75.4,11.8],[74.9,12.7],[74.6,14.0],[74.4,14.6],[73.5,16.0],[73.1,17.9],[72.8,19.2],[72.8,20.4],[72.6,21.4],[71.2,20.8],[70.5,20.9],[69.2,22.1],[69.6,22.5],[69.3,22.8],[68.2,23.7],[67.4,23.9],[67.1,24.7],[66.4,25.4],[64.5,25.2],[62.9,25.2],[61.5,25.1],[59.6,25.4],[58.5,25.6],[57.4,25.7],[57.0,27.0],[56.5,27.1],[55.7,27.0],[54.7,26.5],[53.5,26.8],[52.5,27.6],[51.5,27.9],[50.9,28.8],[50.1,30.1],[49.6,30.0],[48.9,30.3],[48.6,29.9],[48.0,30.0],[48.2,29.5],[48.1,29.3],[48.4,28.6],[48.8,27.7],[49.3,27.5],[49.5,27.1],[50.2,26.7],[50.2,26.3],[50.1,25.9],[50.2,25.6],[50.5,25.3],[50.7,25.0],[50.8,24.8],[50.7,25.5],[51.0,26.0],[51.3,26.1],[51.6,25.8],[51.6,25.2],[51.4,24.6],[51.6,24.2],[51.8,24.3],[51.8,24.0],[52.6,24.2],[53.4,24.2],[54.0,24.1],[54.7,24.8],[55.4,25.4],[56.1,26.1],[56.4,26.4],[56.5,26.3],[56.4,25.9],[56.3,25.7],[56.4,24.9],[56.8,24.2],[57.4,23.9],[58.1,23.7],[58.7,23.6],[59.2,23.0],[59.5,22.7],[59.8,22.5],[59.8,22.3],[59.4,21.7],[59.3,21.4],[58.9,21.1],[58.5,20.4],[58.0,20.5],[57.8,20.2],[57.7,19.7],[57.8,19.1],[57.7,18.9],[57.2,18.9],[56.6,18.6],[56.5,18.1],[56.3,17.9],[55.7,17.9],[55.3,17.6],[55.3,17.2],[54.8,17.0],[54.2,17.0],[53.6,16.7],[53.1,16.7],[52.4,16.4],[52.2,15.9],[52.2,15.6],[51.2,15.2],[49.6,14.7],[48.7,14.0],[48.2,13.9],[47.9,14.0],[47.4,13.6],[46.7,13.4],[45.9,13.3],[45.6,13.3],[45.4,13.0],[45.1,13.0],[45.0,12.7],[44.5,12.7],[44.2,12.6],[43.5,12.6],[43.2,13.2],[43.3,13.8],[43.1,14.1],[42.9,14.8],[42.6,15.2],[42.8,15.3],[42.7,15.7],[42.8,15.9],[42.8,16.3],[42.6,16.8],[42.3,17.1],[42.3,17.5],[41.8,17.8],[41.2,18.7],[40.9,19.5],[40.2,20.2],[39.8,20.3],[39.1,21.3],[39.0,22.0],[39.1,22.6],[38.5,23.7],[38.0,24.1],[37.5,24.3],[37.2,24.9],[37.2,25.1],[36.9,25.6],[36.6,25.8],[36.2,26.6],[35.6,27.4],[35.1,28.1],[34.6,28.1],[34.8,28.6],[34.8,29.0],[35.0,29.4],[34.9,29.5],[34.6,29.1],[34.4,28.3],[34.2,27.8],[33.9,27.6],[33.6,28.0],[33.1,28.4],[32.4,29.9],[32.3,29.8],[32.7,28.7],[33.3,27.7],[34.1,26.1],[34.5,25.6],[34.8,25.0],[35.7,23.9],[35.5,23.8],[35.5,23.1],[36.7,22.2],[36.9,22.0],[37.2,21.0],[37.0,20.8],[37.1,19.8],[37.5,18.6],[37.9,18.4],[38.4,18.0],[39.0,16.8],[39.3,15.9],[39.8,15.4],[41.2,14.5],[41.7,13.9],[42.3,13.3],[42.6,13.0],[43.1,12.7],[43.3,12.4],[43.3,12.0],[42.7,11.7],[43.1,11.5],[43.5,11.3],[43.7,10.9],[44.1,10.4],[44.6,10.4],[45.6,10.7],[46.6,10.8],[47.5,11.1],[48.0,11.2],[48.4,11.4],[48.9,11.4],[49.3,11.4],[49.7,11.6],[50.3,11.7],[50.7,12.0],[51.1,12.0],[51.1,11.7],[51.0,11.2],[51.0,10.6],[50.8,10.3],[50.6,9.2],[50.1,8.1],[49.5,6.8],[48.6,5.3],[47.7,4.2],[46.6,2.9],[45.6,2.0],[44.1,1.1],[43.1,0.3],[42.0,-0.9],[41.8,-1.4],[41.6,-1.7],[40.9,-2.1],[40.6,-2.5],[40.3,-2.6],[40.1,-3.3],[39.8,-3.7],[39.6,-4.3],[39.2,-4.7],[38.7,-5.9],[38.8,-6.5],[39.4,-6.8],[39.5,-7.1],[39.2,-7.7],[39.3,-8.0],[39.2,-8.5],[39.5,-9.1],[39.9,-10.1],[40.3,-10.3],[40.5,-10.8],[40.4,-11.8],[40.6,-12.6],[40.6,-14.2],[40.8,-14.7],[40.5,-15.4],[40.1,-16.1],[39.5,-16.7],[38.5,-17.1],[37.4,-17.6],[36.3,-18.7],[35.9,-18.8],[35.2,-19.6],[34.8,-19.8],[34.7,-20.5],[35.2,-21.3],[35.4,-21.8],[35.4,-22.1],[35.6,-22.1],[35.5,-23.1],[35.4,-23.5],[35.6,-23.7],[35.5,-24.1],[35.0,-24.5],[34.2,-24.8],[33.0,-25.4],[32.6,-25.7],[32.7,-26.1],[32.9,-26.2],[32.8,-26.7],[32.6,-27.5],[32.5,-28.3],[32.2,-28.8],[31.5,-29.3],[31.3,-29.4],[30.9,-29.9],[30.6,-30.4],[30.1,-31.1],[28.9,-32.2],[28.2,-32.8],[27.5,-33.2],[26.4,-33.6],[25.9,-33.7],[25.8,-33.9],[25.2,-33.8],[24.7,-34.0],[23.6,-33.8],[23.0,-33.9],[22.6,-33.9],[21.5,-34.3],[20.7,-34.4],[20.1,-34.8],[19.6,-34.8],[19.2,-34.5],[18.9,-34.4],[18.4,-34.0],[18.4,-34.1],[18.2,-33.9],[18.3,-33.3],[17.9,-32.6],[18.2,-32.4],[18.2,-31.7],[17.6,-30.7],[17.1,-29.9],[17.1,-29.9],[16.3,-28.6],[15.6,-27.8],[15.2,-27.1],[15.0,-26.1],[14.7,-25.4],[14.4,-23.9],[14.4,-22.7],[14.3,-22.1],[13.9,-21.7],[13.4,-20.9],[12.8,-19.7],[12.6,-19.0],[11.8,-18.1],[11.7,-17.3],[11.6,-16.7],[11.8,-15.8],[12.1,-14.9],[12.2,-14.4],[12.5,-13.5],[12.7,-13.1],[13.3,-12.5],[13.6,-12.0],[13.7,-11.3],[13.7,-10.7],[13.4,-10.4],[13.1,-9.8],[12.9,-9.2],[12.9,-9.0],[13.2,-8.6],[12.9,-7.6],[12.7,-6.9],[12.2,-6.3],[12.3,-6.1],[12.2,-5.8],[11.9,-5.0],[11.1,-4.0],[10.1,-3.0],[9.4,-2.1],[8.8,-1.1],[8.8,-0.8],[9.0,-0.5],[9.3,0.3],[9.5,1.0],[9.3,1.2],[9.6,2.3],[9.8,3.1],[9.4,3.7],[8.9,3.9],[8.7,4.4],[8.5,4.5],[8.5,4.8],[7.5,4.4],[7.1,4.5],[6.7,4.2],[5.9,4.3],[5.4,4.9],[5.0,5.6],[4.3,6.3],[3.6,6.3],[2.7,6.3],[1.9,6.1],[1.1,5.9],[-0.5,5.3],[-1.1,5.0],[-2.0,4.7],[-2.9,5.0],[-3.3,5.0],[-4.0,5.2],[-4.6,5.2],[-5.8,5.0],[-6.5,4.7],[-7.5,4.3],[-7.7,4.4],[-8.0,4.4],[-9.0,4.8],[-9.9,5.6],[-10.8,6.1],[-11.4,6.8],[-11.7,6.9],[-12.4,7.3],[-12.9,7.8],[-13.1,8.2],[-13.2,8.9],[-13.7,9.5],[-14.1,9.9],[-14.3,10.0],[-14.6,10.2],[-14.7,10.7],[-14.8,10.9],[-15.1,11.0],[-15.7,11.5],[-16.1,11.5],[-16.3,11.8],[-16.3,12.0],[-16.6,12.2],[-16.7,12.4],[-16.8,13.2],[-16.7,13.6],[-17.1,14.4],[-17.6,14.7],[-17.2,14.9],[-16.7,15.6],[-16.5,16.1],[-16.5,16.7],[-16.3,17.2],[-16.1,18.1],[-16.3,19.1],[-16.4,19.6],[-16.3,20.1],[-16.5,20.6],[-17.1,21.0],[-17.0,21.4],[-17.0,21.9],[-16.6,22.2],[-16.3,22.7],[-16.3,23.0],[-16.0,23.7],[-15.4,24.4],[-15.1,24.5],[-14.8,25.1],[-14.8,25.6],[-14.4,26.3],[-13.8,26.6],[-13.1,27.6],[-12.6,28.0],[-11.7,28.1],[-10.9,28.8],[-10.4,29.1],[-9.6,29.9],[-9.8,31.2],[-9.4,32.0],[-9.3,32.6],[-8.7,33.2],[-7.7,33.7],[-6.9,34.1],[-6.2,35.1],[-5.9,35.8],[-5.2,35.8],[-4.6,35.3],[-3.6,35.4],[-2.6,35.2],[-2.2,35.2],[-1.2,35.7],[-0.1,35.9],[0.5,36.3],[1.5,36.6],[3.2,36.8],[4.8,36.9],[5.3,36.7],[6.3,37.1],[7.3,37.1],[7.7,36.9],[8.4,36.9],[9.5,37.4],[10.2,37.2],[10.2,36.7],[11.0,37.1],[11.1,36.9],[10.6,36.4],[10.6,35.9],[10.9,35.7],[10.8,34.8],[10.1,34.3],[10.3,33.8],[10.9,33.8],[11.1,33.3],[11.5,33.1],[12.7,32.8],[13.1,32.9],[13.9,32.7],[15.2,32.3],[15.7,31.4],[16.6,31.2],[18.0,30.8],[19.1,30.3],[19.6,30.5],[20.1,31.0],[19.8,31.8],[20.1,32.2],[20.9,32.7],[21.5,32.8],[22.9,32.6],[23.2,32.2],[23.6,32.2],[23.9,32.0],[24.9,31.9],[25.2,31.6],[26.5,31.6],[27.5,31.3],[28.5,31.0],[28.9,30.9],[29.7,31.2],[30.1,31.5],[31.0,31.6],[31.7,31.4],[32.0,30.9],[32.2,31.3],[33.0,31.0],[33.8,31.0],[34.3,31.2],[34.6,31.5],[34.5,31.6],[34.8,32.1],[35.0,32.8],[35.1,33.1],[35.1,33.1],[35.5,33.9],[36.0,34.6],[36.0,34.6],[35.9,35.4],[36.1,35.8],[35.8,36.3],[36.2,36.7],[35.6,36.6],[34.7,36.8],[34.0,36.2],[32.5,36.1],[31.7,36.6],[30.6,36.7],[30.4,36.3],[29.7,36.1],[28.7,36.7],[27.6,36.7],[27.0,37.7],[26.3,38.2],[26.8,39.0],[26.2,39.5],[27.3,40.4],[28.8,40.5],[29.2,41.2],[31.1,41.1],[32.3,41.7],[33.5,42.0],[35.2,42.0],[36.9,41.3],[38.3,40.9],[39.5,41.1],[40.4,41.0],[41.6,41.5],[41.7,42.0],[41.5,42.6],[40.9,43.0],[40.3,43.1],[40.0,43.4],[38.7,44.3],[37.5,44.7],[36.7,45.2],[37.4,45.4],[38.2,46.2],[37.7,46.6],[39.1,47.0],[39.1,47.3],[38.2,47.1],[37.4,47.0],[36.8,46.7],[35.8,46.6],[35.0,46.3],[35.0,45.7],[35.5,45.4],[36.5,45.5],[36.3,45.1],[35.2,44.9],[33.9,44.4],[33.3,44.6],[33.5,45.0],[32.5,45.3],[32.6,45.5],[33.6,45.9],[33.3,46.1],[31.7,46.3],[31.7,46.7],[30.7,46.6],[30.4,46.0],[29.6,45.3],[29.6,45.0],[29.1,44.8],[28.8,44.9],[28.6,43.7],[28.0,43.3],[27.7,42.6],[28.0,42.0],[28.1,41.6],[29.0,41.3],[28.8,41.1],[27.6,41.0],[27.2,40.7],[26.4,40.2],[26.0,40.6],[26.1,40.8],[25.4,40.9],[24.9,40.9],[23.7,40.7],[24.4,40.1],[23.9,40.0],[23.3,40.0],[22.8,40.5],[22.6,40.3],[22.8,39.7],[23.4,39.2],[23.0,39.0],[23.5,38.5],[24.0,38.2],[24.0,37.7],[23.1,37.9],[23.4,37.4],[22.8,37.3],[23.2,36.4],[22.5,36.4],[21.7,36.8],[21.3,37.6],[21.1,38.3],[20.7,38.8],[20.2,39.3],[20.2,39.6],[20.0,39.7],[20.0,39.9],[19.4,40.3],[19.3,40.7],[19.4,41.4],[19.5,41.7],[19.4,41.9],[19.2,42.0],[18.9,42.3],[18.5,42.5],[17.5,42.9],[16.9,43.2],[16.0,43.5],[15.2,44.2],[15.4,44.3],[14.9,44.7],[14.9,45.1],[14.3,45.2],[14.0,44.8],[13.7,45.1],[13.7,45.5],[13.7,45.5],[13.9,45.6],[13.1,45.7],[12.3,45.4],[12.4,44.9],[12.3,44.6],[12.6,44.1],[13.5,43.6],[14.0,42.8],[15.1,42.0],[15.9,42.0],[16.2,41.7],[15.9,41.5],[16.8,41.2],[17.5,40.9],[18.4,40.4],[18.5,40.2],[18.3,39.8],[17.7,40.3],[16.9,40.4],[16.4,39.8],[17.2,39.4],[17.1,38.9],[16.6,38.8],[16.1,38.0],[15.7,37.9],[15.7,38.2],[15.9,38.8],[16.1,39.0],[15.7,39.5],[15.4,40.0],[15.0,40.2],[14.7,40.6],[14.1,40.8],[13.6,41.2],[12.9,41.3],[12.1,41.7],[11.2,42.4],[10.5,42.9],[10.2,43.9],[9.7,44.0],[8.9,44.4],[8.4,44.2],[7.9,43.8],[7.4,43.7],[6.5,43.1],[4.6,43.4],[3.1,43.1],[3.0,42.5],[3.0,41.9],[2.1,41.2],[0.8,41.0],[0.7,40.7],[0.1,40.1],[-0.3,39.3],[0.1,38.7],[-0.5,38.3],[-0.7,37.6],[-1.4,37.4],[-2.1,36.7],[-3.4,36.7],[-4.4,36.7],[-5.0,36.3],[-5.4,35.9],[-5.9,36.0],[-6.2,36.4],[-6.5,36.9],[-7.5,37.1],[-7.9,36.8],[-8.4,37.0],[-8.9,36.9],[-8.7,37.7],[-8.8,38.3],[-9.3,38.4],[-9.5,38.7],[-9.4,39.4],[-9.0,39.8],[-9.0,40.2],[-8.8,40.8],[-8.8,41.2],[-9.0,41.5],[-9.0,41.9],[-9.0,42.6],[-9.4,43.0],[-8.0,43.7],[-6.8,43.6],[-5.4,43.6],[-4.3,43.4],[-3.5,43.5],[-1.9,43.4],[-1.4,44.0],[-1.2,46.0],[-2.2,47.1],[-3.0,47.6],[-4.5,48.0],[-4.6,48.7],[-3.3,48.9],[-1.6,48.6],[-1.9,49.8],[-1.0,49.3],[1.3,50.1],[1.6,50.9],[2.5,51.1],[3.3,51.3],[3.8,51.6],[4.7,53.1],[6.1,53.5],[6.9,53.5],[7.1,53.7],[7.9,53.7],[8.1,53.5],[8.8,54.0],[8.6,54.4],[8.5,55.0],[8.1,55.5],[8.1,56.5],[8.3,56.8],[8.5,57.1],[9.4,57.2],[9.8,57.4],[10.6,57.7],[10.5,57.2],[10.3,56.9],[10.4,56.6],[10.9,56.5],[10.7,56.1],[10.4,56.2],[9.7,55.5],[9.9,55.0],[9.9,54.6],[11.0,54.4],[10.9,54.0],[12.0,54.2],[12.5,54.5],[13.6,54.1],[14.1,53.8],[14.8,54.1],[16.4,54.5],[17.6,54.9],[18.6,54.7],[18.7,54.4],[19.7,54.4],[19.9,54.9],[21.3,55.2],[21.1,56.0],[21.1,56.8],[21.6,57.4],[22.5,57.8],[23.3,57.0],[24.1,57.0],[24.3,57.8],[24.4,58.4],[24.1,58.3],[23.4,58.6],[23.3,59.2],[24.6,59.5],[25.9,59.6],[26.9,59.4],[28.0,59.5],[29.1,60.0],[28.1,60.5],[26.3,60.4],[24.5,60.1],[22.9,59.8],[22.3,60.4],[21.3,60.7],[21.5,61.7],[21.1,62.6],[21.5,63.2],[22.4,63.8],[24.7,64.9],[25.4,65.1],[25.3,65.5],[23.9,66.0],[22.2,65.7],[21.2,65.0],[21.4,64.4],[19.8,63.6],[17.8,62.7],[17.1,61.3],[17.8,60.6],[18.8,60.1],[17.9,59.0],[16.8,58.7],[16.4,57.0],[15.9,56.1],[14.7,56.2],[14.1,55.4],[12.9,55.4],[12.6,56.3],[11.8,57.4],[11.0,58.9],[10.4,59.5],[8.4,58.3],[7.0,58.1],[5.7,58.6],[5.3,59.7],[5.0,62.0],[5.9,62.6],[8.6,63.5],[10.5,64.5],[12.4,65.9],[14.8,67.8],[16.4,68.6],[19.2,69.8],[21.4,70.3],[23.0,70.2],[24.5,71.0],[26.4,71.0],[28.2,71.2],[31.3,70.5],[30.0,70.2],[31.1,69.6],[32.1,69.9],[33.8,69.3],[36.5,69.1],[40.3,67.9],[41.1,67.5],[41.1,66.8],[40.0,66.3],[38.4,66.0],[33.9,66.8],[33.2,66.6],[34.8,65.9],[34.9,64.4],[36.2,64.1],[37.0,63.8],[37.1,64.3],[36.5,64.8],[37.2,65.1],[39.6,64.5],[40.4,64.8],[39.8,65.5],[42.1,66.5],[43.0,66.4],[43.9,66.1],[44.5,66.8],[43.7,67.4],[44.2,68.0],[43.5,68.6],[46.3,68.3],[46.8,67.7],[45.6,67.6],[45.6,67.0],[46.3,66.7],[47.9,66.9],[48.1,67.5],[50.2,68.0],[53.7,68.9],[54.5,68.8],[53.5,68.2],[54.7,68.1],[55.4,68.4],[57.3,68.5],[58.8,68.9],[59.9,68.3],[61.1,68.9],[60.0,69.5],[60.6,69.9],[63.5,69.5],[64.9,69.2],[68.5,68.1],[69.2,68.6],[68.2,69.1],[68.1,69.4],[66.9,69.5],[67.3,69.9],[66.7,70.7],[66.7,71.0],[68.5,71.9],[69.2,72.8],[69.9,73.0],[72.6,72.8],[72.8,72.2],[71.8,71.4],[72.5,71.1],[72.8,70.4],[72.6,69.0],[73.7,68.4],[73.2,67.7],[71.3,66.3],[72.4,66.2],[72.8,66.5],[73.9,66.8],[74.2,67.3],[75.1,67.8],[74.5,68.3],[74.9,69.0],[73.8,69.1],[73.6,69.6],[74.4,70.6],[73.1,71.4],[74.9,72.1],[74.7,72.8],[75.2,72.9],[75.7,72.3],[75.3,71.3],[76.4,71.2],[75.9,71.9],[77.6,72.3],[79.7,72.3],[81.5,71.8],[80.6,72.6],[80.5,73.6],[82.3,73.9],[84.7,73.8],[86.8,73.9],[86.0,74.5],[87.2,75.1],[88.3,75.1],[90.3,75.6],[92.9,75.8],[93.2,76.0],[95.9,76.1],[96.7,75.9],[98.9,76.4],[100.8,76.4],[101.0,76.9],[102.0,77.3],[104.4,77.7],[106.1,77.4],[104.7,77.1],[107.0,77.0]],[[-93.8,77.5],[-94.3,77.5],[-96.2,77.6],[-96.4,77.8],[-94.4,77.8],[-93.7,77.6],[-93.8,77.5]],[[-110.2,77.7],[-112.1,77.4],[-113.5,77.7],[-112.7,78.1],[-111.3,78.2],[-109.9,78.0],[-110.2,77.7]],[[24.7,77.9],[22.5,77.4],[20.7,77.7],[21.4,77.9],[20.8,78.3],[22.9,78.5],[23.3,78.1],[24.7,77.9]],[[-109.7,78.6],[-110.9,78.4],[-112.5,78.4],[-112.5,78.6],[-111.5,78.8],[-111.0,78.8],[-109.7,78.6]],[[-95.8,78.1],[-97.3,77.9],[-98.1,78.1],[-98.6,78.5],[-98.6,78.9],[-97.3,78.8],[-96.8,78.8],[-95.6,78.4],[-95.8,78.1]],[[-100.1,78.3],[-99.7,77.9],[-101.3,78.0],[-102.9,78.3],[-105.2,78.4],[-104.2,78.7],[-105.4,78.9],[-105.5,79.3],[-103.5,79.2],[-100.8,78.8],[-100.1,78.3]],[[105.1,78.3],[99.4,77.9],[101.3,79.2],[102.1,79.3],[102.8,79.3],[105.4,78.7],[105.1,78.3]],[[18.3,79.7],[21.5,79.0],[19.0,78.6],[18.5,77.8],[17.6,77.6],[17.1,76.8],[15.9,76.8],[13.8,77.4],[14.7,77.7],[13.2,78.0],[11.2,78.9],[10.4,79.7],[13.2,80.0],[13.7,79.7],[15.1,79.7],[15.5,80.0],[17.0,80.1],[18.3,79.7]],[[25.4,80.4],[27.4,80.1],[25.9,79.5],[23.0,79.4],[20.1,79.6],[19.9,79.8],[18.5,79.9],[17.4,80.3],[20.5,80.6],[21.9,80.4],[22.9,80.7],[25.4,80.4]],[[51.1,80.5],[49.8,80.4],[48.9,80.3],[48.8,80.2],[47.6,80.0],[46.5,80.2],[47.1,80.6],[44.8,80.6],[46.8,80.8],[48.3,80.8],[48.5,80.5],[49.1,80.8],[50.0,80.9],[51.5,80.7],[51.1,80.5]],[[99.9,78.9],[97.8,78.8],[95.0,79.0],[93.3,79.4],[92.5,80.1],[91.2,80.3],[93.8,81.0],[95.9,81.3],[97.9,80.7],[100.2,79.8],[99.9,78.9]],[[-87.0,79.7],[-85.8,79.3],[-87.2,79.0],[-89.0,78.3],[-90.8,78.2],[-92.9,78.3],[-94.0,78.8],[-93.9,79.1],[-93.1,79.4],[-95.0,79.4],[-96.1,79.7],[-96.7,80.2],[-96.0,80.6],[-95.3,80.9],[-94.3,81.0],[-94.7,81.2],[-92.4,81.3],[-91.1,80.7],[-89.5,80.5],[-87.8,80.3],[-87.0,79.7]],[[-68.5,83.1],[-65.8,83.0],[-63.7,82.9],[-61.9,82.6],[-61.9,82.4],[-64.3,81.9],[-66.8,81.7],[-67.7,81.5],[-65.5,81.5],[-67.8,80.9],[-69.5,80.6],[-71.2,79.8],[-73.2,79.6],[-73.9,79.4],[-76.9,79.3],[-75.5,79.2],[-76.2,79.0],[-75.4,78.5],[-76.3,78.2],[-77.9,77.9],[-78.4,77.5],[-79.8,77.2],[-79.6,77.0],[-77.9,77.0],[-77.9,76.8],[-80.6,76.2],[-83.2,76.5],[-86.1,76.3],[-87.6,76.4],[-89.5,76.5],[-89.6,77.0],[-87.8,77.2],[-88.3,77.9],[-87.7,78.0],[-85.0,77.5],[-86.3,78.2],[-88.0,78.4],[-87.2,78.8],[-85.4,79.0],[-85.1,79.3],[-86.5,79.7],[-86.9,80.3],[-84.2,80.2],[-83.4,80.1],[-81.8,80.5],[-84.1,80.6],[-87.6,80.5],[-89.4,80.9],[-90.2,81.3],[-91.4,81.6],[-91.6,81.9],[-90.1,82.1],[-88.9,82.1],[-87.0,82.3],[-85.5,82.7],[-84.3,82.6],[-83.2,82.3],[-82.4,82.9],[-81.1,83.0],[-79.3,83.1],[-76.2,83.2],[-75.7,83.1],[-72.8,83.2],[-70.7,83.2],[-68.5,83.1]],[[-27.1,83.5],[-20.8,82.7],[-22.7,82.3],[-26.5,82.3],[-31.9,82.2],[-31.4,82.0],[-27.9,82.1],[-24.8,81.8],[-22.9,82.1],[-22.1,81.7],[-23.2,81.2],[-20.6,81.5],[-15.8,81.9],[-12.8,81.7],[-12.2,81.3],[-16.3,80.6],[-16.9,80.3],[-20.0,80.2],[-17.7,80.1],[-18.9,79.4],[-19.7,78.8],[-19.7,77.6],[-18.5,77.0],[-20.0,76.9],[-21.7,76.6],[-19.8,76.1],[-19.6,75.2],[-20.7,75.2],[-19.4,74.3],[-21.6,74.2],[-20.4,73.8],[-20.8,73.5],[-22.2,73.3],[-23.6,73.3],[-22.3,72.6],[-22.3,72.2],[-24.3,72.6],[-24.8,72.3],[-23.4,72.1],[-22.1,71.5],[-21.8,70.7],[-23.5,70.5],[-24.3,70.9],[-25.5,71.4],[-25.2,70.8],[-26.4,70.2],[-23.7,70.2],[-22.3,70.1],[-25.0,69.3],[-27.7,68.5],[-30.7,68.1],[-31.8,68.1],[-32.8,67.7],[-34.2,66.7],[-36.4,66.0],[-37.0,65.9],[-38.4,65.7],[-39.8,65.5],[-40.7,64.8],[-40.7,64.1],[-41.2,63.5],[-42.8,62.7],[-42.4,61.9],[-42.9,61.1],[-43.4,60.1],[-44.8,60.0],[-46.3,60.9],[-48.3,60.9],[-49.2,61.4],[-49.9,62.4],[-51.6,63.6],[-52.1,64.3],[-52.3,65.2],[-53.7,66.1],[-53.3,66.8],[-54.0,67.2],[-53.0,68.4],[-51.5,68.7],[-51.1,69.1],[-50.9,69.9],[-52.0,69.6],[-52.6,69.4],[-53.5,69.3],[-54.7,69.6],[-54.8,70.3],[-54.4,70.8],[-53.4,70.8],[-51.4,70.6],[-53.1,71.2],[-54.0,71.5],[-55,71.4],[-55.8,71.7],[-54.7,72.6],[-55.3,73.0],[-56.1,73.6],[-57.3,74.7],[-58.6,75.1],[-58.6,75.5],[-61.3,76.1],[-63.4,76.2],[-66.1,76.1],[-68.5,76.1],[-69.7,76.4],[-71.4,77.0],[-68.8,77.3],[-66.8,77.4],[-71.0,77.6],[-73.3,78.0],[-73.2,78.4],[-69.4,78.9],[-65.7,79.4],[-65.3,79.8],[-68.0,80.1],[-67.2,80.5],[-63.7,81.2],[-62.2,81.3],[-62.7,81.8],[-60.3,82.0],[-57.2,82.2],[-54.1,82.2],[-53.0,81.9],[-50.4,82.4],[-48.0,82.1],[-46.6,82.0],[-44.5,81.7],[-46.9,82.2],[-46.8,82.6],[-43.4,83.2],[-39.9,83.2],[-38.6,83.5],[-35.1,83.6],[-27.1,83.5]]];
function drawEdition(canvas,item,w,h,group){
  const id=state.style,img=item.img,u=Math.min(w,h);
  const p=Math.ceil(u*(.038+state.pad/170)),f=u*.032*state.fontScale/100;
  const vertical=id==='japan3'||id==='pro2';
  const plain=id==='movie0'||id==='retro0'||group==='minimal'||group==='mount'||group==='art'||id==='vision0'||id==='korea3';
  const colors=group==='color'?sampleColors(img):null;
  const footer=options.hidden||plain||vertical?0:Math.ceil(f*(id==='japan2'?6:4.6));
  const x=p,y=p,W=canvas.width=w+p*2+(vertical?Math.ceil(f*4):0);
  const H=canvas.height=h+p*2+footer+(id==='minimal4'?2*p:0);
  const c=canvas.getContext('2d');
  const dark=['movie','retro'].includes(group)||['minimal1','analog0','analog1','analog3','analog4','korea4','pro3','vision1','vision3'].includes(id);
  let bg=dark?'#141416':'#faf9f6';
  const shades={minimal0:'#fff',minimal1:'#000',minimal3:'#1b3441',japan1:'#e2eae1',japan4:'#eee5ce',analog2:'#cbb48a',
    art1:'#d4c8b0',art4:'#f1e6cb',korea0:'#fff0da',korea1:'#ffe3e6',korea2:'#dcd5f3',korea3:'#e5eee8',
    trip1:'#eadfc6',trip3:'#cbded6',trip4:'#f1e7ce',mount0:'#bf905e',mount1:'#593824',mount4:'#272524'};
  bg=shades[id]||bg;
  const ink=dark?'#fff5df':'#292927';
  const camera=getBrandModelLabel(item),params=getParamString(item);
  const title=options.caption||state.signature||camera;
  const sub=options.translation||[params,getSubString(item)].filter(Boolean).join(' · ');
  const date=item.date||'';
  function rect(a,b,d,e,color){c.fillStyle=color;c.fillRect(a,b,d,e)}
  function frame(a,b,d,e,color,size){
    c.lineWidth=size;c.strokeStyle=color;c.strokeRect(a,b,d,e);
  }
  function text(value,a,b,size,color=ink,align='center',limit=w,font='sans-serif'){
    if(!value||options.hidden)return;
    c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';
    c.font=size+'px '+font;c.fillText(value,a,b,limit);
  }
  function dot(a,b,r,color){c.fillStyle=color;c.beginPath();c.arc(a,b,r,0,7);c.fill()}
  function gradient(list){
    const g=c.createLinearGradient(0,0,W,H);
    list.forEach((color,i)=>g.addColorStop(i/(list.length-1),color));
    return g;
  }
  if(id==='color0'||id==='color1'){
    const rgb=dominant(img);
    bg='rgb('+(id==='color0'?rgb:rgb.map(v=>255-v)).join(',')+')';
  }
  if(id==='color2')bg=gradient(colors);
  if(id==='mount2')bg=gradient(['#555b63','#fcfcff','#86909a','#fff','#454952']);
  if(id==='mount3')bg=gradient(['#aed1dc','#fff','#bad1de','#e5fafc']);
  if(id==='analog1')bg=gradient(['#ffbb4b','#ad3012','#190f13','#120d16','#ed5221']);
  rect(0,0,W,H,bg);
  if(id==='minimal2')frame(x-1,y-1,w+2,h+2,'#171717',Math.max(1,u*.003));
  if(id==='minimal3')rect(p*.37,p*.37,W-p*.74,H-p*.74,'#ffe6ad');
  if(id==='minimal4')rect(p,h+2*p,p*.7,p*.07,'#202020');
  if(id==='japan1'){
    rect(0,0,p*.5,H,'#314f48');rect(0,H-footer-p*.55,W,footer+p*.55,'#f0c86a');
  }
  if(id==='japan4'){
    for(let i=0;i<W;i+=p*.55)for(let j=1;j<=3;j++){
      c.beginPath();c.arc(i,p*.86,p*j*.093,Math.PI,2*Math.PI);c.lineWidth=.012*p;c.strokeStyle='#446074';c.stroke();
    }
  }
  if(id==='analog0'){
    rect(p*.18,p*.18,W-p*.36,H-p*.36,'#eee7d7');
    rect(x-p*.34,y-p*.34,w+p*.68,h+p*.68,'#201e18');
    for(let i=0;i<120;i++)rect(x+i*w/120,y+h+p*.2,w/115,p*(.13+.18*Math.sin(i*12.3)),'#221e16');
  }
  if(id==='analog2'||id==='pro1'||id==='trip1')frame(p*.35,p*.35,W-p*.7,H-p*.7,'#8a7155',u*.002);
  if(id==='analog4'||id==='pro3'||id==='retro4'){
    for(let i=0;i<51;i++)rect(x+i*w/50,p*.29,u*.002,p*(i%5?.14:.35),'#ddd');
  }
  if(id==='movie4'){
    for(let i=0;i<W;i+=p*1.6){
      c.save();c.translate(i,0);c.transform(1,0,-.6,1,0,0);rect(0,0,p*.7,p*.6,'white');c.restore();
    }
  }
  if(id==='pro4')rect(x,p*.48,w,u*.004,'#151515');
  if(group==='art'||id==='mount0'||id==='mount1'){
    let seed=41;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    if(id==='art0'||id==='art2'||id==='art3'){
      for(let i=0;i<1100;i++){
        const a=rand()*W,b=rand()*H;
        if(a>p*1.3&&a<W-1.3*p&&b>1.3*p&&b<H-1.3*p)continue;
        if(id==='art3'){
          c.beginPath();c.moveTo(a,b);c.lineTo(a+p*.35,b-p*.48);c.strokeStyle='#34343344';c.lineWidth=u*.001;c.stroke();
        }else dot(a,b,p*rand()*(id==='art0'?.88:.28),id==='art0'?['#9bc6d31a','#ec8d6a22','#a68cd522'][i%3]:'#1c1e23af');
      }
    }else if(id==='art1'){
      for(let a=0;a<W;a+=u*.005)rect(a,0,u*.002,H,'#fff6');
      for(let b=0;b<H;b+=u*.005)rect(0,b,W,u*.002,'#48372444');
    }else if(id==='art4'){
      for(let i=0;i<2600;i++)rect(rand()*W,rand()*H,rand()*p*.21,u*.0015,'#88622b24');
      rect(W-p*.79,H-p*.79,p*.5,p*.5,'#af3927');
    }else{
      for(let i=0;i<130;i++)frame(rand()*p,rand()*p,W-2*p*rand(),H-2*p*rand(),'#39140014',u*.002);
    }
  }
  if(group==='mount'){
    frame(.12*p,.12*p,W-.24*p,H-.24*p,'#ffffff88',p*.035);
    if(id==='mount3')for(const a of [p/2,W-p/2])for(const b of [p/2,H-p/2])dot(a,b,p*.09,'#788892');
    if(id==='mount4')rect(.35*p,.35*p,W-.7*p,H-.7*p,'#e7e0d6');
    c.shadowColor='#0009';c.shadowBlur=p*.32;c.shadowOffsetY=p*.13;
  }
  if(id==='vision3'||id==='vision4'){
    for(const sign of [-1,1]){
      c.save();c.globalAlpha=id==='vision3'?.52:1;
      c.translate(W/2,H/2-footer/2);c.rotate(sign*p*.8/Math.max(w,h));
      rect(-w/2-p*.14,-h/2-p*.14,w+p*.28,h+p*.28,id==='vision4'?'#d2c5ad':sign===1?'cyan':'tomato');
      c.drawImage(img,-w/2,-h/2,w,h);c.restore();
    }
  }
  if(id==='vision0'){
    const inset=u*.13;
    c.drawImage(img,x,y,w,h);
    frame(x+inset/2,y+inset/2,w-inset,h-inset,'#faf9f6',inset+.5);
    frame(x+inset,y+inset,w-2*inset,h-2*inset,'#272727',u*.005);
    c.drawImage(cutout(img),x,y,w,h);
    canvas.photo={x,y,w,h};
  }else{
    c.save();
    if(id==='korea3'||id==='retro3'){
      roundRect(c,x,y,w,h,u*(id==='retro3'?.13:.06));c.clip();
    }
    c.drawImage(img,x,y,w,h);c.restore();
  }
  c.shadowColor='transparent';
  if(id==='vision1'||id==='vision2'){
    const r=u*.17;
    c.save();c.translate(x+w-r-u*.04,y+h-r-u*.04);
    if(id==='vision2'){
      dot(0,0,r+u*.008,'#fff');c.beginPath();c.arc(0,0,r,0,7);c.clip();
      c.drawImage(img,-w,-h*.85,2*w,2*h);
    }else{
      const k=2*r/Math.max(w,h);
      rect(-k*w/2-u*.01,-k*h/2-u*.01,w*k+u*.02,h*k+u*.02,'white');
      c.drawImage(img,-w*k/2,-h*k/2,w*k,h*k);
    }
    c.restore();
  }
  if(id==='korea2'){
    for(const [a,b,color] of [[x,y,'#fadc6c'],[x+w,y+h,'#ec9574']]){
      for(let i=0;i<6;i++)dot(a+p*.38*Math.cos(i*Math.PI/3),b+p*.38*Math.sin(i*Math.PI/3),p*.25,color);
      dot(a,b,p*.23,'white');
    }
  }
  if(id==='korea4'){dot(p/2,H/2,p*.21,'#f33541');for(let i=0;i<3;i++)dot(W-p/2,H/2+i*p*.65,p*.19,'#bbb')}
  if(id==='retro1'){dot(p*.48,p*.48,p*.18,'red');text('REC',p,p*.48,p*.4,'white','left')}
  if(id==='retro2'||id==='retro3'){
    for(let j=y;j<y+h;j+=Math.max(2,u*.005))rect(x,j,w,Math.max(1,u*.0015),'#15152742');
    if(id==='retro2')text('▶ PLAY',x+p,y+p,f,'white','left',w*.5,'monospace');
  }
  if(id==='retro4')frame(x-p*.24,y-p*.24,w+p*.48,h+p*.48,'#91d8b6',u*.002);
  if(id==='trip0'){
    c.setLineDash([u*.009,u*.007]);frame(x,y+h+p*.24,w,footer,'#947e66',u*.002);c.setLineDash([]);
    for(let i=0;i<40;i++)rect(x+w*.8+i*w*.0045,y+h+p*.42,w*(i%3?.001:.003),footer*.8,'#1d2335');
  }
  if(id==='trip1'){
    c.beginPath();c.arc(W-p*1.4,p*1.45,p,0,7);c.strokeStyle='#9c3735';c.lineWidth=p*.07;c.stroke();
    text('✈',W-p*1.4,p*1.45,p,'#9c3735');
  }
  if(id==='trip3'){
    const mw=Math.min(w*.4,footer*1.9),mh=mw/2;
    const a=x+w-mw,b=y+h+(H-y-h-mh)/2;
    rect(a,b,mw,mh,'#e6f4f0');
    c.fillStyle='#5a8177';
    for(const ring of coast){
      c.beginPath();
      for(const [lon,lat] of ring)c.lineTo(a+(lon+180)*mw/360,b+(90-lat)*mh/180);
      c.fill();
    }
    const [lat,lon]=options.coords.replace('，',',').split(',').map(Number);
    if(Math.abs(lat)<=90&&Math.abs(lon)<=180)dot(a+(lon+180)*mw/360,b+(90-lat)*mh/180,u*.011,'#bf362b');
  }
  if(id==='trip4')for(let i=1;i<4;i++)rect(x,y+h+p*.35+i*footer/3,w,u*.001,'#b7a683');
  if(id==='color3'||id==='color4')colors.forEach((color,i)=>{
    const a=x+(i+.5)*w/5;
    if(id==='color3')dot(a,p*.5,p*.36,color);
    else{
      rect(a-w*.092,p*.12,w*.184,p*.32,color);
      text('#'+color.match(/\d+/g).map(v=>(+v).toString(16).padStart(2,'0')).join(''),a,p*.7,p*.26,ink,'center',w*.18,'monospace');
    }
  });
  if((plain&&id!=='movie0'&&id!=='retro0')||options.hidden)return;
  const mid=y+h+(H-y-h)/2;
  if(vertical){
    if(id==='japan3'){
      const chars=Array.from(title||sub);
      const step=Math.min(f*1.25,h/Math.max(1,chars.length));
      chars.forEach((ch,i)=>text(ch,x+w+p*.5+f*2,y+step*(i+.5),step*.85,ink,'center',f*3,'serif'));
    }else{
      c.save();c.translate(x+w+p*.5+f*2,y+h/2);c.rotate(Math.PI/2);
      text(camera+'   '+params,0,0,f,ink,'center',h,'monospace');c.restore();
    }
    return;
  }
  if(id==='movie0'){
    rect(x,y+h-u*.17,w,u*.17,'#08090aac');
    text(options.caption||title,W/2,y+h-u*.115,f,'white','center',w*.94);
    text(options.translation||sub,W/2,y+h-u*.055,f*.76,'#f8d483','center',w*.94);
    return;
  }
  if(id==='movie1'){
    text((options.caption||camera).toUpperCase(),W/2,mid-f*.5,f*1.95,'#ffe3ab','center',w,'serif');
    text(options.translation||state.signature||params,W/2,mid+f*1.28,f*.69,'white','center',w,'monospace');
    return;
  }
  if(id==='pro1'){
    rect(x,mid-f*1.25,f*.18,f*2.5,'#9c4132');
    text(title,x+f*.75,mid-f*.6,f,ink,'left',w*.56,'serif');
    text(date||item.lens,x+f*.75,mid+f*.75,f*.65,ink,'left',w*.56);
    text(params,x+w,mid,f*.8,ink,'right',w*.38,'monospace');
    return;
  }
  if(id==='japan0'){
    text(title,x,mid,f*1.28,'#345052','left',w*.58,'serif');
    text(date||sub,x+w,mid,f*.74,'#617877','right',w*.38);
    return;
  }
  if(id==='trip2'){
    const r=f*.57;
    dot(x+r,mid-r*.18,r,'#b44b35');
    dot(x+r,mid-r*.18,r*.39,'white');
    c.beginPath();c.moveTo(x+r*.2,mid+r*.37);c.lineTo(x+r,mid+r*1.7);c.lineTo(x+1.8*r,mid+r*.37);c.fillStyle='#b44b35';c.fill();
    text(options.place||title,x+f*1.8,mid,f,ink,'left',w*.4);
    text(options.coords||date,x+w,mid,f*.92,ink,'right',w*.48,'monospace');
    return;
  }
  if(id==='analog4'){
    for(let i=0;i<12;i++)rect(x+i*w/12,mid-f*.45,w/12,f*.9,'hsl(0 0% '+(100*i/11)+'%)');
    text(camera,x,mid+f*1.38,f*.7,ink,'left',w*.45,'monospace');
    text(params,x+w,mid+f*1.38,f*.7,ink,'right',w*.5,'monospace');
    return;
  }
  if(id==='japan2'){
    const parts=date.match(/(\d{4})\D(\d{1,2})\D(\d{1,2})/);
    const d=parts?new Date(+parts[1],parts[2]-1,+parts[3]):new Date();
    text([d.getFullYear(),d.getMonth()+1,d.getDate()].join(' / '),W/2,mid-f,1.6*f,ink,'center',w,'serif');
    text(['SUN','MON','TUE','WED','THU','FRI','SAT'][d.getDay()]+'   '+title,W/2,mid+f,f);return;
  }
  if(id==='pro0'){text(params||camera,W/2,mid,f,ink,'center',w,'monospace');return}
  if(id==='retro0'){text(options.caption||date||'--.--.--',x+w,y+h-p,f*1.3,'#ff9f31','right',w,'monospace');return}
  const left=['pro1','pro3','trip3','trip0','trip4','japan0','movie1','retro1','retro2'].includes(id);
  const main=group==='trip'?options.place||title:id==='pro3'?camera:title;
  const detail=group==='trip'?options.coords||date||sub:id==='pro3'?[item.lens,params].filter(Boolean).join('   '):sub;
  const contrast=group==='color'&&['color0','color1','color2'].includes(id)?'#fff':id==='analog0'?'#241f19':ink;
  if(contrast==='#fff')rect(0,y+h,W,H-y-h,'#0009');
  const font=group==='retro'||id==='pro3'?'monospace':group==='japan'||id==='pro1'?'serif':'sans-serif';
  const align=left?'left':'center',a=left?x:W/2,limit=id==='trip3'?w*.56:id==='trip0'?w*.75:w;
  text(main,a,mid-f*.7,id==='movie1'?f*1.65:f*1.08,contrast,align,limit,font);
  text(detail,a,mid+f*.93,.77*f,contrast,align,limit,font);
}

const fresh=[
 ['instant','korea','暮色拍立得','相纸 夜色'],
 ['cover','movie','大字刊封','杂志 海报'],
 ['booth','korea','双联自拍亭','拍照机 大头贴'],
 ['negative','analog','横走片 35mm','胶卷 胶片'],
 ['journal','japan','方格手帐','剪贴 贴纸'],
 ['arch','mount','拱窗画廊','拱形 画框']
].map(([id,cat,name,tag])=>({id,cat,name,tag}));
const hot=['instant','polaroid','cover','magazine','booth','korea1','negative','analog4','strip','journal','tape','korea2'];
const restyled={korea0:'奶油压花相纸',color3:'月相拾色',analog4:'暗房校样'};
function printDesign(out,item,w,h,id){
 const u=Math.min(w,h),p=Math.ceil(u*(.047+state.pad/180)),img=item.img;
 const dark=['instant','negative','analog4'].includes(id);
 const paper=dark?'#171719':id==='journal'?'#eee9db':id==='booth'?'#eedbdd':id==='arch'?'#d9dfd4':'#fff9eb';
 const ink=dark?'#fdf1d8':'#282722', accent=dark?'#ff9757':'#a53929';
 const top=p+Math.ceil(u*(id==='cover'&&!options.hidden?.2:id==='arch'?.08:0));
 const foot=p+Math.ceil(u*(id==='color3'?.16:options.hidden?0:id==='instant'?.14:.083));
 const W=out.width=w+2*p,H=out.height=top+h+foot,c=out.getContext('2d');
 const rect=(x,y,a,b,k)=>{c.fillStyle=k;c.fillRect(x,y,a,b)};
 const dot=(x,y,r,k)=>{c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
 function type(s,x,y,size,k=ink,font='monospace',align='left',width=w){
  c.fillStyle=k;c.textAlign=align;c.textBaseline='middle';
  c.font='bold '+size*u*Math.min(1.25,state.fontScale/100)+'px '+font;c.fillText(s,x,y,width);
 }
 rect(0,0,W,H,paper);
 if(id==='journal')for(let i=0;i<Math.max(W,H);i+=u*.044){
  rect(i,0,u*.001,H,'#afa894');rect(0,i,W,u*.001,'#afa894')
 }
 c.save();
 if(id==='arch'){
  const r=Math.min(w*.5,h*.47);c.beginPath();c.moveTo(p,top+h);c.lineTo(p,top+r);
  c.arcTo(p,top,p+r,top,r);c.arcTo(p+w,top,p+w,top+r,r);c.lineTo(p+w,top+h);c.closePath();
  c.clip();c.strokeStyle='#fff8de';c.lineWidth=u*.027;c.stroke();
 }
 if(id==='booth'){
  const g=u*.025,vertical=h>=w,a=vertical?w:(w-g)/2,b=vertical?(h-g)/2:h;
  for(let i=0;i<2;i++){
   const x=p+(vertical?0:i*(a+g)),y=top+(vertical?i*(b+g):0);
   const z=Math.max(a/w,b/h)*(1+i*.35);
   c.save();c.beginPath();c.rect(x,y,a,b);c.clip();if(i)c.filter='grayscale(1)';
   c.drawImage(img,x+(a-w*z)/2,y+(b-h*z)/2,w*z,h*z);c.restore()
  }
 }else c.drawImage(img,p,top,w,h);
 c.restore();
 const title=options.caption||options.place||state.signature;
 let label=title||item.date||'', y=top+h+foot*.53;
 if(id==='cover'){
  type(title||'MUSE',W/2,top*.55,.194,'#9a2927','serif','center');
  label=options.translation||'PHOTO  JOURNAL';type('VOL. 01',W-p,y,.029,ink,'monospace','right',w*.24)
 }
 if(id==='instant'){
  c.strokeStyle='#ffffff44';c.lineWidth=u*.003;c.strokeRect(p,p,w,h);
  type(label||'After hours',W/2,y,.055,ink,'serif','center');return
 }
 if(id==='negative'||id==='analog4'){
  const side=id==='analog4',len=side?h:w,n=Math.ceil(len/(u*.081));
  for(let i=0;i<n;i++)for(let j of [-1,1]){
   const t=p+(i+.5)*len/n,r=u*.013;
   if(side)rect(W/2+j*(w+p)/2-r,t-r*1.4,r*2,r*2.8,'#cbc3ad');
   else rect(t-r*1.4,H/2+j*(h+p)/2-r,r*2.8,r*2,'#cbc3ad')
  }
  if(side&&options.hidden)return;
  if(side){for(let i=0;i<10;i++)rect(p+i*w*.045,y-u*.015,w*.045,u*.03,'hsl(0,0%,'+i*11+'%)');type('PROOF  /  01',W-p,y,.03,accent,'monospace','right',w*.45)}
  else type(title||'35 MM    ▶    01 A',p,H-foot*.29,.026,accent);
  return
 }
 if(id==='color3'){
  const colors=sampleColors(img);
  colors.forEach((k,i)=>{const x=W/2+(i-2)*u*.164;dot(x,y,u*.063,k);
    if(i!==2){c.save();c.beginPath();c.arc(x,y,u*.064,0,7);c.clip();dot(x+(i<2?-1:1)*u*(i===1||i===3?.066:.032),y,u*.064,paper);c.restore()}
  });return
 }
 if(id==='korea0'){
  for(let i=0;i<4;i++){
   const x=i%2?W-p/2:p/2,b=i<2?p/2:H-p/2;
   for(let a=0;a<6;a++)dot(x+p*.19*Math.cos(a*1.047),b+p*.19*Math.sin(a*1.047),p*.115,'#d1ac73');
   dot(x,b,p*.104,'#8e633c')
  }
  c.strokeStyle='#bc975c';c.lineWidth=u*.002;c.strokeRect(p*.78,p*.78,w+p*.44,h+p*.44)
 }
 if(id==='journal'){
  for(const j of [-1,1]){c.save();c.translate(W/2+j*w*.42,top);c.rotate(j*.35);rect(-u*.13,-u*.036,u*.26,u*.072,'#cb995fae');c.restore()}
  label=label||'Field notes'
 }
 if(id==='booth'){label=title||'PHOTO BOOTH';type('01 + 02',W-p,y,.03,accent,'monospace','right',w*.23)}
 if(id==='arch'||id==='korea0')type(label||'Lumière',W/2,y,.042,ink,'serif','center');
 else type(label,p,y,.034,ink,'monospace','left',w*.7)
}

const gates=[
 ['135','135 全画幅',36,24,'全幅 35mm 3:2'],
 ['xpan','XPan 宽幅',65,24,'宽幅 135 65:24 TX-1'],
 ['645','645 中画幅',56,41.5,'6×4.5 6*4.5 4:3'],
 ['66','6×6 方幅',56,56,'1:1'],
 ['67','6×7 经典',70,56,'5:4 4:5'],
 ['68','6×8 中画幅',77,56,''],
 ['69','6×9 中画幅',84,56,'3:2'],
 ['612','6×12 宽幅',118,56,'全景'],
 ['617','6×17 宽幅',168,56,'全景 3:1 GX617'],
 ['624','6×24 超宽',224,56,'全景 4:1']
].map(([key,name,a,b,tag],i)=>({id:'gate_'+key,name,cat:'gates',a,b,small:i<2,tag:[tag,i<2?'135':'120 中画幅',key,name.replace('×','*'),name.replace('×','x'),'底片 胶卷'].join(' ')}));
const gateMap=new Map(gates.map(g=>[g.id,g]));
const extras='Mamiya 玛米亚|Rolleiflex 禄来 Rollei|CONTAX 康泰时|YASHICA 雅西卡|Minolta 美能达|Konica 柯尼卡|Bronica 碧浪之家 勃朗尼卡|Voigtländer 福伦达 Voigtlander|Linhof 林哈夫|Sinar 仙娜|ALPA 阿尔帕|Seagull 海鸥|PearlRiver 珠江|Phoenix 凤凰相机|Noblex 诺宝|Horizon 地平线|Zenit 泽尼特|Kiev 基辅|LOMO 乐魔|Agfa 爱克发|RED 红龙|ARRI 阿莱|Blackmagic 黑魔法 BMPCC|TAMRON 腾龙|Tokina 图丽|TTArtisan 铭匠|7Artisans 七工匠|Viltrox 唯卓仕|Laowa 老蛙|Meizu 魅族|realme 真我|Nothing 无界|Nubia 努比亚|ZTE 中兴|Motorola 摩托罗拉|Sharp 夏普|Nokia 诺基亚|LG 乐金|Casio 卡西欧|Leitz 徕兹|Holga 霍尔加|Graflex 格拉菲|Wista 维斯塔|Minox 米诺克斯|Praktica 百佳|Harman 哈曼相机|Pentacon 潘太康|CHINON 启能|LeicaFlex 徕卡弗莱克斯'.split('|').map(v=>[v.split(' ')[0],v]);
const aliases={SONY:'索尼 大法 Sony Alpha α ILCE',Apple:'苹果 iphone',LUMIX:'松下 Panasonic',OLYMPUS:'奥巴 奥林巴斯','OM SYSTEM':'奥巴 奥之心 OM Digital',FUJIFILM:'富士 Fuji',HASSELBLAD:'哈苏 哈蘇',ZEISS:'蔡司',Xiaomi:'小米 红米 Redmi',vivo:'维沃 iqoo',OPPO:'欧珀',GoPro:'狗扑',Google:'谷歌',RICOH:'理光 GR',Polaroid:'宝丽来 拍立得',LEICA:'莱卡 徕卡',Kodak:'柯达'};
const makers=[...BRANDS.filter(b=>b.id!=='CUSTOM').map(b=>[b.id,b.id+' '+(aliases[b.id]||b.label.split('(').pop().replace(')',''))]),...extras,['CUSTOM','自定义 其他 custom']];
const film407={"Kodak Portra 160": [["135", "120", "大画幅"], "彩色负片", "160", "C-41"], "Kodak Portra 400": [["135", "120", "大画幅"], "彩色负片", "400", "C-41"], "Kodak Portra 800": [["135", "120"], "彩色负片", "800", "C-41"], "Kodak Gold 200": [["135", "120"], "彩色负片", "200", "C-41"], "Kodak UltraMax 400": [["135"], "彩色负片", "400", "C-41"], "Kodak ColorPlus 200": [["135"], "彩色负片", "200", "C-41"], "Kodak Ektar 100": [["135", "120", "大画幅"], "彩色负片", "100", "C-41"], "Kodak Ektachrome E100": [["135", "120", "大画幅"], "反转片", "100", "E-6"], "Kodak Tri-X 400": [["135", "120"], "黑白负片", "400", "黑白"], "Kodak Tri-X 320": [["120", "大画幅"], "黑白负片", "320", "黑白"], "Kodak T-Max 100": [["135", "120", "大画幅"], "黑白负片", "100", "黑白"], "Kodak T-Max 400": [["135", "120", "大画幅"], "黑白负片", "400", "黑白"], "Kodak T-Max P3200": [["135"], "黑白负片", "3200", "黑白"], "Kodak Pro Image 100": [["135"], "彩色负片", "100", "C-41"], "Kodak Vision3 50D 5203": [["135"], "电影卷", "50", "ECN-2"], "Kodak Vision3 250D 5207": [["135"], "电影卷", "250", "ECN-2"], "Kodak Vision3 200T 5213": [["135"], "电影卷", "200", "ECN-2"], "Kodak Vision3 500T 5219": [["135"], "电影卷", "500", "ECN-2"], "Kodak Double-X 5222": [["135"], "电影卷", "250/200", "黑白"], "Kodak Plus-X 125": [["135", "120"], "黑白负片", "125", "黑白"], "Kodak Kodachrome 64": [["135"], "反转片", "64", "K-14"], "Kodak Aerochrome III 1443": [[], "特殊实验", "", ""], "Kodak Ektachrome E100VS": [["135", "120"], "反转片", "100", "E-6"], "Kodak Ektachrome E100G": [["135", "120"], "反转片", "100", "E-6"], "Kodak Kodachrome 25": [["135"], "反转片", "25", "K-14"], "Kodak Kodachrome 200": [["135"], "反转片", "200", "K-14"], "Kodak Portra 160NC": [["135", "120"], "彩色负片", "160", "C-41"], "Kodak Portra 160VC": [["135", "120"], "彩色负片", "160", "C-41"], "Kodak Portra 400NC": [["135", "120"], "彩色负片", "400", "C-41"], "Kodak Portra 400VC": [["135", "120"], "彩色负片", "400", "C-41"], "Kodak Vision3 500T 7219": [["16mm"], "电影卷", "500", "ECN-2"], "Kodak Technical Pan 2415": [["135"], "黑白负片", "25", "黑白"], "Kodak Ektachrome E100D 5294": [["135"], "电影卷", "100", "E-6"], "HARMAN Phoenix II 200": [["135", "120"], "彩色负片", "200", "C-41"], "HARMAN Phoenix 200": [["135", "120"], "彩色负片", "200", "C-41"], "HARMAN RED 125": [["135", "120"], "特殊实验", "125", "C-41"], "HARMAN Switch Azure 125": [["135", "120"], "特殊实验", "125", "C-41"], "LUCKY C200": [["135", "120"], "彩色负片", "200", "C-41"], "LUCKY SHD 100": [["135", "120"], "黑白负片", "100", "黑白"], "LUCKY SHD 400": [["135", "120"], "黑白负片", "400", "黑白"], "LUCKY Super 200": [["135"], "彩色负片", "200", "C-41"], "Shanghai GP3 100": [["135", "120", "大画幅"], "黑白负片", "100", "黑白"], "Shanghai GP3 400": [["135"], "黑白负片", "400", "黑白"], "Shanghai Color 400": [["135"], "彩色负片", "400", "C-41"], "ERA Pan 100": [["135"], "黑白负片", "100", "黑白"], "FUJIFILM C200": [["135"], "彩色负片", "200", "C-41"], "FUJIFILM Superia X-TRA 400": [["135"], "彩色负片", "400", "C-41"], "FUJIFILM Superia Premium 400": [["135"], "彩色负片", "400", "C-41"], "FUJIFILM Pro 400H": [["135", "120"], "彩色负片", "400", "C-41"], "FUJIFILM Pro 160NS": [["120"], "彩色负片", "160", "C-41"], "FUJIFILM Velvia 50": [["135", "120", "大画幅"], "反转片", "50", "E-6"], "FUJIFILM Velvia 100": [["135", "120", "大画幅"], "反转片", "100", "E-6"], "FUJIFILM Provia 100F": [["135", "120", "大画幅"], "反转片", "100", "E-6"], "FUJIFILM Neopan Acros 100 II": [["135", "120"], "黑白负片", "100", "黑白"], "FUJIFILM Neopan 400": [["135", "120"], "黑白负片", "400", "黑白"], "FUJIFILM Industrial 100": [["135"], "彩色负片", "100", "C-41"], "FUJIFILM Venus 800": [["135"], "彩色负片", "800", "C-41"], "FUJIFILM Natura 1600": [["135"], "彩色负片", "1600", "C-41"], "FUJIFILM Color 100": [["135"], "彩色负片", "100", "C-41"], "FUJIFILM Color 200": [["135"], "彩色负片", "200", "C-41"], "FUJIFILM Color 400": [["135"], "彩色负片", "400", "C-41"], "FUJIFILM Astia 100F": [["135", "120", "大画幅"], "反转片", "100", "E-6"], "FUJIFILM Provia 400X": [["135", "120"], "反转片", "400", "E-6"], "FUJIFILM Provia 400F": [["135", "120"], "反转片", "400", "E-6"], "FUJIFILM Velvia 100F": [["135", "120"], "反转片", "100", "E-6"], "FUJIFILM Pro 160C": [["135", "120"], "彩色负片", "160", "C-41"], "FUJIFILM Pro 160S": [["135", "120"], "彩色负片", "160", "C-41"], "FUJIFILM Pro 800Z": [["135", "120"], "彩色负片", "800", "C-41"], "FUJIFILM Neopan 1600": [["135"], "黑白负片", "1600", "黑白"], "FUJIFILM Neopan Acros 100": [["135", "120"], "黑白负片", "100", "黑白"], "FUJIFILM Superia 100": [["135"], "彩色负片", "100", "C-41"], "FUJIFILM Superia 200": [["135"], "彩色负片", "200", "C-41"], "FUJIFILM Superia 800": [["135"], "彩色负片", "800", "C-41"], "FUJIFILM Reala 100": [["135", "120"], "彩色负片", "100", "C-41"], "FUJIFILM Fujichrome T64": [["135", "120"], "反转片", "64", "E-6"], "FUJIFILM Fortia SP": [["135", "120"], "反转片", "50", "E-6"], "ILFORD HP5 Plus 400": [["135", "120", "大画幅"], "黑白负片", "400", "黑白"], "ILFORD FP4 Plus 125": [["135", "120", "大画幅"], "黑白负片", "125", "黑白"], "ILFORD Pan F Plus 50": [["135", "120"], "黑白负片", "50", "黑白"], "ILFORD Delta 100": [["135", "120", "大画幅"], "黑白负片", "100", "黑白"], "ILFORD Delta 400": [["135", "120"], "黑白负片", "400", "黑白"], "ILFORD Delta 3200": [["135", "120"], "黑白负片", "3200", "黑白"], "ILFORD XP2 Super 400": [["135", "120"], "黑白负片", "400", "C-41"], "ILFORD SFX 200": [["135", "120"], "黑白负片", "200", "黑白"], "ILFORD Ortho Plus 80": [["135", "120", "大画幅"], "黑白负片", "80", "黑白"], "ILFORD Pan 100": [["135"], "黑白负片", "100", "黑白"], "ILFORD Pan 400": [["135"], "黑白负片", "400", "黑白"], "ILFORD XP2 400": [["135", "120"], "黑白负片", "400", "C-41"], "ILFORD Pan F 50": [["135", "120"], "黑白负片", "50", "黑白"], "ILFORD HP4": [["135", "120"], "黑白负片", "400", "黑白"], "ILFORD FP4": [["135", "120"], "黑白负片", "125", "黑白"], "CineStill 800T": [["135", "120"], "电影卷", "800", "C-41"], "CineStill 400D": [["135", "120"], "电影卷", "400", "C-41"], "CineStill 50D": [["135", "120"], "电影卷", "50", "C-41"], "CineStill BwXX": [["135", "120"], "电影卷", "250/200", "黑白"], "Kentmere Pan 100": [["135", "120"], "黑白负片", "100", "黑白"], "Kentmere Pan 200": [["135", "120"], "黑白负片", "200", "黑白"], "Kentmere Pan 400": [["135", "120"], "黑白负片", "400", "黑白"], "FOMA Fomapan 100 Classic": [["135", "120", "大画幅"], "黑白负片", "100", "黑白"], "FOMA Fomapan 200 Creative": [["135", "120", "大画幅"], "黑白负片", "200", "黑白"], "FOMA Fomapan 400 Action": [["135", "120", "大画幅"], "黑白负片", "400", "黑白"], "FOMA Retropan 320 Soft": [["135", "120", "大画幅"], "黑白负片", "320", "黑白"], "FOMA Ortho 400": [["135", "120", "大画幅"], "黑白负片", "400", "黑白"], "FOMA Fomapan R 100": [["135"], "反转片", "100", "黑白反转"], "ADOX CHS 100 II": [["135", "120", "大画幅"], "黑白负片", "100", "黑白"], "ADOX CMS 20 II": [["135", "120"], "黑白负片", "20", "黑白"], "ADOX Silvermax 100": [["135"], "黑白负片", "100", "黑白"], "ADOX Scala 50": [["135"], "反转片", "50", "黑白反转"], "ADOX Scala 160": [["135"], "反转片", "160", "黑白反转"], "ADOX Color Mission 200": [["135"], "彩色负片", "200", "C-41"], "ADOX HR-50": [["135", "120"], "黑白负片", "50", "黑白"], "Rollei Retro 80S": [["135", "120"], "黑白负片", "80", "黑白"], "Rollei Retro 400S": [["135", "120"], "黑白负片", "400", "黑白"], "Rollei RPX 25": [["135", "120"], "黑白负片", "25", "黑白"], "Rollei RPX 100": [["135", "120"], "黑白负片", "100", "黑白"], "Rollei RPX 400": [["135", "120"], "黑白负片", "400", "黑白"], "Rollei Infrared 400": [["135", "120"], "特殊实验", "400", "黑白"], "Rollei Superpan 200": [["135", "120"], "黑白负片", "200", "黑白"], "Rollei Ortho 25 Plus": [["135", "120"], "黑白负片", "25", "黑白"], "Rollei Retro 100": [["135", "120"], "黑白负片", "100", "黑白"], "Rollei Retro 400": [["135", "120"], "黑白负片", "400", "黑白"], "Rollei Crossbird": [["135", "120"], "反转片", "200", "E-6"], "Lomography Color Negative 100": [["135", "120"], "彩色负片", "100", "C-41"], "Lomography Color Negative 400": [["135", "120"], "彩色负片", "400", "C-41"], "Lomography Color Negative 800": [["135", "120"], "彩色负片", "800", "C-41"], "Lomography LomoChrome Purple": [["135", "120"], "特殊实验", "100–400", "C-41"], "Lomography LomoChrome Turquoise": [["135", "120"], "特殊实验", "100–400", "C-41"], "Lomography LomoChrome Metropolis": [["135", "120"], "特殊实验", "100–400", "C-41"], "Lomography LomoChrome Color 92": [["135", "120"], "彩色负片", "400", "C-41"], "Lomography LomoChrome Color 92 Sun-kissed": [["135", "120"], "彩色负片", "400", "C-41"], "Lomography Berlin Kino 400": [["135", "120"], "电影卷", "400", "黑白"], "Lomography Potsdam Kino 100": [["135", "120"], "电影卷", "100", "黑白"], "Lomography Fantom Kino 8": [["135"], "电影卷", "8", "黑白"], "Lomography Babylon Kino 13": [["135"], "电影卷", "13", "黑白"], "Lomography Lady Grey 400": [["135", "120"], "黑白负片", "400", "黑白"], "Lomography Earl Grey 100": [["135", "120"], "黑白负片", "100", "黑白"], "Lomography Redscale XR": [["135", "120"], "特殊实验", "50–200", "C-41"], "ORWO Wolfen NC500": [["135"], "彩色负片", "400", "C-41"], "ORWO Wolfen NC400": [["135"], "彩色负片", "400", "C-41"], "ORWO UN54": [["135"], "电影卷", "100", "黑白"], "ORWO N74 Plus": [["135"], "电影卷", "400", "黑白"], "Ferrania P30": [["135", "120"], "黑白负片", "80", "黑白"], "Ferrania P33": [["135"], "黑白负片", "160", "黑白"], "Ferrania Orto": [["135"], "黑白负片", "50", "黑白"], "AgfaPhoto APX 100": [["135"], "黑白负片", "100", "黑白"], "AgfaPhoto APX 400": [["135"], "黑白负片", "400", "黑白"], "AgfaPhoto Vista Plus 200": [["135"], "彩色负片", "200", "C-41"], "AgfaPhoto Vista Plus 400": [["135"], "彩色负片", "400", "C-41"], "AgfaPhoto Precisa CT 100": [["135"], "反转片", "100", "E-6"], "AgfaPhoto Vista 100": [["135"], "彩色负片", "100", "C-41"], "AgfaPhoto Vista 800": [["135"], "彩色负片", "800", "C-41"], "Bergger Pancro 400": [["135", "120", "大画幅"], "黑白负片", "400", "黑白"], "Film Washi W 25": [["135", "120"], "特殊实验", "25", ""], "Film Washi S 50": [["135", "120"], "特殊实验", "50", ""], "Film Washi Z 400": [["135", "120"], "特殊实验", "400", ""], "Film Washi X 100": [["135", "120"], "特殊实验", "100", ""], "JCH StreetPan 400": [["135", "120"], "黑白负片", "400", "黑白"], "KONO! Original Candy": [["135"], "特殊实验", "", ""], "KONO! Original Sunstroke": [["135"], "特殊实验", "", ""], "KONO! Original Moonstruck": [["135"], "特殊实验", "", ""], "Dubblefilm Bubblegum 400": [["135"], "特殊实验", "400", ""], "Dubblefilm Apollo 400": [["135"], "特殊实验", "400", ""], "Dubblefilm Pacific 400": [["135"], "特殊实验", "400", ""], "Dubblefilm Sunset 400": [["135"], "特殊实验", "400", ""], "Dubblefilm Stereo 400": [["135"], "特殊实验", "400", ""], "Revolog Kosmos": [["135"], "特殊实验", "", ""], "Revolog Rasp": [["135"], "特殊实验", "", ""], "Revolog Tesla I": [["135"], "特殊实验", "", ""], "Revolog Volvox": [["135"], "特殊实验", "", ""], "Revolog Kolor": [["135"], "特殊实验", "", ""], "Polaroid Color 600": [["600"], "即时成像", "640", "即时成像"], "Polaroid B&W 600": [["600"], "即时成像", "640", "即时成像"], "Polaroid Color SX-70": [["SX-70"], "即时成像", "160", "即时成像"], "Polaroid Color i-Type": [["i-Type"], "即时成像", "640", "即时成像"], "Polaroid B&W SX-70": [["SX-70"], "即时成像", "160", "即时成像"], "Polaroid B&W i-Type": [["i-Type"], "即时成像", "640", "即时成像"], "Polaroid Color Go": [["Go"], "即时成像", "640", "即时成像"], "Instax Mini": [["Mini"], "即时成像", "800", "即时成像"], "Instax Wide": [["Wide"], "即时成像", "800", "即时成像"], "Instax Square": [["Square"], "即时成像", "800", "即时成像"], "Silberra Color 50": [["135", "120"], "彩色负片", "50", "C-41"], "Silberra Color 100": [["135", "120"], "彩色负片", "100", "C-41"], "Silberra Color 160": [["135", "120"], "彩色负片", "160", "C-41"], "CatLABS X FILM 80 II": [["120", "大画幅"], "黑白负片", "80", "黑白"], "CatLABS X FILM 320 Pro": [["135", "120"], "黑白负片", "320", "黑白"], "Kosmo Foto Mono 100": [["135", "120"], "黑白负片", "100", "黑白"], "Kosmo Foto Agent Shadow 400": [["135"], "黑白负片", "400", "黑白"], "SantaColor 100": [["135"], "彩色负片", "100", "C-41"], "WOLFEN NP100": [["135"], "黑白负片", "100", "黑白"], "WOLFEN NP400": [["135"], "黑白负片", "400", "黑白"], "Arista EDU Ultra 100": [["135", "120", "大画幅"], "黑白负片", "100", "黑白"], "Arista EDU Ultra 200": [["135", "120", "大画幅"], "黑白负片", "200", "黑白"], "Arista EDU Ultra 400": [["135", "120", "大画幅"], "黑白负片", "400", "黑白"], "Eastman Plus-X 5231": [["135"], "电影卷", "80", "黑白"], "Eastman EXR 50D 5245": [["135"], "电影卷", "50", "ECN-2"], "Eastman Vision2 500T 5218": [["135"], "电影卷", "500", "ECN-2"], "Flic Film Elektra 100": [["135"], "彩色负片", "100", "C-41"], "Flic Film Aurora 800": [["135"], "彩色负片", "800", "C-41"], "AGFA APX 25": [["135", "120"], "黑白负片", "25", "黑白"], "AGFA Agfachrome RSX II 50": [["135", "120"], "反转片", "50", "E-6"], "AGFA Agfachrome RSX II 100": [["135", "120"], "反转片", "100", "E-6"], "AGFA Agfachrome RSX II 200": [["135", "120"], "反转片", "200", "E-6"], "AGFA Agfacolor Optima 100": [["135", "120"], "彩色负片", "100", "C-41"], "AGFA Agfacolor Portrait 160": [["135", "120"], "彩色负片", "160", "C-41"], "Konica Centuria 100": [["135"], "彩色负片", "100", "C-41"], "Konica Centuria 200": [["135"], "彩色负片", "200", "C-41"], "Konica Centuria 400": [["135"], "彩色负片", "400", "C-41"], "Konica Centuria 800": [["135"], "彩色负片", "800", "C-41"], "Konica Infrared 750": [["135", "120"], "特殊实验", "—", ""], "Konica Impressa 50": [["135"], "彩色负片", "50", "C-41"], "Reflx Lab 800T": [["135", "120"], "电影卷", "800", "C-41"], "Reflx Lab 400D": [["135", "120"], "电影卷", "400", "C-41"], "Reflx Lab 250D": [["135"], "电影卷", "250", "ECN-2"], "Reflx Lab 500T": [["135"], "电影卷", "500", "ECN-2"], "Reflx Lab 100R": [["135"], "反转片", "100", "E-6"], "Rera Pan 100": [["127"], "黑白负片", "100", "黑白"], "Rera Chrome 100": [["127"], "反转片", "100", "E-6"], "Seagull New Seagull 100": [["135"], "黑白负片", "100", "黑白"], "Seagull New Seagull 400": [["135"], "黑白负片", "400", "黑白"]};const rolls=[];
for(const row of `Kodak|柯达|ffc234|Portra 160~炮塔人像,Portra 400~炮塔人像,Portra 800~炮塔人像,Gold 200~金胶卷金200,UltraMax 400~奥创,ColorPlus 200~易拍,Ektar 100~艾克塔,Ektachrome E100~反转片,Tri-X 400~黑白,Tri-X 320,T-Max 100,T-Max 400,T-Max P3200,Pro Image 100,Vision3 50D 5203,Vision3 250D 5207,Vision3 200T 5213,Vision3 500T 5219,Double-X 5222,Plus-X 125,Kodachrome 64~柯达克罗姆,Aerochrome III 1443~红外,Ektachrome E100VS~反转片,Ektachrome E100G~反转片,Kodachrome 25~反转片,Kodachrome 200~反转片,Portra 160NC~人像,Portra 160VC~人像,Portra 400NC~人像,Portra 400VC~人像,Vision3 500T 7219,Technical Pan 2415~黑白,Ektachrome E100D 5294~电影卷
HARMAN|哈曼 伊尔福 伊爾福 Ilford|ff653e|Phoenix II 200~蓝凤凰 blue phoenix 凤凰二代 凤凰2 phoenix2 凤凰II 蓝凤, Phoenix 200~红凤凰 red phoenix 凤凰一代 凤凰1,RED 125~红调,Switch Azure 125~蓝调
LUCKY|乐凯 樂凱 国产|fa4e46|C200~彩色200 Color200,SHD 100~黑白,SHD 400~黑白,Super 200~彩色
Shanghai|上海 上海牌 国产|64d5da|GP3 100~黑白,GP3 400~黑白,Color 400~彩色
ERA|公元 国产|ed564b|Pan 100~黑白
FUJIFILM|富士 Fuji|58da98|C200,Superia X-TRA 400~超级亚,Superia Premium 400,Pro 400H~人像,Pro 160NS,Velvia 50~维尔维亚反转片,Velvia 100~反转片,Provia 100F~反转片,Neopan Acros 100 II~黑白,Neopan 400,Industrial 100~业务卷,Venus 800~维纳斯,Natura 1600~月光,Color 100,Color 200,Color 400,Astia 100F~反转片,Provia 400X~反转片,Provia 400F~反转片,Velvia 100F~反转片,Pro 160C,Pro 160S,Pro 800Z,Neopan 1600~黑白,Neopan Acros 100~黑白,Superia 100,Superia 200,Superia 800,Reala 100,Fujichrome T64~反转片,Fortia SP~反转片
ILFORD|伊尔福 依尔福 黑白|e8e8de|HP5 Plus 400,FP4 Plus 125,Pan F Plus 50,Delta 100,Delta 400,Delta 3200,XP2 Super 400,SFX 200,Ortho Plus 80,Pan 100,Pan 400,XP2 400~黑白,Pan F 50~黑白,HP4~黑白,FP4~黑白
CineStill|电影卷 西尼 电影胶片|fd7e64|800T~钨丝灯,400D~日光,50D~日光,BwXX~黑白
Kentmere|肯特米尔 凯特马 黑白|98b6ff|Pan 100,Pan 200,Pan 400
FOMA|福马 黑白|70c1ed|Fomapan 100 Classic,Fomapan 200 Creative,Fomapan 400 Action,Retropan 320 Soft,Ortho 400,Fomapan R 100~反转片
ADOX|阿多克斯 爱多克斯|ff755e|CHS 100 II,CMS 20 II,Silvermax 100,Scala 50,Scala 160,Color Mission 200,HR-50
Rollei|禄来|c7ccff|Retro 80S,Retro 400S,RPX 25,RPX 100,RPX 400,Infrared 400~红外,Superpan 200,Ortho 25 Plus,Retro 100~黑白,Retro 400~黑白,Crossbird~反转片
Lomography|乐魔 洛莫 Lomo|ed90c0|Color Negative 100,Color Negative 400,Color Negative 800,LomoChrome Purple~紫调,LomoChrome Turquoise~绿松石,LomoChrome Metropolis~大都会,LomoChrome Color 92,LomoChrome Color 92 Sun-kissed~日晒,Berlin Kino 400~柏林,Potsdam Kino 100~波茨坦,Fantom Kino 8,Babylon Kino 13,Lady Grey 400,Earl Grey 100,Redscale XR
ORWO|奥沃 狼牌 沃尔芬|ffac5c|Wolfen NC500,Wolfen NC400,UN54,N74 Plus
Ferrania|费拉尼亚 意大利|efa47a|P30,P33,Orto
AgfaPhoto|爱克发 Agfa|ff6061|APX 100,APX 400,Vista Plus 200,Vista Plus 400,Precisa CT 100,Vista 100,Vista 800
Bergger|贝杰 伯格|efd6b5|Pancro 400
Film Washi|和纸 和紙|ead9bd|W 25,S 50,Z 400,X 100
JCH|日本相机猎人 街拍|ff4648|StreetPan 400
KONO!|科诺|59c6f1|Original Candy,Original Sunstroke,Original Moonstruck
Dubblefilm|双重胶片 双曝|f597cb|Bubblegum 400~泡泡糖,Apollo 400~阿波罗,Pacific 400~太平洋,Sunset 400~日落,Stereo 400
Revolog|雷沃洛格 特效|89dfbd|Kosmos,Rasp,Tesla I,Volvox,Kolor
Polaroid|宝丽来 拍立得|91b3ff|Color 600,B&W 600,Color SX-70,Color i-Type,B&W SX-70,B&W i-Type,Color Go
Instax|富士 拍立得|b4d9fc|Mini,Wide,Square
Silberra|银堡 俄罗斯|adc7f2|Color 50,Color 100,Color 160
CatLABS|猫实验室|c0db86|X FILM 80 II,X FILM 320 Pro
Kosmo Foto|宇宙 相机|ff6355|Mono 100,Agent Shadow 400
SantaColor|圣诞彩色|e7725a|100
WOLFEN|沃尔芬|f8b348|NP100,NP400~黑白
Arista EDU|阿里斯塔|bba982|Ultra 100~黑白,Ultra 200~黑白,Ultra 400~黑白
Eastman|伊士曼 柯达|bba982|Plus-X 5231~电影卷,EXR 50D 5245~电影卷,Vision2 500T 5218~电影卷
Flic Film|弗里克|bba982|Elektra 100~彩色,Aurora 800~彩色
AGFA|爱克发 阿克发|bba982|APX 25~黑白,Agfachrome RSX II 50~反转片,Agfachrome RSX II 100~反转片,Agfachrome RSX II 200~反转片,Agfacolor Optima 100~彩色,Agfacolor Portrait 160~彩色
Konica|柯尼卡 柯尼卡美能达|bba982|Centuria 100,Centuria 200,Centuria 400,Centuria 800,Infrared 750~黑白,Impressa 50
Reflx Lab|反思实验室|bba982|800T~电影卷,400D~电影卷,250D~电影卷,500T~电影卷,100R~反转片
Rera|雷拉|bba982|Pan 100~黑白,Chrome 100~反转片
Seagull|海鸥 东方|bba982|New Seagull 100~黑白,New Seagull 400~黑白`.split('\n')){
 const [make,cn,hex,models]=row.split('|');
 for(let token of models.split(',')){
 const [model,alias='']=token.trim().split('~'),title=make+' '+model;
 const color=model.startsWith('Phoenix II')?'68abff':model.includes('Purple')?'c592ff':model.includes('Portra')?'ffbb84':hex;
 rolls.push({title,make,model,color:'#'+color,id:'roll_'+title.replace(/\W/g,'_'),name:model.startsWith('Phoenix')?(alias.startsWith('蓝')?'蓝凤凰 II':'红凤凰 I'):make+' '+model,cat:'film',tag:[title,cn,alias,make+model,'胶卷 胶片 底片 film',cn.split(' ')[0]+model].join(' ')});
 }}
for(const x of rolls){
 const [sizes,kind,iso,process]=film407[x.title];
 x.tag+=' '+[sizes.join(' '),kind,iso?'ISO'+iso:'',process].join(' ')
}
const models=Object.fromEntries(`SONY|α1 II,α1,α9 III,α9 II,α7R V,α7R IV,α7R III,α7 IV,α7 III,α7 II,α7S III,α7C II,α7CR,α7C,α6700,α6600,α6400,α6000,ZV-E10 II,ZV-E10,ZV-1,RX100 VII,RX1R II
Nikon|Z9,Z8,Z7 II,Z7,Z6 III,Z6 II,Z6,Z5 II,Z5,Zf,Z fc,Z50 II,Z50,Z30,D6,D850,D810,D780,D750,D700,D500,D7500,D3500
Canon|EOS R1,EOS R3,EOS R5 Mark II,EOS R5,EOS R6 Mark II,EOS R6,EOS R7,EOS R8,EOS R10,EOS R50,EOS R100,EOS R,EOS RP,EOS 5D Mark IV,EOS 5D Mark III,EOS 6D Mark II,EOS 90D,EOS M50 Mark II,PowerShot G7 X Mark III
FUJIFILM|X100VI,X100V,X100F,X-T5,X-T4,X-T3,X-T50,X-T30 II,X-Pro3,X-Pro2,X-H2S,X-H2,X-S20,X-S10,X-E5,X-E4,X-M5,GFX100RF,GFX100 II,GFX100S II,GFX100S,GFX 50S II,GFX 50R
HASSELBLAD|X2D II 100C,X2D 100C,X1D II 50C,X1D-50c,907X CFV 100C,907X 50C,H6D-100c
LEICA|M11,M11-P,M11 Monochrom,M10,M10-P,Q3,Q3 43,Q2,Q,SL3,SL2,SL2-S,D-Lux 8
RICOH|GR IV,GR IIIx,GR III,GR II,GR,GXR
PENTAX|K-1 Mark II,K-1,K-3 Mark III,K-70,KP,645Z,645D
LUMIX|S1RII,S1H,S5IIX,S5II,S5,S9,GH7,GH6,GH5,G9II,G9,GX9
OM SYSTEM|OM-1 Mark II,OM-1,OM-3,OM-5 Mark II,OM-5,TG-7
OLYMPUS|E-M1 Mark III,E-M1 Mark II,E-M5 Mark III,E-M10 Mark IV,PEN-F,E-P7,E-PL10,TG-6
SIGMA|fp L,fp,sd Quattro,dp2 Quattro,DP2 Merrill
Kodak|PIXPRO FZ55,PIXPRO FZ45,PIXPRO AZ405
Apple|iPhone 17 Pro Max,iPhone 17 Pro,iPhone 16 Pro Max,iPhone 16 Pro,iPhone 15 Pro Max,iPhone 15 Pro,iPhone 14 Pro
Xiaomi|15 Ultra,14 Ultra,13 Ultra,12S Ultra,15 Pro,14 Pro
vivo|X200 Ultra,X200 Pro,X100 Ultra,X100 Pro,X90 Pro+
OPPO|Find X8 Ultra,Find X8 Pro,Find X7 Ultra,Find X6 Pro
HUAWEI|Pura 80 Ultra,Pura 70 Ultra,Mate 70 Pro,P60 Pro
Samsung|Galaxy S25 Ultra,Galaxy S24 Ultra,Galaxy S23 Ultra
Google|Pixel 9 Pro,Pixel 8 Pro,Pixel 7 Pro
DJI|Mavic 3 Pro,Mavic 3,Air 3S,Mini 4 Pro,Osmo Pocket 3,Osmo Action 5 Pro
GoPro|HERO13 Black,HERO12 Black,HERO11 Black
Insta360|X5,X4,X3,Ace Pro 2
Phase One|IQ4 150MP,IQ3 100MP
Casio|EX-ZR1000,EX-ZR1500,EX-ZR3500
Minolta|DiMAGE A1,DiMAGE A2,DYNAX 7D
ZEISS|ZX1`.split('\n').map(line=>{let [make,s]=line.split('|');return [make,s.split(',')]}));
const mechanical={HASSELBLAD:['503CW','500C/M','501CM','XPan','XPan II'],Nikon:['F','F2','F3','F4','F5','F6','FM2','FM3A'],Canon:['AE-1','A-1','F-1','EOS-1V'],FUJIFILM:['TX-1','TX-2','GW690 III','GA645','GX617'],LEICA:['M3','M4','M6','M7','MP'],Mamiya:['645 Pro','RB67','RZ67','7 II'],PENTAX:['67','67 II','645N','K1000'],CONTAX:['T2','T3','G1','G2'],OLYMPUS:['OM-1','OM-2','μ-II'],RICOH:['GR1','GR1s'],Minolta:['X-700','X-300'],Rolleiflex:['2.8F','3.5F'],YASHICA:['T4','Mat-124G'],Polaroid:['SX-70','600'],Seagull:['4A','4B']};
const filmAdd={
 HASSELBLAD:['501C','500EL','500ELX','553ELX','555ELD','H2','500C','500EL/M','503CX','503CXi','2000FC','203FE','SWC','903 SWC','905 SWC','H1'],
 Nikon:['F100','F90X','F80','F65','FM','FM2n','FE','FE2','FA','FG','F3 HP','F5','35Ti','28Ti','S2','SP'],
 Canon:['AE-1 Program','New F-1','FTb','AV-1','T70','T90','EOS-1','EOS-1N','EOS 3','EOS 5','EOS 30','EOS 300','Canonet QL17 GIII','P','7'],
 FUJIFILM:['GS645','GS645S','GA645Zi','GSW690 III','GW680 III','GW670 III','GX680 III','GF670','GF670W','G617','Klasse S','Klasse W','Natura Black','Natura Classica','Instax Mini 12','Instax Mini 99','Instax Wide 400','Instax Square SQ1'],
 LEICA:['M2','M5','M6 TTL','M-A','CL','IIIf','IIIg','R4','R6.2','R8','R9','Minilux','CM'],
 Mamiya:['M645','645 1000S','645 Super','645 Pro TL','645 AFD','RB67 Pro S','RZ67 Pro II','6','7','C220','C330','Universal Press'],
 PENTAX:['Spotmatic','MX','LX','ME Super','Super A','645','645N II','6×7','17'],
 CONTAX:['T','T VS','G2','645','Aria','RTS III','S2','139 Quartz'],
 OLYMPUS:['OM-1n','OM-2n','OM-3','OM-4','OM-4Ti','OM-10','PEN F','PEN FT','XA','XA2','μ-I','35 RC'],
 RICOH:['GR1v','GR21','R1','R1s','FF-1','Auto Half'],
 Minolta:['SRT 101','X-500','X-570','XD','XD-7','XG-M','CLE','TC-1','α-7','α-9'],
 Rolleiflex:['2.8E','2.8GX','3.5E','SL66','6008 Integral','35','35 S'],
 YASHICA:['T3','T5','Electro 35','Mat-124','FX-3'],
 Polaroid:['SLR 680','OneStep 2','Now','Now+'],Seagull:['4A-103','4B-1','DF-1','DF-2'],
 Bronica:['SQ-A','SQ-Ai','ETR','ETRS','ETRSi','GS-1','RF645','S2A'],
 Konica:['Hexar AF','Hexar RF','C35','Big Mini BM-201','Autoreflex T3'],
 'Voigtländer':['Bessa R','Bessa R2','Bessa R3A','Bessa R4M','Bessa III'],
 Kodak:['Retina IIIC','Retina IIIc','Ektra','M35','M38','Ektar H35','Ektar H35N'],
 LOMO:['LC-A','LC-A+','LC-Wide','Lubitel 166+','Diana F+','La Sardina'],
 Holga:['120N','120GCFN','135BC'],Zenit:['E','TTL','12XP'],Kiev:['4A','60','88'],
 Linhof:['Master Technika','Technorama 617S III','Technorama 612 PC II'],PearlRiver:['S-201'],Phoenix:['205','DC303'],Agfa:['Optima 1035','Optima 1535'],Horizon:['202','Kompakt','Perfekt'],Minox:['35 GT','35 EL','35 ML'],Graflex:['Speed Graphic','Crown Graphic'],Praktica:['MTL 5','M42 LTL'],Chinon:['CE-4']
};
for(const [m,arr] of Object.entries(filmAdd)){
 const brand=m==='Chinon'?'CHINON':m;
 mechanical[brand]=[...new Set([...(mechanical[brand]||[]),...arr])]
}
const filmBodies=Object.entries(mechanical).flatMap(([make,arr])=>arr.map(model=>({make,model})));
function analogOnly(make,model){return !!mechanical[make]?.includes(model)}
function allowedBody(make,model,stock){
 if(!analogOnly(make,model))return false;
 if(stock?.make==='Instax')return make==='FUJIFILM'&&model.startsWith('Instax '+stock.model);
 if(stock?.make==='Polaroid')return make==='Polaroid'&&(stock.model.includes('SX-70')?model==='SX-70':stock.model.includes('i-Type')?['OneStep 2','Now','Now+'].includes(model):model!=='SX-70');
 return make!=='Polaroid'&&!model.startsWith('Instax ')
}
function useFilm(make,model,o){
 o.filmMake=make;o.filmModel=model;
 if(o.roll&&!allowedBody(make,model,labMap.get(o.roll)))o.roll='';
 o.stockText=''
}
function bodyPicker(dlg,stock,select,back,selected){
 dlg.replaceChildren();
 const el=(tag,msg,parent=dlg)=>{const e=document.createElement(tag);e.textContent=msg;parent.append(e);return e};
 const head=el('h3','选择胶片机');el('button','返回',head).onclick=back;
 const q=el('input','');q.type='search';q.placeholder='搜索胶片机，如 503CW、尼康、AE-1';
 const list=el('div','');let brand='';
 function draw(){
  list.replaceChildren();const key=keyModel(q.value);
  const found=filmBodies.filter(a=>(!stock||allowedBody(a.make,a.model,stock))&&(!brand||a.make===brand)&&[a.make,localName(a.make)].some(t=>keyModel(t+a.model).includes(key)));
  if(!brand&&!key){
   el('small',stock?stock.title+' · 仅显示胶片机':'按胶片机品牌选择',list);
   const g=el('section','',list);
   for(const m of new Set(found.map(a=>a.make))){
    const b=el('button',localName(m)+'  ›',g);b.className='maker';el('span',m,b);
    b.onclick=()=>{brand=m;draw()}
   }
  }else{
   if(brand)el('button','‹ 全部品牌',list).onclick=()=>{brand='';draw()};
   el('small',brand||'匹配机型',list);const g=el('section','',list);
   for(const a of found){
    const b=el('button',a.make+' '+a.model,g);b.classList.toggle('on',selected?.make===a.make&&selected?.model===a.model);
    b.onclick=()=>select(a.make,a.model)
   }
   if(!found.length)el('small','没有匹配的胶片机，请试试其他名称。',list)
  }
  dlg.scrollTop=0
 }
 q.oninput=()=>{brand='';draw()};draw()
}

const cnNames={SONY:'索尼',FUJIFILM:'富士',Apple:'苹果',HASSELBLAD:'哈苏',OLYMPUS:'奥林巴斯','OM SYSTEM':'奥之心',ZEISS:'蔡司',LEICA:'徕卡',LUMIX:'松下',Xiaomi:'小米',Nikon:'尼康',Canon:'佳能',CUSTOM:'自定义',Kodak:'柯达',Polaroid:'宝丽来',GoPro:'GoPro',DJI:'大疆',LG:'LG',vivo:'vivo',OPPO:'OPPO',Harman:'哈曼',LOMO:'乐魔',Agfa:'爱克发',Rollei:'禄来'};
function localName(m){return cnNames[m]||makers.find(x=>x[0]===m)?.[1].match(/[一-龥]+/)?.[0]||m}
const rollNames=Object.fromEntries(rolls.map(s=>[s.make,s.tag.slice(s.title.length+1).split(' ')[0]]));
const rollCamera={FUJIFILM:['FUJIFILM','Instax'],Harman:['HARMAN'],LOMO:['Lomography'],Agfa:['AgfaPhoto'],Rolleiflex:['Rollei']};
const sameRoll=m=>rollCamera[m]||[m].filter(k=>rollNames[k]);
const listModels=m=>[...models[m]||[],...mechanical[m]||[]];
const keyModel=v=>fold(v).replace(/α/g,'a');
const modelHit=(make,q)=>listModels(make).find(v=>[v,make+v,localName(make)+v].some(n=>keyModel(n)===keyModel(q)));
function subcat(s){
 if(s.title)return 'roll:'+s.make;
 if(s.make)return 'body:'+s.make;
 if(s.cat==='brand')return 'universal';
 if(['instant','polaroid','korea1','booth','analog0'].includes(s.id))return 'instantPrint';
 if(['negative','strip','slide','film_120'].includes(s.id)||s.cat==='analog')return 'filmEdge';
 return s.cat
}
const paths={universal:'通用参数框',instantPrint:'拍立得与自拍亭',filmEdge:'片边与扫描',...labels,all:'分类',full:'全部边框',hot:'热门'};
function goSection(key,title,id,model){
 state.cat=key;paths[key]=title;onlyStars=false;$('favOnly').classList.remove('lit');$('searchFrame').value='';
 if(id){
  const o=cfg();o.style=id;o.model=model||'';
  const selected=labMap.get(id);
  if(selected?.title){o.camera='';o.paper=false}
  else if(selected&&analogOnly(selected.make,o.model))useFilm(selected.make,o.model,o)
  updateBrandPanelVisibility();updatePreview()
 }
 renderStyleGrid();$('styleGrid').scrollTop=0;
}
function browse(initial){
 const d=$('vPanel');
 const key='browse311'+(prefs.simple?'easy':'pro'),mem={scroll:{},...readStorage(key)};
 const entry=initial==='makers'?'brand':'category';
 let page='',restoreBox=null;
 function save(){
  if(!page)return;
  mem.scroll[page]=d.scrollTop;
  if(page==='home')mem.group=d.querySelector('details[open] summary')?.textContent||'';
  persist(key,mem)
 }
 function visit(next){
  save();page=next;mem[entry]=page;
  if(page.startsWith('camera:')||page.startsWith('stock:'))mem.category=page;
  if(page.startsWith('camera:'))mem.brand=page;
  persist(key,mem);
  requestAnimationFrame(()=>{if(page===next&&d.open)d.scrollTop=mem.scroll[next]||0})
 }
 function exit(){save();page='';d.oncancel=null;d.close()}
 d.oncancel=()=>{save();page='';d.oncancel=null};
 function btn(el,title,act,cls=''){
  const b=document.createElement('button');b.textContent=title;b.className=cls;b.onclick=act;el.append(b);return b
 }
 function section(title,back){
  d.replaceChildren();const head=document.createElement('h3');d.append(head);
  if(back)btn(head,'‹ 返回',back);
  head.append(title);btn(head,'关闭',exit);d.scrollTop=0;
 }
 function grid(label,three=false){
  if(label){const t=document.createElement('small');t.textContent=label;d.append(t)}
  const el=document.createElement('section');if(three)el.className='three';d.append(el);return el
 }
 function choose(k,title,id,model){mem.selected=k;goSection(k,title,id,model);exit()}
 function company(m){
  visit("camera:"+m);
  const n=localName(m),id=portraitFrames.find(s=>s.make===m&&!s.combo).id;
  section(n===m?n:n+'  '+m,()=>companies());
  const use=v=>choose('body:'+m,n,analogOnly(m,v)?portraitFrames.find(t=>t.make===m&&t.combo).id:id,v);
  const base=grid('相机水印');
  btn(base,'自动读取机型',()=>use(''));btn(base,'自填机型',()=>{choose('body:'+m,n,id);if(prefs.simple)customQuick();else $('labBtn').click()});
  if(sameRoll(m).length){
   const r=grid(n+' · 胶卷');
   for(const a of sameRoll(m))btn(r,a+'  ›',()=>showRoll(a,()=>company(m),m))
  }
  for(const [label,arr] of [['数码',models[m]],['胶片相机',mechanical[m]]]){
   if(!arr)continue;
   const g=grid(n+' · '+label);
   for(const v of arr)btn(g,v,()=>use(v),cfg().model===v?'on':'')
  }
 }
 function customQuick(){
  section('填写机型');const input=document.createElement('input');input.placeholder='相机型号';input.maxLength=65;d.append(input);
  btn(d,'应用',()=>{quick.model=input.value.trim();updatePreview();d.close()});d.showModal()
 }
 function showRoll(a,back,m=""){
  visit("stock:"+a+":"+m);
  const n=rollNames[a];section(n+' · 胶卷',back);
  const g=grid(a);
  for(const s of rolls.filter(s=>s.make===a))btn(g,s.model+(a==='HARMAN'&&s.model.startsWith('Phoenix')?' · '+s.name:''),()=>choose('roll:'+a,n+'胶卷',s.id),getModeStyle()===s.id?'on':'')
 }
 function filmEntry(){
  const entryButton=btn(d,'胶片机 · 选机身与胶卷  ›',()=>{
   const previous=d.querySelector('h3').textContent.includes('按品牌选')?companies:films;
   bodyPicker(d,null,(m,v)=>{choose('body:'+m,localName(m),portraitFrames.find(t=>t.make===m&&t.combo).id,v)},previous)
  },'on');entryButton.style.cssText='width:100%;margin:6px 0'
 }
 function companies(){
  visit("companies");
  section('按品牌选',home);filmEntry();
  const q=document.createElement('input');q.type='search';q.placeholder='搜品牌或机型，如索尼、X-T5';d.append(q);
  const results=document.createElement('div');d.append(results);
  const order=['SONY','Nikon','Canon','FUJIFILM','HASSELBLAD','LEICA','RICOH','LUMIX','OM SYSTEM','OLYMPUS','PENTAX','SIGMA'];
  const others=makers.map(a=>a[0]).filter(m=>!order.includes(m)).sort((a,b)=>a.localeCompare(b));
  q.oninput=()=>{
   results.replaceChildren();
   for(const [title,arr] of [['常用品牌',order],['其他品牌 · A–Z',others]]){
    const show=arr.filter(m=>keyModel(makers.find(a=>a[0]===m)[1]+localName(m)).includes(keyModel(q.value))||listModels(m).some(v=>keyModel(v).includes(keyModel(q.value))));
    if(!show.length)continue;
    const g=grid(title);results.append(g.previousSibling,g);
    for(const m of show){
     const b=btn(g,localName(m),()=>company(m),'maker');
     const sub=document.createElement('span');sub.textContent=m;b.append(sub)
    }
   }
   if(!results.children.length)btn(results,'自定义机型',()=>company('CUSTOM'));
  };q.oninput()
 }
 function films(){
  visit("films");
  section('胶卷与片边',home);
  filmEntry();
  const p=grid('按外观');for(const key of ['filmEdge','instantPrint'])btn(p,paths[key],()=>choose(key,paths[key]),mem.selected===key?'on':'');
  const g=grid('按胶卷厂牌');
  for(const a of Object.keys(rollNames)){
   const b=btn(g,rollNames[a],()=>showRoll(a,films),'maker');const sub=document.createElement('span');sub.textContent=a;b.append(sub)
  }
 }
 function home(){
  visit("home");
  section('边框分类');
  const root=grid('');
  btn(root,'按品牌选  ›',companies,'maker on');btn(root,'胶卷与片边  ›',films,'maker on');
  const jumps=grid('',!prefs.simple);
  for(const [k,n] of (prefs.simple?[['all','热门推荐'],['full','全部']]:[['all','首页'],['hot','热门'],['full','全部']]))btn(jumps,n,()=>choose(k,k==='all'?'分类':n));
  for(const [name,keys] of [['摄影与装裱',['universal','minimal','pro','mount','classic','color']],['人文与生活',['japan','trip','korea','ins','movie','retro']],['艺术与创意',['art','vision','creative','collection']]]){
   const box=document.createElement('details');box.name='navGroups';box.className='navGroup';d.append(box);
   const line=document.createElement('summary');line.textContent=name;box.append(line);
   const g=grid('');box.append(g);
   for(const k of keys)btn(g,paths[k],()=>choose(k,paths[k]),mem.selected===k?'on':'');
   if(mem.group===name){restoreBox=box;box.open=true}
   box.ontoggle=()=>{
    if(!box.isConnected)return;
    if(box===restoreBox){restoreBox=null;return}
    if(box.open){for(const peer of d.querySelectorAll('details'))if(peer!==box)peer.open=false;box.scrollIntoView({block:'nearest'})}
   }
  }
 }
 const [route,arg,owner]=(mem[entry]||'').split(':');
 if(route==='camera'&&makers.some(([m])=>m===arg))company(arg);
 else if(route==='stock'&&rollNames[arg])showRoll(arg,owner?()=>company(owner):films,owner);
 else if(route==='films')films();
 else if(route==='companies'||(!route&&initial==='makers'))companies();
 else home();
 d.showModal();d.scrollTop=mem.scroll[page]||0
}

const portraitFrames=makers.flatMap(([make,keywords])=>[false,true].map(combo=>({id:(combo?'lab_':'sign_')+make.replace(/ /g,'_'),make,combo,cat:'brand',name:localName(make)+(combo?' · 相纸':' · 署标'),tag:keywords+(combo?' 相纸 品牌组合 黑边':' 专属 水印 摄影参数 数码')})));
const labMap=new Map([...portraitFrames,...rolls].map(a=>[a.id,a]));
const fold=x=>String(x).normalize('NFKC').toLowerCase().replace(/[\s_·+\-×*./()]/g,'');
function hits(s,q){
 if(s.cat==='brand'&&s.make&&modelHit(s.make,q))return true;
 const keys=fold([s.name,s.tag,labels[s.cat],s.id].join(' '));
 const words=q.toLowerCase().replace(/伊尔福|哈曼/gu,m=>/凤凰/.test(q)?'':m).replace(/([一-龥])([a-z0-9])/gi,'$1 $2').replace(/([a-z0-9])([一-龥])/gi,'$1 $2').split(/[ +]+/).filter(Boolean);
 return words.every(word=>keys.includes(fold(word)));
}
let prefs={simple:true,tone:'system',color:'#ff7958',glass:false,...readStorage('look3')};
const common=()=>({filmMake:'',filmModel:'',format:'',direction:'自动',fit:false,pan:50,roll:'',camera:'',model:'',custom:'',leak:false,stockText:'',paper:false});
const quick={...common(),style:'smart'};
function cfg(){return prefs.simple?quick:state}
function actualBrand(item){return item.brand==='CUSTOM'?item.realBrand||item.brand:item.brand}
function applyFormat(img,edge){
 const o=state,g=gateMap.get(o.format);
 if(!g)return img;
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
 const vertical=o.direction==='竖幅'||(o.direction==='自动'&&h>w);
 const ratio=vertical?g.b/g.a:g.a/g.b;
 const longest=Math.min(edge||Infinity,Math.max(w,h),o.fit?Infinity:Math.min(w,h*ratio)*Math.max(1,1/ratio));
 const W=Math.max(1,Math.round(longest*Math.min(1,ratio))),H=Math.max(1,Math.round(longest/Math.max(1,ratio)));
 if(W*H>64000000)throw Error('照片过大');
 const t=surface(W,H),c=t.getContext('2d'),k=o.fit?Math.min(W/w,H/h):Math.max(W/w,H/h),pos=o.fit?.5:o.pan/100;
 c.fillStyle='#101010';c.fillRect(0,0,W,H);c.drawImage(img,(W-w*k)*pos,(H-h*k)*pos,w*k,h*k);
 return t
}
function printLab(out,item,w,h,s){
 const o=cfg(),film=!!s.title||s.combo;
 const stock=s.title?s:(s.combo&&o.roll&&allowedBody(s.make,o.model,labMap.get(o.roll))?labMap.get(o.roll):null);
 const paired=activeKit?!!(activeKit.brand||activeKit.name):s.title&&allowedBody(o.filmMake,o.filmModel,s);
 const maker=s.title?(paired?o.filmMake:''):s.make||actualBrand(item);
 const word=maker==='CUSTOM'?o.custom:maker;
 const model=s.title?(paired?o.filmModel:''):o.model||(maker===actualBrand(item)?item.model:'')||'';
 const title=stock?.title||'';
 const u=Math.min(w,h),p=Math.ceil(u*(.035+state.pad*.0025)),b=film?Math.ceil(.014*u):0;
 const strip=s.title&&!o.paper,acl=stock?.color||'#e7bb70';
 const foot=options.hidden?p:Math.round(u*(strip?.16:film?.245:.155)),W=out.width=w+2*(p+b),H=out.height=h+p+2*b+foot;
 const c=out.getContext('2d'),x=p+b,y=x;
 c.fillStyle=strip?'#151516':'#ffffff';c.fillRect(0,0,W,H);
 c.save();c.shadowColor='#0003';c.shadowBlur=.014*u;c.shadowOffsetY=.005*u;c.fillStyle='#100f0d';c.fillRect(p,p,w+2*b,h+2*b);c.restore();
 c.drawImage(item.img,x,y,w,h);
 if(film&&o.leak){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.globalCompositeOperation='screen';
  for(const [a,d,r] of [[1,.18,.23],[1,.48,.104],[.94,.14,.09]]){
   const g=c.createRadialGradient(x+w*a,y+h*d,0,x+w*a,y+h*d,u*r);
   ['#fffdda','#ff9f31c0','#ff321163','#ff351100'].forEach((k,i)=>g.addColorStop([0,.38,.68,1][i],k));
   c.fillStyle=g;c.fillRect(x,y,w,h)
  }c.restore()
 }
 const top=y+h+b;
 function text(t,xx,yy,size,color,font='sans-serif',align='center',limit=w){
  if(!t)return;
  c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
  const px=size*u*Math.min(1.12,state.fontScale/100);
  c.font=font.replace('@',px+'px');c.fillText(t,xx,top+u*yy,limit)
 }
 if(activeKit&&options.hidden)return;
 if(strip){
  const sequence=Array.from(stock.title).map(a=>a.charCodeAt(0));
  const key=stock.make;
  c.fillStyle=acl;
  if(key==='Kodak'){
   c.fillRect(x,y-u*.038,w,u*.007);c.fillRect(x,top+.025*u,.011*u,.09*u);
   c.fillStyle='#e44835';c.fillRect(x,top+.025*u,.011*u,.035*u)
  }else if(key==='HARMAN'){
   for(let i=0;i<4;i++) {c.beginPath();c.moveTo(x+i*.024*u,p*.79);c.lineTo(x+(.02+i*.024)*u,p*.79);c.lineTo(x+(.05+i*.024)*u,p*.23);c.fill()}
   c.fillRect(x,top+.03*u,.008*u,.08*u)
  }else if(key==='ILFORD'||key==='Kentmere'){
   c.fillRect(x,p*.32,.29*u,.012*u);c.fillRect(x,p*.63,.29*u,.003*u);c.fillRect(x,top+.025*u,.008*u,.09*u)
  }else if(['LUCKY','ERA','Shanghai'].includes(key)){
   c.beginPath();c.arc(x+.019*u,p*.5,.018*u,0,7);c.fill();c.fillRect(x+.048*u,p*.43,.25*u,.006*u);
   c.fillRect(x,top+.025*u,.009*u,.09*u)
  }else if(key==='FUJIFILM'){
   c.fillRect(x,p*.39,.23*u,.01*u);c.fillStyle='#ff4336';c.fillRect(x+.24*u,p*.39,.035*u,.01*u);c.fillRect(x,top+.032*u,.009*u,.072*u)
  }else {
   c.fillRect(x,top+.027*u,u*.01,u*.088);
   for(let i=0;i<5;i++)c.fillRect(x+i*.027*u,p*.25,.018*u,p*.5)
  }
  c.fillStyle=acl;
  let ix=x+w;
  for(const n of sequence.slice(0,15)){let a=(n%4+1)*u*.0026;ix-=a;c.fillRect(ix,p*.23,a,p*.54);ix-=u*.004}
  if(activeKit?.more)text(activeKit.more,W/2,.137,.019,'#ccc','@ sans-serif');if(!activeKit||activeKit.film)text(stock.make.toUpperCase(),x+u*.029,.047,.032,acl,key==='HARMAN'||key==='LUCKY'?'italic bold @ sans-serif':key==='Kodak'?'bold @ serif':'bold @ sans-serif','left',w*.45);
  if(!activeKit||activeKit.film)text(stock.model,x+u*.029,.095,.033,'#f7f5ed','bold @ monospace','left',w*.54);
  if(activeKit&&word&&kit.badge==='原厂风格'&&badge401(word)!=='none'){const v=badge401(word),z=.035*u;drawBadgeVariant(c,v,x+w-measureBadgeWidth(v,z),top+u*.03,z,true)}else text(state.showBadge&&kit.badge==='极简图标'&&word?'◉ '+word:word,x+w,.047,.032,'#fff','bold @ sans-serif','right',w*.38);
  text(model,x+w,.095,.023,'#ddd','@ sans-serif','right',w*.38);
  return
 }
 if(options.hidden)return;
 const hass=maker==='HASSELBLAD',ink=maker==='Canon'?'#b31a22':maker==='LEICA'?'#be1721':'#171717';
 const family=hass?'italic bold @ serif':/SONY|Canon|PENTAX|MINOLTA|Rolleiflex/i.test(maker)?'bold @ serif':/Nikon|LEICA|LUMIX|DJI/.test(maker)?'italic bold @ sans-serif':'bold @ sans-serif';
 const fontWord=hass?Array.from(word).join(' '):word;
 if(!film){
  const mark=({vivo:'vivo_word',OPPO:'oppo_word',SONY:'sony_alpha',HASSELBLAD:'hassel_h'})[maker]||BRAND_MAP[maker]?.variants[0]?.id;
  const size=u*.061;
  if(mark&&mark!=='none'&&measureBadgeWidth(mark,size)<w*.35)drawBadgeVariant(c,mark,x,top+u*.047,size,false);
  else text(word,x,.076,.046,ink,family,'left',w*.37);
  text([word,model&&model.toLowerCase().startsWith((word||'').toLowerCase())?'':model].filter(Boolean).join(' ')+(model&&word&&model.toLowerCase().startsWith(word.toLowerCase())?model.slice(word.length):''),x+w,.053,.033,'#222','bold @ sans-serif','right',w*.58);
  text(getParamString(item)||state.signature,x+w,.103,.024,'#555','@ monospace','right',w*.59);return
 }
 if(activeKit?.more)text(activeKit.more,W/2,.228,.017,'#444','@ sans-serif');if(s.title&&!paired){if(activeKit&&!activeKit.film)return;
  text(s.make,W/2,.084,.046,ink,'bold @ sans-serif');text(s.model,W/2,.155,.033,'#444','@ monospace');return
 }
 if(badge401(word)!=='none'){const v=badge401(word),sz=.06*u;drawBadgeVariant(c,v,(W-measureBadgeWidth(v,sz))/2,top+.04*u,sz,false)}else text(state.showBadge&&kit.badge==='极简图标'&&fontWord?'◉ '+fontWord:fontWord,W/2,.074,.048,ink,family);
 if(hass&&kit.badge==='原厂风格')text('C R E A T E   T O   I N S P I R E',W/2,.115,.016,'#242424','@ sans-serif');
 text(model||state.signature,W/2,.158,.024,'#555','@ sans-serif');
 if(!activeKit||activeKit.film)text(title,W/2,.195,.023,'#555','@ sans-serif');
 if(stock&&!activeKit?.more){c.fillStyle=acl;c.fillRect(W/2-.033*u,top+.222*u,.066*u,.003*u)}
}
const media=matchMedia('(prefers-color-scheme:light)');
function theme(){
 const day=prefs.tone==='light'||prefs.tone==='system'&&media.matches;
 const body=document.body;body.classList.toggle('easy',prefs.simple);body.classList.toggle('day',day);body.classList.toggle('glass',prefs.glass);
 const parts=prefs.color.slice(1).match(/../g).map(v=>parseInt(v,16));
 const l=parts[0]*.299+parts[1]*.587+parts[2]*.114;
 const accent=parts.map(a=>Math.round(day&&l>148?a*135/l:!day&&l<110?a+(255-a)*.48:a));
 body.style.setProperty('--accent','rgb('+accent.join(',')+')');
 body.style.setProperty('--contrast',accent[0]*.299+accent[1]*.587+accent[2]*.114>150?'#111':'#fff');
 $('look').textContent=prefs.simple?'简约 ▾':'专业 ▾';
 persist('look3',prefs)
}
function getModeStyle(){return prefs.simple?quick.style:state.style}
function bindSettings(){
 const dlg=document.createElement('dialog');dlg.id='vPanel';document.body.append(dlg);
 function begin(title){
  dlg.innerHTML='<h3>'+title+'<button id="done">完成</button></h3>';
  $('done').onclick=()=>dlg.close();dlg.scrollTop=0
 }
 function create(tag,txt,root=dlg){
  const e=document.createElement(tag);e.textContent=txt;root.append(e);return e
 }
 function row(title,arr,selected,fn,cls=''){
  if(title)create('small',title);
  const root=create('section','');root.className=cls;
  for(const [key,name] of arr){
   const btn=create('button',name,root);btn.classList.toggle('on',key===selected);
   btn.onclick=()=>{fn(key);updatePreview()}
  }
 }
 function view(){
  begin('界面与主题');create('button','检查更新 · v4.0.10').onclick=()=>window.openUpdates();
  row('界面模式',[[true,'简约 · 自动识别'],[false,'专业 · 自定义']],prefs.simple,k=>{
   const savedStyle=getModeStyle();prefs.simple=k;cfg().style=savedStyle==='smart'&&!k?'brand_dual':savedStyle;theme();document.querySelector('[data-page=frames]').click();
   $('category').value=state.cat='all';$('searchFrame').value='';onlyStars=false;$('favOnly').classList.remove('lit');
   $('exportToggle').textContent='导出';renderStyleGrid();view()
  });
  row('外观',[['light','白天'],['dark','夜间'],['system','跟随系统']],prefs.tone,k=>{prefs.tone=k;theme();view()},'three');
  create('small','主题色 · 最后一格自定义');
  const tones=create('section','');tones.className='tones';
  for(const [i,hex] of ['#ed485d','#ff7958','#edba30','#33ba77','#22bcc7','#498fff','#aa77fa'].entries()){
   const b=create('button',prefs.color===hex?'✓':'',tones);b.style.background=hex;
   b.ariaLabel='红橙黄绿青蓝紫'[i]+'色';b.onclick=()=>{prefs.color=hex;theme();view()}
  }
  const color=create('input','',tones);color.type='color';color.value=prefs.color;color.ariaLabel='自定义主题色';
  color.oninput=()=>{prefs.color=color.value;theme()};color.onchange=view;
  row('面板背景',[[false,'纯色'],[true,'透明 · 磨砂']],prefs.glass,k=>{prefs.glass=k;theme();view()});
  create('small',prefs.simple?'识别照片比例与相机，保留原图。选好边框后直接保存 JPG。':'画幅作用于框内照片。调整页中的输出比例控制整张成品。')
 }
 function format(){
  begin('照片画幅');
  const img=state.current.img,w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
  const near=gates.find(g=>Math.abs(Math.max(w,h)/Math.min(w,h)-g.a/g.b)<.006);
  row('',[['','自动 · '+w+'×'+h+(near?' ≈ '+near.a+':'+near.b:'')],...gates.map(g=>[g.id,g.name])],state.format,k=>{state.format=k;format()});
  if(state.format){
   row('方向',['自动','横幅','竖幅'].map(k=>[k,k]),state.direction,k=>{state.direction=k;format()},'three');
   row('取景',[[false,'铺满裁切'],[true,'完整留边']],state.fit,k=>{state.fit=k;format()});
   if(!state.fit){create('small','取景位置');const p=create('input','');p.type='range';p.value=state.pan;reset406(p,50,'取景位置');p.oninput=()=>{state.pan=+p.value;updatePreview()}}
  }
 }
 function lab(){
  const o=cfg(),s=labMap.get(o.style);if(!s)return;
  const isBody=!s.title&&analogOnly(s.make,o.model);
  begin(s.title?'胶卷与胶片机':isBody?'胶片机与胶卷':'机型与落款');
  const refresh=()=>{lab();updatePreview()};
  function input(label,key){
   create('small',label);const i=create('input','');i.value=o[key]||'';i.maxLength=65;
   i.oninput=()=>{o[key]=i.value;updatePreview()}
  }
  if(s.title){
   const paired=allowedBody(o.filmMake,o.filmModel,s);
   create('small',s.title);
   const buttons=create('section','');
   create('button',paired?o.filmMake+' '+o.filmModel+' ›':'选择胶片机 ›',buttons).onclick=()=>bodyPicker(dlg,s,(m,v)=>{useFilm(m,v,o);refresh()},lab,{make:o.filmMake,model:o.filmModel});
   const clear=create('button','仅显示胶卷',buttons);clear.classList.toggle('on',!paired);clear.onclick=()=>{useFilm('','',o);refresh()};
   row('边框',[[false,'暗房片边'],[true,'白底相纸']],o.paper,k=>{o.paper=k;lab()});
  }else{
   if(s.make==='CUSTOM')input('自定义品牌','custom');
   if(!isBody)input('机型 · 留空自动匹配','model');
   if(mechanical[s.make]){
    create('small','胶片机');create('button',isBody?s.make+' '+o.model+' · 更换': '选择胶片机',dlg).onclick=()=>bodyPicker(dlg,null,(m,v)=>{
     useFilm(m,v,o);o.model=v;o.style=portraitFrames.find(t=>t.make===m&&t.combo).id;
     state.cat='body:'+m;paths[state.cat]=localName(m);$('searchFrame').value='';renderStyleGrid();refresh()
    },lab,{make:s.make,model:o.model})
   }
   if(models[s.make]){
    const more=create('details','');more.className='navGroup';create('summary','数码机型',more);
    const group=create('section','',more);
    for(const a of models[s.make])create('button',a,group).onclick=()=>{o.model=a;refresh()}
   }
   if(isBody){
    create('small','胶卷 · '+(labMap.get(o.roll)?.title||'未指定'));
    const q=create('input','');q.placeholder='搜胶卷，如蓝凤凰、乐凯、Portra';q.type='search';
    const results=create('div','');results.className='results';
    q.oninput=()=>{results.replaceChildren();for(const r of [{id:'',title:'不显示胶卷'},...rolls.filter(r=>allowedBody(s.make,o.model,r)&&hits(r,q.value))]){
     const b=create('button',r.title,results);b.classList.toggle('on',o.roll===r.id);
     b.onclick=()=>{o.roll=r.id;o.stockText='';if(r.id)o.style=portraitFrames.find(t=>t.make===s.make&&t.combo).id;renderStyleGrid();refresh()}
    }};q.oninput()
   }
  }
  if(s.combo||s.title)row('漏光效果',[[false,'关闭'],[true,'暖色漏光']],o.leak,k=>{o.leak=k;lab()});
 }
 function open(fn){fn();dlg.showModal();dlg.scrollTop=0}
 $('look').onclick=()=>open(view);$('formatBtn').onclick=()=>open(format);$('labBtn').onclick=()=>open(lab);
 media.addEventListener('change',theme);theme();
 $('exportToggle').textContent='导出'
}
function renderQuick(canvas,item,edge){
 const old={...state},ops={...options};
 try{
  Object.assign(state,{style:quick.style,pad:10,fontScale:100,signature:'',barTheme:'white',showDate:false,showLens:true});
  Object.assign(options,{hidden:false,paint:'',layout:'',caption:'',translation:'',place:'',coords:''});
  drawKit4(canvas,{...item,img:applyFormat(item.img,edge)},edge)
  const ratio=$('saveWin').open?$('paperSize').value:'';
  if(ratio){
   const [a,b]=ratio.split(':').map(Number),w=canvas.width,h=canvas.height,copy=surface(w,h);copy.getContext('2d').drawImage(canvas,0,0);
   canvas.width=Math.ceil(Math.max(w,h*a/b));canvas.height=Math.ceil(Math.max(h,w*b/a));
   const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(copy,Math.floor((canvas.width-w)/2),Math.floor((canvas.height-h)/2));copy.width=0
  }
 }finally{Object.assign(state,old);Object.assign(options,ops)}
}

const STYLES = [...fresh,
  ...additions.map(a=>restyled[a.id]?{...a,name:restyled[a.id],tag:a.name}:a),
  ...collection,
  ...creative,
  { id: 'brand_bar', cat: 'brand', name: '品牌徽标底栏', bg: 'linear-gradient(180deg,#2c3e50 68%,#fff 68%)', tag: 'ZEISS', darkTxt: false },
  { id: 'brand_dual', cat: 'brand', name: '居中徽标画廊', bg: 'linear-gradient(180deg,#f8fafc 14%,#1e293b 14%,#1e293b 70%,#f8fafc 70%)', tag: '居中标', darkTxt: false },
  { id: 'leica', cat: 'brand', name: '徕卡经典底栏', bg: 'linear-gradient(180deg,#1f2937 70%,#f8fafc 70%)', tag: 'LEICA', darkTxt: false },
  { id: 'film_portra', cat: 'film', name: 'Kodak Portra', bg: 'repeating-linear-gradient(90deg,#120e0a 0 6px,#2a1f14 6px 10px)', tag: 'PORTRA', color: '#f59e0b' },
  { id: 'film_fuji', cat: 'film', name: 'Fuji Superia', bg: 'repeating-linear-gradient(90deg,#09120e 0 6px,#132a1e 6px 10px)', tag: 'SUPERIA', color: '#34d399' },
  { id: 'film_ilford', cat: 'film', name: 'Ilford HP5 黑白', bg: 'repeating-linear-gradient(90deg,#0a0a0a 0 6px,#262626 6px 10px)', tag: 'HP5 400', color: '#e5e7eb' },
  { id: 'film_120', cat: 'film', name: '120 中画幅底片', bg: 'linear-gradient(180deg,#0a0a0a 22%,#334155 22%,#334155 78%,#0a0a0a 78%)', tag: '120 6×7', color: '#fbbf24' },
  { id: 'film_800t', cat: 'film', name: 'CineStill 800T', bg: 'repeating-linear-gradient(90deg,#12080a 0 6px,#2d1218 6px 10px)', tag: '800T', color: '#f87171' },
  { id: 'ins_card', cat: 'ins', name: '经典 INS 帖子', bg: 'linear-gradient(135deg,#f09433,#dc2743,#bc1888)', tag: 'INS 帖子' },
  { id: 'ins_square', cat: 'ins', name: 'INS 1:1 方框', bg: '#f5f5f5', tag: '1:1 白框', darkTxt: true },
  { id: 'ins_45', cat: 'ins', name: 'INS 4:5 竖框', bg: '#f7f5f0', tag: '4:5 质感', darkTxt: true },
  { id: 'glass', cat: 'classic', name: '毛玻璃虚化', bg: 'linear-gradient(135deg,#1e6091,#52b69a)', tag: '毛玻璃' },
  { id: 'polaroid', cat: 'classic', name: '拍立得相纸', bg: 'linear-gradient(180deg,#f3f4f6 10%,#374151 10%,#374151 64%,#f3f4f6 64%)', tag: '相纸' },
  { id: 'gallery', cat: 'classic', name: '美术馆白边', bg: '#ffffff', tag: '白边', darkTxt: true },
  { id: 'dark_gallery', cat: 'classic', name: '暗黑影廊', bg: '#111318', tag: '暗黑' },
  { id: 'cinema', cat: 'classic', name: '电影宽银幕', bg: 'linear-gradient(180deg,#000 20%,#334155 20%,#334155 80%,#000 80%)', tag: '2.39:1' },
  { id: 'magazine', cat: 'classic', name: '杂志悬浮卡', bg: 'linear-gradient(135deg,#312e81,#0f172a)', tag: '悬浮卡' },
  { id: 'overlay', cat: 'classic', name: '无框渐变水印', bg: 'linear-gradient(180deg,#0ea5e9,#0f172a)', tag: '无框' }
];

const stockLinks={film_portra:'roll_Kodak_Portra_400',film_fuji:'roll_FUJIFILM_Superia_X_TRA_400',film_ilford:'roll_ILFORD_HP5_Plus_400',film_800t:'roll_CineStill_800T'};
const smart={id:'smart',name:'自动识别',cat:'brand',tag:'自动 智能 EXIF'};
STYLES.push(...rolls,...portraitFrames);
const state = {...common(),
  cat: 'all',
  style: 'brand_bar',
  barTheme: 'white',
  barRight: 'sig',
  showBadge: true,
  autoBadge: true,
  manualBadge: 'sony_alpha',
  signature: '',
  showLens: true,
  showDate: false,
  pad: 10,
  fontScale: 100,
  radius: 24,
  blur: 36,
  shadow: 55,
  exportRes: '4k',
  current: {
    fileName: 'demo_fuji.jpg',
    img: null,
    brand: 'SONY',
    badgeVariant: 'sony_alpha',
    model: 'ILCE-7RM2',
    focal: '67mm',
    aperture: 'F6.3',
    shutter: '1/640s',
    iso: 'ISO100',
    lens: 'FE 28-75mm F2.8',
    date: '2024.11.23',
    detectedCount: -1
  }
};

let queue = [];
let activeIdx = -1;
const $ = id => document.getElementById(id);

function showToast(msg) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

// ===================== 内置高清示例图 =====================
function createDemoScenicCanvas() {
  const c = document.createElement('canvas');
  c.width = 1800; c.height = 1200;
  const ctx = c.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, 780);
  sky.addColorStop(0, '#5a8086'); sky.addColorStop(0.55, '#89a7a7'); sky.addColorStop(1, '#c8d5cf');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1800, 1200);

  ctx.beginPath();
  ctx.moveTo(120, 820); ctx.quadraticCurveTo(560, 560, 740, 290);
  ctx.lineTo(845, 290); ctx.quadraticCurveTo(1060, 560, 1680, 820); ctx.closePath();
  const mt = ctx.createLinearGradient(0, 290, 0, 820);
  mt.addColorStop(0, '#54616b'); mt.addColorStop(0.6, '#69757a'); mt.addColorStop(1, '#8b948f');
  ctx.fillStyle = mt; ctx.fill();

  ctx.beginPath();
  ctx.moveTo(740, 290); ctx.lineTo(845, 290); ctx.lineTo(955, 445);
  ctx.lineTo(885, 420); ctx.lineTo(845, 475); ctx.lineTo(790, 415);
  ctx.lineTo(725, 485); ctx.lineTo(685, 430); ctx.lineTo(625, 455); ctx.closePath();
  ctx.fillStyle = '#edf3f5'; ctx.fill();

  const lake = ctx.createLinearGradient(0, 860, 0, 1200);
  lake.addColorStop(0, '#4f6d75'); lake.addColorStop(1, '#2f4952');
  ctx.fillStyle = lake; ctx.fillRect(0, 860, 1800, 340);

  const colors = ['#b46a2c', '#8c4b23', '#495b3b', '#c9883b', '#36452e'];
  for (let i = 0; i < 90; i++) {
    const x = i * 21;
    const h = 55 + Math.sin(i * 1.7) * 35 + (i > 22 && i < 38 ? 65 : 0);
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath(); ctx.ellipse(x, 860 - h * 0.4, 18, h * 0.55, 0, 0, Math.PI * 2); ctx.fill();
  }
  return c;
}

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
function camera403(it){
 const m=actualBrand(it),brand=m==='CUSTOM'?'':m||'',name=it.model||'';
 return name.toLowerCase().startsWith(brand.toLowerCase())?name:[brand,name].filter(Boolean).join(' ')
}
function status403(){
 const ui=$('exif403');if(!ui)return;
 const it=state.current,cam=camera403(it);
 ui.hidden=it.detectedCount===-1;
 const manual=kit.batch!=='逐张 EXIF'&&(kit.body||kit.roll)||labMap.get(cfg().style)?.title;
 const off=kit.display==='无水印'||!prefs.simple&&options.hidden;
 const note=cam?'已识别 '+cam:it.metadataError?'参数读取失败':it.detectedCount?'未找到机型':'未读到拍摄信息';
 const action=off?'开启水印':manual?'恢复自动':cam?'更换':'选择机身';
 ui.textContent=note+(manual?' · 手动中':'')+'　'+action+' ›';
 ui.title=ui.textContent;
 ui.onclick=()=>{
  if(off||manual){
   if(manual){Object.assign(kit,{body:null,roll:'',lens:'',lensMode:'auto',batch:'统一器材'});for(const o of [state,quick])if(labMap.has(o.style))o.style='brand_dual'}
   kit.display='自动';state.autoBadge=true;state.showBadge=true;$('hideText').checked=options.hidden=false;
   persist4();renderStyleGrid()
  }else open4('相机')
 }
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
      ctx.fillText('', x + w / 2, y + h * 0.52);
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
function manual408(it){
 return exposure408.filter(k=>it.edits408?.[k]).map(k=>{
  const v=String(it[k]||'').trim();
  if(!v||!/^\d+(?:\.\d+|\/\d+)?$/.test(v))return v;
  return k==='focal'?v+'mm':k==='aperture'?'F'+v:k==='iso'?'ISO'+v:v+'s'
 }).filter(Boolean).join('  ')
}
function feedback408(){
 const it=state.current,has=!!manual408(it),badge=$('exifBadge'),btn=$('show408');
 if(!btn)return;
 btn.hidden=!has||(!options.hidden&&['自动','完整参数'].includes(kit.display));
 if(has){
  badge.textContent='已手填 · 当前照片';badge.className='badge badge-ok';$('exifWarn').classList.remove('show')
 }else if(badge.textContent==='已手填 · 当前照片'){
  badge.textContent=it.detectedCount<0?'示例参数':it.detectedCount?'已识别 EXIF':'未读到 EXIF';
  badge.className='badge badge-neutral';$('exifWarn').classList.toggle('show',it.detectedCount===0)
 }
}
function getParamString(item) {
  return [item.focal, item.aperture, item.shutter, item.iso].filter(Boolean).join('  ');
}
function getSubString(item) {
  const parts = [];
  if (state.showLens && item.lens) parts.push(item.lens);
  if (state.showDate && item.date) parts.push(item.date);
  return parts.join('  ·  ');
}
function getBrandModelLabel(item) {
  const b = item.brand === 'CUSTOM' ? '' : item.brand;
  const m = (item.model || '').trim();
  if (!b) return m;
  if (m.toUpperCase().startsWith(b.toUpperCase())) return m;
  return `${b} ${m}`.trim();
}

// ===================== 35mm 胶片通用渲染器 =====================
function draw35mmFilm(ctx, targetCanvas, img, iw, ih, base, fScale, item, cfg) {
  const borderH = Math.round(base * 0.125);
  const sidePad = Math.round(base * 0.035);
  const cw = iw + sidePad * 2, ch = ih + borderH * 2;
  targetCanvas.width = cw; targetCanvas.height = ch;

  ctx.fillStyle = cfg.bg; ctx.fillRect(0, 0, cw, ch);
  ctx.drawImage(img, sidePad, borderH, iw, ih);

  const holeW = Math.round(borderH * 0.34);
  const holeH = Math.round(borderH * 0.42);
  const step = Math.max(1,Math.round(holeW * 1.85));
  ctx.fillStyle = cfg.hole;
  for (let x = sidePad; x < cw - holeW; x += step) {
    roundRect(ctx, x, borderH * 0.28, holeW, holeH, holeW * 0.22); ctx.fill();
    roundRect(ctx, x, ch - borderH * 0.28 - holeH, holeW, holeH, holeW * 0.22); ctx.fill();
  }

  const tSize = Math.round(borderH * 0.21 * fScale);
  ctx.save();
  if (cfg.glow) { ctx.shadowColor = cfg.color; ctx.shadowBlur = Math.max(4, tSize * 0.45); }
  ctx.fillStyle = cfg.color;
  ctx.font = `700 ${tSize}px "Courier New", Courier, monospace`;
  ctx.textBaseline = 'middle';

  ctx.textAlign = 'left';
  ctx.fillText(`◀ ${cfg.stock}`, sidePad, borderH * 0.13);
  ctx.textAlign = 'center';
  ctx.fillText(`▲ 36   ▲ 36A`, cw / 2, borderH * 0.13);
  ctx.textAlign = 'right';
  ctx.fillText(`${item.date || 'SAFETY FILM'} ▶`, cw - sidePad, borderH * 0.13);

  ctx.textAlign = 'left';
  ctx.fillText(`${getBrandModelLabel(item)}`, sidePad, ch - borderH * 0.13);
  ctx.textAlign = 'right';
  ctx.fillText(`${getParamString(item)}   ${cfg.code}`, cw - sidePad, ch - borderH * 0.13);
  ctx.restore();
}

// ===================== 核心渲染引擎（18 款相框） =====================
function baseFrame4(targetCanvas, item, maxEdge = 1600) {
  const img = item.img;
  if (!img || !targetCanvas) return;

  const origW = img.naturalWidth || img.width;
  const origH = img.naturalHeight || img.height;
  let scale = 1;
  if (maxEdge > 0 && Math.max(origW, origH) > maxEdge) {
    scale = maxEdge / Math.max(origW, origH);
  }
  const iw = Math.max(1,Math.round(origW * scale));
  const ih = Math.max(1,Math.round(origH * scale));
  if(state.style==='smart'||labMap.has(state.style))return printLab(targetCanvas,item,iw,ih,labMap.get(state.style)||smart);
  if(restyled[state.style]||fresh.some(a=>a.id===state.style))return printDesign(targetCanvas,item,iw,ih,state.style);
  if(state.style==='bare'){
    targetCanvas.width=iw;targetCanvas.height=ih;
    targetCanvas.getContext('2d').drawImage(img,0,0,iw,ih);return;
  }
  const edition=additions.find(s=>s.id===state.style);
  if(edition)return drawEdition(targetCanvas,item,iw,ih,edition.cat);
  if (creative.some(style => style.id === state.style) || collection.some(style => style.id === state.style)) {
    return drawCreative(targetCanvas,item,iw,ih);
  }
  const base = Math.min(iw, ih);
  const fScale = state.fontScale / 100;
  const padRatio = state.pad / 100;
  const ctx = targetCanvas.getContext('2d');
  const activeBadge = state.showBadge && !options.hidden
    ? (state.autoBadge ? (item.badgeVariant || getDefaultVariant(item.brand)) : state.manualBadge)
    : 'none';

  // 1. 品牌徽标底栏
  if (state.style === 'brand_bar') {
    const barH = Math.round(base * (0.09 + padRatio * 0.55));
    targetCanvas.width = iw; targetCanvas.height = ih + barH;
    const isDark = state.barTheme === 'black';
    ctx.fillStyle = isDark ? '#0e1015' : '#ffffff';
    ctx.fillRect(0, 0, iw, ih + barH);
    ctx.drawImage(img, 0, 0, iw, ih);

    const padX = Math.round(iw * 0.042), cy = ih + barH * 0.5;
    const titleSize = Math.round(barH * 0.32 * fScale);
    const fg = isDark ? '#f8fafc' : '#111111', subFg = isDark ? '#9ca3af' : '#6b7280';

    ctx.fillStyle = fg;
    ctx.font = `700 ${titleSize}px -apple-system, "SF Pro Display", "PingFang SC", sans-serif`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const leftText = getBrandModelLabel(item) || 'CAMERA';
    ctx.fillText(leftText, padX, cy);
    const leftW = ctx.measureText(leftText).width;

    if (activeBadge && activeBadge !== 'none') {
      const sepX = padX + leftW + titleSize * 0.55;
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.22)';
      ctx.lineWidth = Math.max(1.5, titleSize * 0.055);
      ctx.beginPath(); ctx.moveTo(sepX, cy - titleSize * 0.48); ctx.lineTo(sepX, cy + titleSize * 0.48); ctx.stroke();
      const badgeH = titleSize * 1.18;
      drawBadgeVariant(ctx, activeBadge, sepX + titleSize * 0.55, cy - badgeH / 2, badgeH, isDark);
    }

    ctx.textAlign = 'right';
    const rx = iw - padX;
    if (state.barRight === 'sig') {
      ctx.fillStyle = fg;
      ctx.font = `italic 500 ${Math.round(titleSize * 1.05)}px "Kaiti SC", "STKaiti", "KaiTi", Georgia, serif`;
      ctx.fillText(state.signature || getParamString(item), rx, cy);
    } else if (state.barRight === 'params') {
      ctx.fillStyle = fg;
      ctx.font = `600 ${Math.round(titleSize * 0.72)}px -apple-system, sans-serif`;
      const pStr = getParamString(item), sStr = getSubString(item);
      if (sStr) {
        ctx.fillText(pStr, rx, cy - titleSize * 0.32);
        ctx.fillStyle = subFg;
        ctx.font = `400 ${Math.round(titleSize * 0.54)}px -apple-system, sans-serif`;
        ctx.fillText(sStr, rx, cy + titleSize * 0.36);
      } else { ctx.fillText(pStr, rx, cy); }
    } else {
      ctx.fillStyle = fg;
      ctx.font = `italic 500 ${Math.round(titleSize * 0.88)}px "Kaiti SC", "STKaiti", "KaiTi", Georgia, serif`;
      ctx.fillText(state.signature, rx, cy - titleSize * 0.34);
      ctx.fillStyle = subFg;
      ctx.font = `500 ${Math.round(titleSize * 0.52)}px -apple-system, sans-serif`;
      ctx.fillText(getParamString(item), rx, cy + titleSize * 0.4);
    }
    return;
  }

  // 2. 居中徽标画廊
  if (state.style === 'brand_dual') {
    const isDark = state.barTheme === 'black';
    const sidePad = Math.round(base * (0.04 + padRatio * 0.5));
    const hasBadge = Boolean(activeBadge && activeBadge !== 'none');
    const bottomPad = Math.round(base * ((hasBadge ? 0.16 : 0.12) + padRatio * 0.45));
    const cw = iw + sidePad * 2, ch = ih + sidePad + bottomPad;
    targetCanvas.width = cw; targetCanvas.height = ch;

    ctx.fillStyle = isDark ? '#0f1117' : '#ffffff';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, sidePad, sidePad, iw, ih);

    const cy = sidePad + ih + bottomPad * 0.5;
    const tSize = Math.round(base * 0.028 * fScale);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

    if (hasBadge) {
      const badgeH = tSize * 1.45;
      const bw = measureBadgeWidth(activeBadge, badgeH);
      drawBadgeVariant(ctx, activeBadge, (cw - bw) / 2, cy - badgeH * 0.98, badgeH, isDark);
      ctx.fillStyle = isDark ? '#f1f5f9' : '#111827';
      ctx.font = `700 ${tSize}px -apple-system, sans-serif`;
      ctx.fillText(getBrandModelLabel(item), cw / 2, cy + tSize * 0.52);
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = `500 ${Math.round(tSize * 0.72)}px -apple-system, sans-serif`;
      ctx.fillText(getParamString(item), cw / 2, cy + tSize * 1.42);
    } else {
      ctx.fillStyle = isDark ? '#f1f5f9' : '#111827';
      ctx.font = `700 ${tSize}px -apple-system, sans-serif`;
      ctx.fillText(getBrandModelLabel(item), cw / 2, cy - tSize * 0.45);
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = `500 ${Math.round(tSize * 0.74)}px -apple-system, sans-serif`;
      ctx.fillText(getParamString(item), cw / 2, cy + tSize * 0.55);
    }
    return;
  }

  // 3. 徕卡经典底栏（已精确测量并加入分隔线，彻底杜绝徽标与参数重叠）
  if (state.style === 'leica') {
    const barH = Math.round(base * (0.11 + padRatio * 0.5));
    targetCanvas.width = iw; targetCanvas.height = ih + barH;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, iw, ih + barH);
    ctx.drawImage(img, 0, 0, iw, ih);

    const padX = Math.round(iw * 0.042), cy = ih + barH * 0.5;
    const tSize = Math.round(barH * 0.28 * fScale);

    ctx.fillStyle = '#111111'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = `800 ${tSize}px -apple-system, sans-serif`;
    ctx.fillText(getBrandModelLabel(item), padX, cy - tSize * 0.35);
    ctx.fillStyle = '#6b7280';
    ctx.font = `400 ${Math.round(tSize * 0.7)}px -apple-system, sans-serif`;
    ctx.fillText(getSubString(item) || state.signature, padX, cy + tSize * 0.45);

    const pStr = getParamString(item);
    const subRight = item.date || state.signature || '';

    ctx.textAlign = 'right';
    const pFont = `700 ${Math.round(tSize * 0.85)}px -apple-system, sans-serif`;
    ctx.font = pFont;
    const pW = ctx.measureText(pStr).width;
    ctx.fillStyle = '#111111';
    ctx.fillText(pStr, iw - padX, subRight ? cy - tSize * 0.32 : cy);

    let dW = 0;
    if (subRight) {
      ctx.font = `400 ${Math.round(tSize * 0.65)}px -apple-system, sans-serif`;
      dW = ctx.measureText(subRight).width;
      ctx.fillStyle = '#888888';
      ctx.fillText(subRight, iw - padX, cy + tSize * 0.45);
    }

    if (state.showBadge && activeBadge && activeBadge !== 'none') {
      const rightBlockW = Math.max(pW, dW);
      const sepGap = tSize * 0.58;
      const sepX = iw - padX - rightBlockW - sepGap;
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.lineWidth = Math.max(1.5, tSize * 0.05);
      ctx.beginPath();
      ctx.moveTo(sepX, cy - tSize * 0.58);
      ctx.lineTo(sepX, cy + tSize * 0.58);
      ctx.stroke();

      const badgeH = tSize * 1.25;
      const bw = measureBadgeWidth(activeBadge, badgeH);
      drawBadgeVariant(ctx, activeBadge, sepX - sepGap - bw, cy - badgeH / 2, badgeH, false);
    }
    return;
  }

  // 4-7. 四款 35mm 经典胶片
  if (state.style === 'film_portra') {
    draw35mmFilm(ctx, targetCanvas, img, iw, ih, base, fScale, item, {
      bg: '#100d0a', hole: '#241e18', color: '#f59e0b', stock: 'KODAK PORTRA 400', code: '400-36', glow: false
    });
    return;
  }
  if (state.style === 'film_fuji') {
    draw35mmFilm(ctx, targetCanvas, img, iw, ih, base, fScale, item, {
      bg: '#09100c', hole: '#1b2820', color: '#34d399', stock: 'FUJIFILM SUPERIA 400', code: 'CN-16', glow: false
    });
    return;
  }
  if (state.style === 'film_ilford') {
    draw35mmFilm(ctx, targetCanvas, img, iw, ih, base, fScale, item, {
      bg: '#0a0a0a', hole: '#242424', color: '#e5e7eb', stock: 'ILFORD HP5 PLUS 400', code: 'B&W', glow: false
    });
    return;
  }
  if (state.style === 'film_800t') {
    draw35mmFilm(ctx, targetCanvas, img, iw, ih, base, fScale, item, {
      bg: '#0b0708', hole: '#261418', color: '#fb7185', stock: 'CINESTILL 800T · TUNGSTEN', code: 'ECN-2', glow: true
    });
    return;
  }

  // 8. 120 中画幅底片
  if (state.style === 'film_120') {
    const tb = Math.round(base * 0.115), lr = Math.round(base * 0.065);
    const cw = iw + lr * 2, ch = ih + tb * 2;
    targetCanvas.width = cw; targetCanvas.height = ch;

    ctx.fillStyle = '#09090b'; ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, lr, tb, iw, ih);

    const notch = Math.round(base * 0.012);
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.moveTo(lr, tb + ih * 0.18);
    ctx.lineTo(lr + notch, tb + ih * 0.18 + notch * 0.7);
    ctx.lineTo(lr, tb + ih * 0.18 + notch * 1.4);
    ctx.moveTo(lr, tb + ih * 0.18 + notch * 1.8);
    ctx.lineTo(lr + notch, tb + ih * 0.18 + notch * 2.5);
    ctx.lineTo(lr, tb + ih * 0.18 + notch * 3.2);
    ctx.closePath(); ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = Math.max(1, base * 0.002);
    ctx.strokeRect(lr, tb, iw, ih);

    const tSize = Math.round(tb * 0.22 * fScale);
    ctx.fillStyle = '#eab308';
    ctx.font = `700 ${tSize}px "Courier New", monospace`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(`▶  120  ·  KODAK 400TX`, lr, tb * 0.5);
    ctx.textAlign = 'right';
    ctx.fillText(`6×7  ·  08  ◀`, cw - lr, tb * 0.5);

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.fillText(getBrandModelLabel(item), lr, ch - tb * 0.5);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#eab308';
    ctx.fillText(getParamString(item), cw - lr, ch - tb * 0.5);
    return;
  }

  // 9. 经典 INS 帖子卡片
  if (state.style === 'ins_card') {
    const isDark = state.barTheme === 'black';
    const cardPad = Math.round(base * 0.045);
    const headH = Math.round(base * 0.105);
    const footH = Math.round(base * 0.175);
    const cw = iw + cardPad * 2;
    const ch = headH + ih + footH + cardPad * 2;
    targetCanvas.width = cw; targetCanvas.height = ch;

    ctx.fillStyle = isDark ? '#050608' : '#f1f3f5';
    ctx.fillRect(0, 0, cw, ch);

    const cardX = cardPad, cardY = cardPad, cardW = iw, cardH = headH + ih + footH;
    const cr = Math.round(base * 0.025);
    ctx.save();
    ctx.shadowColor = isDark ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.12)';
    ctx.shadowBlur = Math.round(base * 0.04);
    ctx.shadowOffsetY = Math.round(base * 0.012);
    roundRect(ctx, cardX, cardY, cardW, cardH, cr);
    ctx.fillStyle = isDark ? '#121212' : '#ffffff';
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundRect(ctx, cardX, cardY, cardW, cardH, cr);
    ctx.clip();

    const fg = isDark ? '#fafafa' : '#111111';
    const muted = isDark ? '#a1a1aa' : '#6b7280';
    const px = cardX + Math.round(iw * 0.036);

    const avR = Math.round(headH * 0.31);
    const avCx = px + avR, avCy = cardY + headH * 0.5;
    const ringGrad = ctx.createLinearGradient(avCx - avR, avCy + avR, avCx + avR, avCy - avR);
    ringGrad.addColorStop(0, '#f09433'); ringGrad.addColorStop(0.5, '#dc2743'); ringGrad.addColorStop(1, '#bc1888');
    ctx.strokeStyle = ringGrad; ctx.lineWidth = Math.max(2, avR * 0.14);
    ctx.beginPath(); ctx.arc(avCx, avCy, avR, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = isDark ? '#262626' : '#e5e7eb';
    ctx.beginPath(); ctx.arc(avCx, avCy, avR * 0.82, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = fg;
    ctx.font = `700 ${Math.round(avR * 0.82)}px -apple-system, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const userLabel = (state.signature || item.brand || 'P').trim();
    ctx.fillText(userLabel[0].toUpperCase(), avCx, avCy + 1);

    const uSize = Math.round(headH * 0.25 * fScale);
    ctx.textAlign = 'left'; ctx.fillStyle = fg;
    ctx.font = `700 ${uSize}px -apple-system, "PingFang SC", sans-serif`;
    ctx.fillText(userLabel, avCx + avR * 1.45, avCy - uSize * 0.45);
    ctx.fillStyle = muted;
    ctx.font = `400 ${Math.round(uSize * 0.78)}px -apple-system, sans-serif`;
    ctx.fillText(getSubString(item) || getBrandModelLabel(item), avCx + avR * 1.45, avCy + uSize * 0.52);

    const dotR = Math.max(2, headH * 0.032);
    ctx.fillStyle = fg;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(cardX + cardW - (px - cardX) - i * dotR * 3.4, avCy, dotR, 0, Math.PI * 2); ctx.fill();
    }

    ctx.drawImage(img, cardX, cardY + headH, iw, ih);

    const fy = cardY + headH + ih;
    const iconY = fy + footH * 0.27;
    const iconS = Math.round(footH * 0.16);

    ctx.save();
    ctx.translate(px + iconS * 0.5, iconY);
    ctx.fillStyle = '#ff3040';
    ctx.beginPath();
    ctx.moveTo(0, iconS * 0.45);
    ctx.bezierCurveTo(-iconS * 0.7, -iconS * 0.05, -iconS * 0.55, -iconS * 0.65, 0, -iconS * 0.2);
    ctx.bezierCurveTo(iconS * 0.55, -iconS * 0.65, iconS * 0.7, -iconS * 0.05, 0, iconS * 0.45);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = fg; ctx.lineWidth = Math.max(1.8, iconS * 0.12);
    ctx.beginPath(); ctx.arc(px + iconS * 2.1, iconY - iconS * 0.05, iconS * 0.45, 0, Math.PI * 2); ctx.stroke();

    const sx = px + iconS * 3.2;
    ctx.beginPath();
    ctx.moveTo(sx, iconY - iconS * 0.4); ctx.lineTo(sx + iconS * 0.95, iconY - iconS * 0.4);
    ctx.lineTo(sx + iconS * 0.35, iconY + iconS * 0.42); ctx.closePath(); ctx.stroke();

    const bx = cardX + cardW - (px - cardX) - iconS * 0.75;
    ctx.beginPath();
    ctx.moveTo(bx, iconY - iconS * 0.45); ctx.lineTo(bx + iconS * 0.75, iconY - iconS * 0.45);
    ctx.lineTo(bx + iconS * 0.75, iconY + iconS * 0.45); ctx.lineTo(bx + iconS * 0.375, iconY + iconS * 0.12);
    ctx.lineTo(bx, iconY + iconS * 0.45); ctx.closePath(); ctx.stroke();

    const tSize = Math.round(footH * 0.145 * fScale);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = fg;
    ctx.font = `700 ${tSize}px -apple-system, sans-serif`;
    ctx.fillText(`Shot on ${getBrandModelLabel(item)}`, px, fy + footH * 0.56);

    ctx.fillStyle = muted;
    ctx.font = `500 ${Math.round(tSize * 0.86)}px -apple-system, sans-serif`;
    ctx.fillText(`${getParamString(item)}${item.date ? '   ·   ' + item.date : ''}`, px, fy + footH * 0.8);
    ctx.restore();
    return;
  }

  // 10 & 11. INS 1:1 & 4:5
  if (state.style === 'ins_square' || state.style === 'ins_45') {
    const isDark = state.barTheme === 'black';
    const is45 = state.style === 'ins_45';
    const margin = Math.round(Math.max(iw, ih) * (0.06 + padRatio * 0.55));
    const textH = Math.round(Math.max(iw, ih) * 0.08);
    let cw, ch;
    if (is45) {
      const minW = iw + margin * 2, minH = ih + margin * 2 + textH;
      if (minW / minH > 0.8) { cw = minW; ch = Math.round(minW / 0.8); }
      else { ch = minH; cw = Math.round(minH * 0.8); }
    } else {
      const side = Math.max(iw + margin * 2, ih + margin * 2 + textH);
      cw = side; ch = side;
    }
    targetCanvas.width = cw; targetCanvas.height = ch;

    ctx.fillStyle = isDark ? '#101217' : (is45 ? '#faf9f6' : '#ffffff');
    ctx.fillRect(0, 0, cw, ch);

    const ix = Math.round((cw - iw) / 2);
    const iy = Math.round((ch - textH - ih) / 2);
    if (state.shadow > 0) {
      ctx.save();
      ctx.shadowColor = `rgba(0,0,0,${(state.shadow / 100) * 0.25})`;
      ctx.shadowBlur = Math.round(cw * 0.03);
      ctx.shadowOffsetY = Math.round(cw * 0.01);
      ctx.fillStyle = '#000'; ctx.fillRect(ix, iy, iw, ih);
      ctx.restore();
    }
    ctx.drawImage(img, ix, iy, iw, ih);

    const tSize = Math.round(cw * 0.022 * fScale);
    const ty = ch - Math.round((ch - (iy + ih)) * 0.45);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = isDark ? '#e5e7eb' : '#18181b';
    ctx.font = `700 ${tSize}px -apple-system, sans-serif`;
    ctx.fillText(getBrandModelLabel(item), cw / 2, ty - tSize * 0.55);
    ctx.fillStyle = isDark ? '#9ca3af' : '#71717a';
    ctx.font = `500 ${Math.round(tSize * 0.78)}px -apple-system, sans-serif`;
    ctx.fillText(getParamString(item), cw / 2, ty + tSize * 0.65);
    return;
  }

  // 12 & 17. 毛玻璃虚化 & 杂志悬浮卡
  if (state.style === 'glass' || state.style === 'magazine') {
    const pad = Math.round(base * (0.04 + padRatio * 0.85));
    const bottomExtra = Math.round(base * (state.style === 'magazine' ? 0.16 : 0.12));
    const cw = iw + pad * 2, ch = ih + pad * 2 + bottomExtra;
    targetCanvas.width = cw; targetCanvas.height = ch;

    ctx.save();
    const blurPx = Math.round((state.blur / 1000) * Math.max(cw, ch));
    ctx.filter = `blur(${Math.max(8, blurPx)}px) brightness(0.68) saturate(1.25)`;
    ctx.drawImage(img, -cw * 0.1, -ch * 0.1, cw * 1.2, ch * 1.2);
    ctx.restore();

    const r = Math.round((state.radius / 1000) * base * 1.4);
    ctx.save();
    if (state.shadow > 0) {
      ctx.shadowColor = `rgba(0,0,0,${(state.shadow / 100) * 0.72})`;
      ctx.shadowBlur = Math.round(base * 0.055);
      ctx.shadowOffsetY = Math.round(base * 0.02);
    }
    roundRect(ctx, pad, pad, iw, ih, r);
    ctx.fillStyle = '#000'; ctx.fill();
    ctx.restore();

    ctx.save();
    roundRect(ctx, pad, pad, iw, ih, r); ctx.clip();
    ctx.drawImage(img, pad, pad, iw, ih);
    ctx.restore();

    const textY = pad + ih + (ch - pad - ih) * 0.48;
    const tSize = Math.round(base * 0.032 * fScale);

    if (state.style === 'magazine') {
      const cardW = Math.min(iw * 0.88, iw), cardH = Math.round(bottomExtra * 0.82);
      const cx = (cw - cardW) / 2, cy = pad + ih + (ch - pad - ih - cardH) / 2;
      ctx.save();
      roundRect(ctx, cx, cy, cardW, cardH, cardH * 0.22);
      ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
      ctx.fillStyle = '#111';
      ctx.font = `700 ${tSize}px -apple-system, sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(getBrandModelLabel(item), cx + cardH * 0.35, cy + cardH * 0.38);
      ctx.fillStyle = '#555';
      ctx.font = `500 ${Math.round(tSize * 0.7)}px -apple-system, sans-serif`;
      ctx.fillText(getSubString(item) || state.signature, cx + cardH * 0.35, cy + cardH * 0.68);
      ctx.textAlign = 'right'; ctx.fillStyle = '#111';
      ctx.font = `600 ${Math.round(tSize * 0.8)}px -apple-system, sans-serif`;
      ctx.fillText(getParamString(item), cx + cardW - cardH * 0.35, cy + cardH * 0.52);
      ctx.restore();
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `800 ${tSize}px -apple-system, sans-serif`;
      ctx.fillText(getBrandModelLabel(item), cw / 2, textY - tSize * 0.42);
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      ctx.font = `500 ${Math.round(tSize * 0.72)}px -apple-system, sans-serif`;
      ctx.fillText(getParamString(item), cw / 2, textY + tSize * 0.58);
      const sub = getSubString(item);
      if (sub) {
        ctx.fillStyle = 'rgba(255,255,255,0.58)';
        ctx.font = `400 ${Math.round(tSize * 0.56)}px -apple-system, sans-serif`;
        ctx.fillText(sub, cw / 2, textY + tSize * 1.38);
      }
    }
    return;
  }

  // 13-15. 拍立得 / 画廊白边 / 暗黑影廊
  if (state.style === 'polaroid' || state.style === 'gallery' || state.style === 'dark_gallery') {
    const isDark = state.style === 'dark_gallery';
    const sidePad = Math.round(base * (0.04 + padRatio * 0.65));
    const bottomPad = Math.round(base * (state.style === 'polaroid' ? 0.22 : 0.14 + padRatio * 0.35));
    const cw = iw + sidePad * 2, ch = ih + sidePad + bottomPad;
    targetCanvas.width = cw; targetCanvas.height = ch;

    ctx.fillStyle = isDark ? '#111318' : (state.style === 'polaroid' ? '#faf9f5' : '#ffffff');
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, sidePad, sidePad, iw, ih);

    const cy = sidePad + ih + bottomPad * 0.5;
    const tSize = Math.round(base * 0.03 * fScale);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = isDark ? '#f3f4f6' : '#18181b';
    if(item.paper409){
     const [title,notes,params]=item.paper409,sub=[notes,params].filter(Boolean);
     const f=Math.min(bottomPad/(sub.length>1?4.4:3.35),base*.039*fScale);
     const leading=f*1.14,mid=cy-(sub.length+(title?1:0)-1)*leading/2;
     if(title){
      ctx.font=state.style==='polaroid'?`italic 600 ${f*1.14}px Georgia, "Kaiti SC", serif`:`600 ${f*1.14}px Arial,sans-serif`;
      ctx.fillText(title,cw/2,mid,iw*.92)
     }
     ctx.fillStyle=isDark?'#c3c5ca':'#52545a';
     ctx.font=`400 ${f*.81}px Arial, "Microsoft YaHei", sans-serif`;
     sub.forEach((line,i)=>ctx.fillText(line,cw/2,mid+(i+(title?1:0))*leading,iw*.92));return
    }
    ctx.font = state.style === 'polaroid'
      ? `italic 600 ${Math.round(tSize * 1.15)}px "Kaiti SC", Georgia, serif`
      : `700 ${tSize}px -apple-system, sans-serif`;
    ctx.fillText(state.style === 'polaroid' && state.signature ? `${getBrandModelLabel(item)} · ${state.signature}` : getBrandModelLabel(item), cw / 2, cy - tSize * 0.4);
    ctx.fillStyle = isDark ? '#9ca3af' : '#71717a';
    ctx.font = `500 ${Math.round(tSize * 0.72)}px -apple-system, sans-serif`;
    ctx.fillText(getParamString(item), cw / 2, cy + tSize * 0.55);
    return;
  }

  // 16. 电影宽银幕
  if (state.style === 'cinema') {
    const barH = Math.round(base * 0.11);
    targetCanvas.width = iw; targetCanvas.height = ih + barH * 2;
    ctx.fillStyle = '#050507'; ctx.fillRect(0, 0, iw, ih + barH * 2);
    ctx.drawImage(img, 0, barH, iw, ih);

    const tSize = Math.round(barH * 0.28 * fScale);
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = `500 ${tSize}px -apple-system, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(`${getBrandModelLabel(item)}   |   ${getParamString(item)}`, iw / 2, ih + barH * 1.5);
    return;
  }

  // 18. 无框渐变水印
  targetCanvas.width = iw; targetCanvas.height = ih;
  ctx.drawImage(img, 0, 0, iw, ih);
  const gradH = Math.round(ih * 0.22);
  const g = ctx.createLinearGradient(0, ih - gradH, 0, ih);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.72)');
  ctx.fillStyle = g; ctx.fillRect(0, ih - gradH, iw, gradH);

  const padX = Math.round(iw * 0.04), tSize = Math.round(base * 0.032 * fScale);
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
  ctx.font = `700 ${tSize}px -apple-system, sans-serif`;
  ctx.fillText(getBrandModelLabel(item), padX, ih - padX * 1.15);
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = `500 ${Math.round(tSize * 0.72)}px -apple-system, sans-serif`;
  ctx.fillText(getParamString(item), padX, ih - padX * 0.5);

  if (state.signature) {
    ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = `italic 500 ${Math.round(tSize * 0.95)}px "Kaiti SC", Georgia, serif`;
    ctx.fillText(state.signature, iw - padX, ih - padX * 0.65);
  }
}

function updatePreview() {
  sync401();
  if(board.active){drawBoard($('previewCanvas'),1200);return}
  scheduleThumbs();
  renderToCanvas($('previewCanvas'), state.current, 1600);
}

// ===================== 品牌徽标面板联动 =====================
function renderVariantChips(){sync401()}
function updateBrandPanelVisibility() {
  syncPick();
  const s = state.style;
  const usesBadge = (s === 'brand_bar' || s === 'brand_dual' || s === 'leica');
  const usesTheme = (s === 'brand_bar' || s === 'brand_dual' || s === 'ins_card' || s === 'ins_square' || s === 'ins_45');

  const panel = $('brandBarOptions');
  if (panel) panel.style.display = (usesBadge || usesTheme) ? 'flex' : 'none';
  if ($('themeRow')) $('themeRow').style.display = usesTheme ? 'flex' : 'none';
  if ($('rightContentRow')) $('rightContentRow').style.display = s === 'brand_bar' ? 'flex' : 'none';
  sync401();
}

// ===================== 单张导入 & 批量导入 =====================
async function parseSingleFile(file) {
  const exif=await metadata403(file);
  const item = {
    id: Math.random().toString(36).slice(2),
    fileName: file.name,
    brand: 'CUSTOM',
    badgeVariant: 'none',
    model: '', focal: '', aperture: '', shutter: '', iso: '', lens: '', date: '',
    metadataError:!!exif.failed,detectedCount: 0, img: null, thumbUrl: ''
  };

  if(exif.Make)item.realBrand=extras.find(([k])=>exif.Make.toLowerCase().includes(k.toLowerCase()))?.[0];
  if (exif.Make || exif.Model) {
    item.brand = matchBrandId(exif.Make, exif.Model);
    item.badgeVariant = getDefaultVariant(item.brand);
    if(item.brand==='CUSTOM'&&!item.realBrand&&exif.Make)item.realBrand=String(exif.Make).slice(0,60);
    if (exif.Model) { item.model = exif.Model; item.detectedCount++; }
    if (exif.Make) item.detectedCount++;
  }
  if (exif.FocalLength35 || exif.FocalLength) {
    item.focal = `${Math.round(exif.FocalLength35 || exif.FocalLength)}mm`; item.detectedCount++;
  }
  if (exif.FNumber) { item.aperture = `F${Number(exif.FNumber.toFixed(1))}`; item.detectedCount++; }
  if (exif.ExposureTime) { item.shutter = formatShutter(exif.ExposureTime); item.detectedCount++; }
  if (exif.ISO) { item.iso = `ISO${exif.ISO}`; item.detectedCount++; }
  if (exif.LensModel) { item.lens = exif.LensModel; item.detectedCount++; }
  if (exif.DateTimeOriginal) { item.date = exif.DateTimeOriginal.split(' ')[0].replace(/:/g, '.'); item.detectedCount++; }

  const url = URL.createObjectURL(file);
  item.thumbUrl = url;
  item.img = await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = e=>{URL.revokeObjectURL(url);reject(e)};
    img.src = url;
  });
  return item;
}

async function handleSingleImport(file){return handleBatchImport([file])}
async function handleBatchImport(fileList){
 if(working||document.querySelector('dialog[open]'))return;
 const files=Array.from(fileList).filter(f=>f.type.startsWith('image/')||/\.(png|jpe?g|webp|bmp|avif)$/i.test(f.name));
 if(!files.length)return showToast('没有找到可导入的照片');
 if(board.active){return $('joinFiles').onchange({target:{files,value:''}})}
 const start=queue.length,seen=new Set(queue.map(it=>it.key)),bad=[];
 let duplicates=0;
 startWork();
 try{
  for(const [i,f] of files.entries()){
   if(stopNow)break;progress('导入 · '+f.name,i,files.length);
   if(i%3===0)await tick();
   const key=[f.webkitRelativePath||f.name,f.size,f.lastModified].join('|');
   if(seen.has(key)){
    const compare=async file=>new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())).join('.');
    let repeated=false;
    try{const hash=await compare(f);for(const it of queue.filter(t=>t.key===key)){if(!it.hash)it.hash=await compare(it.original);if(hash===it.hash){repeated=true;break}}}catch{}
    if(repeated){duplicates++;continue}
   }
   try{const it=await parseSingleFile(f);it.key=key;it.original=f;queue.push(it);seen.add(key)}catch{bad.push(f.name)}
  }
 }finally{finishWork()}
 if(queue.length>start)selectQueueItem(start);
 showToast((stopNow?'已停止 · ':'')+'导入 '+(queue.length-start)+' 张'+(duplicates?' · 跳过重复 '+duplicates+' 张':'')+(bad.length?' · 读取失败 '+bad.length+' 张，含 '+bad[0]:''))
}
function selectQueueItem(idx) {
  if (idx < 0 || idx >= queue.length) return;
  activeIdx = idx;
  state.current = queue[idx];
  if($('gearPane'))panel4();
  syncInputsFromCurrent();
  renderQueueUI();
  $("queueList").children[idx]?.scrollIntoView({inline:"nearest",block:"nearest"});
  updatePreview();
}

function removeQueueItem(idx) {
  const removed = queue.splice(idx, 1)[0];
  if (removed && removed.thumbUrl) URL.revokeObjectURL(removed.thumbUrl);
  if (!queue.length) { activeIdx = -1; loadDemo(); }
  else { selectQueueItem(Math.min(idx, queue.length - 1)); }
  renderQueueUI();
}

function renderQueueUI() {
  infoQueue();
  const bar = $('queueBar'), btnAll = $('btnExportAll');
  if (!bar || !btnAll) return;
  if (!queue.length) { $("queueList").replaceChildren();bar.classList.remove('show'); btnAll.style.display = 'none'; return; }
  bar.classList.add('show');
  if ($('queueCount')) $('queueCount').textContent = queue.length;
  btnAll.style.display = queue.length > 1 ? 'inline-flex' : 'none';
  btnAll.textContent = `⚡ 批量导出全部 (${queue.length} 张 ${$('batchType').value.toUpperCase()})`;

  if ($('queueList')) {
    $('queueList').innerHTML = queue.map((it, i) => `
      <div class="q-item ${i === activeIdx ? 'active' : ''}" data-idx="${i}">
        <img src="${it.thumbUrl}" alt="">
        <span class="q-dot ${it.detectedCount > 0 ? 'ok' : 'warn'}"></span>
        <button type="button" class="q-del" data-del="${i}" title="移除">×</button>
      </div>
    `).join('');
  }
}

function syncInputsFromCurrent() {
  syncPalette();cropControls();
  const cur = state.current;
  if ($('inBrand')) $('inBrand').value = cur.brand;
  if ($('inModel')) $('inModel').value = cur.model;
  if ($('inFocal')) $('inFocal').value = cur.focal;
  if ($('inAperture')) $('inAperture').value = cur.aperture;
  if ($('inShutter')) $('inShutter').value = cur.shutter;
  if ($('inIso')) $('inIso').value = cur.iso;
  if ($('inSignature')) $('inSignature').value = state.signature;
  if ($('inLens')) $('inLens').value = cur.lens;
  if ($('inDate')) $('inDate').value = cur.date;
  syncPick();

  updateBrandPanelVisibility();

  const badge = $('exifBadge'), warn = $('exifWarn');
  if (badge && warn) {
    if (cur.detectedCount === -1) {
      badge.className = 'badge badge-neutral'; badge.textContent = '示例参数';
      warn.classList.remove('show');
    } else if (cur.detectedCount > 0) {
      badge.className = 'badge badge-ok'; badge.textContent = `已识别 EXIF (${cur.detectedCount}项)`;
      warn.classList.remove('show');
    } else {
      badge.className = 'badge badge-warn'; badge.textContent = '未检测到 EXIF，可手动填写';
      warn.classList.add('show');
    }
  }
  if (cur.img && $('fileInfo')) {
    $('fileInfo').textContent = `${cur.fileName} · ${cur.img.naturalWidth || cur.img.width} × ${cur.img.naturalHeight || cur.img.height}`;
  }
}

function loadDemo() {
  state.current = {
    fileName: 'demo_fuji.jpg',
    img: createDemoScenicCanvas(),
    brand: 'SONY',
    badgeVariant: 'sony_alpha',
    model: 'ILCE-7RM2',
    focal: '67mm',
    aperture: 'F6.3',
    shutter: '1/640s',
    iso: 'ISO100',
    lens: 'FE 28-75mm F2.8',
    date: '2024.11.23',
    detectedCount: -1
  };
  syncInputsFromCurrent();
  updatePreview();
}

const dominantCache=new WeakMap();
function dominant(img){
  if(dominantCache.has(img))return dominantCache.get(img);
  const c=surface(32,32).getContext('2d');
  c.drawImage(img,0,0,32,32);
  const data=c.getImageData(0,0,32,32).data,bins=new Map();
  for(let i=0;i<data.length;i+=4){
    const key=(data[i]>>5)*64+(data[i+1]>>5)*8+(data[i+2]>>5);
    const bin=bins.get(key)||[0,0,0,0];
    for(let j=0;j<3;j++)bin[j]+=data[i+j];
    bin[3]++;bins.set(key,bin);
  }
  const top=[...bins.values()].sort((a,b)=>b[3]-a[3])[0];
  const rgb=top.slice(0,3).map(n=>Math.round(n/top[3]));
  dominantCache.set(img,rgb);return rgb;
}
const edits=new WeakMap();
const blankCrop=()=>({angle:0,horizontal:1,vertical:1,tilt:0,wide:100,tall:100,cx:50,cy:50,ratio:''});
const blankMat=()=>({spread:'',back:'',backColor:'#f5f1e9',top:0,right:0,bottom:0,left:0,depth:0,space:2,texture:''});
let studio={...blankMat(),layers:[],calendarMode:'',monthPick:new Date().toISOString().slice(0,7),week:'1',dateFollow:false,dateInk:'#c24333'};
const bitmaps=new Map();
function currentCrop(){
  const img=state.current.img;
  if(!edits.has(img))edits.set(img,blankCrop());
  return edits.get(img);
}
function edited(img,edge){
  const e=edits.get(img);
  if(!e||(!e.angle&&e.horizontal===1&&e.vertical===1&&!e.tilt&&!e.ratio&&e.wide===100&&e.tall===100))return img;
  const swapped=e.angle%180!==0;
  const w=swapped?img.height:img.width,h=swapped?img.width:img.height;
  const tilt=e.tilt*Math.PI/180;
  const fit=1/(Math.cos(tilt)+Math.max(w/h,h/w)*Math.abs(Math.sin(tilt)));
  let cw=w*fit*e.wide/100,ch=h*fit*e.tall/100;
  if(e.ratio){
    const [a,b]=e.ratio.split(':').map(Number);
    cw=Math.min(cw,ch*a/b);ch=cw*b/a;
  }
  const k=Math.min(1,(edge||Infinity)/Math.max(cw,ch));
  const page=surface(cw*k,ch*k),ctx=page.getContext('2d');
  ctx.translate(page.width/2,page.height/2);
  ctx.scale(page.width/cw,page.height/ch);
  ctx.translate((w*fit-cw)*(.5-e.cx/100),(h*fit-ch)*(.5-e.cy/100));
  ctx.rotate(tilt);ctx.scale(e.horizontal,e.vertical);ctx.rotate(e.angle*Math.PI/180);
  ctx.drawImage(img,-img.width/2,-img.height/2);
  return page;
}
function spreadImage(item,edge){
  const first=item.img;
  const idx=queue.indexOf(item.originalItem||item);
  const second=idx>=0&&queue.length>1?edited(queue[(idx+1)%queue.length].img,edge):null;
  const horizontal=studio.spread==='horizontal';
  const limit=edge||Math.max(first.width,first.height);
  const dimension=horizontal?'height':'width',axis=horizontal?'width':'height';
  const aspect=first[axis]/first[dimension]+(second?second[axis]/second[dimension]:0);
  const size=Math.min(first[dimension],limit/Math.max(1,aspect));
  const gap=Math.round(size*studio.space/100);
  const length=Math.round(size*aspect)+gap;
  const out=horizontal?surface(length,size):surface(size,length),c=out.getContext('2d');
  c.fillStyle=studio.backColor;c.fillRect(0,0,out.width,out.height);
  let offset=0;
  for(let i=0;i<2;i++){
    const source=i&&second?second:first;
    const part=source[axis]/(second?1:2);
    const start=second?0:i*part;
    const dest=i?length-offset:Math.round(part*size/source[dimension]);
    if(horizontal)c.drawImage(source,start,0,part,source.height,offset,0,dest,out.height);
    else c.drawImage(source,0,start,source.width,part,0,offset,out.width,dest);
    offset+=dest+gap;
  }
  return out;
}
function paintBackground(c,w,h){
  c.fillStyle=studio.backColor;c.fillRect(0,0,w,h);
  const image=bitmaps.get(studio.texture);
  if(studio.back==='photo'&&image){
    const k=Math.max(w/image.width,h/image.height);
    c.drawImage(image,(w-image.width*k)/2,(h-image.height*k)/2,image.width*k,image.height*k);
  }
  if(['fiber','cloth'].includes(studio.back)){
    const tile=surface(128,128),t=tile.getContext('2d');
    if(studio.back==='cloth'){
      for(let i=0;i<128;i+=4){
        t.fillStyle='#60361029';t.fillRect(i,0,1,128);
        t.fillStyle='#ffffff80';t.fillRect(0,i,128,1);
      }
    }else for(let i=0;i<650;i++){
      t.fillStyle=i%2?'#61472928':'#ffffff75';
      t.fillRect(i*97%127,i*i*17%127,1+i%5,1);
    }
    c.fillStyle=c.createPattern(tile,'repeat');c.fillRect(0,0,w,h);
  }
}
function dateOf(item){
  const parts=(item.date||'').match(/(\d{4})\D(\d{1,2})\D(\d{1,2})/);
  const [year,month]=(studio.monthPick||new Date().toISOString().slice(0,7)).split('-').map(Number);
  return studio.dateFollow&&parts?new Date(+parts[1],+parts[2]-1,+parts[3]):new Date(year,month-1,1);
}
function calendar(c,item,y,w,h){
  const date=dateOf(item),year=date.getFullYear(),annual=studio.calendarMode==='year';
  const cols=annual?3:1,rows=annual?4:1;
  const unit=Math.min(w/cols,h/rows*1.6);
  c.fillStyle='#fffdf8';c.fillRect(0,y,w,h);
  c.textAlign='center';c.textBaseline='middle';
  for(let m=0;m<cols*rows;m++){
    const month=annual?m:date.getMonth();
    const x=w/cols*(m%cols+.5),top=y+Math.floor(m/cols)*h/rows;
    const days=new Date(year,month+1,0).getDate();
    const start=(new Date(year,month,1).getDay()+7-Number(studio.week))%7;
    c.font='bold '+unit*.055+'px serif';c.fillStyle='#232320';
    c.fillText(year+' / '+String(month+1).padStart(2,'0'),x,top+unit*.07);
    c.font=unit*.038+'px sans-serif';
    for(let j=0;j<7;j++){
      const day=(j+Number(studio.week))%7;
      c.fillStyle=day===0||day===6?studio.dateInk:'#343536';
      c.fillText('日一二三四五六'[day],x+(j-3)*unit*.115,top+unit*.15);
      for(let n=j+1-start;n<=days;n+=7){
        if(n<1)continue;
        const cx=x+(j-3)*unit*.115,cy=top+unit*(.218+.066*Math.floor((n+start-1)/7));
        if(studio.dateFollow&&item.date&&month===date.getMonth()&&n===date.getDate()){
          c.beginPath();c.arc(cx,cy,unit*.03,0,Math.PI*2);c.strokeStyle=studio.dateInk;c.lineWidth=unit*.003;c.stroke();
        }
        c.fillText(n,cx,cy);
      }
    }
  }
}
function drawLayers(c,item,w,h){
  for(const layer of studio.layers){
    if(!layer.visible)continue;
    c.save();c.translate(w*layer.x/100,h*layer.y/100);c.rotate(layer.rotate*Math.PI/180);
    c.globalAlpha=layer.alpha/100;c.fillStyle=layer.color;
    const size=Math.min(w,h)*layer.size/100;
    if(layer.kind==='line')c.fillRect(-size/2,-layer.weight*h/2000,size,layer.weight*h/1000);
    else if(layer.kind==='image'){
      const img=bitmaps.get(layer.src);
      if(img){
        const height=size*img.height/img.width;
        c.drawImage(img,-size/2,-height/2,size,height);
      }
    }else if(!options.hidden){
      const effective=current401(item);const values={camera:[effective.make,effective.model].filter(Boolean).join(' '),params:getParamString(item),lens:effective.lens,date:item.date,
        focal:item.focal,iso:item.iso,shutter:item.shutter,aperture:item.aperture,signature:state.signature};
      const value=layer.kind==='text'?layer.text:layer.text.replace(/\{(\w+)\}/g,(_,key)=>values[key]||'');
      c.textAlign='center';c.textBaseline='middle';c.font=(layer.bold?'bold ':'')+size+'px '+layer.font;
      const lines=value.split('\n');
      lines.forEach((line,i)=>c.fillText(line,0,(i-(lines.length-1)/2)*size*1.25,w*.98));
    }
    c.restore();
  }
}
function renderToCanvas(canvas,item,edge=1600){
  if(!item.img)return;
  if(prefs.simple)return renderQuick(canvas,item,edge);
  let img=edited(item.img,edge);
  if(img!==item.img&&strokes.has(item.img))strokes.set(img,strokes.get(item.img));
  if(studio.spread&&state.style!=='vision0')img=spreadImage({...item,originalItem:item.originalItem||item,img},edge);
  const active=studio.back||studio.top||studio.left||studio.right||studio.bottom||studio.calendarMode||studio.depth;
  const inner=active||options.ratio?surface(1,1):canvas;
  renderStyled(inner,{...item,originalItem:item.originalItem||item,img},edge);
  const w=inner.width,h=inner.height,u=Math.min(w,h)/100;
  const x=Math.round(studio.left*u),y=Math.round(studio.top*u);
  const width=w+x+Math.round(studio.right*u);
  const calendarH=studio.calendarMode&&!options.hidden?Math.ceil(width*(studio.calendarMode==='year'?.86:.64)):0;
  const height=h+y+Math.round(studio.bottom*u)+calendarH;
  if(!edge&&width*height>80000000)throw Error('画布过大');
  if(inner!==canvas){
    let W=width,H=height;
    if(options.ratio){
      const [a,b]=options.ratio.split(':').map(Number);
      const full=Math.ceil(Math.max(width/a,height/b));
      const blocks=edge?Math.max(1,Math.min(full,Math.floor(Math.max(width,height)/Math.max(a,b)))):full;
      if(!edge&&(a*b*blocks*blocks>80000000||Math.max(a,b)*blocks>30000))throw Error('画布过大');
      W=blocks*a;H=blocks*b;
    }
    canvas.width=W;canvas.height=H;
    const c=canvas.getContext('2d');
    paintBackground(c,W,H);
    const k=Math.min(1,W/width,H/height),dx=(W-width*k)/2,dy=(H-height*k)/2;
    c.save();c.translate(dx,dy);c.scale(k,k);
    c.save();c.shadowBlur=studio.depth*u;c.shadowOffsetY=studio.depth*u*.35;c.shadowColor='#0009';
    c.drawImage(inner,x,y);c.restore();
    if(calendarH)calendar(c,item,height-calendarH,width,calendarH);
    c.restore();
    if(inner.photo)canvas.photo={x:dx+(x+inner.photo.x)*k,y:dy+(y+inner.photo.y)*k,w:inner.photo.w*k,h:inner.photo.h*k};
    inner.width=0;
  }
  if(kit.display!=='无水印')drawLayers(canvas.getContext('2d'),item,canvas.width,canvas.height);
}
function reset406(input,value,label){
 const b=document.createElement('button');
 b.className='undo406';b.type='button';b.setAttribute('aria-label','复位'+label);
 b.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v6h6M3.6 10a8.5 8.5 0 1 1 .9 7"/></svg>';
 b.onclick=e=>{
  e.preventDefault();e.stopPropagation();
  input.value=value;input.dataset.reset406='1';
  try{input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}))}finally{delete input.dataset.reset406}
 };
 const p=input.parentElement;
 if(p.classList.contains('adjust'))p.append(b);
 else if(p.classList.contains('range-item'))p.querySelector('.range-head').append(b);
 else{const wrap=document.createElement('div');wrap.className='wrap406';input.before(wrap);wrap.append(input,b)}
}

function slider(parent,label,value,min,max,apply,step=1,original=value){
  const row=document.createElement('label');
  row.className='adjust';
  const input=document.createElement('input'),output=document.createElement('output');
  Object.assign(input,{type:'range',min,max,step,value});
  output.textContent=value;
  input.oninput=()=>{output.textContent=input.value;apply(+input.value);updatePreview()};
  row.append(label,input,output);parent.append(row);reset406(input,original,label);
  return input;
}
function cropControls(){
  const box=$('cropSliders'),e=currentCrop();
  box.replaceChildren();$('cropRatio').value=e.ratio;
  for(const [key,label] of Object.entries({tilt:'调直 °',wide:'宽度 %',tall:'高度 %',cx:'水平位置',cy:'垂直位置'})){
    const tilt=key==='tilt';
    slider(box,label,e[key],tilt?-45:['wide','tall'].includes(key)?5:0,tilt?45:100,v=>e[key]=v,tilt?.1:1,blankCrop()[key]);
  }
  for(const key of ['flipX','flipY'])$(key).classList.toggle('lit',e[key==='flipX'?'horizontal':'vertical']===-1);
}
function matControls(){
  const box=$('margins'),ranges={};box.replaceChildren();
  for(const [key,label] of Object.entries({top:'上边 %',bottom:'下边 %',left:'左边 %',right:'右边 %',depth:'装裱阴影',space:'对页间距'})){
    ranges[key]=slider(box,label,studio[key],0,key==='depth'?15:50,v=>{
      studio[key]=v;
      if(!ranges[key].dataset.reset406&&$('linked').checked&&['top','bottom','left','right'].includes(key)){
        for(const side of ['top','bottom','left','right']){
          studio[side]=v;ranges[side].value=v;ranges[side].nextSibling.textContent=v;
        }
      }
    },1,blankMat()[key]);
  }
  for(const key of ['spread','back','backColor','calendarMode','monthPick','week','dateInk'])$(key).value=studio[key];
  $('dateFollow').checked=studio.dateFollow;
  $('linked').checked=new Set([studio.top,studio.left,studio.bottom,studio.right]).size===1;
}
function layersUI(selected=studio.layers.length-1){
  const panel=$('layerPanel');panel.replaceChildren();
  const layer=studio.layers[selected];
  if(!layer)return;
  const row=document.createElement('div'),menu=document.createElement('select');
  row.className='tools';
  studio.layers.forEach((l,i)=>menu.add(new Option((i+1)+' · '+({text:'文字',image:'图片',exif:'EXIF',line:'线条'})[l.kind],i)));
  menu.value=selected;menu.onchange=()=>layersUI(+menu.value);row.append(menu);panel.append(row);
  function button(label,fn){
    const b=document.createElement('button');b.textContent=label;b.onclick=()=>{fn();updatePreview()};row.append(b);
  }
  function move(d){
    const to=selected+d;
    if(to<0||to>=studio.layers.length)return;
    studio.layers.splice(selected,1);studio.layers.splice(to,0,layer);layersUI(to);
  }
  button('前移',()=>move(1));button('后移',()=>move(-1));
  button(layer.visible?'隐藏':'显示',()=>{layer.visible=!layer.visible;layersUI(selected)});
  button('删除',()=>{studio.layers.splice(selected,1);layersUI()});
  if(['text','exif'].includes(layer.kind)){
    const field=document.createElement('textarea');
    field.value=layer.text;field.oninput=()=>{layer.text=field.value;updatePreview()};panel.append(field);
    if(layer.kind==='exif'){
      const tags=document.createElement('div');tags.className='tokens';
      for(const [key,name] of Object.entries({camera:'相机',lens:'镜头',params:'参数',date:'日期',focal:'焦距',iso:'ISO',shutter:'快门',aperture:'光圈',signature:'署名'})){
        const b=document.createElement('button');b.textContent=name;
        b.onclick=()=>{field.setRangeText('{'+key+'}',field.selectionStart,field.selectionEnd,'end');field.oninput()};tags.append(b);
      }
      panel.append(tags);
    }
    const fonts=document.createElement('select');
    for(const [k,name] of Object.entries({'sans-serif':'黑体',serif:'衬线',monospace:'等宽',cursive:'手写'}))fonts.add(new Option(name,k));
    fonts.value=layer.font;fonts.onchange=()=>{layer.font=fonts.value;updatePreview()};panel.append(fonts);
    const bold=document.createElement('button');bold.textContent='加粗';bold.onclick=()=>{layer.bold=!layer.bold;updatePreview()};panel.append(bold);
  }
  if(layer.kind!=='image'){
    const color=document.createElement('input');color.type='color';color.value=layer.color;
    color.oninput=()=>{layer.color=color.value;updatePreview()};panel.append(color);
  }
  for(const [k,label] of Object.entries({x:'横坐标',y:'纵坐标',size:'尺寸',rotate:'旋转 °',alpha:'透明度'})){
    slider(panel,label,layer[k],k==='rotate'?-180:k==='size'?1:0,k==='rotate'?180:100,v=>layer[k]=v,k==='size'?.1:1,({x:50,y:85,size:layer.kind==='image'?20:layer.kind==='line'?60:4,alpha:100,rotate:0})[k]);
  }
  if(layer.kind==='line')slider(panel,'粗细',layer.weight,1,25,v=>layer.weight=v,1,2);
}
function addLayer(kind,src=''){
  studio.layers.push({kind,src,text:kind==='exif'?'{camera}   {params}':state.signature||'摄影署名',color:'#ffffff',
    x:50,y:85,size:kind==='image'?20:kind==='line'?60:4,alpha:100,weight:2,rotate:0,font:'sans-serif',visible:true});
  layersUI();updatePreview();
}
async function loadBitmap(src){
  if(!src||bitmaps.has(src))return;
  const img=new Image();img.src=src;await img.decode();bitmaps.set(src,img);
}
async function restoreStudio(saved){
  if(!saved)return;
  const next=JSON.parse(JSON.stringify(saved));
  await Promise.all([next.texture,...next.layers.map(l=>l.src)].map(loadBitmap));
  studio=next;matControls();layersUI();
}
function includeRatio(ratio){
  if(ratio&&![...$('ratio').options].some(o=>o.value===ratio))$('ratio').add(new Option(ratio,ratio));
}
function setupStudio(){
  for(const option of [...$('ratio').options].slice(1))$('cropRatio').add(new Option(option.text,option.value));
  $('cropRatio').onchange=()=>{currentCrop().ratio=$('cropRatio').value;updatePreview()};
  for(const key of ['turnLeft','turnRight','flipX','flipY','resetCrop'])$(key).onclick=()=>{
    const edit=currentCrop();
    if(key==='resetCrop')edits.delete(state.current.img);
    else if(key.startsWith('turn'))edit.angle=(edit.angle+(key==='turnLeft'?270:90))%360;
    else edit[key==='flipX'?'horizontal':'vertical']*=-1;
    cropControls();updatePreview();
  };
  $('frameQuick').onchange=e=>{
    if(!e.target.value)return;
    selectFrame4(e.target.value);e.target.value='';renderStyleGrid();updateBrandPanelVisibility();updatePreview();
  };
  $('setRatio').onclick=()=>{
    if(!['customW','customH'].every(k=>$(k).value&&$(k).checkValidity()))return showToast('比例请输入 1 至 100 的整数');
    const ratio=+$('customW').value+':'+ +$('customH').value;
    includeRatio(ratio);$('ratio').value=ratio;readOptions();updatePreview();
  };
  for(const key of ['spread','back','backColor','calendarMode','monthPick','week','dateInk','dateFollow'])$(key).oninput=()=>{
    studio[key]=key==='dateFollow'?$(key).checked:$(key).value;
    if(key==='backColor')studio.back=$('back').value='flat';
    if(key==='back'&&studio.back==='photo'&&!studio.texture)$('backFile').click();
    if(['back','backColor','depth'].includes(key)&&!(studio.left+studio.right+studio.top+studio.bottom)){
      Object.assign(studio,{top:9,bottom:9,left:9,right:9});matControls();
    }
    if(key==='calendarMode'&&studio.calendarMode){$('hideText').checked=false;readOptions()}
    updatePreview();
  };
  $('clearMat').onclick=()=>{Object.assign(studio,blankMat());matControls();updatePreview()};
  $('pickBack').onclick=()=>$('backFile').click();
  $('newLayer').onclick=()=>$('layerKind').value==='image'?$('layerFile').click():addLayer($('layerKind').value);
  for(const key of ['backFile','layerFile'])$(key).onchange=async e=>{
    const file=e.target.files[0];e.target.value='';if(!file)return;
    try{
      const bitmap=await createImageBitmap(file);
      const scale=Math.min(1,(key==='backFile'?2560:1200)/Math.max(bitmap.width,bitmap.height));
      const temp=surface(bitmap.width*scale,bitmap.height*scale);
      temp.getContext('2d').drawImage(bitmap,0,0,temp.width,temp.height);bitmap.close();
      const src=temp.toDataURL(key==='backFile'?'image/jpeg':'image/png',.93);
      await loadBitmap(src);
      if(key==='layerFile')addLayer('image',src);
      else{studio.texture=src;$('back').value='photo';$('back').oninput()}
    }catch{showToast('图片读取失败')}
  };
  matControls();
  const list=$('queueList');
  let drag=null;
  list.addEventListener('pointerdown',e=>{
    const node=e.target.closest('.q-item');
    if(!node||e.target.closest('.q-del'))return;
    drag={node,x:e.clientX,index:+node.dataset.idx};
    node.setPointerCapture(e.pointerId);
  });
  list.addEventListener('pointermove',e=>{
    if(!drag)return;
    if(Math.abs(e.clientX-drag.x)<6&&!drag.active)return;
    drag.active=true;drag.node.style.opacity='.45';
    const bounds=list.getBoundingClientRect();
    if(e.clientX>bounds.right-24)list.scrollLeft+=12;
    if(e.clientX<bounds.left+24)list.scrollLeft-=12;
    const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.q-item');
    if(target)drag.to=+target.dataset.idx;
    for(const child of list.children)child.classList.toggle('target',+child.dataset.idx===drag.to);
  });
  function finish(e){
    if(!drag)return;
    const {active,index,to}=drag;drag=null;
    if(!active)return;
    if(e.type==='pointerup'&&to!==undefined&&to!==index)queue.splice(to,0,queue.splice(index,1)[0]);
    selectQueueItem(queue.indexOf(state.current));
  }
  list.onpointerup=finish;list.onpointercancel=finish;

}

function renderStyled(canvas,item,edge){
  if(!item.img)return;
  const count=studio.spread||state.style==='vision0'?0:Number(options.layout)||({analog3:2,movie2:2,movie3:3,korea1:4}[state.style]);
  const input=count?{...item,img:collage(item,count,edge)}:item;
  const bg=options.paint==='auto'?'rgb('+dominant(item.img).join(',')+')':options.paint?options.ink:null;
  const out=canvas;
  const ctx=out.getContext('2d');
  const original=ctx.fillRect,letters=ctx.fillText,stroke=ctx.strokeText;
  if(options.hidden)ctx.fillText=ctx.strokeText=()=>{};
  if(bg&&!options.hidden){
    const rgb=options.paint==='auto'?dominant(item.img):options.ink.match(/[a-f0-9]{2}/gi).map(x=>parseInt(x,16));
    const light=rgb[0]*.299+rgb[1]*.587+rgb[2]*.114>146;
    ctx.fillText=function(...args){
      this.save();this.fillStyle=light?'#171719':'#ffffff';
      this.shadowColor=light?'#ffffffaa':'#0009';this.shadowBlur=2;
      letters.apply(this,args);this.restore();
    };
  }
  if(bg)ctx.fillRect=function(x,y,w,h){
    if(x===0&&y===0&&w===out.width&&h===out.height){
      this.save();this.fillStyle=bg;original.call(this,x,y,w,h);this.restore();
    }else original.call(this,x,y,w,h);
  };
  try{drawKit4(out,{...input,img:applyFormat(input.img,edge)},edge)}
  finally{ctx.fillText=letters;ctx.strokeText=stroke;ctx.fillRect=original}
  if(count)input.img.width=0;
}
function readStorage(key){
  try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}
}
function persist(key,value){
  try{localStorage.setItem(key,JSON.stringify(value));return true}
  catch{showToast('无法写入本机存储');return false}
}
const favorites=new Set(readStorage('favorites').map(id=>stockLinks[id]||(gateMap.has(id)?(gateMap.get(id).small?'negative':'film_120'):id))),presets=new Map(readStorage('presets'));
let onlyStars=false,thumbTimer;
function refreshSelection(){
  const style=getModeStyle()==='smart'?smart:STYLES.find(s=>s.id===getModeStyle())||smart;
  $('formatBtn').textContent=gateMap.get(state.format)?.name.split(' ')[0]||'画幅';
  $('labBtn').hidden=false;
  const body=analogOnly(style.make,cfg().model);
  $('labBtn').classList.toggle('forFilm',!!style.title||body);
  $('labBtn').textContent=kit.batch==='逐张 EXIF'?'逐张 EXIF':kit.body?.model||stock4()?.model||'选胶卷';
  $('selected').textContent=prefs.simple?( $('searchFrame').value.trim()?'搜索结果':state.cat==='all'?'热门推荐':paths[state.cat]||'边框' ):style.make&&!style.title&&cfg().model?cfg().model:style.name;
  $('star').textContent=favorites.has(style.id)?'★':'☆';
  $('star').classList.toggle('lit',favorites.has(style.id));
  $('previewCanvas').style.touchAction=style.id==='vision0'&&$('brush').value?'none':'auto';
}
let thumbSource;
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting)paintThumb(entry.target);
},{root:$('styleGrid'),rootMargin:'70px'});
function paintThumb(canvas){
  if(!thumbSource||!canvas.isConnected)return;
  const prev=getModeStyle();
  try{
    cfg().style=canvas.dataset.thumb;
    renderToCanvas(canvas,{...state.current,originalItem:state.current,img:thumbSource},180);
  }finally{cfg().style=prev}
}
function scheduleThumbs(){
  refreshSelection();
  clearTimeout(thumbTimer);
  thumbTimer=setTimeout(()=>{
    const img=state.current.img;
    if(!img)return;
    const k=Math.min(1,180/Math.max(img.width,img.height));
    thumbSource=surface(img.width*k,img.height*k);
    thumbSource.getContext('2d').drawImage(img,0,0,thumbSource.width,thumbSource.height);
    if(edits.has(img))edits.set(thumbSource,edits.get(img));
    const rect=$('styleGrid').getBoundingClientRect();
    if(!rect.height)return;
    document.querySelectorAll('[data-thumb]').forEach(canvas=>{
      const r=canvas.getBoundingClientRect();
      if(r.bottom>=rect.top-70&&r.top<=rect.bottom+70)paintThumb(canvas);
    });
  },130);
}
function inGroup(s,key){
 if(stockLinks[s.id])return false;
 if(key==='recent')return recent4.includes(s.id);
 if(key.startsWith('f:'))return family4(s)===key.slice(2)&&(!s.make||s.title);
 if(s.make&&!s.title&&key==='all'&&!$('searchFrame').value.trim()&&!onlyStars)return false;
 return key==='full'||key==='all'||subcat(s)===key||(key==='hot'&&hot.includes(s.id))
}
function renderStyleGrid(){
  const query=$('searchFrame').value.trim().toLowerCase();
  const list=STYLES.filter(s=>inGroup(s,state.cat)&&(!onlyStars||favorites.has(s.id))&&(!query||hits(s,query)));
  if($('hits4'))matches4(query);
 if(state.cat==='recent')list.sort((a,b)=>recent4.indexOf(a.id)-recent4.indexOf(b.id));
 if(!query&&!onlyStars&&state.cat==='all')list.sort((a,b)=>Number(!!a.title)-Number(!!b.title));
 if(query)list.sort((a,b)=>Number(labMap.has(b.id))-Number(labMap.has(a.id))||Number(!!b.combo||b.cat==='brand')-Number(!!a.combo||a.cat==='brand'));
  
  if(state.cat==='all'&&!query)list.sort((a,b)=>Number(b.id==='brand_bar')-Number(a.id==='brand_bar'));
  if(prefs.simple&&!query&&!onlyStars&&state.cat==='all'){
   const picks=[...new Set([smart.id,'brand_bar','minimal0',...hot.filter(k=>!['booth','analog4'].includes(k))])];
   list.splice(0,list.length,...picks.map(id=>id==='smart'?smart:STYLES.find(s=>s.id===id)).filter(Boolean))
  }
  $('category').textContent=(paths[state.cat]||'分类')+' ▾';
  if(state.cat.startsWith('roll:')&&!query){
   const j=list.findIndex(s=>s.id===getModeStyle());if(j>0)list.unshift(list.splice(j,1)[0])
  }
  if(state.cat==='hot')list.sort((a,b)=>hot.indexOf(a.id)-hot.indexOf(b.id));
  $('hotTab')?.setAttribute('aria-pressed',String(state.cat==='hot'));
  $('styleGrid').scrollTop=0;
  observer.disconnect();
  $('matches').textContent=list.length+' 款';
  $('styleGrid').replaceChildren();
  for(const style of list){
    const button=document.createElement('button');
    button.className='style-card'+(style.id===getModeStyle()?' active':'');
    button.dataset.style=style.id;
    const thumb=surface(1,1);thumb.dataset.thumb=style.id;
    const name=document.createElement('div');name.className='style-name';
    name.textContent=(favorites.has(style.id)?'★ ':'')+(state.cat.startsWith('roll:')?style.model:style.name);
    button.append(thumb,name);$('styleGrid').append(button);observer.observe(thumb);
  }
  if(!list.length&&$('hits4')&&!$('hits4').hidden)$('styleGrid').textContent='选择上方器材，即可搭配当前边框';else if(!list.length)$('styleGrid').textContent=onlyStars?'未找到收藏，试试关闭收藏筛选':'未找到，试试全部分类';
  refreshSelection();
}
function readOptions(){
  for(const key of fields)options[key]=$(key).value;
  options.hidden=$('hideText').checked;
}
function syncPalette(){
  if(!state.current.img)return;
  $('swatches').replaceChildren();
  for(const color of sampleColors(state.current.img)){
    const button=document.createElement('button');
    button.style.background=color;button.title=color;
    button.onclick=()=>{
      $('ink').value='#'+color.match(/\d+/g).map(v=>(+v).toString(16).padStart(2,'0')).join('');
      $('paint').value='custom';readOptions();updatePreview();
    };
    $('swatches').append(button);
  }
}
function listPresets(){
  $('presets').replaceChildren();
  for(const key of presets.keys())$('presets').add(new Option(key,key));
  if(!presets.size)$('presets').add(new Option('暂无预设',''));
}
function setupTools(){
  $('category').onclick=()=>browse();
  $('brandsJump').onclick=()=>browse('makers');
  for(const ratio of ['1:1','3:4','4:3','4:5','5:4','2:3','3:2','9:16','16:9','21:9','65:24']){
    $('ratio').add(new Option(ratio,ratio));
  }
  readOptions();listPresets();
  $('searchFrame').oninput=()=>{
 const q=$('searchFrame').value.trim();
 if(q&&onlyStars){onlyStars=false;$('favOnly').classList.remove('lit')}
 if(q)state.cat='all';
 renderStyleGrid()
};

  $('favOnly').onclick=()=>{
    onlyStars=!onlyStars;$('favOnly').classList.toggle('lit',onlyStars);
    if(onlyStars){state.cat=$('category').value='all';$('searchFrame').value=''}
    renderStyleGrid();
  };
  $('star').onclick=()=>{
    if(favorites.has(state.style))favorites.delete(state.style);else favorites.add(state.style);
    persist('favorites',[...favorites]);renderStyleGrid();
  };
  for(const key of [...fields,'hideText'])$(key).oninput=()=>{
    if(key==='ink')$('paint').value='custom';
    readOptions();updatePreview();
  };
  $('savePreset').onclick=()=>{
    const name=$('presetName').value.trim();
    if(!name)return showToast('请填写预设名');
    if(presets.has(name))return showToast('名称已存在，请使用新名称');
    const {current,cat,...settings}=state;
    presets.set(name,{equipment:JSON.parse(JSON.stringify(kit)),settings,values:{...options},studio:JSON.parse(JSON.stringify(studio))});
    if(persist('presets',[...presets]))showToast('已保存');else presets.delete(name);
    listPresets();$('presets').value=name;
  };
  $('removePreset').onclick=()=>{
    presets.delete($('presets').value);persist('presets',[...presets]);listPresets();
  };
  $('applyPreset').onclick=async()=>{
    const preset=presets.get($('presets').value);
    if(!preset)return;
    try{await restoreStudio(preset.studio||{...blankMat(),layers:[],calendarMode:'',week:'1',dateInk:'#c24333',monthPick:new Date().toISOString().slice(0,7)})}catch{return showToast('预设图片读取失败')}
    includeRatio(preset.values.ratio);
    Object.assign(state,common(),preset.settings);
    if(gateMap.has(state.style)){state.format=state.style;state.style=gateMap.get(state.style).small?'negative':'film_120'}
    state.style=stockLinks[state.style]||state.style;
    if(preset.equipment)Object.assign(kit,emptyKit,preset.equipment);
    else{
      const st=labMap.get(state.style),m=st?.title?state.filmMake:st?.make,n=st?.title?state.filmModel:state.model;
      const body=bodies4.find(b=>b.make===m&&b.model===n);
      const stock=st?.title?st:labMap.get(state.roll);
      Object.assign(kit,emptyKit,{body:body||null,roll:stock?.id||'',stockPaper:!!state.paper,leak:!!state.leak});
      if(!fits4(body,stock))kit.body=null
    }
    persist4();
    for(const k of fields)$(k).value=preset.values[k];
    $('hideText').checked=preset.values.hidden;
    for(const key of ['showBadge','autoBadge','showDate','showLens'])$(key).checked=state[key];
    for(const [k,v] of Object.entries({Pad:'pad',Font:'fontScale',Blur:'blur',Radius:'radius',Shadow:'shadow'})){
      $('r'+k).value=state[v];$('val'+k).textContent=state[v]+(['Pad','Font'].includes(k)?'%':k==='Blur'?'px':'');
    }
    for(const [group,key] of Object.entries({barThemeGroup:'barTheme',barRightGroup:'barRight',resGroup:'exportRes'})){
      $(group).querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.val===state[key]));
    }
    readOptions();syncInputsFromCurrent();renderStyleGrid();updatePreview();
  };
  $('pop').onclick=()=>{
    state.style='vision0';$('layout').value='';readOptions();renderStyleGrid();updateBrandPanelVisibility();updatePreview();
  };
  $('brush').onchange=refreshSelection;
  $('resetMask').onclick=()=>{strokes.delete(state.current.img);masks.delete(state.current.img);updatePreview()};
  const preview=$('previewCanvas');
  function mark(e){
    if(state.style!=='vision0'||!$('brush').value)return;
    const bounds=preview.getBoundingClientRect(),box=preview.photo;
    const x=((e.clientX-bounds.left)*preview.width/bounds.width-box.x)/box.w;
    const y=((e.clientY-bounds.top)*preview.height/bounds.height-box.y)/box.h;
    const img=state.current.img;
    if(!strokes.has(img))strokes.set(img,[]);
    strokes.get(img).push([x,y,$('brush').value==='keep']);
    masks.delete(img);updatePreview();
  }
  preview.onpointerdown=e=>{
    if(state.style==='vision0'&&$('brush').value){preview.setPointerCapture(e.pointerId);mark(e)}
  };
  preview.onpointermove=e=>{if(preview.hasPointerCapture(e.pointerId))mark(e)};
}
function init() {
  setupTools();setupStudio();setupBoard();
  if ($('inBrand')) {
    $('inBrand').innerHTML = BRANDS.map(b => `<option value="${b.id}">${b.label}</option>`).join('');
  }
  if ($('badgeSelect')) {
    for(const v of uniqueMarks.values())$('badgeSelect').add(new Option(v.label,v.id));
    setupPicker();
  }
  renderStyleGrid();

  if ($('styleGrid')) {
    $('styleGrid').addEventListener('click', e => {
      const card = e.target.closest('.style-card');
      if (!card) return;
      if(!selectFrame4(card.dataset.style))return;
      cfg().style = card.dataset.style;
      const chosen=labMap.get(cfg().style);
      if(chosen&&!chosen.title){
       const model=modelHit(chosen.make,$('searchFrame').value.trim());
       if(model){cfg().model=model;if(analogOnly(chosen.make,model))useFilm(chosen.make,model,cfg())}
      }
      $('searchFrame').blur();
      document.querySelectorAll('.style-card').forEach(c => c.classList.toggle('active', c === card));
      updateBrandPanelVisibility();
      updatePreview();
    });
  }

  if ($('variantChips')) {
    $('variantChips').addEventListener('click', e => {
      const chip = e.target.closest('.v-chip');
      if (!chip) return;
      state.current.badgeVariant = chip.dataset.vid;
      document.querySelectorAll('.v-chip').forEach(c => c.classList.toggle('active', c === chip));
      updatePreview();
    });
  }

  const bindSeg = (groupId, key) => {
    const el = $(groupId);
    if (!el) return;
    el.addEventListener('click', e => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state[key] = btn.dataset.val;
      el.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      updatePreview();
    });
  };
  bindSeg('barThemeGroup', 'barTheme');
  bindSeg('barRightGroup', 'barRight');
  bindSeg('resGroup', 'exportRes');

  if ($('showBadge')) {
    $('showBadge').addEventListener('change', e => {
      state.showBadge = e.target.checked;
      updateBrandPanelVisibility();
      updatePreview();
    });
  }
  if ($('autoBadge')) {
    $('autoBadge').addEventListener('change', e => {
      state.autoBadge = e.target.checked;
      updateBrandPanelVisibility();
      updatePreview();
    });
  }
  if ($('badgeSelect')) {
    $('badgeSelect').addEventListener('change', e => {
      const id=current401().make;
      if(!BRAND_MAP[id]?.variants.some(v=>v.id===e.target.value)){sync401();return}
      state.manualBadge=e.target.value;state.autoBadge=false;state.showBadge=true;kit.badge='原厂风格';
      if(['仅机型','仅胶卷','无水印'].includes(kit.display))kit.display='自动';
      options.hidden=$('hideText').checked=false;
      kit.badges={...kit.badges,[id]:state.manualBadge};persist4();
      updatePreview();
    });
  }

  const bindCur = (id, key) => {
    const el = $(id);
    if (el) el.addEventListener('input', e => { state.current[key] = e.target.value;
    if(exposure408.includes(key)){const it=state.current;it.edits408=it.edits408||{};it.edits408[key]=true}
    updatePreview(); });
  };
  $('inBrand').onchange=()=>{sync401();open4('相机')};
  bindCur('inFocal', 'focal');
  bindCur('inAperture', 'aperture');
  bindCur('inShutter', 'shutter');
  bindCur('inIso', 'iso');
  $('inLens').oninput=e=>{if(kit.batch!=='逐张 EXIF'&&(kit.body||kit.roll||kit.lensMode==='manual')){kit.lensMode='manual';kit.lens=e.target.value;persist4()}else{state.current.lens=e.target.value;updatePreview()}};
  bindCur('inDate', 'date');

  if ($('inSignature')) $('inSignature').addEventListener('input', e => { state.signature = e.target.value; updatePreview(); });
  if ($('showLens')) $('showLens').addEventListener('change', e => { state.showLens = e.target.checked; updatePreview(); });
  if ($('showDate')) $('showDate').addEventListener('change', e => { state.showDate = e.target.checked; updatePreview(); });

  const bindRange = (id, valId, key, unit) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('input', e => {
      state[key] = Number(e.target.value);
      if ($(valId)) $(valId).textContent = `${state[key]}${unit}`;
      updatePreview();
    });
  };
  bindRange('rPad', 'valPad', 'pad', '%');
  bindRange('rFont', 'valFont', 'fontScale', '%');
  bindRange('rRadius', 'valRadius', 'radius', '');
  bindRange('rBlur', 'valBlur', 'blur', 'px');
  bindRange('rShadow', 'valShadow', 'shadow', '%');

  if ($('singleInput')) {
    $('singleInput').addEventListener('change', e => {
      if(board.active){
        $('joinFiles').onchange(e);
        return;
      }
      if (e.target.files.length > 1) handleBatchImport(e.target.files);
      else if(e.target.files[0]) handleSingleImport(e.target.files[0]);
      e.target.value = '';
    });
  }
  if ($('batchInput')) {
    $('batchInput').addEventListener('change', e => {
      if (e.target.files && e.target.files.length) handleBatchImport(e.target.files);
      e.target.value = '';
    });
  }
  if ($('btnDemo')) {
    $('btnDemo').addEventListener('click', () => {
      activeIdx = -1;
      renderQueueUI();
      loadDemo();
      showToast('已切换回示例图');
    });
  }
  if ($('btnClearQueue')) {
    $('btnClearQueue').addEventListener('click', () => {
      queue.forEach(it => it.thumbUrl && URL.revokeObjectURL(it.thumbUrl));
      queue = []; activeIdx = -1; renderQueueUI(); loadDemo();
      showToast('已清空导入队列');
    });
  }
  if ($('queueList')) {
    $('queueList').addEventListener('click', e => {
      const delBtn = e.target.closest('.q-del');
      if (delBtn) { e.stopPropagation(); removeQueueItem(Number(delBtn.dataset.del)); return; }
      const item = e.target.closest('.q-item');
      if (item) selectQueueItem(Number(item.dataset.idx));
    });
  }

  loadDemo();
}

// Keep a single copy of each control so the same handlers and presets work in every panel.
const board={items:[],index:0,mode:'auto',active:false,initialized:false};
function boardPanel(){
  const el=document.createElement('div');
  el.innerHTML=`
    <div class="boardHead"><strong id="joinCount">拼图</strong>
    <button id="useQueue">载入当前照片</button><button id="addPics">＋ 选图</button></div>
    <input type="file" id="joinFiles" multiple accept="image/*" hidden>
    <div id="stripPics"></div>
    <div class="tools" id="picActions"><button id="moveLeft">← 前移</button><button id="moveRight">后移 →</button><button id="swapPic">替换</button><button id="dropPic">移除</button></div>
    <input type="file" id="replaceFile" accept="image/*" hidden>
    <div id="patterns"></div>
    <div class="tools"><select id="boardFit"><option value="natural">原比例 · 完整显示</option><option value="cover">等格 · 铺满裁切</option><option value="contain">等格 · 完整显示</option></select><input type="color" id="joinColor" value="#ffffff" aria-label="底色"></div>
    <div id="joinRanges"></div>
    <div class="tools"><select id="joinQuality"><option value="3840">4K 上限</option><option value="7680">8K 上限</option></select><button id="joinJpg">保存 JPG</button><button id="joinPng">保存 PNG</button></div>`;
  return el;
}
function loadBoard(){
  const originals=queue.length?queue:state.current.thumbUrl?[state.current]:[];
  board.items.forEach(entry=>{if(entry.url)URL.revokeObjectURL(entry.url)});
  board.items=originals.map(item=>({img:item.img}));
  board.index=0;
  board.initialized=true;
  refreshBoard();
}
function refreshBoard(){
  const count=board.items.length;
  board.index=Math.max(0,Math.min(count-1,board.index));
  $('joinCount').textContent='拼图 · '+count+' 张';
  $('stripPics').replaceChildren();
  board.items.forEach(({img},i)=>{
    const b=document.createElement('button');
    const entry=board.items[i];
    if(!entry.thumb){
      const c=document.createElement('canvas');c.width=c.height=120;
      const side=Math.min(img.naturalWidth||img.width,img.naturalHeight||img.height);
      c.getContext('2d').drawImage(img,((img.naturalWidth||img.width)-side)/2,((img.naturalHeight||img.height)-side)/2,side,side,0,0,120,120);
      entry.thumb=new Image();entry.thumb.src=c.toDataURL('image/jpeg',.87);
    }
    const thumb=entry.thumb;
    b.append(thumb,String(i+1));b.classList.toggle('chosen',i===board.index);
    b.onclick=()=>{board.index=i;refreshBoard()};
    $('stripPics').append(b);
  });
  $('stripPics').children[board.index]?.scrollIntoView({block:'nearest',inline:'nearest'});
  $('picActions').hidden=!count;
  $('moveLeft').disabled=board.index===0;
  $('moveRight').disabled=board.index===count-1;
  $('joinJpg').disabled=$('joinPng').disabled=count<2;
  if(board.active)drawBoard($('previewCanvas'),1200);
}
function drawBoard(out,limit){
  const photos=board.items.map(entry=>edited(entry.img,limit));
  const n=photos.length;
  if(!n){
    out.width=760;out.height=440;
    const c=out.getContext('2d');
    c.fillStyle='#1b1c20';c.fillRect(0,0,760,440);
    c.fillStyle='#ddd';c.font='30px sans-serif';c.textAlign='center';
    c.fillText('选择两张或更多照片开始拼图',380,230);
    return;
  }
  const columns=board.mode==='auto'?Math.ceil(Math.sqrt(n)):board.mode==='row'?n:Number(board.mode);
  const natural=$('boardFit').value==='natural';
  const gap=+$('joinGap').value/100,margin=+$('joinMargin').value/100;
  const rows=[];
  const width=Math.min(n,columns)+(Math.min(n,columns)-1)*gap;
  let height=margin;
  for(let i=0;i<n;i+=columns){
    const slice=photos.slice(i,i+columns);
    const ratios=slice.map(img=>natural?img.width/img.height:1);
    const rowH=natural?(width-(slice.length-1)*gap)/ratios.reduce((a,b)=>a+b):1;
    const left=natural?margin:margin+(width-slice.length-(slice.length-1)*gap)/2;
    rows.push({slice,ratios,rowH,left,top:height});
    height+=rowH+gap;
  }
  height+=margin-gap;
  const longest=Math.max(width+2*margin,height);
  const scale=Math.min(limit/longest,Math.sqrt(24000000/((width+2*margin)*height)));
  out.width=Math.max(1,Math.round((width+2*margin)*scale));
  out.height=Math.max(1,Math.round(height*scale));
  const c=out.getContext('2d');
  c.fillStyle=$('joinColor').value;c.fillRect(0,0,out.width,out.height);
  for(const row of rows){
    let cursor=row.left;
    row.slice.forEach((img,j)=>{
      const cellW=row.ratios[j]*row.rowH;
      const x=Math.round(cursor*scale),y=Math.round(row.top*scale);
      const w=Math.round((cursor+cellW)*scale)-x,h=Math.round((row.top+row.rowH)*scale)-y;
      c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
      if(natural)c.drawImage(img,x,y,w,h);
      else{
        const fit=$('boardFit').value==='cover'?Math.max:Math.min;
        const k=fit(w/img.width,h/img.height);
        c.drawImage(img,x+(w-img.width*k)/2,y+(h-img.height*k)/2,img.width*k,img.height*k);
      }
      c.restore();cursor+=cellW+gap;
    });
  }
}
function setupBoard(){
  for(const [mode,title,cols,rows] of [['auto','自动',2,1],['row','横拼',3,1],['1','竖拼',1,3],['2','双列',2,2],['3','三列',3,2]]){
    const b=document.createElement('button'),icon=document.createElement('span');
    icon.style.gridTemplateColumns='repeat('+cols+',1fr)';
    for(let i=0;i<cols*rows;i++)icon.append(document.createElement('i'));
    if(mode==='auto')icon.style.gridTemplateColumns='2fr 1fr';
    b.append(icon,title);b.classList.toggle('chosen',mode===board.mode);
    b.onclick=()=>{
      board.mode=mode;
      for(const other of $('patterns').children)other.classList.toggle('chosen',other===b);
      drawBoard($('previewCanvas'),1200);
    };
    $('patterns').append(b);
  }
  for(const [id,label,start] of [['joinGap','间距 %',2],['joinMargin','外边 %',0]]){
    const input=slider($('joinRanges'),label,start,0,15,()=>{});
    input.id=id;
  }
  for(const key of ['joinColor','boardFit'])$(key).oninput=()=>drawBoard($('previewCanvas'),1200);
  $('useQueue').onclick=loadBoard;
  $('addPics').onclick=()=>$('joinFiles').click();
  $('swapPic').onclick=()=>$('replaceFile').click();
  $('dropPic').onclick=()=>{const old=board.items.splice(board.index,1)[0];if(old?.url)URL.revokeObjectURL(old.url);refreshBoard()};
  for(const [id,step] of [['moveLeft',-1],['moveRight',1]])$(id).onclick=()=>{
    const from=board.index;
    board.index+=step;
    board.items.splice(board.index,0,board.items.splice(from,1)[0]);refreshBoard();
  };
  for(const id of ['joinFiles','replaceFile'])$(id).onchange=async e=>{
    const files=Array.from(e.target.files);e.target.value='';
    let failed=0;
    for(const file of files){
      const url=URL.createObjectURL(file);
      try{
        const img=new Image();img.src=url;await img.decode();
        if(id==='replaceFile'){const old=board.items[board.index];if(old?.url)URL.revokeObjectURL(old.url);board.items[board.index]={img,url}}
        else {board.index=board.items.length;board.items.push({img,url})}
      }catch{URL.revokeObjectURL(url);failed++}
    }
    refreshBoard();if(failed)showToast(failed+' 张读取失败');
  };
  for(const ext of ['jpg','png']){
    const button=$(ext==='jpg'?'joinJpg':'joinPng');
    button.onclick=()=>openSave(ext);
  }
}

function organizeEditor(){
  const host=document.querySelector('.controls');
  const info=document.querySelector('.photoInfo');
  const picker=$('styleGrid').parentElement;
  const [crop,mat,layers,calendarPanel]=picker.querySelectorAll('.studio > details');
  const presetsPanel=$('presetName').closest('details');
  const exif=$('exifBadge').closest('.section-head').parentElement;
 const show408=document.createElement('button');show408.id='show408';show408.hidden=true;show408.textContent='当前模式隐藏了参数 · 切换为详细';
 show408.onclick=()=>{kit.display='完整参数';options.hidden=$('hideText').checked=false;persist4()};
 $('inIso').closest('.form-grid').after(show408);
  const fine=$('rPad').parentElement.parentElement;
  fine.querySelector('.section-head').remove();
  const signature=$('inSignature').parentElement;
  const updates=$('deskAbout');
  const output=host.querySelector('.export-box');
  const dock=document.createElement('nav');
  dock.id='dock';
  const pages=new Map();
  let current='frames',previous='frames';
  function show(id){
    if(current!=='exports')previous=current;
    current=id;
    const leaving=board.active&&id!=='join';
    board.active=id==='join';infoQueue();
    for(const [key,page] of pages)page.hidden=key!==id;
    for(const button of dock.children)button.setAttribute('aria-pressed',button.dataset.page===id);
    $('exportToggle').textContent=id==='exports'?'返回':'导出';
    if(id==='exports')pages.get(id).scrollTop=0;
    if(board.active){
      if(board.initialized)refreshBoard();else loadBoard();
      $('exportToggle').textContent='导出拼图';
    }else if(leaving)updatePreview();
    if(id==='frames'){status403();refresh404();scheduleThumbs()}if(id==='equipment')panel4();
  }
  function page(id,label,...elements){
    const panel=document.createElement('div');
    panel.id=id;panel.className='workspacePanel';panel.hidden=id!=='frames';
    panel.append(...elements);pages.set(id,panel);
    if(!label)return;
    const button=document.createElement('button');
    button.dataset.page=id;button.textContent=label;
    button.setAttribute('aria-pressed',id==='frames');
    button.onclick=()=>show(id);dock.append(button);
  }
  function section(title,...nodes){
    const details=document.createElement('details'),summary=document.createElement('summary');
    summary.textContent=title;details.append(summary,...nodes);
    return details;
  }
  const filter=$('category').parentElement;
  filter.append($('favOnly'));
  const selection=document.createElement('div');
  selection.className='current';
  $('star').setAttribute('aria-label','收藏或取消收藏当前边框');
  const trend=document.createElement('button');
  trend.id='hotTab';trend.textContent='热门';
  trend.onclick=()=>{
    state.cat=$('category').value=state.cat==='hot'?'all':'hot';
    onlyStars=false;$('favOnly').classList.remove('lit');$('searchFrame').value='';
    renderStyleGrid();
    if(state.cat==='hot')showToast('参考 CapCut 模板使用量人工精选 · 2026 年 12 月');
  };
  const formatBtn=document.createElement('button'),labBtn=document.createElement('button');
  formatBtn.id='formatBtn';labBtn.id='labBtn';
  selection.append(trend,formatBtn,$('selected'),labBtn,$('matches'),$('star'));
  const hiddenText=$('hideText').parentElement;
  const palette=$('ratio').parentElement;
  const demo=document.createElement('button');
  demo.id='btnDemo';demo.className='btn btn-ghost';demo.textContent='查看示例照片';
  page('frames','边框',$('queueBar'),filter,selection,$('styleGrid'));
  const gearPane=document.createElement('div');gearPane.id='gearPane';gearPane.className='kit4';page('equipment','器材',gearPane);page('join','拼图',boardPanel());
  page('adjust','调整',crop,section('画幅与配色',palette,$('swatches')),mat,section('圆角、模糊与阴影',fine));
  const marks=document.createElement('div');marks.id='marks4';marks.className='kit4';page('watermark','水印',marks,$('brandBarOptions'),signature,hiddenText,layers,section('拍摄参数',exif));
  const creativeTools=$('more');
  const [,captionRow,locationRow,layoutRow,gapRow,layoutHint,brushRow,toleranceRow,brushHint]=creativeTools.children;
  const captions=section('文案与地点',captionRow,locationRow);
  const layouts=section('模板分格与单图切分',layoutRow,gapRow,layoutHint);
  const brushes=section('主体破框',brushRow,toleranceRow,brushHint);
  
  pages.get('frames').querySelector('#styleGrid').addEventListener('click',event=>{
    const id=event.target.closest('.style-card')?.dataset.style;
    if(!id)return;
    const target=id==='vision0'?brushes:['movie2','movie3','korea1','analog3'].includes(id)?layouts:captions;
    for(const panel of [captions,layouts,brushes,calendarPanel])panel.open=panel===target&&target!==captions;
  });
  page('library','更多',presetsPanel,captions,layouts,brushes,calendarPanel,updates,info,demo);
  page('exports','',output);
  host.replaceChildren(...pages.values(),dock);
  crop.open=false;layers.open=false;presetsPanel.open=false;
  captions.open=false;
  bindSettings();
  $('exportToggle').textContent='导出';
}
const dialog=$('saveWin'),busy=$('busyWin'),tick=()=>new Promise(r=>setTimeout(r,8));
let folder=null,stopNow=false,working=false,failedJobs=[];
function tell(msg){$('saveInfo').textContent=msg}
function progress(label,index,n){$('jobTitle').textContent=label;$('meter').max=n;$('meter').value=index;$('counter').textContent=index+' / '+n}
function startWork(){
 working=true;stopNow=false;$('stopWork').disabled=false;busy.showModal()
}
function finishWork(){busy.close();working=false}
busy.oncancel=e=>{e.preventDefault();$('stopWork').click()};
$('stopWork').onclick=()=>{stopNow=true;$('stopWork').disabled=true;$('jobTitle').textContent='完成当前文件后停止…'};
function filename(s){
 let name=s.replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').trim().slice(0,130).replace(/[. ]+$/g,'');
 if(/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(name))name='_'+name;
 return name||'FrameEXIF'
}
const baseName=it=>it.fileName.replace(/[.][^.]+$/,'');
function refreshNames(){
 const kind=$('scope').value,all=kind==='batch',join=kind==='join',pano=kind==='slice';
 $('fileLabel').textContent=all?'文件名前缀（可留空）':'文件名';
 $('fileStem').value=all?'':join?'FrameEXIF_collage':baseName(state.current)+(pano?'_pano':'_exif');
 $('naming').hidden=!all;$('nSlices').hidden=!pano;$('paperSize').hidden=join||pano;$('resolution').hidden=pano;
 $('resolution').innerHTML=join?'<option value="3840">4K 上限</option><option value="7680">8K 上限</option>':'<option value="3840">4K 优化</option><option value="0">原始分辨率</option>';
 $('resolution').value=join?$('joinQuality').value:state.exportRes==='4k'?'3840':'0';
 $('goSave').hidden=false;$('cancelSave').textContent='取消';$('goSave').textContent=all?'导出全部 '+queue.length+' 张':pano?'导出切片':'保存';
 $('retryJob').hidden=true;previewName()
}
function previewName(){ $('goSave').hidden=false;$('cancelSave').textContent='取消';
 const k=$('scope').value,s=$('fileStem').value,ext=$('ft').value;
 const a=k==='batch'?(s+($('nameOrder').value==='num'?'001_':'')+baseName(queue[0])+'_exif'):s+(k==='slice'?'_01':'');
 $('saveSample').textContent='示例  '+filename(a)+'.'+ext+'  ·  重名自动编号'
}
function openSave(ext){
 if(working||document.querySelector('dialog[open]'))return;
 if(board.active&&board.items.length<2)return showToast('请至少选择两张照片');
 const menu=$('scope');menu.replaceChildren();$('reveal').hidden=true;$('goSave').hidden=false;$('cancelSave').textContent='取消';
 if(board.active)menu.add(new Option('当前拼图','join'));
 else{
  menu.add(new Option('当前照片','one'));
  if(queue.length>1)menu.add(new Option('批量 · 队列中全部 '+queue.length+' 张','batch'));
  if(!prefs.simple)menu.add(new Option('全景切片 · 直接切分原图','slice'));
 }
 if(ext)$('ft').value=ext;
 $('paperSize').value='';failedJobs=[];refreshNames();tell('');dialog.showModal()
}
$('scope').onchange=refreshNames;
for(const k of ['ft','fileStem','nameOrder','resolution','paperSize','nSlices'])$(k).oninput=previewName;
$('pickFolder').onclick=async()=>{
 const path=await desktop.select();if(path){if(path!==folder){$('goSave').hidden=false;$('reveal').hidden=true}folder=path;$('dest').textContent=path;tell('')}
};
$('reveal').onclick=async()=>{const e=await desktop.reveal();if(e)tell(e)};
function jobs(){
 const kind=$('scope').value,stem=$('fileStem').value,ext=$('ft').value,count=+$('nSlices').value;
 const items=kind==='batch'?queue:kind==='slice'?Array(count).fill(state.current):[state.current];
 return items.map((it,i)=>({it,kind,ext,i,count,stem:filename(kind==='batch'?stem+($('nameOrder').value==='num'?String(i+1).padStart(3,'0')+'_':'')+baseName(it)+'_exif':stem+(kind==='slice'?'_'+String(i+1).padStart(2,'0'):''))}))
}
async function encode(j){
 const c=surface(1,1),edge=+$('resolution').value,old=options.ratio;
 try{
  if(j.kind==='join')drawBoard(c,edge);
  else if(j.kind==='slice'){
   const img=j.it.img,l=Math.round(img.width*j.i/j.count),r=Math.round(img.width*(j.i+1)/j.count);
   if(r<=l)throw Error('照片宽度不足');
   c.width=r-l;c.height=img.height;c.getContext('2d').drawImage(img,l,0,c.width,c.height,0,0,c.width,c.height)
  }else{
   if($('paperSize').value)options.ratio=$('paperSize').value;
   renderToCanvas(c,j.it,edge)
  }
  const blob=await new Promise(r=>c.toBlob(r,j.ext==='png'?'image/png':'image/jpeg',.95));
  if(!blob)throw Error('图片过大，建议选择 4K');return blob
 }finally{c.width=0;options.ratio=old}
}
async function launchSave(tasks){
 if(working||!tasks.length)return;
 if(!folder){folder=await desktop.select();if(!folder)return;$('dest').textContent=folder}
 const issues=[];let n=0,i=0;
 failedJobs=[];startWork();
 try{
  for(;i<tasks.length&&!stopNow;i++){
   const j=tasks[i];progress('正在导出 · '+j.stem,i,tasks.length);await tick();
   try{
    const blob=await encode(j);
    const result=await desktop.save(j.stem,j.ext,await blob.arrayBuffer());
    if(result.error)throw Error(result.error);
    n++
   }catch(e){failedJobs.push(j);issues.push(j.stem+' · '+e.message)}
  }
  failedJobs.push(...tasks.slice(i));
 }finally{finishWork()}
 const message='已保存 '+n+' / '+tasks.length+' 张';
 $('reveal').hidden=false;
 $('retryJob').hidden=!failedJobs.length;
 tell(message+(failedJobs.length?'，剩余 '+failedJobs.length+' 张。'+issues.slice(0,3).join('；'):' · 重名自动编号'));
 if(!failedJobs.length){$('goSave').hidden=true;$('cancelSave').textContent='完成'}
}
$('goSave').onclick=()=>launchSave(jobs());$('retryJob').onclick=()=>launchSave(failedJobs);
$('cancelSave').onclick=()=>dialog.close();$('exportToggle').onclick=()=>openSave();
$('folderImport').onchange=e=>{const list=Array.from(e.target.files).sort((a,b)=>a.webkitRelativePath.localeCompare(b.webkitRelativePath,'zh',{numeric:true}));e.target.value='';handleBatchImport(list)};
function infoQueue(){
 const show=queue.length>0&&activeIdx>=0&&!board.active;$('rail').hidden=!show;
 if(show){$('position').textContent=(activeIdx+1)+' / '+queue.length+'   '+state.current.fileName;$('prevPic').disabled=activeIdx<=0;$('nextPic').disabled=activeIdx>=queue.length-1}
}
$('prevPic').onclick=()=>selectQueueItem(activeIdx-1);$('nextPic').onclick=()=>selectQueueItem(activeIdx+1);
$('listAll').onclick=()=>{renderTable();$('queueWin').showModal()};
function renderTable(){
 const table=$('rows');table.replaceChildren();
 queue.forEach((it,i)=>{
  const row=document.createElement('button');row.textContent=(i+1)+'   '+it.fileName+'     '+it.img.width+' × '+it.img.height;
  if(i===activeIdx)row.className='sel';
  row.onclick=()=>{selectQueueItem(i);$('queueWin').close()};table.append(row)
 })
}
$('sortAll').onclick=()=>{queue.sort((a,b)=>a.fileName.localeCompare(b.fileName,'zh',{numeric:true}));activeIdx=queue.indexOf(state.current);renderQueueUI();renderTable()};
$('closeList').onclick=()=>$('queueWin').close();
window.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.target.matches('input,select,textarea')||working)return;
 if(e.ctrlKey&&['s','o'].includes(e.key.toLowerCase())){e.preventDefault();if(e.key.toLowerCase()==='s')openSave();else $('singleInput').click()}
 else if(!board.active&&queue.length&&['ArrowLeft','ArrowRight'].includes(e.key))selectQueueItem(activeIdx+(e.key==='ArrowLeft'?-1:1))
});
function installDrop403(){
 const overlay=$('dropOverlay');
 const reset=()=>overlay.classList.remove('active');
 const incoming=e=>Array.from(e.dataTransfer?.types||[]).includes('Files');
 const over=e=>{
  if(!incoming(e))return;
  e.preventDefault();
  e.dataTransfer.dropEffect='copy';
  overlay.classList.add('active')
 };
 window.addEventListener('dragenter',over,true);
 window.addEventListener('dragover',over,true);
 window.addEventListener('dragleave',e=>{if(!e.relatedTarget)reset()},true);
 window.addEventListener('dragend',reset,true);
 window.addEventListener('blur',reset);
 window.addEventListener('drop',async e=>{
  e.preventDefault();reset();
  const dt=e.dataTransfer;if(!dt)return;
  const items=Array.from(dt.items||[]).filter(x=>x.kind==='file');
  const files=Array.from(dt.files||[]);
  if(!items.length&&!files.length)return;
  e.stopImmediatePropagation();
  if(working||document.querySelector('dialog[open]'))return showToast('请先完成当前操作，再拖入照片');
  const sources=items.map(i=>{let entry;try{entry=i.webkitGetAsEntry?.()}catch{}return {entry,file:i.getAsFile(),handle:entry?.isDirectory&&i.getAsFileSystemHandle?.().catch(()=>null)}});
  if(!sources.some(s=>s.entry?.isDirectory)){
   return handleBatchImport(files.length?files:sources.map(s=>s.file).filter(Boolean))
  }
  const list=[];let skipped=0;
  async function read(x){
   if(!x)return;
   if(x.isFile){try{list.push(await new Promise((ok,no)=>x.file(ok,no)))}catch{skipped++}return}
   if(!x.isDirectory)return;
   const reader=x.createReader();
   while(true){
    let part;try{part=await new Promise((ok,no)=>reader.readEntries(ok,no))}catch{skipped++;return}
    if(!part.length)break;
    for(const child of part)await read(child)
   }
  }
  async function readHandle(handle){
   if(handle.kind==='file'){list.push(await handle.getFile());return}
   for await(const child of handle.values())try{await readHandle(child)}catch{skipped++}
  }
  async function directory(src){
   const handle=await src.handle;
   if(handle?.kind==='directory')try{await readHandle(handle);return}catch{}
   await read(src.entry)
  }
  showToast('正在读取拖入的文件夹…');
  for(const s of sources)if(s.entry?.isDirectory)await directory(s);else if(s.file)list.push(s.file);else await read(s.entry);
  if(!list.length)return showToast('未读取到照片，请使用「导入文件夹」');
  await handleBatchImport(list.sort((a,b)=>a.name.localeCompare(b.name,'zh',{numeric:true})));
  if(skipped)showToast('部分文件无法读取，已跳过 '+skipped+' 项')
 },true)
}
installDrop403();

// FrameEXIF 4 — equipment is independent of frame, crop and EXIF.
const emptyKit={body:null,roll:'',lens:'',lensMode:'auto',badge:'原厂风格',display:'自动',limit:true,tint:true,batch:'统一器材',layout:'跟随边框',stockPaper:false,leak:false};
const kit={...emptyKit,...readStorage('frame.kit4')},sets=readStorage('frame.sets4'),recent4=readStorage('frame.history4');
let activeKit=null,gearTab='相机',search4='',make4='',type4='',group4=localStorage.group4||'';
const phone4=['Apple','Xiaomi','vivo','OPPO','HUAWEI','Samsung','Google','HONOR','realme','OnePlus','Meizu','LG'];
function bodySize(m,n){
 if(m==='Polaroid')return n==='SX-70'?'SX-70':/Now|OneStep 2/.test(n)?'i-Type / 600':'600';
 if(n.startsWith('Instax'))return n.split(' ')[1];
 if(m==='Graflex'||n==='Master Technika')return '大画幅';
 if(m==='HASSELBLAD')return n.startsWith('XPan')?'135':'120';
 if(['Mamiya','Bronica','Linhof'].includes(m)||/^(GA645|GS645|GW|GX|GF67|G617|645|67|6×7|Mat-|Bessa III|Lubitel|Diana F|120)/.test(n)||m==='Rolleiflex'&&!n.startsWith('35')||m==='Seagull'&&n[0]==='4'||m==='Kiev'&&/60|88/.test(n))return '120';
 return '135'
}
const bodies4=[...filmBodies.map(({make,model})=>({make,model,type:'胶片机',size:bodySize(make,model)})),...Object.entries(models).flatMap(([make,ns])=>ns.map(model=>({make,model,type:phone4.includes(make)?'手机':'数码',size:''})))];
function sizes4(s){return film407[s.title]?.[0]||[]}
function kind4(s){return film407[s.title]?.[1]||'其他'}
function fits4(b,s){
 if(!b||!s)return true;
 if(b.type!=='胶片机')return false;
 if(!kit.limit)return true;
 return !sizes4(s).length||sizes4(s).some(x=>b.size.split(' / ').includes(x))
}
const stock4=()=>labMap.get(kit.roll);
const match4=(s,q)=>q.trim().split(/\s+/).every(t=>keyModel(s).includes(keyModel(t)));
function line4(){if(kit.batch==='逐张 EXIF')return '逐张 EXIF';return [kit.body?.model,stock4()?.title,kit.lensMode==='manual'?kit.lens:''].filter(Boolean).join('  ·  ')||'自动读取 EXIF'}
function persist4(){
 localStorage.setItem('frame.kit4',JSON.stringify(kit));
 $('labBtn').title=line4();$('labBtn').textContent=kit.body?.model||stock4()?.model||'选器材';
 updatePreview();if($('gearPane'))panel4()
}
function choose4(b,s,done){
 if(!fits4(b,s)){
  const dropping=!!s&&kit.roll===s.id&&b!==kit.body;
  const why=b.type!=='胶片机'?'胶卷只能搭配胶片机。':!sizes4(s).length?'此胶卷规格待核实。':'机身与胶卷规格不匹配。';
  if(!confirm(why+'\n'+(dropping?'移除胶卷，使用 '+b.model+'？':'移除 '+b.model+'，单独使用 '+s.title+'？')+(b.type==='胶片机'?'\n也可取消后到器材关闭规格限制。':'')))return false;
  if(dropping)s=null;else b=null
 }
 if(kit.body?.make!==b?.make||kit.body?.model!==b?.model){kit.lens='';kit.lensMode='auto'}
 kit.body=b;kit.roll=s?.id||'';
 if(kit.display==='仅胶卷'&&!s)kit.display='自动';
 if(kit.display==='仅品牌'&&!b&&s)kit.display='仅胶卷';
 for(const o of [quick,state])if(labMap.get(o.style)?.title)o.style=kit.roll||'brand_dual';
 kit.batch='统一器材';if(done)done();persist4();return true
}
function selectFrame4(id){
 const s=labMap.get(id);
 if(id==='smart'){Object.assign(kit,emptyKit);state.autoBadge=true;state.showBadge=true;options.hidden=$('hideText').checked=false;persist4()}
 if(s?.make&&!s.title&&kit.body?.make!==s.make){
   const exact=modelHit(s.make,$('searchFrame').value.trim());
   const candidate=bodies4.find(b=>b.make===s.make&&b.model===exact)||{make:s.make,model:'',type:mechanical[s.make]&&(!models[s.make]||kit.roll)?'胶片机':'数码',size:'135 / 120'};
   if(!choose4(candidate,stock4()))return false
 }
 if(s?.title&&kit.roll!==id&&!choose4(kit.body,s))return false;
 cfg().style=id;
 recent4.splice(0,recent4.length,...[...new Set([id,...recent4])].slice(0,20));localStorage.setItem('frame.history4',JSON.stringify(recent4));return true
}
function node4(parent,tag,text,cls){
 const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;parent.append(n);return n
}
function btn4(p,txt,f,on=false){const n=node4(p,'button',txt,on?'chosen':'');n.onclick=f;return n}
function row4(p){return node4(p,'div',null,'row4')}
function select4(p,title,items,value,f){
 const label=node4(p,'label',title,'field4'),sel=node4(label,'select');
 for(const i of items)sel.add(new Option(i,i));sel.value=value;sel.onchange=()=>f(sel.value);return sel
}
function input4(p,hint,value,fn){
 const i=node4(p,'input');i.placeholder=hint;i.value=value;i.maxLength=80;i.oninput=()=>fn(i.value);return i
}
function dialog4(title){
 const d=$('chooser4');d.replaceChildren();const head=row4(d);node4(head,'strong',title);btn4(head,'完成',()=>d.close());if(!d.open)d.showModal();return d
}
// Derived from Lensfun contributors, CC BY-SA 3.0. See LENS-NOTICE.txt.
const glass405=[["索尼 Sony","E 10-18mm F4 OSS",["Sony E"],"变焦"],["索尼 Sony","E 11mm F1.8",["Sony E"],"定焦"],["索尼 Sony","FE 12-24mm F4 G",["Sony E"],"变焦"],["索尼 Sony","FE 14mm F1.8 GM",["Sony E"],"定焦"],["索尼 Sony","E 15mm F1.4 G",["Sony E"],"定焦"],["索尼 Sony","E 16mm F2.8",["Sony E"],"定焦"],["索尼 Sony","E PZ 16-50mm F3.5-5.6 OSS I/II",["Sony E"],"变焦"],["索尼 Sony","E 16-70mm F4 ZA OSS",["Sony E"],"变焦"],["索尼 Sony","FE 16-35mm F2.8 GM",["Sony E"],"变焦"],["索尼 Sony","FE 16-35mm F4 ZA OSS",["Sony E"],"变焦"],["索尼 Sony","E 16-55mm F2.8 G",["Sony E"],"变焦"],["索尼 Sony","FE 16mm F1.8 G",["Sony E"],"定焦"],["索尼 Sony","AF DT 16-105mm F3.5-5.6",["Sony A"],"变焦"],["索尼 Sony","DT 16-50mm F2.8 SSM (SAL1650)",["Sony A"],"变焦"],["索尼 Sony","Carl Zeiss Vario-Sonnar T* 16-35mm F2.8 ZA SSM II (SAL1635Z2)",["Sony A"],"变焦"],["索尼 Sony","E 18-55mm F3.5-5.6 OSS",["Sony E"],"变焦"],["索尼 Sony","E 18-200mm F3.5-6.3 OSS",["Sony E"],"变焦"],["索尼 Sony","E 18-200mm F3.5-6.3 OSS LE",["Sony E"],"变焦"],["索尼 Sony","E PZ 18-105mm F4 G OSS",["Sony E"],"变焦"],["索尼 Sony","E 18-135mm F3.5-5.6 OSS",["Sony E"],"变焦"],["索尼 Sony","DT 18-55mm F3.5-5.6 SAM (SAL1855)",["Sony A"],"变焦"],["索尼 Sony","Minolta/Sony AF DT 18-70mm F3.5-5.6 (D)",["Sony A"],"变焦"],["索尼 Sony","DT 18-135mm F3.5-5.6 SAM (SAL18135)",["Sony A"],"变焦"],["索尼 Sony","AF DT 18-250mm F3.5-6.3 (SAL18250)",["Sony A"],"变焦"],["索尼 Sony","E 20mm F2.8",["Sony E"],"定焦"],["索尼 Sony","FE 20mm F1.8 G",["Sony E"],"定焦"],["索尼 Sony","FE 20-70mm F4 G",["Sony E"],"变焦"],["索尼 Sony","FE 21mm F2.8",["Sony E"],"定焦"],["索尼 Sony","E 24mm F1.8 ZA",["Sony E"],"定焦"],["索尼 Sony","FE 24-70mm F4 ZA OSS",["Sony E"],"变焦"],["索尼 Sony","FE 24-240mm F3.5-6.3 OSS",["Sony E"],"变焦"],["索尼 Sony","FE 24-70mm F2.8 GM",["Sony E"],"变焦"],["索尼 Sony","FE 24-105mm F4 G OSS",["Sony E"],"变焦"],["索尼 Sony","FE 24mm F2.8 G",["Sony E"],"定焦"],["索尼 Sony","FE 24mm F1.4 GM",["Sony E"],"定焦"],["索尼 Sony","FE 24-70mm F2.8 GM II",["Sony E"],"变焦"],["索尼 Sony","Carl Zeiss Vario-Sonnar T* 24-70mm F2.8 ZA SSM II (SAL2470Z2)",["Sony A"],"变焦"],["索尼 Sony","Carl Zeiss Distagon T* 24mm F2 ZA SSM (SAL24F20Z)",["Sony A"],"定焦"],["索尼 Sony","FE 28-70mm F3.5-5.6 OSS",["Sony E"],"变焦"],["索尼 Sony","FE 28mm F2",["Sony E"],"定焦"],["索尼 Sony","FE 28-60mm F4-5.6",["Sony E"],"变焦"],["索尼 Sony","28-75mm F2.8 SAM (SAL2875)",["Sony A"],"变焦"],["索尼 Sony","E 30mm F3.5 Macro",["Sony E"],"微距"],["索尼 Sony","AF DT 30mm F2.8 SAM Macro (SAL30M28)",["Sony A"],"微距"],["索尼 Sony","E 35mm F1.8 OSS",["Sony E"],"定焦"],["索尼 Sony","FE 35mm F1.4 ZA",["Sony E"],"定焦"],["索尼 Sony","FE 35mm F1.8",["Sony E"],"定焦"],["索尼 Sony","FE 35mm F2.8 ZA",["Sony E"],"定焦"],["索尼 Sony","FE 35mm F1.4 GM (SEL35F14GM)",["Sony E"],"定焦"],["索尼 Sony","DT 35mm F1.8 SAM (SAL35F18)",["Sony A"],"定焦"],["索尼 Sony","35mm F1.4 G (SAL35F14G)",["Sony A"],"定焦"],["索尼 Sony","FE 40mm F2.5 G",["Sony E"],"定焦"],["索尼 Sony","E 50mm F1.8 OSS",["Sony E"],"定焦"],["索尼 Sony","FE 50mm F1.8",["Sony E"],"定焦"],["索尼 Sony","FE 50mm F2.5 G",["Sony E"],"定焦"],["索尼 Sony","FE 50mm F2.8 Macro",["Sony E"],"微距"],["索尼 Sony","FE 50mm F1.2 GM",["Sony E"],"定焦"],["索尼 Sony","FE 50mm F1.4 GM",["Sony E"],"定焦"],["索尼 Sony","50mm F1.4 (SAL50F14)",["Sony A"],"定焦"],["索尼 Sony","DT 50mm F1.8 SAM",["Sony A"],"定焦"],["索尼 Sony","Carl Zeiss Planar T* 50mm F1.4 ZA SSM (SALF0F14Z)",["Sony A"],"定焦"],["索尼 Sony","E 55-210mm F4.5-6.3 OSS",["Sony E"],"变焦"],["索尼 Sony","FE 55mm F1.8 ZA",["Sony E"],"定焦"],["索尼 Sony","AF DT 55-200mm F4-5.6 SAM (SAL55200-2)",["Sony A"],"变焦"],["索尼 Sony","DT 55-300mm F4.5-5.6 SAM (SAL55300)",["Sony A"],"变焦"],["索尼 Sony","FE 70-300mm F4.5-5.6 G OSS",["Sony E"],"变焦"],["索尼 Sony","FE 70-200mm F4 G OSS",["Sony E"],"变焦"],["索尼 Sony","FE 70-200mm F2.8 GM OSS",["Sony E"],"变焦"],["索尼 Sony","E 70-350mm F4.5-6.3 G OSS",["Sony E"],"变焦"],["索尼 Sony","70-300mm F4.5-5.6 G SSM II (SAL70300G2)",["Sony A"],"变焦"],["索尼 Sony","FE 85mm F1.4 GM",["Sony E"],"定焦"],["索尼 Sony","FE 85mm F1.8",["Sony E"],"定焦"],["索尼 Sony","85mm F2.8 SAM (SAL85F28)",["Sony A"],"定焦"],["索尼 Sony","FE 90mm F2.8 Macro G OSS",["Sony E"],"微距"],["索尼 Sony","FE 100-400mm F4.5-5.6 GM OSS",["Sony E"],"变焦"],["索尼 Sony","Minolta/Sony AF 100mm F2.8 Macro (D)",["Sony A"],"微距"],["索尼 Sony","Carl Zeiss Sonnar T* 135mm F1.8 ZA (SAL135F18Z)",["Sony A"],"定焦"],["索尼 Sony","FE 200-600mm F5.6-6.3 G OSS",["Sony E"],"变焦"],["索尼 Sony","Minolta/Sony AF 500mm F8 Reflex",["Sony A"],"定焦"],["腾龙 Tamron","SP AF 10-24mm F3.5-4.5 Di II LD Aspherical (IF)",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","10-24mm F3.5-4.5 Di II VC HLD B023",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","11-20mm F2.8 DiIII-A RXD B060",["Canon RF","Fujifilm X","Sony E"],"变焦"],["腾龙 Tamron","SP AF 11-18mm F4.5-5.6 Di-II LD Aspherical (IF)",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","14-150mm F3.5-5.8 DiIII C001:",["M4/3"],"变焦"],["腾龙 Tamron","SP 15-30mm F2.8 Di VC USD (A012)",["Canon EF","Nikon F","Sony A"],"变焦"],["腾龙 Tamron","SP 15-30mm F2.8 Di VC USD G2 (A041)",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","16-300mm F3.5-6.3 Di II VC PZD Macro B016",["Canon EF","Nikon F","Sony A"],"变焦"],["腾龙 Tamron","17-70mm F2.8 B070",["Canon RF","Fujifilm X","Nikon Z","Sony E"],"变焦"],["腾龙 Tamron","17-28mm F2.8 A046",["Sony E"],"变焦"],["腾龙 Tamron","SP AF 17-35mm F2.8-4 Di LD Aspherical (IF)",["Canon EF","Nikon F","Pentax K"],"变焦"],["腾龙 Tamron","17-35mm F2.8-4 Di OSD (A037)",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","AF 17-50mm F2.8 XR Di-II LD (Model A16)",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","SP AF 17-50mm F2.8 XR Di II LD Aspherical (IF)",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","SP AF 17-50mm F2.8 XR Di II VC LD Aspherical (IF)",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","18-200mm F3.5-6.3 Di III VC",["Canon EF-M","Sony E"],"变焦"],["腾龙 Tamron","18-300mm F3.5-6.3 B061",["Sony E"],"变焦"],["腾龙 Tamron","18-300mm F3.5-6.3 B061 RF",["Canon RF"],"变焦"],["腾龙 Tamron","18-300mm F3.5-6.3 DiIII-A VC VXD B061X",["Fujifilm X"],"变焦"],["腾龙 Tamron","AF 18-200mm F3.5-6.3 XR Di II LD Aspherical (IF) Macro A14",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","18-200mm F3.5-6.3 Di II VC",["Canon EF","Nikon F","Sony A"],"变焦"],["腾龙 Tamron","AF 18-200mm F3.5-6.3 XR Di II LD Aspherical (IF) Macro",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","AF 18-250mm F3.5-6.3 Di II LD Aspherical (IF) Macro",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","AF 18-270mm F3.5-6.3 Di II VC PZD",["Canon EF","Nikon F","Sony A"],"变焦"],["腾龙 Tamron","AF 18-270mm F3.5-6.3 Di II VC LD Aspherical (IF) Macro",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","AF 18-400mm F3.5-6.3 Di II VC HLD (B028)",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","AF 19-35mm F3.5-4.5",["Canon EF","Nikon F","Pentax K"],"变焦"],["腾龙 Tamron","20mm F2.8 F050",["Sony E"],"定焦"],["腾龙 Tamron","20-40mm F2.8 A062",["Sony E"],"变焦"],["腾龙 Tamron","24mm F2.8 F051",["Sony E"],"定焦"],["腾龙 Tamron","SP 24-70mm F2.8 Di VC USD",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","SP 24-70mm F2.8 Di VC USD G2 (A032)",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","SP AF 24-135mm F3.5-5.6 AD Aspherical (IF) Macro",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","28-75mm F2.8 A036",["Sony E"],"变焦"],["腾龙 Tamron","28-200mm F2.8-5.6 A071",["Sony E"],"变焦"],["腾龙 Tamron","28-75mm F2.8 Di III VXD G2 A063",["Nikon Z","Sony E"],"变焦"],["腾龙 Tamron","SP AF 28-75mm F2.8 XR Di LD Aspherical (IF) Macro",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","SP AF 28-105mm F2.8 LD Aspherical IF",["Canon EF","Nikon F","Pentax K"],"变焦"],["腾龙 Tamron","AF 28-300mm F3.5-6.3 XR Di LD Aspherical (IF)",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","28-300mm F3.5-6.3 Di VC PZD A010",["Canon EF","Nikon F","Sony A"],"变焦"],["腾龙 Tamron","AF 28-300mm F3.5-6.3 XR Di VC LD Aspherical (IF) Macro (A20)",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","35mm F2.8 F053",["Sony E"],"定焦"],["腾龙 Tamron","35-150mm F2-2.8 Di III VXD A058",["Nikon Z","Sony E"],"变焦"],["腾龙 Tamron","35-100mm F2.8 A078",["Nikon Z","Sony E"],"变焦"],["腾龙 Tamron","35-70mm F3.5 CF Macro",["Nikon F","Pentax K"],"变焦"],["腾龙 Tamron","SP 35mm F1.8 Di VC USD F012",["Canon EF","Nikon F","Sony A"],"定焦"],["腾龙 Tamron","SP 35mm F1.4 Di USD",["Canon EF","Nikon F"],"定焦"],["腾龙 Tamron","35-150mm F2.8-4.0 Di VC OSD A043",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","SP 45mm F1.8 Di VC USD",["Canon EF","Nikon F","Sony A"],"定焦"],["腾龙 Tamron","50-400mm F4.5-6.3 Di III VC VXD A067",["Nikon Z","Sony E"],"变焦"],["腾龙 Tamron","SP AF 60mm F2 Di II LD (IF) Macro 1:1",["Canon EF","Nikon F","Sony A"],"微距"],["腾龙 Tamron","70-180mm F2.8 A056",["Sony E"],"变焦"],["腾龙 Tamron","70-180mm F2.8 A065",["Nikon Z","Sony E"],"变焦"],["腾龙 Tamron","70-300mm F4.5-6.3 Di III RXD A047",["Nikon Z","Sony E"],"变焦"],["腾龙 Tamron","AF 70-300mm F4-5.6 LD Macro 1:2",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","SP 70-300mm F4-5.6 Di VC USD (A005)",["Canon EF","Nikon F","Sony A"],"变焦"],["腾龙 Tamron","SP 70-300mm F4-5.6 Di USD",["Sony A"],"变焦"],["腾龙 Tamron","SP AF 70-200mm F2.8 Di LD (IF) Macro (A001)",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","SP 70-200mm F2.8 Di VC USD A009",["Canon EF","Nikon F","Sony A"],"变焦"],["腾龙 Tamron","SP 70-200mm F2.8 Di VC USD G2",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","AF 80-210mm F4.5-5.6 280D",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["腾龙 Tamron","SP 85mm F1.8 Di VC USD F016",["Canon EF","Nikon F","Sony A"],"定焦"],["腾龙 Tamron","SP AF 90mm F2.8 Di Macro 1:1",["Canon EF","Nikon F","Pentax K","Sony A"],"微距"],["腾龙 Tamron","SP AF 90mm F2.8 (172E)",["Canon EF","Nikon F","Pentax K","Sony A"],"定焦"],["腾龙 Tamron","SP 90mm F2.8 Di VC USD MACRO 1:1 F004",["Canon EF","Nikon F","Sony A"],"微距"],["腾龙 Tamron","90mm F2.8 Macro F072",["Nikon Z","Sony E"],"微距"],["腾龙 Tamron","100-400mm F4.5-6.3 Di VC USD A035",["Canon EF","Nikon F"],"变焦"],["腾龙 Tamron","150-500mm F5-6.7 Di III VC VXD A057",["Nikon Z","Sony E"],"变焦"],["腾龙 Tamron","SP AF 150-600mm F5-6.3 Di VC USD (A011)",["Canon EF","Nikon F","Sony A"],"变焦"],["腾龙 Tamron","SP AF 150-600mm F5-6.3 Di VC USD G2 (A022)",["Canon EF","Nikon F","Sony A"],"变焦"],["腾龙 Tamron","200mm F3.5 CT-200 BBAR",["Tamron Adaptall"],"定焦"],["适马 Sigma","4.5mm F2.8 EX DC HSM circular fisheye",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","8mm F3.5 EX DG Circular",["Canon EF","Nikon F","Sigma SA"],"定焦"],["适马 Sigma","8-16mm F4.5-5.6 DC HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","10-18mm F2.8 DC DN Contemporary 023",["Canon RF","Fujifilm X","Leica L","Sony E"],"变焦"],["适马 Sigma","10-20mm F4-5.6 EX DC HSM",["4/3","Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","10-20mm F3.5 EX DC HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","10mm F2.8 EX DC Fisheye HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","12-24mm F4 DG HSM A",["Canon EF","Nikon F","Sigma SA"],"变焦"],["适马 Sigma","12-24mm F4.5-5.6 EX DG Aspherical HSM",["Canon EF","Nikon F","Pentax K","Sigma SA"],"变焦"],["适马 Sigma","12-24mm F4.5-5.6 II DG HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","14-24mm F2.8 DG DN Art 019",["Leica L","Sony E"],"变焦"],["适马 Sigma","14mm F1.8 DG HSM A",["Canon EF","Nikon F","Sigma SA","Sony E"],"定焦"],["适马 Sigma","14mm F2.8 EX",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","14mm F3.5 EX",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","14mm F2.8 EX Aspherical HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","15-30mm F3.5-4.5 EX DG Aspherical",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","15mm F2.8 EX DG Diagonal Fisheye",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","16mm F1.4 DC DN Contemporary 017",["Canon EF-M","Canon RF","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["适马 Sigma","16-28mm F2.8 DG DN Contemporary 022",["Leica L","Sony E"],"变焦"],["适马 Sigma","16-300mm F3.5-6.7 DC OS Contemporary 025",["Canon RF","Fujifilm X","Leica L","Sony E"],"变焦"],["适马 Sigma","17mm F4 DG DN Contemporary 023",["Leica L","Sony E"],"定焦"],["适马 Sigma","17-40mm F1.8 DC Art 025",["Canon RF"],"变焦"],["适马 Sigma","17-35mm F2.8-4 EX DG",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","17-35mm F2.8-4 EX DG Aspherical HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","17-70mm F2.8-4.5 DC Macro",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","17-50mm F2.8 EX DC OS HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","17-50mm F2.8 EX DC HSM",["Pentax K"],"变焦"],["适马 Sigma","17-70mm F2.8-4 DC Macro OS HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","17-70mm F2.8-4 DC MACRO OS HSM Contemporary",["Canon EF","Nikon F","Sigma SA"],"变焦"],["适马 Sigma","18-50mm F2.8 DC DN Contemporary 021",["Canon RF","Fujifilm X","Leica L","Sony E"],"变焦"],["适马 Sigma","18-50mm F2.8 EX DC",["Canon EF","Nikon F","Pentax K","Sigma SA"],"变焦"],["适马 Sigma","18-50mm F3.5-5.6 DC",["4/3","Canon EF","Nikon F","Pentax K","Sigma SA"],"变焦"],["适马 Sigma","18-125mm F3.5-5.6 DC",["4/3","Canon EF","Nikon F","Pentax K","Sigma SA"],"变焦"],["适马 Sigma","18-200mm F3.5-6.3 DC",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","18-200mm F3.5-6.3 II DC OS HSM",["Canon EF","Nikon F","Pentax K"],"变焦"],["适马 Sigma","18-200mm F3.5-6.3 DC Macro OS HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","18-250mm F3.5-6.3 DC OS Macro HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","18-35mm F1.8 DC HSM [A]",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","18-300mm F3.5-6.3 DC Macro OS HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","19mm F2.8 EX DN",["M4/3","Sony E"],"定焦"],["适马 Sigma","19mm F2.8 DN",["M4/3","Sony E"],"定焦"],["适马 Sigma","20mm F2 DG DN Contemporary 022",["Leica L","Sony E"],"定焦"],["适马 Sigma","20-200mm F3.5-6.3 DG Contemporary 025",["Leica L","Sony E"],"变焦"],["适马 Sigma","20mm F1.8 EX DG",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","20mm F1.4 DG HSM Art 015",["Canon EF","Nikon F","Sigma SA"],"定焦"],["适马 Sigma","24mm F2 DG DN Contemporary 021",["Leica L","Sony E"],"定焦"],["适马 Sigma","24-70mm F2.8 DG DN Art 019",["Leica L","Sony E"],"变焦"],["适马 Sigma","24-70mm F2.8 DG DN II Art 024",["Leica L","Sony E"],"变焦"],["适马 Sigma","24mm F3.5 DG DN Contemporary 021",["Leica L","Sony E"],"定焦"],["适马 Sigma","24-35mm F2 DG HSM Art 015",["Canon EF","Nikon F","Sigma SA"],"变焦"],["适马 Sigma","24-60mm F2.8 EX DG",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","24-70mm F2.8 EX DG Macro",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","24-70mm F2.8 IF EX DG HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","24mm F1.4 DG HSM Art 015",["Canon EF","Leica L","Nikon F","Sigma SA","Sony E"],"定焦"],["适马 Sigma","24mm F1.4 DG HSM A",["Canon EF","Leica L","Nikon F","Sigma SA","Sony E"],"定焦"],["适马 Sigma","24-105mm F4.0 DG OS HSM [A]",["Canon EF","Nikon F","Sigma SA","Sony A"],"变焦"],["适马 Sigma","24mm F2.8 Super Wide II",["Pentax K","Sony A"],"定焦"],["适马 Sigma","24-70mm F2.8 DG OS HSM Art 017",["Canon EF","Nikon F","Sigma SA"],"变焦"],["适马 Sigma","28-70mm F2.8 DG DN Contemporary 021",["Leica L","Sony E"],"变焦"],["适马 Sigma","28mm F1.4 DG HSM A",["Canon EF","Leica L","Nikon F","Sigma SA","Sony E"],"定焦"],["适马 Sigma","28-70mm F2.8 EX DG",["Canon EF","Nikon F","Pentax K","Sigma SA"],"变焦"],["适马 Sigma","28-70mm F2.8 AF",["Sony A"],"变焦"],["适马 Sigma","28-300mm F3.5-6.3 Macro ASP IF",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","28mm F1.8 EX DG",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","E 30mm F2.8",["M4/3","Sony E"],"定焦"],["适马 Sigma","30mm F2.8 EX DN",["M4/3","Sony E"],"定焦"],["适马 Sigma","30mm F1.4 DC DN Contemporary 016",["Canon EF-M","Canon RF","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["适马 Sigma","30mm F1.4 EX DC HSM",["4/3","Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","30mm F1.4 DC HSM Art 013",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","35mm F1.2 DG DN Art 019",["Sony E"],"定焦"],["适马 Sigma","35mm F2 DG DN Contemporary 020",["Leica L","Sony E"],"定焦"],["适马 Sigma","35mm F1.4 DG HSM A",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","35–80mm F4–5.6 DL-II AF",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["适马 Sigma","40mm F1.4 DG HSM Art 018",["Canon EF","Leica L","Nikon F","Sigma SA","Sony E"],"定焦"],["适马 Sigma","45mm F2.8 DG DN Contemporary 019",["Leica L","Sony E"],"定焦"],["适马 Sigma","50-500mm F4-6.3 EX DG HSM",["4/3","Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","50-500mm F4.5-6.3 APO DG OS HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","50mm F1.4 EX DG HSM",["4/3","Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","50-150mm F2.8 APO EX DC HSM II",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","50-150mm F2.8 APO EX DC OS HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","50mm F1.4 DG HSM [A]",["Canon EF","Nikon F","Sigma SA","Sony A"],"定焦"],["适马 Sigma","50-100mm F1.8 DC HSM Art",["Canon EF","Nikon F","Sigma SA"],"变焦"],["适马 Sigma","55-200mm F4-5.6 DC",["4/3","Canon EF","Nikon F","Pentax K"],"变焦"],["适马 Sigma","56mm F1.4 DC DN C 018",["M4/3"],"定焦"],["适马 Sigma","56mm F1.4 DC DN Contemporary 018",["Canon EF-M","Fujifilm X","Leica L","Nikon Z","Sony E"],"定焦"],["适马 Sigma","60mm F2.8 DN",["M4/3","Sony E"],"定焦"],["适马 Sigma","60-600mm F4.5-6.3 DG OS HSM S",["Canon EF","Nikon F","Sigma SA"],"变焦"],["适马 Sigma","65mm F2 DG DN Contemporary 020",["Leica L","Sony E"],"定焦"],["适马 Sigma","70mm F2.8 DG Macro Art 018",["Canon EF","Leica L","Nikon F","Sigma SA","Sony E"],"微距"],["适马 Sigma","70-300mm F4-5.6 APO Macro Super II",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","70-300mm F4-5.6 DG OS",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","70-300mm F4-5.6 DL Macro",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","70mm F2.8 EX DG Macro",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"微距"],["适马 Sigma","70-200mm F2.8 EX DG Macro HSM II",["4/3","Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","70-200mm F2.8 EX DG APO OS HSM",["4/3","Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","70-200mm F2.8 APO EX HSM",["Canon EF","Nikon F","Pentax K","Sigma SA"],"变焦"],["适马 Sigma","70-300mm F4-5.6 DG Macro",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","70-200mm F2.8 DG OS HSM Sports 018",["Canon EF","Nikon F","Sigma SA","Sony E"],"变焦"],["适马 Sigma","80-400mm F4.5-5.6 EX DG OS",["Canon EF","Nikon F"],"变焦"],["适马 Sigma","85mm F1.4 DG DN Art 020",["Leica L","Sony E"],"定焦"],["适马 Sigma","85mm F1.4 DG HSM A Art 016",["Canon EF","Leica L","Nikon F","Sigma SA","Sony E"],"定焦"],["适马 Sigma","85mm F1.4 EX DG HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"定焦"],["适马 Sigma","90mm F2.8 DG DN Contemporary 021",["Leica L","Sony E"],"定焦"],["适马 Sigma","90mm F2.8 Macro AF",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"微距"],["适马 Sigma","100-300mm F4 APO EX DG HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","100-400mm F5-6.3 DG OS HSM Contemporary 017",["Canon EF","Nikon F","Sigma SA","Sony E"],"变焦"],["适马 Sigma","105mm F1.4 DG HSM Art 018",["Canon EF","Leica L","Nikon F","Sigma SA","Sony E"],"定焦"],["适马 Sigma","105mm F2.8 DG DN MACRO Art 020",["Leica L","Sony E"],"微距"],["适马 Sigma","105mm F2.8 EX DG OS HSM Macro",["Canon EF","Nikon F","Sigma SA","Sony A"],"微距"],["适马 Sigma","150-500mm F5-6.3 APO DG OS HSM",["Canon EF","Nikon F","Pentax K","Sigma SA","Sony A"],"变焦"],["适马 Sigma","150mm F2.8 EX DG APO HSM Macro",["4/3","Canon EF","Nikon F"],"微距"],["适马 Sigma","150-600mm F5-6.3 DG OS HSM C",["Canon EF","Nikon F","Sigma SA"],"变焦"],["适马 Sigma","180mm F2.8 EX DG OS HSM APO Macro",["Canon EF","Nikon F","Sigma SA","Sony A"],"微距"],["适马 Sigma","180mm F5.6 APO Macro",["Canon FD","Nikon F","Olympus OM","Pentax K","Sony A"],"微距"],["佳能 Canon","EF 8-15mm F4L Fisheye USM",["Canon EF"],"变焦"],["佳能 Canon","RF-S 10-18mm F4.5-6.3 IS STM",["Canon RF"],"变焦"],["佳能 Canon","RF 10-20mm F4L IS STM",["Canon RF"],"变焦"],["佳能 Canon","EF-S 10-22mm F3.5-4.5 USM",["Canon EF"],"变焦"],["佳能 Canon","EF-S 10-18mm F4.5-5.6 IS STM",["Canon EF"],"变焦"],["佳能 Canon","EF-M 11-22mm F4-5.6 IS STM",["Canon EF-M"],"变焦"],["佳能 Canon","EF 11-24mm F4L USM",["Canon EF"],"变焦"],["佳能 Canon","RF 14-35mm F4 L IS USM",["Canon RF"],"变焦"],["佳能 Canon","EF 14mm F2.8L II USM",["Canon EF"],"定焦"],["佳能 Canon","EF-M 15-45mm F3.5-6.3 IS STM",["Canon EF-M"],"变焦"],["佳能 Canon","RF 15-35mm F2.8L IS USM",["Canon RF"],"变焦"],["佳能 Canon","RF 15-30mm F4.5-6.3 IS STM",["Canon RF"],"变焦"],["佳能 Canon","EF-S 15-85mm F3.5-5.6 IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 15mm F2.8 Fisheye",["Canon EF"],"定焦"],["佳能 Canon","RF 16mm F2.8 STM",["Canon RF"],"定焦"],["佳能 Canon","EF 16-35mm F2.8L USM",["Canon EF"],"变焦"],["佳能 Canon","EF 16-35mm F2.8L II USM",["Canon EF"],"变焦"],["佳能 Canon","EF 16-35mm F2.8L III USM",["Canon EF"],"变焦"],["佳能 Canon","EF 16-35mm F4L IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 17-35mm F2.8L USM",["Canon EF"],"变焦"],["佳能 Canon","EF 17-40mm F4L USM",["Canon EF"],"变焦"],["佳能 Canon","EF-S 17-55mm F2.8 IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF-S 17-85mm F4-5.6 IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF-M 18-55mm F3.5-5.6 IS STM",["Canon EF-M"],"变焦"],["佳能 Canon","RF-S 18-150mm F3.5-6.3 IS STM",["Canon RF"],"变焦"],["佳能 Canon","RF-S 18-45mm F4.5-6.3 IS STM",["Canon RF"],"变焦"],["佳能 Canon","EF-S 18-55mm F3.5-5.6",["Canon EF"],"变焦"],["佳能 Canon","EF-S 18-55mm F3.5-5.6 IS II",["Canon EF"],"变焦"],["佳能 Canon","EF-S 18-55mm F3.5-5.6 III",["Canon EF"],"变焦"],["佳能 Canon","EF-S 18-55mm F3.5-5.6 IS STM",["Canon EF"],"变焦"],["佳能 Canon","EF-S 18-135mm F3.5-5.6 IS",["Canon EF"],"变焦"],["佳能 Canon","EF-S 18-135mm F3.5-5.6 IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF-S 18-135mm F3.5-5.6 IS STM",["Canon EF"],"变焦"],["佳能 Canon","EF-S 18-55mm F3.5-5.6 IS",["Canon EF"],"变焦"],["佳能 Canon","EF-S 18-200mm F3.5-5.6 IS",["Canon EF"],"变焦"],["佳能 Canon","EF-S18-55mm F4-5.6 IS STM",["Canon EF"],"变焦"],["佳能 Canon","EF-S 18-55mm F3.5-5.6 II",["Canon EF"],"变焦"],["佳能 Canon","EF 20mm F2.8 USM",["Canon EF"],"定焦"],["佳能 Canon","EF 20-35mm F3.5-4.5 USM",["Canon EF"],"变焦"],["佳能 Canon","EF-M 22mm F2 STM",["Canon EF-M"],"定焦"],["佳能 Canon","EF 22-55mm F4-5.6 USM",["Canon EF"],"变焦"],["佳能 Canon","RF 24-105mm F4L IS USM",["Canon RF"],"变焦"],["佳能 Canon","RF 24-105mm F4-7.1 IS STM",["Canon RF"],"变焦"],["佳能 Canon","RF 24-240mm F4-6.3 IS USM",["Canon RF"],"变焦"],["佳能 Canon","RF 24-70mm F2.8L IS USM",["Canon RF"],"变焦"],["佳能 Canon","RF 24mm F1.8 MACRO IS STM",["Canon RF"],"微距"],["佳能 Canon","RF 24-50mm F4.5-6.3 IS STM",["Canon RF"],"变焦"],["佳能 Canon","RF 24mm F1.4 L VCM",["Canon RF"],"定焦"],["佳能 Canon","EF 24-70mm F2.8L USM",["Canon EF"],"变焦"],["佳能 Canon","EF 24-85mm F3.5-4.5 USM",["Canon EF"],"变焦"],["佳能 Canon","EF 24-105mm F4L IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 24mm F1.4L USM",["Canon EF"],"定焦"],["佳能 Canon","EF 24mm F2.8",["Canon EF"],"定焦"],["佳能 Canon","TS-E 24mm F3.5L",["Canon EF"],"定焦"],["佳能 Canon","EF 24-70mm F2.8L II USM",["Canon EF"],"变焦"],["佳能 Canon","EF 24-70mm F4L IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF-S 24mm F2.8 STM",["Canon EF"],"定焦"],["佳能 Canon","FDn 24mm 1:2.8",["Canon FD"],"定焦"],["佳能 Canon","EF 24mm F2.8 IS USM",["Canon EF"],"定焦"],["佳能 Canon","EF 24-105mm F4L IS II USM",["Canon EF"],"变焦"],["佳能 Canon","EF 24mm F1.4L II USM",["Canon EF"],"定焦"],["佳能 Canon","EF 24-105mm F3.5-5.6 IS STM",["Canon EF"],"变焦"],["佳能 Canon","EF-M 28mm F3.5 Macro IS STM",["Canon EF-M"],"微距"],["佳能 Canon","RF 28mm F2.8 STM",["Canon RF"],"定焦"],["佳能 Canon","RF 28-70mm F2 L USM",["Canon RF"],"变焦"],["佳能 Canon","RF 28-70mm F2.8 IS STM",["Canon RF"],"变焦"],["佳能 Canon","EF 28-70mm F2.8L USM",["Canon EF"],"变焦"],["佳能 Canon","EF 28-105mm F3.5-4.5 II USM",["Canon EF"],"变焦"],["佳能 Canon","EF 28-300mm F3.5-5.6L IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 28-135mm F3.5-5.6 IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 28mm F1.8",["Canon EF"],"定焦"],["佳能 Canon","EF 28mm F1.8 USM",["Canon EF"],"定焦"],["佳能 Canon","EF 28mm F2.8",["Canon EF"],"定焦"],["佳能 Canon","EF 28-80mm F3.5-5.6 USM IV",["Canon EF"],"变焦"],["佳能 Canon","EF 28-80mm F3.5-5.6 USM",["Canon EF"],"变焦"],["佳能 Canon","FDn 28mm F2.8",["Canon FD"],"定焦"],["佳能 Canon","EF 28-90mm F4-5.6 USM",["Canon EF"],"变焦"],["佳能 Canon","EF-M 32mm F1.4 STM",["Canon EF-M"],"定焦"],["佳能 Canon","RF 35mm F1.8 MACRO IS STM",["Canon RF"],"微距"],["佳能 Canon","RF 35mm F1.4 L VCM",["Canon RF"],"定焦"],["佳能 Canon","EF 35mm F1.4L USM",["Canon EF"],"定焦"],["佳能 Canon","EF35mm F1.4L II USM (750)",["Canon EF"],"定焦"],["佳能 Canon","EF 35mm F2 IS USM",["Canon EF"],"定焦"],["佳能 Canon","EF 35-70mm F3.5-4.5",["Canon EF"],"变焦"],["佳能 Canon","EF 35-80mm F4-5.6 III",["Canon EF"],"变焦"],["佳能 Canon","EF 35-105mm F3.5-4.5",["Canon EF"],"变焦"],["佳能 Canon","EF 35-105mm F4.5-5.6",["Canon EF"],"变焦"],["佳能 Canon","EF 35-135mm F4-5.6 USM",["Canon EF"],"变焦"],["佳能 Canon","EF 35mm F2",["Canon EF"],"定焦"],["佳能 Canon","FD 35mm F2",["Canon FD"],"定焦"],["佳能 Canon","EF 40mm F2.8 STM",["Canon EF"],"定焦"],["佳能 Canon","RF 45mm F1.2 STM",["Canon RF"],"定焦"],["佳能 Canon","TS-E 45mm F2.8",["Canon EF"],"定焦"],["佳能 Canon","RF 50mm F1.8 STM",["Canon RF"],"定焦"],["佳能 Canon","RF 50mm F1.2 L USM",["Canon RF"],"定焦"],["佳能 Canon","RF 50mm F1.4 L VCM",["Canon RF"],"定焦"],["佳能 Canon","EF 50mm F1.4 USM",["Canon EF"],"定焦"],["佳能 Canon","EF 50mm F1.2L USM",["Canon EF"],"定焦"],["佳能 Canon","EF 50mm F1.8",["Canon EF"],"定焦"],["佳能 Canon","EF 50mm F1.8 MkII",["Canon EF"],"定焦"],["佳能 Canon","FDn 50mm 1:1.4",["Canon FD"],"定焦"],["佳能 Canon","EF 50-200mm F3.5-4.5L",["Canon EF"],"变焦"],["佳能 Canon","Lens FL 50mm F1.4",["Canon FL"],"定焦"],["佳能 Canon","FDn 50mm 1:1.8",["Canon FD"],"定焦"],["佳能 Canon","EF 50mm F1.8 STM",["Canon EF"],"定焦"],["佳能 Canon","EF 50mm F2.5 Compact Macro",["Canon EF"],"微距"],["佳能 Canon","FD 50mm F1.4 S.S.C.",["Canon FD"],"定焦"],["佳能 Canon","FD 50mm F1.4",["Canon FD"],"定焦"],["佳能 Canon","EF-M 55-200mm F4.5-6.3 IS STM",["Canon EF-M"],"变焦"],["佳能 Canon","RF-S55-210mm F5-7.1 IS STM",["Canon RF"],"变焦"],["佳能 Canon","EF 55-200mm F4.5-5.6",["Canon EF"],"变焦"],["佳能 Canon","EF-S 55-250mm F4-5.6 IS",["Canon EF"],"变焦"],["佳能 Canon","EF-S 55-250mm F4-5.6 IS II",["Canon EF"],"变焦"],["佳能 Canon","EF-S 55-250mm F4-5.6 IS STM",["Canon EF"],"变焦"],["佳能 Canon","EF-S 60mm F2.8 Macro USM",["Canon EF"],"微距"],["佳能 Canon","RF 70-200mm F2.8L IS USM",["Canon RF"],"变焦"],["佳能 Canon","RF 70-200mm F4L IS USM",["Canon RF"],"变焦"],["佳能 Canon","EF 70-200mm F2.8L USM",["Canon EF"],"变焦"],["佳能 Canon","EF 70-200mm F2.8L IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 70-200mm F2.8L IS II USM",["Canon EF"],"变焦"],["佳能 Canon","EF 70-200mm F4L USM",["Canon EF"],"变焦"],["佳能 Canon","EF 70-200mm F4L IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 70-300mm F4.5-5.6 DO IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 70-300mm F4-5.6 IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 70-300mm F4-5.6L IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 70-210mm F3.5-4.5 USM",["Canon EF"],"变焦"],["佳能 Canon","EF 70-210mm F4",["Canon EF"],"变焦"],["佳能 Canon","EF 70-300mm F4-5.6 IS II USM",["Canon EF"],"变焦"],["佳能 Canon","EF 75-300mm F4-5.6 IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 75-300mm F4-5.6 III",["Canon EF"],"变焦"],["佳能 Canon","EF 75-300mm F4-5.6 III USM",["Canon EF"],"变焦"],["佳能 Canon","EF 80-200mm F2.8L",["Canon EF"],"变焦"],["佳能 Canon","EF 80-200mm F4.5-5.6",["Canon EF"],"变焦"],["佳能 Canon","RF 85mm F1.2L USM",["Canon RF"],"定焦"],["佳能 Canon","RF 85mm F2 MACRO IS STM",["Canon RF"],"微距"],["佳能 Canon","EF 85mm F1.2L II USM",["Canon EF"],"定焦"],["佳能 Canon","EF 85mm F1.2L USM",["Canon EF"],"定焦"],["佳能 Canon","EF 85mm F1.8 USM",["Canon EF"],"定焦"],["佳能 Canon","EF 85mm F1.4L IS USM",["Canon EF"],"定焦"],["佳能 Canon","FD 85mm F1.2 L",["Canon FD"],"定焦"],["佳能 Canon","TS-E 90mm F2.8",["Canon EF"],"定焦"],["佳能 Canon","EF 90-300mm F4.5-5.6",["Canon EF"],"变焦"],["佳能 Canon","RF 100-500mm F4.5-7.1L IS USM",["Canon RF"],"变焦"],["佳能 Canon","RF 100-400mm F5.6-8 IS USM",["Canon RF"],"变焦"],["佳能 Canon","RF 100mm F2.8L Macro IS USM",["Canon RF"],"微距"],["佳能 Canon","EF 100mm F2.8 Macro USM",["Canon EF"],"微距"],["佳能 Canon","EF 100-200mm F4.5A",["Canon EF"],"变焦"],["佳能 Canon","EF 100-300mm F5.6L",["Canon EF"],"变焦"],["佳能 Canon","EF 100-400mm F4.5-5.6L IS USM",["Canon EF"],"变焦"],["佳能 Canon","EF 100-400mm F4.5-5.6L IS II USM",["Canon EF"],"变焦"],["佳能 Canon","EF 100mm F2.8L Macro IS USM",["Canon EF"],"微距"],["佳能 Canon","EF 100mm F2.8 Macro",["Canon EF"],"微距"],["佳能 Canon","FDn 100mm 1:2.8",["Canon FD"],"定焦"],["佳能 Canon","FDn 100mm F2.8",["Canon FD"],"定焦"],["佳能 Canon","EF 100-300mm F4.5-5.6 USM",["Canon EF"],"变焦"],["佳能 Canon","RF 135mm F1.8L IS USM",["Canon RF"],"定焦"],["佳能 Canon","EF 135mm F2L",["Canon EF"],"定焦"],["佳能 Canon","EF 135mm F2.8 Soft Focus",["Canon EF"],"定焦"],["佳能 Canon","Lens FL 135mm F3.5",["Canon FL"],"定焦"],["佳能 Canon","FDn 135mm 1:2.8",["Canon FD"],"定焦"],["佳能 Canon","RF 200-800mm F6.3-9 IS USM",["Canon RF"],"变焦"],["佳能 Canon","EF 200mm F2.8L USM",["Canon EF"],"定焦"],["佳能 Canon","EF 200mm F2.8L II USM",["Canon EF"],"定焦"],["佳能 Canon","FDn 200mm 1:4",["Canon FD"],"定焦"],["佳能 Canon","FD 200mm F2.8 S.S.C.",["Canon FD"],"定焦"],["佳能 Canon","EF 300mm F2.8L IS II USM",["Canon EF"],"定焦"],["佳能 Canon","EF 300mm F4L IS USM",["Canon EF"],"定焦"],["佳能 Canon","EF 300mm F2.8L IS USM",["Canon EF"],"定焦"],["佳能 Canon","EF 400mm F5.6L USM",["Canon EF"],"定焦"],["佳能 Canon","EF 500mm F4L IS II USM",["Canon EF"],"定焦"],["佳能 Canon","RF 600mm F11 IS STM",["Canon RF"],"定焦"],["佳能 Canon","RF 800mm F11 IS STM",["Canon RF"],"定焦"],["尼康 Nikon","AI-S Fisheye-Nikkor 6mm F2.8",["Nikon F"],"定焦"],["尼康 Nikon","AF-S DX Nikkor 10-24mm F3.5-4.5G ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-P DX Nikkor 10-20mm F4.5-5.6G VR",["Nikon F"],"变焦"],["尼康 Nikon","AF DX Fisheye-Nikkor 10.5mm F2.8G ED",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z DX 12-28mm F3.5-5.6 PZ VR",["Nikon Z"],"变焦"],["尼康 Nikon","AF-S DX Zoom-Nikkor 12-24mm F4G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","Nikkor Z 14-24mm F2.8 S",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z 14-30mm F4 S",["Nikon Z"],"变焦"],["尼康 Nikon","AF Nikkor 14mm F2.8D ED",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Zoom-Nikkor 14-24mm F2.8G ED",["Nikon F"],"变焦"],["尼康 Nikon","AI Nikkor 15mm F3.5",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z DX 16-50mm F3.5-6.3 VR",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z DX 16-50mm F2.8 VR",["Nikon Z"],"变焦"],["尼康 Nikon","AF-S Nikkor 16-35mm F4G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Nikkor 16-80mm F2.8-4E ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Zoom-Nikkor 16-85mm F3.5-5.6G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Zoom-Nikkor 17-35mm F2.8D IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Zoom-Nikkor 17-55mm F2.8G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","Nikkor Z 17-28mm F2.8",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z DX 18-140mm F3.5-6.3 VR",["Nikon Z"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 18-35mm F3.5-4.5D IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Zoom-Nikkor 18-55mm F3.5-5.6G ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Zoom-Nikkor 18-55mm F3.5-5.6G VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX VR Nikkor 18-55mm F3.5-5.6G II",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Zoom-Nikkor 18-70mm F3.5-4.5G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Zoom-Nikkor 18-105mm F3.5-5.6G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Zoom-Nikkor 18-135mm F3.5-5.6G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX VR Zoom-Nikkor 18-200mm F3.5-5.6G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX VR Zoom-Nikkor 18-200mm F3.5-5.6G IF-ED II",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Nikkor 18-140mm F3.5-5.6G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Nikkor 18-300mm F3.5-6.3G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S DX Nikkor 18-300mm F3.5-5.6G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-P DX Nikkor 18-55mm F3.5-5.6G VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 18-35mm F3.5-4.5G ED",["Nikon F"],"变焦"],["尼康 Nikon","Nikkor Z 20mm F1.8 S",["Nikon Z"],"定焦"],["尼康 Nikon","AF-S Nikkor 20mm F1.8G ED",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 20mm F2.8D",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 20mm F2.8",["Nikon F"],"定焦"],["尼康 Nikon","AF Zoom-Nikkor 20-35mm F2.8D IF",["Nikon F"],"变焦"],["尼康 Nikon","Nikkor AI 20mm F3.5",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 24-70mm F2.8 S",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z 24-70mm F4 S",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z 24-200mm F4-6.3 VR",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z 24-120mm F4 S",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z DX 24mm F1.7",["Nikon Z"],"定焦"],["尼康 Nikon","Nikkor Z 24-105mm F4-7.1",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z 24mm F1.8 S",["Nikon Z"],"定焦"],["尼康 Nikon","Nikkor Z 24-70mm F2.8 S II",["Nikon Z"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 24-50mm F3.3-4.5D",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 24-50mm F3.3-4.5",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 24-85mm F2.8-4D IF",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Zoom-Nikkor 24-85mm F3.5-4.5G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S VR Zoom-Nikkor 24-120mm F3.5-5.6G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 24-120mm F4G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AI-S Nikkor 24mm F2.8",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 24mm F2.8D 54",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 24mm F2.8D",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 24mm F2",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Zoom-Nikkor 24-70mm F2.8G ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 24-85 mm F3.5-4.5G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 24-70mm F2.8E ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 24mm F1.8G ED",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 26mm F2.8",["Nikon Z"],"定焦"],["尼康 Nikon","Nikkor Z 28-75mm F2.8",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z 28mm F2.8",["Nikon Z"],"定焦"],["尼康 Nikon","Nikkor Z 28-400mm F4-8 VR",["Nikon Z"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 28-85mm F3.5-4.5",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 28-200mm F3.5-5.6G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Zoom-Nikkor 28-300mm F3.5-5.6G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AI-S Nikkor 28mm F2.8",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 28mm F2.8D 62",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 28mm F2",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 28mm F3.5 PC (unshifted)",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 28mm F1.8G",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 28mm F1.4D",["Nikon F"],"定焦"],["尼康 Nikon","AF Zoom-Nikkor 28-80mm F3.3-5.6G",["Nikon F"],"变焦"],["尼康 Nikon","Lens Series E 28mm F2.8",["Nikon F"],"定焦"],["尼康 Nikon","AF Zoom-Nikkor 28-70mm F3.5-4.5D",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 28-105mm F3.5-4.5D IF",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 28-200mm F3.5-5.6D IF",["Nikon F"],"变焦"],["尼康 Nikon","AI-S 28mm F2.8",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 35mm F1.8 S",["Nikon Z"],"定焦"],["尼康 Nikon","Nikkor Z 35mm F1.4",["Nikon Z"],"定焦"],["尼康 Nikon","AF Zoom-Nikkor 35-70mm F2.8D",["Nikon F"],"变焦"],["尼康 Nikon","AI-S Nikkor 35mm F2",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 35mm F1.4",["Nikon F"],"定焦"],["尼康 Nikon","AF-S DX Nikkor 35mm F1.8G",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 35mm F2D 66",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 35mm F2.8 PC \"black knob\"",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 35mm F1.8G ED",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 35-70mm F2.8",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 35mm F1.4G",["Nikon F"],"定焦"],["尼康 Nikon","AF Zoom-Nikkor 35-70mm F3.3-4.5 N",["Nikon F"],"变焦"],["尼康 Nikon","Nikkor Z 40mm F2",["Nikon Z"],"定焦"],["尼康 Nikon","AF-S DX Micro Nikkor 40mm F2.8G",["Nikon F"],"微距"],["尼康 Nikon","Zoom-NIKKOR Auto 43-86mm F3.5",["Nikon F"],"变焦"],["尼康 Nikon","AI Nikkor 45mm F2.8 GN",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z MC 50mm F2.8",["Nikon Z"],"微距"],["尼康 Nikon","Nikkor Z 50mm F1.8 S",["Nikon Z"],"定焦"],["尼康 Nikon","Nikkor Z 50mm F1.2 S",["Nikon Z"],"定焦"],["尼康 Nikon","Nikkor Z DX 50-250mm F4.5-6.3 VR",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z 50mm F1.4",["Nikon Z"],"定焦"],["尼康 Nikon","AI-S Zoom-Nikkor 50-135mm F3.5",["Nikon F"],"变焦"],["尼康 Nikon","AF Nikkor 50mm F1.4D",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 50mm F1.4",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 50mm F1.8D",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 50mm F1.8",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor 50mm F2",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 50mm F1.2",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 50mm F1.8G",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 50mm F1.4G",["Nikon F"],"定焦"],["尼康 Nikon","Lens Series E 50mm F1.8",["Nikon F"],"定焦"],["尼康 Nikon","AI-S 50mm F1.4",["Nikon F"],"定焦"],["尼康 Nikon","AF-S DX Zoom-Nikkor 55-200mm F4-5.6G ED",["Nikon F"],"变焦"],["尼康 Nikon","AI Nikkor 55mm F1.2",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 55mm F2.8 Micro",["Nikon F"],"定焦"],["尼康 Nikon","AF-S DX Nikkor 55-300mm F4.5-5.6G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","Nikkor 55mm F3.5 Micro",["Nikon F"],"定焦"],["尼康 Nikon","AF-S DX Nikkor 55-200mm F4-5.6G ED VR II",["Nikon F"],"变焦"],["尼康 Nikon","AI-S Nikkor 58mm F1.2 Noct",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 58mm F1.4G",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 58mm F0.95 S Noct",["Nikon Z"],"定焦"],["尼康 Nikon","AF Micro-Nikkor 60mm F2.8D",["Nikon F"],"微距"],["尼康 Nikon","AF-S Micro Nikkor 60mm F2.8G ED",["Nikon F"],"微距"],["尼康 Nikon","Nikkor Z 70-200mm F2.8 VR S",["Nikon Z"],"变焦"],["尼康 Nikon","Nikkor Z 70-180mm F2.8",["Nikon Z"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 70-180mm F4.5-5.6D ED Micro",["Nikon F"],"变焦"],["尼康 Nikon","AF-S VR Zoom-Nikkor 70-200mm F2.8G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AI-S Zoom-Nikkor 70-210mm F4.5-5.6",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 70-210mm F4",["Nikon F"],"变焦"],["尼康 Nikon","AF Nikkor 70-210mm F4-5.6",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 70-300mm F4-5.6D ED",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 70-300mm F4-5.6G",["Nikon F"],"变焦"],["尼康 Nikon","AF-S VR Zoom-Nikkor 70-300mm F4.5-5.6G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S VR Zoom-Nikkor 70-200mm F4G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 70-200mm F2.8G ED VR II",["Nikon F"],"变焦"],["尼康 Nikon","AF-P DX Nikkor 70-300mm F4.5-6.3G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-P Nikkor 70-300mm F4.5-5.6E ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 70-200mm F2.8E FL ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 80-200mm F2.8D ED",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 80-200mm F2.8 ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 80-400mm F4.5-5.6G ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF Zoom-Nikkor 80-400mm F4.5-5.6D ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF VR Zoom-Nikkor 80-400mm F4.5-5.6D ED",["Nikon F"],"变焦"],["尼康 Nikon","AI 80-200mm F4.5 Zoom New",["Nikon F"],"变焦"],["尼康 Nikon","Nikkor Z 85mm F1.8 S",["Nikon Z"],"定焦"],["尼康 Nikon","Nikkor Z 85mm F1.2 S",["Nikon Z"],"定焦"],["尼康 Nikon","AF Nikkor 85mm F1.8D",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 85mm F1.8G",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 85mm F1.8 21",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 85mm F1.4G",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor AI-S 85mm F2.0",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 100-400mm F4.5-5.6 VR S",["Nikon Z"],"变焦"],["尼康 Nikon","Lens Series E 100mm F2.8",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z MC 105mm F2.8 VR S",["Nikon Z"],"微距"],["尼康 Nikon","AF Nikkor 105mm F2.8D",["Nikon F"],"定焦"],["尼康 Nikon","AF-S VR Micro-Nikkor 105mm F2.8G IF-ED",["Nikon F"],"微距"],["尼康 Nikon","AF Micro-Nikkor 105mm F2.8D",["Nikon F"],"微距"],["尼康 Nikon","AF DC-Nikkor 105mm F2D",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 105mm F2.5",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 105mm F1.4E ED",["Nikon F"],"定焦"],["尼康 Nikon","AI-S 105mm F2.5",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 135mm F1.8 S Plena",["Nikon Z"],"定焦"],["尼康 Nikon","AI-S Nikkor 135mm F2",["Nikon F"],"定焦"],["尼康 Nikon","AF DC-Nikkor 135mm F2D",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 135mm F2.8",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 135mm F3.5",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 180-600mm F5.6-6.3 VR",["Nikon Z"],"变焦"],["尼康 Nikon","AI-S Nikkor 180mm F2.8 ED",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 180mm F2.8D IF-ED",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 200mm F4",["Nikon F"],"定焦"],["尼康 Nikon","200-500mm F5.6",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 200-500mm F5.6E ED VR",["Nikon F"],"变焦"],["尼康 Nikon","AF-S VR Zoom-Nikkor 200-400mm F4G IF-ED",["Nikon F"],"变焦"],["尼康 Nikon","AF-S Nikkor 300mm F4E PF ED VR",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 300mm F4.5",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 300mm F4D IF-ED",["Nikon F"],"定焦"],["尼康 Nikon","AF Nikkor 300mm F4 IF-ED",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 400mm F4.5 VR S",["Nikon Z"],"定焦"],["尼康 Nikon","AF-S VR Nikkor 400mm F2.8G ED",["Nikon F"],"定焦"],["尼康 Nikon","AI-S Nikkor 400mm F3.5",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 400mm F2.8 TC VR S",["Nikon Z"],"定焦"],["尼康 Nikon","AI-S Nikkor 500mm F8 Reflex",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 500mm F5.6E PF ED VR",["Nikon F"],"定焦"],["尼康 Nikon","AF-S VR Nikkor 500mm F4G ED",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 600mm F6.3 VR S",["Nikon Z"],"定焦"],["尼康 Nikon","AF-S Nikkor 600mm F4G ED VR",["Nikon F"],"定焦"],["尼康 Nikon","AF-S Nikkor 600mm F4E FL ED VR",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 600mm F4 TC VR S",["Nikon Z"],"定焦"],["尼康 Nikon","AF-S Nikkor 800mm F5.6E FL ED VR",["Nikon F"],"定焦"],["尼康 Nikon","Nikkor Z 800mm F6.3 VR S",["Nikon Z"],"定焦"],["富士 Fujifilm","XF10-24mmF4 R OIS",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF10-24mmF4 R OIS WR",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF14mmF2.8 R",["Fujifilm X"],"定焦"],["富士 Fujifilm","XC15-45mmF3.5-5.6 OIS PZ",["Fujifilm X"],"变焦"],["富士 Fujifilm","XC16-50mmF3.5-5.6 OIS",["Fujifilm X"],"变焦"],["富士 Fujifilm","XC16-50mmF3.5-5.6 OIS II",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF16mmF1.4 R WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF16-55mmF2.8 R LM WR",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF16mmF2.8 R WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF16-80mmF4 R OIS WR",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF16-50mmF2.8-4.8 R LM WR",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF16-55mmF2.8 R LM WR II",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF18-55mmF2.8-4 R LM OIS",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF18mmF2 R",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF18-135mmF3.5-5.6R LM OIS WR",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF 18mm F1.4",["Fujifilm X"],"定焦"],["富士 Fujifilm","GF 20-35mm F4",["Fujifilm G"],"变焦"],["富士 Fujifilm","XF23mmF1.4 R",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF23mmF2 R WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","GF23mmF4 R LM WR",["Fujifilm G"],"定焦"],["富士 Fujifilm","XF23mmF1.4 R LM WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF27mmF2.8 R WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF30mmF2.8 R LM WR Macro",["Fujifilm X"],"微距"],["富士 Fujifilm","GF 30mm F3.5",["Fujifilm G"],"定焦"],["富士 Fujifilm","GF 32-64mm F4",["Fujifilm G"],"变焦"],["富士 Fujifilm","XF33mmF1.4 R LM WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF35mmF1.4 R",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF35mmF2 R WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","XC35mmF2",["Fujifilm X"],"定焦"],["富士 Fujifilm","GF35-70mmF4.5-5.6 WR",["Fujifilm G"],"变焦"],["富士 Fujifilm","GF45mmF2.8 R WR",["Fujifilm G"],"定焦"],["富士 Fujifilm","GF 45-100mm F4",["Fujifilm G"],"变焦"],["富士 Fujifilm","XC50-230mmF4.5-6.7 OIS",["Fujifilm X"],"变焦"],["富士 Fujifilm","XC50-230mmF4.5-6.7 OIS II",["Fujifilm X"],"变焦"],["富士 Fujifilm","XF50mmF2 R WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF50-140mmF2.8 R LM OIS WR",["Fujifilm X"],"变焦"],["富士 Fujifilm","GF50mmF3.5 R LM WR",["Fujifilm G"],"定焦"],["富士 Fujifilm","XF55-200mmF3.5-4.8 R LM OIS",["Fujifilm X"],"变焦"],["富士 Fujifilm","GF55mmF1.7 R WR",["Fujifilm G"],"定焦"],["富士 Fujifilm","XF56mmF1.2 R APD",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF56mmF1.2 R",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF56mmF1.2 R WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF60mmF2.4 R Macro",["Fujifilm X"],"微距"],["富士 Fujifilm","GF63mmF2.8 R WR",["Fujifilm G"],"定焦"],["富士 Fujifilm","XF70-300mmF4-5.6 R LM OIS WR",["Fujifilm X"],"变焦"],["富士 Fujifilm","GF80mmF1.7 R WR",["Fujifilm G"],"定焦"],["富士 Fujifilm","XF 80mm F2.8 Macro",["Fujifilm X"],"微距"],["富士 Fujifilm","XF90mmF2 R LM WR",["Fujifilm X"],"定焦"],["富士 Fujifilm","XF100-400mmF4.5-5.6 R LM OIS WR",["Fujifilm X"],"变焦"],["富士 Fujifilm","GF 100-200mm F5.6",["Fujifilm G"],"变焦"],["富士 Fujifilm","GF110mmF2 R LM WR",["Fujifilm G"],"定焦"],["富士 Fujifilm","GF 120mm F4 Macro",["Fujifilm G"],"微距"],["富士 Fujifilm","GF 250mm F4",["Fujifilm G"],"定焦"],["富士 Fujifilm","GF 500mm F5.6",["Fujifilm G"],"定焦"],["徕卡 Leica","Summicron-TL 1:2/23 Asph.",["Leica L"],"定焦"],["徕卡 Leica","Summilux-TL 1:1.4/35 Asph.",["Leica L"],"定焦"],["徕卡 Leica","Elmarit-TL 1:2.8/18 Asph.",["Leica L"],"定焦"],["徕卡 Leica","Vario-Elmarit-SL 1:2.8/24-70 Asph.",["Leica L"],"定焦"],["徕卡 Leica","APO-Summicron-SL 1:2/50 Asph.",["Leica L"],"定焦"],["徕卡 Leica","APO-Summicron-SL 1:2/35 Asph.",["Leica L"],"定焦"],["徕卡 Leica","Vario-Elmarit-SL 1:2.8-4/24-90 ASPH.",["Leica L"],"定焦"],["徕卡 Leica","Elmarit-M 1:2.8/28 Asph.",["Leica M"],"定焦"],["徕卡 Leica","Elmarit-M 1:2.8/90",["Leica M"],"定焦"],["徕卡 Leica","Summicron-M 1:2/50",["Leica M"],"定焦"],["徕卡 Leica","Summicron-M 1:2/28 Asph.",["Leica M"],"定焦"],["徕卡 Leica","Summicron-M 1:2/35 Asph.",["Leica M"],"定焦"],["徕卡 Leica","APO-Summicron-M 1:2/75 Asph.",["Leica M"],"定焦"],["徕卡 Leica","Vario-Elmarit-SL 24-70mm F2.8",["Leica L"],"变焦"],["徕卡 Leica","Vario-Elmarit-SL 24-90mm F2.8-4",["Leica L"],"变焦"],["徕卡 Leica","Summicron-M 28mm F2",["Leica M"],"定焦"],["徕卡 Leica","Summicron-M 35mm F2",["Leica M"],"定焦"],["徕卡 Leica","Summilux-M 35mm F1.4",["Leica M"],"定焦"],["徕卡 Leica","APO-Summicron-SL 35mm F2",["Leica L"],"定焦"],["徕卡 Leica","Summicron-R 35mm F2",["Leica R"],"定焦"],["徕卡 Leica","Summicron-M 50mm F2",["Leica M"],"定焦"],["徕卡 Leica","Summilux-M 50mm F1.4",["Leica M"],"定焦"],["徕卡 Leica","Noctilux-M 50mm F0.95",["Leica M"],"定焦"],["徕卡 Leica","APO-Summicron-SL 50mm F2",["Leica L"],"定焦"],["徕卡 Leica","Summicron-R 50mm F2",["Leica R"],"定焦"],["徕卡 Leica","Summarit-M 75mm F2.4",["Leica M"],"定焦"],["徕卡 Leica","APO-Summicron-SL 75mm F2",["Leica L"],"定焦"],["徕卡 Leica","APO-Summicron-M 90mm F2",["Leica M"],"定焦"],["徕卡 Leica","Elmarit-R 90mm F2.8",["Leica R"],"定焦"],["哈苏 Hasselblad","XCD 20-35mm F3.2-4.5 E",["Hasselblad X"],"变焦"],["哈苏 Hasselblad","XCD 21mm F4",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","HCD 24mm F4.8",["Hasselblad H"],"定焦"],["哈苏 Hasselblad","XCD 25mm F2.5 V",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","XCD 28mm F4 P",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","HCD 28mm F4",["Hasselblad H"],"定焦"],["哈苏 Hasselblad","CF F-Distagon 30mm F3.5",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","XCD 30mm F3.5",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","XPan 30mm F5.6",["XPan"],"定焦"],["哈苏 Hasselblad","XCD 35-75mm F3.5-4.5",["Hasselblad X"],"变焦"],["哈苏 Hasselblad","XCD 35-100mm F2.8-4 E",["Hasselblad X"],"变焦"],["哈苏 Hasselblad","HC 35mm F3.5",["Hasselblad H"],"定焦"],["哈苏 Hasselblad","HCD 35-90mm F4-5.6",["Hasselblad H"],"变焦"],["哈苏 Hasselblad","XCD 38mm F2.5 V",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","CF Distagon 40mm F4 FLE",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","XCD 45mm F3.5",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","XCD 45mm F4 P",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","XPan 45mm F4",["XPan"],"定焦"],["哈苏 Hasselblad","CF Distagon 50mm F4",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CF Distagon 50mm F4 FLE",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","C Distagon 50mm F4",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","HC 50mm F3.5 II",["Hasselblad H"],"定焦"],["哈苏 Hasselblad","HC 50-110mm F3.5-4.5",["Hasselblad H"],"变焦"],["哈苏 Hasselblad","XCD 55mm F2.5 V",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","CF Distagon 60mm F3.5",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CB Distagon 60mm F3.5",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","XCD 65mm F2.8",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","XCD 75mm F3.4 P",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","CF Planar 80mm F2.8",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CB Planar 80mm F2.8",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CFE Planar 80mm F2.8",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","C Planar 80mm F2.8",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","XCD 80mm F1.9",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","HC 80mm F2.8",["Hasselblad H"],"定焦"],["哈苏 Hasselblad","XCD 90mm F3.2",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","XCD 90mm F2.5 V",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","XPan 90mm F4",["XPan"],"定焦"],["哈苏 Hasselblad","CF Planar 100mm F3.5",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CFi Planar 100mm F3.5",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","HC 100mm F2.2",["Hasselblad H"],"定焦"],["哈苏 Hasselblad","CF Makro-Planar 120mm F4",["Hasselblad V"],"微距"],["哈苏 Hasselblad","CFi Makro-Planar 120mm F4",["Hasselblad V"],"微距"],["哈苏 Hasselblad","C S-Planar 120mm F5.6",["Hasselblad V"],"微距"],["哈苏 Hasselblad","XCD 120mm F3.5 Macro",["Hasselblad X"],"微距"],["哈苏 Hasselblad","HC Macro 120mm F4 II",["Hasselblad H"],"微距"],["哈苏 Hasselblad","XCD 135mm F2.8",["Hasselblad X"],"定焦"],["哈苏 Hasselblad","Schneider Variogon CF 140-280mm F5.6",["Hasselblad V"],"变焦"],["哈苏 Hasselblad","CF Sonnar 150mm F4",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CFi Sonnar 150mm F4",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","C Sonnar 150mm F4",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","HC 150mm F3.2 N",["Hasselblad H"],"定焦"],["哈苏 Hasselblad","CB Tessar 160mm F4.8",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CF Sonnar 180mm F4",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CFi Sonnar 180mm F4",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","HC 210mm F4",["Hasselblad H"],"定焦"],["哈苏 Hasselblad","CF Sonnar 250mm F5.6",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CF Superachromat 250mm F5.6",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","C Sonnar 250mm F5.6",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","HC 300mm F4.5",["Hasselblad H"],"定焦"],["哈苏 Hasselblad","CF Tele-Tessar 350mm F5.6",["Hasselblad V"],"定焦"],["哈苏 Hasselblad","CF Tele-Apotessar 500mm F8",["Hasselblad V"],"定焦"],["蔡司 Zeiss","Carl Zeiss Jena 1Q Biotar 1:2 f=58mm T",["M42"],"定焦"],["蔡司 Zeiss","Carl Zeiss Planar T* 1.4/50 ZF.2",["Canon EF","Nikon F","Pentax K"],"定焦"],["蔡司 Zeiss","Carl Zeiss Distagon T* 2/35 ZF.2",["Canon EF","Nikon F","Pentax K"],"定焦"],["蔡司 Zeiss","Makro-Planar T* 2/100 ZF.2",["Canon EF","Nikon F","Pentax K"],"微距"],["蔡司 Zeiss","Carl Zeiss Jena Triotar-v2 135mm F4",["M42"],"定焦"],["蔡司 Zeiss","Carl Zeiss Distagon T* 2.8/21 ZF.2",["Canon EF","Nikon F","Pentax K"],"定焦"],["蔡司 Zeiss","Carl Zeiss Distagon T* 3.5/18 ZF.2",["Canon EF","Nikon F","Pentax K"],"定焦"],["蔡司 Zeiss","Touit 12mm F2.8",["Fujifilm X","Sony E"],"定焦"],["蔡司 Zeiss","Batis 18mm F2.8",["Sony E"],"定焦"],["蔡司 Zeiss","Distagon 18mm F4",["Sony E"],"定焦"],["蔡司 Zeiss","Carl Zeiss Jena Flektogon 20mm F4",["M42"],"定焦"],["蔡司 Zeiss","E 21mm F2.8",["Sony E"],"定焦"],["蔡司 Zeiss","E 25mm F2",["Sony E"],"定焦"],["蔡司 Zeiss","Batis 25mm F2",["Sony E"],"定焦"],["蔡司 Zeiss","Distagon T* 25mm F2.8 ZF.2",["Nikon F","Pentax K"],"定焦"],["蔡司 Zeiss","Distagon 28mm F2.8 MMJ",["Sony E"],"定焦"],["蔡司 Zeiss","Touit 32mm F1.8",["Fujifilm X","Sony E"],"定焦"],["蔡司 Zeiss","Carl Zeiss Jena Flektogon 35mm F2.4",["M42"],"定焦"],["蔡司 Zeiss","E 50mm F2",["Sony E"],"定焦"],["蔡司 Zeiss","Planar 50mm F1.7 AEJ",["Sony E"],"定焦"],["蔡司 Zeiss","Milvus 50mm F1.4",["Canon EF","Nikon F"],"定焦"],["蔡司 Zeiss","Touit 50mm F2.8 Macro",["Fujifilm X"],"微距"],["蔡司 Zeiss","Carl Zeiss Jena Tessar 50mm F2.8",["M42"],"定焦"],["蔡司 Zeiss","Carl Zeiss Jena Pancolar 50mm F1.8",["M42"],"定焦"],["蔡司 Zeiss","Planar T* 50mm F1.4",["Contax/Yashica"],"定焦"],["蔡司 Zeiss","Carl Zeiss Jena Biotar 58mm F2",["M42"],"定焦"],["蔡司 Zeiss","E 85mm F1.8",["Sony E"],"定焦"],["蔡司 Zeiss","Sonnar 85mm F2.8 AEJ",["Sony E"],"定焦"],["蔡司 Zeiss","Otus 85mm F1.4",["Canon EF","Nikon F"],"定焦"],["蔡司 Zeiss","Batis 85mm F1.8",["Sony E"],"定焦"],["蔡司 Zeiss","Sonnar T* 85mm F2.8",["Contax/Yashica"],"定焦"],["蔡司 Zeiss","Makro-Planar 100mm F2",["Canon EF","Nikon F"],"微距"],["蔡司 Zeiss","Carl Zeiss Jena Sonnar 135mm F3.5",["M42"],"定焦"],["蔡司 Zeiss","Carl Zeiss Sonnar T* 180mm F2.8 MMJ",["Contax/Yashica"],"定焦"],["宾得 Pentax","smc Pentax-M Macro 1:4 50mm",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-M Macro 1:4 100mm",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-DA Fish-Eye 10-17mm F3.5-4.5 ED IF",["Pentax K"],"变焦"],["宾得 Pentax","HD Pentax-DA* 11-18mm F2.8 ED DC AW",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA 12-24mm F4 ED AL IF",["Pentax K"],"变焦"],["宾得 Pentax","smc PENTAX-DA 14mm F2.8 ED[IF]",["Pentax K"],"微距"],["宾得 Pentax","HD Pentax-D FA 15-30mm F2.8 ED SDM WR",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA 15mm F4 ED AL Limited",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-DA 16-45mm F4 ED AL",["Pentax K"],"变焦"],["宾得 Pentax","HD Pentax-DA 16-85mm F3.5-5.6 ED DC WR",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA* 16-50mm F2.8 ED AL IF SDM",["Pentax K"],"变焦"],["宾得 Pentax","HD Pentax DA* 16-50mm F2.8 ED PLM AW",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA 17-70mm F4 AL [IF] SDM",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA 18-55mm F3.5-5.6 AL",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA 18-55mm F3.5-5.6 AL II L WR",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA 18-135mm F3.5-5.6 ED AL IF DC WR",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA 18-250mm F3.5-6.3 ED AL [IF]",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA L 18-50mm F4-5.6 DC WR RE",["Pentax K"],"变焦"],["宾得 Pentax","HD Pentax-DA 18-50mm F4-5.6 DC WR RE",["Pentax K"],"变焦"],["宾得 Pentax","HD Pentax-DA 20-40mm F2.8-4 ED Limited DC WR",["Pentax K"],"变焦"],["宾得 Pentax","HD Pentax-DA 21mm F3.2 ED AL Limited",["Pentax K"],"定焦"],["宾得 Pentax","smc Pentax-DA 21mm F3.2 AL Limited",["Pentax K"],"微距"],["宾得 Pentax","HD Pentax-D FA 24-70mm F2.8 ED SDM WR",["Pentax K"],"变焦"],["宾得 Pentax","Pentax-F 28-80mm F3.5-4.5",["Pentax K"],"变焦"],["宾得 Pentax","HD Pentax-D FA 28-105mm F3.5-5.6 ED DC WR",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-FA 28mm F2.8 AL",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-A 28mm 1:2.8",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-M 28mm 1:3.5",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-FA 28-70mm F4 AL",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-F 28mm F2.8",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-M 28mm F2.8",["Pentax K"],"微距"],["宾得 Pentax","Super-Multi-Coated Takumar 28mm F3.5",["M42"],"定焦"],["宾得 Pentax","smc Pentax K 30mm F2.8",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-FA 31mm F1.8 AL Limited",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-DA 35mm F2.4 AL",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-M 35mm 1:2",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-DA 35mm F2.8 Macro Limited",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-F 35-80mm F4-5.6",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-F ZOOM 35-70mm F3.5-4.5",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA 40mm F2.8 Limited",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-DA 40mm F2.8 XS",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-FA 43mm F1.9 Limited",["Pentax K"],"微距"],["宾得 Pentax","FA 45-85mm F4.5",["Pentax 645"],"变焦"],["宾得 Pentax","smc Pentax-DA 50-200mm F4-5.6 DA ED",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-M 50mm F1.7",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-M 50mm F2",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-DA* 50-135mm F2.8 ED IF SDM",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-FA 50mm F1.4",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-A 50mm F1.7",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-DA 50mm F1.8",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-DA L 50-200mm F4-5.6 ED WR",["Pentax K"],"变焦"],["宾得 Pentax","Super-Takumar 50mm F1.4",["M42"],"定焦"],["宾得 Pentax","SMC Takumar 50mm F1.4",["M42","Sony E"],"微距"],["宾得 Pentax","smc Pentax-A 50mm F1.4",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-M 50mm F1.4",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-FA 50mm F1.7",["Pentax K"],"微距"],["宾得 Pentax","HD Pentax-DA 55-300mm F4-5.8 ED WR",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA 55-300mm F4-5.8 ED",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA L 55-300mm F4-5.8 ED",["Pentax K"],"变焦"],["宾得 Pentax","Super-Takumar 55mm F1.8",["M42"],"定焦"],["宾得 Pentax","HD Pentax-DA 55-300mm F4.5-6.3 ED PLM WR RE",["Pentax K"],"变焦"],["宾得 Pentax","smc Pentax-DA* 55mm F1.4 SDM",["Pentax K"],"微距"],["宾得 Pentax","SMC 55mm F4",["Pentax 67"],"微距"],["宾得 Pentax","D FA 55mm F2.8",["Pentax 645"],"定焦"],["宾得 Pentax","smc Pentax DA* 60-250mm F4 [IF] SDM",["Pentax K"],"变焦"],["宾得 Pentax","HD Pentax-D FA* 70-200mm F2.8 ED DC AW",["Pentax K"],"变焦"],["宾得 Pentax","HD Pentax-DA 70mm F2.4 Limited",["Pentax K"],"定焦"],["宾得 Pentax","smc Pentax-DA 70mm F2.4 Limited",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-M 75-150mm F4",["Pentax K"],"变焦"],["宾得 Pentax","FA 75mm F2.8",["Pentax 645"],"定焦"],["宾得 Pentax","smc Pentax-FA 77mm F1.8 Limited",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-M 80-200mm F4.5",["Pentax K"],"变焦"],["宾得 Pentax","FA 80-160mm F4.5",["Pentax 645"],"变焦"],["宾得 Pentax","SMC 90mm F2.8",["Pentax 67"],"微距"],["宾得 Pentax","smc Pentax-D FA Macro 100mm F2.8 WR",["Pentax K"],"微距"],["宾得 Pentax","SMC 105mm F2.4",["Pentax 67"],"微距"],["宾得 Pentax","FA Macro 120mm F4",["Pentax 645"],"微距"],["宾得 Pentax","Takumar 135mm F2.5 Bayonet",["Pentax K"],"定焦"],["宾得 Pentax","smc Pentax Takumar 135mm F2.5 (V2/43812)",["M42"],"微距"],["宾得 Pentax","smc Pentax-M 135mm F3.5",["Pentax K"],"微距"],["宾得 Pentax","smc Pentax-M 150mm F3.5",["Pentax K"],"微距"],["宾得 Pentax","HD Pentax-D FA 150-450mm F4.5-5.6 ED DC AW",["Pentax K"],"变焦"],["宾得 Pentax","SMC 165mm F2.8",["Pentax 67"],"微距"],["宾得 Pentax","smc Pentax-M 200mm F4",["Pentax K"],"微距"],["宾得 Pentax","SMC 200mm F4",["Pentax 67"],"微距"],["宾得 Pentax","Super-Multi-Coated Takumar 400mm F5.6",["M42"],"定焦"],["玛米亚 Mamiya","35mm F3.5",["Mamiya 645"],"定焦"],["玛米亚 Mamiya","N 43mm F4.5",["Mamiya 7"],"定焦"],["玛米亚 Mamiya","Sekor Z 50mm F4.5",["RZ67"],"定焦"],["玛米亚 Mamiya","Sekor C 50mm F4.5",["RB67"],"定焦"],["玛米亚 Mamiya","N 50mm F4.5",["Mamiya 7"],"定焦"],["玛米亚 Mamiya","G 50mm F4",["Mamiya 6"],"定焦"],["玛米亚 Mamiya","55-110mm F4.5",["Mamiya 645"],"变焦"],["玛米亚 Mamiya","Mamiya/Sekor SX 55mm F1.8",["M42"],"定焦"],["玛米亚 Mamiya","Sekor Z 65mm F4",["RZ67"],"定焦"],["玛米亚 Mamiya","N 65mm F4",["Mamiya 7"],"定焦"],["玛米亚 Mamiya","G 75mm F3.5",["Mamiya 6"],"定焦"],["玛米亚 Mamiya","Sekor C 80mm F2.8",["Mamiya 645"],"定焦"],["玛米亚 Mamiya","N 80mm F4",["Mamiya 7"],"定焦"],["玛米亚 Mamiya","Sekor C 80mm F1.9",["Mamiya 645"],"定焦"],["玛米亚 Mamiya","Sekor Z 90mm F3.5",["RZ67"],"定焦"],["玛米亚 Mamiya","Sekor C 90mm F3.8",["RB67"],"定焦"],["玛米亚 Mamiya","Sekor Z 110mm F2.8",["RZ67"],"定焦"],["玛米亚 Mamiya","120mm F32.0-4.0",["Mamiya 645"],"定焦"],["玛米亚 Mamiya","Sekor C 127mm F3.8",["RB67"],"定焦"],["玛米亚 Mamiya","Sekor Z Macro 140mm F4.5",["RZ67"],"微距"],["玛米亚 Mamiya","150mm F32.0-3.5",["Mamiya 645"],"定焦"],["玛米亚 Mamiya","N 150mm F4.5",["Mamiya 7"],"定焦"],["玛米亚 Mamiya","G 150mm F4.5",["Mamiya 6"],"定焦"],["玛米亚 Mamiya","Sekor Z 180mm F4.5",["RZ67"],"定焦"],["玛米亚 Mamiya","Sekor C 180mm F4.5",["RB67"],"定焦"],["玛米亚 Mamiya","N 210mm F8",["Mamiya 7"],"定焦"],["松下 Panasonic","Lumix G Vario 7-14mm F4.0 Asph.",["M4/3"],"变焦"],["松下 Panasonic","LEICA DG 8-18mm F2.8-4.0",["M4/3"],"变焦"],["松下 Panasonic","LEICA DG SUMMILUX 9mm F1.7",["M4/3"],"定焦"],["松下 Panasonic","LEICA DG 10-25mm F1.7",["M4/3"],"变焦"],["松下 Panasonic","Lumix G Vario 12-60mm F3.5-5.6 Asph. Power OIS",["M4/3"],"变焦"],["松下 Panasonic","Lumix G X Vario 12-35mm F2.8 Asph. Power OIS",["M4/3"],"变焦"],["松下 Panasonic","Lumix G X Vario 12-35mm F2.8 II Asph. Power OIS",["M4/3"],"变焦"],["松下 Panasonic","Lumix G Vario 12-32mm F3.5-5.6 Asph. Mega OIS",["M4/3"],"变焦"],["松下 Panasonic","LEICA DG 12-60mm F2.8-4.0",["M4/3"],"变焦"],["松下 Panasonic","Lumix G 14mm F2.5 Asph.",["M4/3"],"定焦"],["松下 Panasonic","Lumix G X Vario PZ 14-42mm F3.5-5.6 Asph. Power OIS",["M4/3"],"变焦"],["松下 Panasonic","Lumix G Vario 14-42mm F3.5-5.6 II Asph. Mega OIS",["M4/3"],"变焦"],["松下 Panasonic","Lumix G Vario 14-45mm F3.5-5.6 Asph. Mega OIS",["M4/3"],"变焦"],["松下 Panasonic","Lumix G Vario HD 14-140mm F4.0-5.8 Asph. Mega OIS",["M4/3"],"变焦"],["松下 Panasonic","Lumix G 14mm F2.5 II",["M4/3"],"定焦"],["松下 Panasonic","Lumix G Vario 14-140mm F3.5-5.6",["M4/3"],"变焦"],["松下 Panasonic","Lumix G Vario 14-140mm F3.5-5.6 II",["M4/3"],"变焦"],["松下 Panasonic","Leica D Vario-Elmar 14-150mm F3.5-5.6 Asph. OIS",["4/3"],"变焦"],["松下 Panasonic","Lumix S 14-28mm F4-5.6",["Leica L"],"变焦"],["松下 Panasonic","Leica DG Summilux 15mm F1.7 Asph.",["M4/3"],"定焦"],["松下 Panasonic","Lumix S 16-35mm F4",["Leica L"],"变焦"],["松下 Panasonic","LUMIX S 18-40mm F4.5-6.3",["Leica L"],"变焦"],["松下 Panasonic","Lumix G 20mm F1.7 Asph.",["M4/3"],"定焦"],["松下 Panasonic","Lumix G 20mm F1.7 II Asph.",["M4/3"],"定焦"],["松下 Panasonic","Lumix S 20-60mm F3.5-5.6",["Leica L"],"变焦"],["松下 Panasonic","Lumix S 24mm F1.8",["Leica L"],"定焦"],["松下 Panasonic","LUMIX S 24-60mm F2.8",["Leica L"],"变焦"],["松下 Panasonic","LUMIX S 24-105mm F4",["Leica L"],"变焦"],["松下 Panasonic","Lumix S Pro 24-70mm F2.8",["Leica L"],"变焦"],["松下 Panasonic","Leica DG Summilux 25mm F1.4 Asph.",["M4/3"],"定焦"],["松下 Panasonic","Leica DG Summilux 25mm F1.4 II",["M4/3"],"定焦"],["松下 Panasonic","Lumix G 25mm F1.7 Asph.",["M4/3"],"定焦"],["松下 Panasonic","Leica D Summilux 25mm F1.4 Asph.",["M4/3"],"定焦"],["松下 Panasonic","LUMIX S 28-200mm F4-7.1",["Leica L"],"变焦"],["松下 Panasonic","Lumix G Macro 30mm F2.8",["M4/3"],"微距"],["松下 Panasonic","LUMIX G VARIO 35-100mm F2.8",["M4/3"],"变焦"],["松下 Panasonic","LUMIX G VARIO 35-100mm F2.8II",["M4/3"],"变焦"],["松下 Panasonic","Lumix G Vario 35-100mm F4.0-5.6 Asph. Mega OIS",["M4/3"],"变焦"],["松下 Panasonic","Lumix S 35mm F1.8",["Leica L"],"定焦"],["松下 Panasonic","Lumix S 40mm F2",["Leica L"],"定焦"],["松下 Panasonic","LEICA DG NOCTICRON 42.5mm F1.2",["M4/3"],"定焦"],["松下 Panasonic","Lumix G 42.5mm F1.7",["M4/3"],"定焦"],["松下 Panasonic","Lumix G Vario 45-200mm F4.0-5.6 Mega OIS",["M4/3"],"变焦"],["松下 Panasonic","Lumix G Vario 45-200mm F4.0-5.6 II",["M4/3"],"变焦"],["松下 Panasonic","Lumix G Vario 45-150mm F4.0-5.6 Asph. Mega OIS",["M4/3"],"变焦"],["松下 Panasonic","Leica DG Macro-Elmarit 45mm F2.8",["M4/3"],"微距"],["松下 Panasonic","Lumix G X Vario PZ 45-175mm F4.0-5.6 Asph. Power OIS",["M4/3"],"变焦"],["松下 Panasonic","LUMIX S 50mm F1.8",["Leica L"],"定焦"],["松下 Panasonic","LEICA DG 50-200mm F2.8-4.0",["M4/3"],"变焦"],["松下 Panasonic","Lumix S 50mm F1.4",["Leica L"],"定焦"],["松下 Panasonic","Lumix S 70-300mm F4.5-5.6",["Leica L"],"变焦"],["松下 Panasonic","Lumix S 85mm F1.8",["Leica L"],"定焦"],["松下 Panasonic","Lumix G Vario 100-300mm F4.0-5.6 Mega OIS",["M4/3"],"变焦"],["松下 Panasonic","LUMIX G VARIO 100-300mm F4.0-5.6II",["M4/3"],"变焦"],["松下 Panasonic","LEICA DG 100-400mm F4.0-6.3",["M4/3"],"变焦"],["松下 Panasonic","LUMIX S 100mm F2.8 MACRO",["Leica L"],"微距"],["奥林巴斯 Olympus","M.Zuiko Digital ED 7-14mm F2.8 Pro",["M4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital ED 7-14mm F4.0",["4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 8mm F1.8 Fisheye Pro",["M4/3"],"定焦"],["奥林巴斯 Olympus","M.8-25mm F4.0",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 9-18mm F4.0-5.6",["M4/3"],"变焦"],["奥林巴斯 Olympus","9mm Body Cap Lens Fisheye",["M4/3"],"定焦"],["奥林巴斯 Olympus","Zuiko Digital ED 9-18mm F4.0-5.6",["4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital 11-22mm F2.8-3.5",["4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 12mm F2.0",["M4/3"],"定焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 12-50mm F3.5-6.3 EZ",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 12-40mm F2.8 Pro",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 12-100mm F4.0 IS Pro",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.12-200mm F3.5-6.3",["M4/3"],"变焦"],["奥林巴斯 Olympus","OM 12-45mm F4.0",["M4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital ED 12-60mm F2.8-4.0 SWD",["4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 14-42mm F3.5-5.6",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 14-42mm F3.5-5.6 L",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital 14-42mm F3.5-5.6 II",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 14-42mm F3.5-5.6 II R",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 14-150mm F4.0-5.6",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 14-150mm F4.0-5.6 II",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 14-42mm F3.5-5.6 EZ",["M4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital ED 14-42mm F3.5-5.6",["4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital 14-45mm F3.5-5.6",["4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital 14-54mm F2.8-3.5",["4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital ED 14-35mm F2.0 SWD",["4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital 17mm F2.8 Pancake",["M4/3"],"定焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 17mm F1.2 Pro",["M4/3"],"定焦"],["奥林巴斯 Olympus","M.Zuiko Digital 17mm F1.8",["M4/3"],"定焦"],["奥林巴斯 Olympus","OM 17mm F1.8 II",["M4/3"],"定焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 25mm F1.2 Pro",["M4/3"],"定焦"],["奥林巴斯 Olympus","M.Zuiko Digital 25mm F1.8",["M4/3"],"定焦"],["奥林巴斯 Olympus","Zuiko Digital 25mm F2.8",["4/3"],"定焦"],["奥林巴斯 Olympus","Zuiko 28mm F2.8",["Olympus OM"],"定焦"],["奥林巴斯 Olympus","M.30mm F3.5 Macro",["M4/3"],"微距"],["奥林巴斯 Olympus","Zuiko Digital 35mm F3.5 Macro",["4/3"],"微距"],["奥林巴斯 Olympus","Zuiko Digital Pro ED 35-100mm F2.0",["4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 40-150mm F4.0-5.6 R",["M4/3"],"变焦"],["奥林巴斯 Olympus","M.40-150mm F2.8",["M4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital 40-150mm F3.5-4.5",["4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital ED 40-150mm F4.0-5.6",["4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 45mm F1.2 Pro",["M4/3"],"定焦"],["奥林巴斯 Olympus","M.Zuiko Digital 45mm F1.8",["M4/3"],"定焦"],["奥林巴斯 Olympus","Zuiko Digital ED 50-200mm F2.8-3.5",["4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital ED 50-200mm F2.8-3.5 SWD",["4/3"],"变焦"],["奥林巴斯 Olympus","Zuiko Digital ED 50mm F2.0 Macro",["4/3"],"微距"],["奥林巴斯 Olympus","Zuiko 50mm F1.8",["Olympus OM"],"定焦"],["奥林巴斯 Olympus","OM-System Zuiko Auto-S 50 mm F1.8 (Vers. S/N 5хххххх)",["Olympus OM"],"定焦"],["奥林巴斯 Olympus","Zuiko 50mm F1.4",["Olympus OM"],"定焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 60mm F2.8 Macro",["M4/3"],"微距"],["奥林巴斯 Olympus","Zuiko Digital 70-300mm F4.0-5.6",["4/3"],"变焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 75mm F1.8",["M4/3"],"定焦"],["奥林巴斯 Olympus","M.Zuiko Digital ED 75-300mm F4.8-6.7 II",["M4/3"],"变焦"],["唯卓仕 Viltrox","AF 9mm F2.8",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 13mm F1.4",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 14mm F4.0",["Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","15mm F1.7",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","16mm F1.8",["Leica L","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","PFU RBMH 20mm F1.8 ASPH",["Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 20mm F2.8",["Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","23mmF1.4XM",["Fujifilm X","Leica L","Nikon Z"],"定焦"],["唯卓仕 Viltrox","23mm F1.4",["Sony E"],"定焦"],["唯卓仕 Viltrox","AF 24mm F1.8",["Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","25mm F1.7",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 27mm F1.2",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 33mm F1.4",["Canon EF","Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 35mm F1.8",["Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","35mm F1.7",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 50mm F1.8",["Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 56/1.4",["Canon EF","Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 56mm F1.2",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 56mm F1.7",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 75mm F1.2 Pro",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["唯卓仕 Viltrox","AF 85mm F1.8",["Nikon Z"],"定焦"],["唯卓仕 Viltrox","AF 85mm F1.8 II",["Fujifilm X","Sony E"],"定焦"],["福伦达 Voigtlander","Heliar-Hyper Wide 10mm F5.6",["Sony E"],"定焦"],["福伦达 Voigtlander","Super Wide-Heliar 15mm F4.5 III",["Sony E"],"定焦"],["福伦达 Voigtlander","Color Skopar 20mm F3.5 SLII Aspherical",["Canon EF","Nikon F","Pentax K"],"定焦"],["福伦达 Voigtlander","Nokton 25mm F0.95 II",["M4/3"],"定焦"],["福伦达 Voigtlander","Nokton 28mm F1.5 Aspherical",["Leica M","Nikon Z","Sony E"],"定焦"],["福伦达 Voigtlander","35mm F2",["Nikon Z"],"定焦"],["福伦达 Voigtlander","Nokton 35mm F1.4",["Leica M"],"定焦"],["福伦达 Voigtlander","Ultron 40mm F2 SLII Aspherical",["Nikon F"],"定焦"],["福伦达 Voigtlander","Nokton 40mm F1.2",["Leica M"],"定焦"],["福伦达 Voigtlander","APO-Lanthar 50mm F2 Aspherical",["Nikon Z","Sony E"],"定焦"],["福伦达 Voigtlander","Color-Ultron 50mm F1.8",["M42"],"定焦"],["福伦达 Voigtlander","Nokton 50mm F1.2",["Leica M"],"定焦"],["福伦达 Voigtlander","Nokton 58mm F1.4 SLII",["Nikon F","Pentax K"],"定焦"],["三阳 Samyang","7.5mm F3.5 UMC Fish-eye MFT",["M4/3"],"微距"],["三阳 Samyang","8mm F2.8 UMC Fish-eye",["Fujifilm X","Samsung NX","Sony E"],"微距"],["三阳 Samyang","8mm F3.5 Fish-Eye CS",["4/3","Canon EF","Fujifilm X","M4/3","Nikon F","Pentax K","Samsung NX","Sony A","Sony E"],"定焦"],["三阳 Samyang","XP 10mm F3.5",["Canon EF"],"定焦"],["三阳 Samyang","10mm F2.8 ED AS NCS CS",["Canon EF","Canon EF-M","Fujifilm X","M4/3","Nikon F","Pentax K","Samsung NX","Sony A","Sony E"],"定焦"],["三阳 Samyang","12mm F2.0 NCS CS",["Canon EF-M","Fujifilm X","M4/3","Samsung NX","Sony E"],"定焦"],["三阳 Samyang","AF 12mm F2.0",["Fujifilm X","Sony E"],"定焦"],["三阳 Samyang","12mm F3.1 VDSLR ED AS NCS Fish-eye",["Nikon F"],"定焦"],["三阳 Samyang","12mm F2.8 Fish-Eye ED AS NCS",["Canon EF","Nikon F","Sony E"],"定焦"],["三阳 Samyang","AF 14mm F2.8",["Canon EF","Nikon F","Sony E"],"定焦"],["三阳 Samyang","14mm F2.8 AE ED AS IF UMC",["4/3","Canon EF","Canon EF-M","Fujifilm X","M4/3","Nikon F","Pentax K","Samsung NX","Sony A","Sony E"],"定焦"],["三阳 Samyang","16mm F2.0 ED AS UMC CS",["Canon EF","Canon EF-M","Fujifilm X","M4/3","Nikon F","Pentax K","Samsung NX","Sony A"],"微距"],["三阳 Samyang","AF 18mm F2.8",["Sony E"],"定焦"],["三阳 Samyang","20mm F1.8 ED AS UMC",["Canon EF","Canon EF-M","Fujifilm X","M4/3","Nikon F","Pentax K","Samsung NX","Sony A","Sony E"],"定焦"],["三阳 Samyang","AF 24mm F2.8",["Sony E"],"定焦"],["三阳 Samyang","AF 24mm F1.8",["Sony E"],"定焦"],["三阳 Samyang","24mm F1.4 ED AS IF UMC",["Canon EF","Fujifilm X","M4/3","Nikon F","Pentax K","Samsung NX","Sony A","Sony E"],"定焦"],["三阳 Samyang","T-S 24mm F3.5 ED AS UMC",["Canon EF","Nikon F","Pentax K","Sony A","Sony E"],"定焦"],["三阳 Samyang","AF 35mm F2.8",["Sony E"],"定焦"],["三阳 Samyang","AF 35mm F1.8",["Sony E"],"定焦"],["三阳 Samyang","35mm F1.4 AS UMC",["Canon EF","Nikon F"],"定焦"],["三阳 Samyang","35mm T1.5 Cine Lens",["Canon EF"],"定焦"],["三阳 Samyang","AF 45mm F1.8",["Sony E"],"定焦"],["三阳 Samyang","50mm F1.4 AS UMC",["Sony E"],"定焦"],["三阳 Samyang","AF 75mm F1.8",["Sony E"],"定焦"],["三阳 Samyang","AF 85mm F1.4",["Sony E"],"定焦"],["三阳 Samyang","85mm F1.4 IF UMC Aspherical",["4/3","Canon EF","Canon EF-M","Fujifilm X","M4/3","Nikon F","Pentax K","Samsung NX","Sony A","Sony E"],"微距"],["三阳 Samyang","135mm F2 ED UMC",["Canon EF","Fujifilm X","M4/3","Nikon F","Pentax K","Samsung NX","Sony A","Sony E"],"定焦"],["图丽 Tokina","11-16mm F2.8 AT-X 116 AF Pro DX",["Canon EF","Nikon F","Sony A"],"变焦"],["图丽 Tokina","ATX-i 11-20mm F2.8 CF",["Canon EF","Nikon F"],"变焦"],["图丽 Tokina","AF 11-20mm F2.8 AT-X Pro DX",["Canon EF","Nikon F"],"变焦"],["图丽 Tokina","AT-X 11-20 F2.8 PRO DX Aspherical 11-20mm F2.8",["Canon EF","Nikon F"],"变焦"],["图丽 Tokina","atx-i 11-16mm F2.8 CF",["Canon EF","Nikon F"],"变焦"],["图丽 Tokina","12-24mm F4 AT-X 124 AF Pro DX",["Canon EF","Nikon F"],"变焦"],["图丽 Tokina","AF 12-28mm F4 AT-X Pro DX",["Canon EF","Nikon F"],"变焦"],["图丽 Tokina","AT-X 14-20 F2 PRO DX",["Canon EF","Nikon F"],"定焦"],["图丽 Tokina","AF 16-28mm F2.8 AT-X Pro SD FX",["Canon EF","Nikon F"],"变焦"],["图丽 Tokina","17mm F3.5 AT-X 17 AF Pro",["Canon EF","Nikon F"],"定焦"],["图丽 Tokina","17mm F3.5 RMC II",["Nikon F"],"微距"],["图丽 Tokina","19-35mm F3.5-4.5 AF 193",["Canon EF","Nikon F"],"变焦"],["图丽 Tokina","E 20mm F2",["Sony E"],"定焦"],["图丽 Tokina","20-35mm F3.5-4.5 AF-235 II",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["图丽 Tokina","AT-X 24-70mm F2.8 PRO FX",["Canon EF","Nikon F"],"变焦"],["图丽 Tokina","28-70mm F2.8 AT-X 287 Pro SV",["Canon EF","Nikon F","Pentax K"],"变焦"],["图丽 Tokina","AF 28-80mm F2.8 AT-X 280 Pro",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["图丽 Tokina","RMC Tokina 28mm F2.8",["4/3","M42"],"微距"],["图丽 Tokina","AT-X M35 PRO DX (AF 35mm F2.8 Macro)",["Canon EF","Nikon F"],"微距"],["图丽 Tokina","80-200mm F4.5-5.6 SZ-X",["Canon EF","Nikon F","Pentax K"],"变焦"],["图丽 Tokina","AF 80-200mm F2.8 AT-X 828 Pro",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["图丽 Tokina","AT-X AF SD 80-400mm F4.5-5.6",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["图丽 Tokina","AT-X M100 100mm F2.8 Pro D Macro AF",["Nikon F"],"微距"],["图丽 Tokina","AF 100mm F2.8 AT-X Pro D M100 Macro",["Canon EF","Nikon F"],"微距"],["图丽 Tokina","AT-X 116 PRO DX II (AF 11-16mm F2.8)",["Canon EF","Nikon F","Sony A"],"变焦"],["图丽 Tokina","TELE-AUTO 135mm F2.8",["4/3","M42","Minolta MD"],"定焦"],["图丽 Tokina","500mm F8 RMC Mirror Lens",["Canon FD","Nikon F","Olympus OM","Pentax K"],"微距"],["美能达 Minolta","AF 17-35mm F2.8-4 (D)",["Sony A"],"变焦"],["美能达 Minolta","KM 20mm F2.8",["Sony A"],"定焦"],["美能达 Minolta","KM 24-105mm F3.5-4.5 AF D",["Sony A"],"变焦"],["美能达 Minolta","Minolta/Sony AF 24-105mm F3.5-4.5 (D)",["Sony A"],"变焦"],["美能达 Minolta","MD 24mm F2.8",["Minolta MD"],"定焦"],["美能达 Minolta","KM 28-100mm F3.5-5.6 AF D",["Sony A"],"变焦"],["美能达 Minolta","AF 28-75mm F2.8 (D)",["Sony A"],"变焦"],["美能达 Minolta","MD 28mm F2.8",["Minolta MD"],"定焦"],["美能达 Minolta","AF 35-105mm F3.5-4.5",["Sony A"],"变焦"],["美能达 Minolta","MD 35mm 1/2.8",["Minolta MD"],"定焦"],["美能达 Minolta","AF 35-70mm F4",["Sony A"],"变焦"],["美能达 Minolta","MD 45mm F2",["Minolta MD"],"定焦"],["美能达 Minolta","MD Rokkor 50mm 1:1.4",["Minolta MD"],"定焦"],["美能达 Minolta","AF 50mm F2.8 Macro",["Sony A"],"微距"],["美能达 Minolta","AF 50mm F1.4",["Sony A"],"定焦"],["美能达 Minolta","AF 50mm F1.4 [New]",["Sony A"],"定焦"],["美能达 Minolta","AF 50mm F1.7",["Sony A"],"定焦"],["美能达 Minolta","MD 50mm F1.4",["Minolta MD"],"定焦"],["美能达 Minolta","AF 70-210mm F4 Macro",["Sony A"],"变焦"],["美能达 Minolta","KM 80-200mm F2.8",["Sony A"],"变焦"],["美能达 Minolta","AF 85mm F1.4G (D)",["Sony A"],"定焦"],["美能达 Minolta","AF 100-300mm F4.5-5.6 APO (D)",["Sony A"],"变焦"],["美能达 Minolta","AF 135mm F2.8",["Sony A"],"定焦"],["美能达 Minolta","MD 135mm F2.8",["Minolta MD"],"定焦"],["三星 Samsung","NX 10mm F3.5 Fisheye",["Samsung NX"],"定焦"],["三星 Samsung","NX 16mm F2.4 Pancake",["Samsung NX"],"定焦"],["三星 Samsung","NX 16-50mm F3.5-5.6 PZ ED OIS",["Samsung NX"],"变焦"],["三星 Samsung","NX 16-50mm F2-2.8 S",["Samsung NX"],"变焦"],["三星 Samsung","NX 18-55mm F3.5-5.6 OIS",["Samsung NX"],"变焦"],["三星 Samsung","NX 20-50mm F3.5-5.6 ED",["Samsung NX"],"变焦"],["三星 Samsung","NX 20mm F2.8 Pancake",["Samsung NX"],"定焦"],["三星 Samsung","NX 30mm F2 Pancake",["Samsung NX"],"定焦"],["三星 Samsung","NX 45mm F1.8 2D/3D",["Samsung NX"],"定焦"],["三星 Samsung","NX 50-200mm F4-5.6",["Samsung NX"],"变焦"],["三星 Samsung","NX 50-150mm F2.8 S",["Samsung NX"],"变焦"],["老蛙 Laowa","7.5mm F2.0",["M4/3"],"定焦"],["老蛙 Laowa","9mm F2.8 Zero-D",["Canon EF-M","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["老蛙 Laowa","9mm F5.6 FF RL",["Leica L","Nikon Z","Sony E"],"定焦"],["老蛙 Laowa","C&D-Dreamer MFT 10mm F2.0",["M4/3"],"定焦"],["老蛙 Laowa","FF 10mm F2.8 C&D Dreamer",["Canon RF","Leica L","Nikon Z","Sony E"],"定焦"],["老蛙 Laowa","12mm F2.8 Zero-D",["Canon EF","Nikon F","Nikon Z","Pentax K","Sony A","Sony E"],"定焦"],["老蛙 Laowa","15mm F2.0 Zero-D",["Canon RF","Leica L","Nikon Z","Sony E"],"定焦"],["老蛙 Laowa","15mm F4 Wide Angle Macro",["Canon EF","Fujifilm X","M42","Nikon F","Pentax K","Sony A","Sony E"],"微距"],["老蛙 Laowa","17mm F1.8 C-Dreamer",["M4/3"],"定焦"],["老蛙 Laowa","60mm F2.8 2X Ultra-Macro",["Canon EF","Nikon F","Pentax K","Sony A","Sony E"],"微距"],["老蛙 Laowa","85mm F5.6 2X Ultra Macro APO",["Canon RF","Leica L","Leica M","Nikon Z","Sony E"],"微距"],["铭匠 TTArtisan","7.5mm F2 Fisheye",["M4/3"],"定焦"],["铭匠 TTArtisan","APS-C 23mm F1.4",["Canon EF-M","Canon RF","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["铭匠 TTArtisan","E 23mm F1.8",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["铭匠 TTArtisan","APS-C 25mm F2.0",["Canon EF-M","Canon RF","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["铭匠 TTArtisan","AF 27mm F2.8",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["铭匠 TTArtisan","35mm F1.8",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["铭匠 TTArtisan","APS-C 35mm F1.4",["Canon EF-M","Canon RF","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["铭匠 TTArtisan","40mmF2.0Z",["Nikon Z","Sony E"],"定焦"],["铭匠 TTArtisan","50mm F1.4 Tilt",["Canon RF","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["铭匠 TTArtisan","50mm F2",["Canon RF","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["施耐德 Schneider","D-Xenon 1:3.5-5.6 18-55mm AL",["Pentax K"],"变焦"],["施耐德 Schneider","D-Xenon 1:4-5.6 50-200mm AL",["Pentax K"],"变焦"],["施耐德 Schneider","28mm Digitar F2.8",["Mamiya 645"],"定焦"],["施耐德 Schneider","PC-Super-Angulon 28mm F2.8",["Canon EF","Nikon F","Pentax K","Sony A"],"定焦"],["施耐德 Schneider","Curtagon 35mm F4",["M42"],"定焦"],["施耐德 Schneider","LS 55mm F2.8",["Mamiya 645"],"定焦"],["施耐德 Schneider","LS 80mm F2.8",["Mamiya 645"],"定焦"],["施耐德 Schneider","Tele-Xenar 90mm F3.5",["M42"],"定焦"],["施耐德 Schneider","LS 110mm F2.8",["Mamiya 645"],"定焦"],["美科 Meike","25mm F1.8",["Canon EF-M","Fujifilm X","M4/3","Sony E"],"定焦"],["美科 Meike","28mm F2.8",["Canon EF-M","Fujifilm X","M4/3","Sony E"],"定焦"],["美科 Meike","E 33mm F1.4 STM NEO",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["美科 Meike","35mm F1.7",["Fujifilm X","Sony E"],"定焦"],["美科 Meike","Meke FF 35mm F2.0",["Leica L","Nikon Z","Sony E"],"定焦"],["美科 Meike","MEKE SL 35mm F1.8 STM PRO",["Leica L","Nikon Z","Sony E"],"定焦"],["美科 Meike","50mm F1.2",["Nikon Z"],"定焦"],["美科 Meike","50mm F2.0",["Canon EF-M","Fujifilm X","M4/3","Sony E"],"定焦"],["美科 Meike","85mm F1.8",["Canon EF","Fujifilm X","Nikon F","Nikon Z","Sony E"],"定焦"],["美科 Meike","MEKE SL 85mm F1.8 STM PRO",["Leica L","Nikon Z","Sony E"],"定焦"],["奥之心 OM-System","OM 12-100mm F4.0",["M4/3"],"变焦"],["奥之心 OM-System","OM 12-45mm F4.0",["M4/3"],"变焦"],["奥之心 OM-System","OM 14-42mm F3.5-5.6 EZ",["M4/3"],"变焦"],["奥之心 OM-System","OM 20mm F1.4",["M4/3"],"定焦"],["奥之心 OM-System","OM 40-150mm F4.0",["M4/3"],"变焦"],["奥之心 OM-System","OM 40-150mm F4.0-5.6 R",["M4/3"],"变焦"],["奥之心 OM-System","OM 75-300mm F4.8-6.7 II",["M4/3"],"变焦"],["永诺 Yongnuo","YN11mm F1.8S DA DSM WL",["Sony E"],"定焦"],["永诺 Yongnuo","YN 33mm F1.4S DA DSM WL Pro",["Fujifilm X","Nikon Z","Sony E"],"定焦"],["永诺 Yongnuo","YN 35mm F2",["Canon EF","Nikon F"],"定焦"],["永诺 Yongnuo","YN 50mm F1.8",["Canon EF"],"定焦"],["永诺 Yongnuo","YN 50mm F1.8 II",["Canon EF"],"定焦"],["确善能 Cosina","19-35mm F3.5-4.5 MC",["Canon EF","Nikon F","Pentax K","Sony A"],"变焦"],["确善能 Cosina","24mm 1:2.0 Macro",["Pentax K"],"微距"],["确善能 Cosina","Cosinon-W 28mm 1:2.8",["Pentax K"],"定焦"],["确善能 Cosina","Cosinon-W 35mm 1:2.8",["Pentax K"],"定焦"],["确善能 Cosina","Cosinon-S 50mm 1:2",["Pentax K"],"定焦"],["确善能 Cosina","Cosinon-T 135mm 1:3.5",["Pentax K"],"定焦"],["七工匠 7Artisans","18mm F5.6 Full Frame",["Leica L","Nikon Z","Sony E"],"定焦"],["七工匠 7Artisans","18mm F6.3 II",["Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["七工匠 7Artisans","35mm F1.4 APS-C (manual)",["Canon EF-M","Canon RF","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["七工匠 7Artisans","35mm F2.0 II Wen",["Leica M"],"定焦"],["七工匠 7Artisans","35mm F0.95",["Canon EF-M","Fujifilm X","M4/3","Nikon Z","Sony E"],"定焦"],["七工匠 7Artisans","60mm F2.8 II APS-C",["Canon EF-M","Canon RF","Fujifilm X","Leica L","M4/3","Nikon Z","Sony E"],"定焦"],["雅西卡 Yashica","ML 50mm F1.7",["Contax/Yashica"],"定焦"],["雅西卡 Yashica","ML 50mm F2",["Contax/Yashica"],"定焦"],["雅西卡 Yashica","DSB 55mm F2",["Contax/Yashica"],"定焦"],["雅西卡 Yashica","ML 55mm F4 Macro",["Contax/Yashica"],"微距"],["理光 Ricoh","XR Rikenon 1:1.4 50mm",["Pentax K"],"定焦"],["理光 Ricoh","HD PENTAX-D FA 21mm F2.4 ED Limited DC WR",["Pentax K"],"定焦"],["理光 Ricoh","50mm 1:2.0",["Pentax K"],"定焦"],["理光 Ricoh","Rikenon P 50mm F2",["Pentax K"],"定焦"],["康泰时 Contax","Zeiss 21mm F2.8 Distagon",["Contax/Yashica"],"定焦"],["康泰时 Contax","Biogon 21mm F2.8",["Contax G"],"定焦"],["康泰时 Contax","Zeiss 28mm F2.8 Distagon",["Contax/Yashica"],"定焦"],["康泰时 Contax","Biogon 28mm F2.8",["Contax G"],"定焦"],["康泰时 Contax","Planar 35mm F2",["Contax G"],"定焦"],["康泰时 Contax","Distagon 35mm F3.5",["Contax 645"],"定焦"],["康泰时 Contax","Planar 45mm F2",["Contax G"],"定焦"],["康泰时 Contax","Distagon 45mm F2.8",["Contax 645"],"定焦"],["康泰时 Contax","Planar 80mm F2",["Contax 645"],"定焦"],["康泰时 Contax","Sonnar 90mm F2.8",["Contax G"],"定焦"],["康泰时 Contax","Makro-Planar 120mm F4",["Contax 645"],"微距"],["康泰时 Contax","Sonnar 140mm F2.8",["Contax 645"],"定焦"],["威达 Vivitar","Series One 70-210mm 1:3.5 SN 22...",["Canon FD","Canon FL","M42","Nikon F","Olympus OM","Pentax K"],"变焦"],["威达 Vivitar","100mm F3.5 AF Macro",["Canon EF","Nikon F","Sony A"],"微距"],["中一 Mitakon","wide MC f=24mm 1:2.8",["Pentax K"],"微距"],["中一 Mitakon","Speedmaster 50mm F0.95 III",["Sony E"],"定焦"],["禄来 Rollei","Rolleinar MC F2.8 28mm",["Sony E"],"微距"],["禄来 Rollei","Rolleinar MC F4 21mm",["Sony E"],"微距"],["潘太康 Pentacon","electric 2.8/29mm",["M42"],"定焦"],["潘太康 Pentacon","50mm F1.8 auto multi coating",["M42"],"定焦"],["潘太康 Pentacon","50mm F1.8",["M42"],"定焦"],["泽尼特 Zenit","Zenitar MC 16mm F2.8",["Canon EF","M42","Nikon F","Pentax K"],"微距"]].map(([make,model,mounts,type])=>({make,model,mounts,type,title:make.split(' ')[1]+' '+model,keys:[make,model,type,...mounts.flatMap(m=>[m,m.replace(/^.* /,'')+'卡口',make.split(' ')[0]+m.split(' ').pop()])].join(' ')}));
function system407(b){
 if(!b)return '';
 const a=b.make.toUpperCase(),n=(b.model||'').toUpperCase().replace(/^(NIKON|CANON|HASSELBLAD|SONY)\s*/,'');
 if(!n)return '';
 if(a==='NIKON')return /^Z/.test(n)?'Nikon Z':/^(D\d|F|N\d|EM|FA|EL)/.test(n)?'Nikon F':'';
 if(a==='HASSELBLAD')return /^XPAN/.test(n)?'XPan':/^(X[12]D|907X)/.test(n)?'Hasselblad X':/^H\d/.test(n)?'Hasselblad H':/^(50|20)/.test(n)?'Hasselblad V':'';
 if(a==='CANON')return /^EOS[ -]?R/.test(n)?'Canon RF':/^EOS[ -]?M/.test(n)?'Canon EF-M':/^EOS/.test(n)?'Canon EF':/^(AE|A-|F-|NEW F|FT|AV|T\d)/.test(n)?'Canon FD':'';
 if(a==='SONY')return /^(ILCE|NEX|Α|A\d|ZV-E)/.test(n)?'Sony E':/^(SLT|DSLR)/.test(n)?'Sony A':'';
 if(a==='FUJIFILM')return /^GFX/.test(n)?'Fujifilm G':/^TX-/.test(n)?'XPan':/^X-(T|H|PRO|S|E|A|M)/.test(n)?'Fujifilm X':'';
 if(a==='MAMIYA')return /^RZ/.test(n)?'RZ67':/^RB/.test(n)?'RB67':/645/.test(n)?'Mamiya 645':/^[67]( |$)/.test(n)?'Mamiya '+n[0]:'';
 if(a==='LEICA')return /^M/.test(n)?'Leica M':/^R/.test(n)?'Leica R':/^SL/.test(n)?'Leica L':'';
 if(a==='PENTAX')return /645/.test(n)?'Pentax 645':/^(67|6×7)/.test(n)?'Pentax 67':/^(K|M[XE]|LX|SUPER)/.test(n)?'Pentax K':'';
 if(/OLYMPUS|OM SYSTEM/.test(a))return /^(E-M|E-P|OM-)/.test(n)?b.type==='胶片机'?'Olympus OM':'M4/3':'';
 if(a==='LUMIX'||a==='PANASONIC')return /^(DC-)?S/.test(n)?'Leica L':/^(DC-)?G/.test(n)?'M4/3':'';
 if(a==='CONTAX')return /^G[12]/.test(n)?'Contax G':n==='645'?'Contax 645':'';
 return ''
}
function lensMatch407(x,q){
 const m=q.trim().match(/^(尼康|nikon|佳能|canon|索尼|sony|哈苏|hasselblad|富士|fujifilm) *(xpan|ef-m|ef|rf|fd|[fzeavxhg])(?:卡口)?(?: +(.+))?$/i);if(m){const target=({尼康:"nikon",佳能:"canon",索尼:"sony",哈苏:"hasselblad",富士:"fujifilm"})[m[1]]||m[1].toLowerCase();return x.mounts.some(v=>v.toLowerCase()===(m[2].toLowerCase()==="xpan"?"xpan":target+" "+m[2].toLowerCase()))&&(!m[3]||match4(x.keys,m[3]))}
 return match4(x.keys,q)||match4(x.make+' '+x.model+' '+x.type+' '+x.mounts.join(' '),q)
}
function lenses405(d,q){
 const body=kit.batch!=='逐张 EXIF'&&kit.body||current401(),native=system407(body);
 let [make,mount,type,previous]=JSON.parse(localStorage.getItem('lens407')||'[]');
 if(!make||previous!==native||!glass405.some(x=>x.make===make&&(!mount||x.mounts.includes(mount))))make=mount=type='';
 const save=()=>localStorage.setItem('lens407',JSON.stringify([make,mount,type,native]));
 const apply=(mode,value='',system='')=>{
 if(mode==='manual'&&kit.batch==='逐张 EXIF'&&!confirm('使用统一器材设置并应用这支镜头？'))return;
 if(mode==='manual')kit.batch='统一器材';
 kit.lensMode=mode;kit.lens=value;kit.lensSystem=system;persist4();d.close()
 };
 const actions=row4(d);
 btn4(actions,'自动识别',()=>apply('auto'),kit.lensMode==='auto');
 btn4(actions,'隐藏',()=>apply('off'),kit.lensMode==='off');
 btn4(actions,'自定义',()=>{const field=input4(list,'输入镜头型号',kit.lens||'',()=>{});list.replaceChildren(field);btn4(list,'应用',()=>{if(field.value.trim())apply('manual',field.value.trim())});field.focus()});
 const box=input4(d,'搜索品牌、卡口、焦段或型号',q,draw);box.type='search';
 const list=node4(d,'div',null,'results4');list.style.maxHeight='48vh';
 const mounts=m=>[...new Set(glass405.filter(x=>x.make===m).flatMap(x=>x.mounts))].sort((a,b)=>Number(b===native)-Number(a===native)||a.localeCompare(b));
 function go(m='',s='',t=''){make=m;mount=s;type=t;save();box.value='';draw()}
 function draw(){
 list.replaceChildren();list.scrollTop=0;
 const query=box.value.trim();
 if(!query&&!make){
 if(native)node4(list,'small','当前机身 · '+native+'　同卡口优先');
 const all=[...new Set(glass405.map(x=>x.make))];
 const rank=m=>mounts(m).includes(native)?native.startsWith(m.split(' ')[1])?2:1:0;
 for(const m of all.sort((a,b)=>rank(b)-rank(a))){
 const ms=mounts(m);
 const b=btn4(list,m,()=>go(m,ms.includes(native)?native:ms.length===1?ms[0]:''));
 node4(b,'small',(ms.includes(native)?native+' · ':'')+glass405.filter(x=>x.make===m).length+' 款 ›')
 }return
 }
 if(!query){
 const ms=mounts(make),bar=row4(list);
 btn4(bar,'‹ '+make,()=>go());
 if(mount&&ms.length>1)btn4(bar,mount+' ▾',()=>go(make),true);
 if(!mount){for(const m of ms){
 const b=btn4(list,m,()=>go(make,m),m===native);node4(b,'small',(m===native?'当前机身 · ':'')+glass405.filter(x=>x.make===make&&x.mounts.includes(m)).length+' 款 ›')
 }return}
 if(ms.length===1)node4(bar,'small',mount);
 const types=row4(list);
 for(const t of ['变焦','定焦','微距'])if(glass405.some(x=>x.make===make&&x.mounts.includes(mount)&&x.type===t))btn4(types,t,()=>go(make,mount,t),type===t);
 }
 const rows=glass405.filter(x=>query?lensMatch407(x,query):x.make===make&&x.mounts.includes(mount)&&(!type||x.type===type));
 const score=x=>Number(x.mounts.includes(native))*2+Number(kit.lens===x.title);
 rows.sort((a,b)=>score(b)-score(a));
 for(const x of rows){
 const b=btn4(list,query?x.title:x.model,()=>{
 if(query&&x.mounts.length>1&&!x.mounts.includes(native)){
 list.replaceChildren();btn4(list,'‹ '+x.title,draw,true);
 for(const m of x.mounts)btn4(list,m,()=>select(m));return
 }
 select(query?(x.mounts.includes(native)?native:x.mounts[0]):mount);
 function select(m){
 if(native&&m!==native&&!confirm('机身为 '+native+'，镜头为 '+m+'。仍使用这条水印？'))return;
 make=x.make;mount=m;type=x.type;save();apply('manual',x.title,m)
 }
 },kit.lens===x.title);
 if(query){b.style.flexWrap='wrap';const sub=node4(b,'small',x.mounts.join(' / '));sub.style.whiteSpace='normal'}
 }
 if(!rows.length)node4(list,'p','没有匹配型号，可点「自定义」填写')
 }
 draw()
}
function open4(tab='相机',q=''){
 if(gearTab!==tab||q){search4=q;type4=make4=''}gearTab=tab;
 const d=dialog4('选择器材'),tabs=row4(d);
 for(const t of ['相机','胶卷','镜头'])btn4(tabs,t,()=>open4(t),tab===t);
 if(tab==='镜头')return lenses405(d,q);
 function tone404(x){return ({'反转片':'反转','彩色负片':'彩色','黑白负片':'黑白','电影卷':'电影卷'})[kind4(x)]||'其他'}
 const film=tab==='胶卷',key='browse404'+tab;
 let memory={};try{memory=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const remember=()=>localStorage.setItem(key,JSON.stringify({type:type4,make:make4}));
 search4=q;type4=memory.type||(film?'':kit.body?.type||(stock4()?'胶片机':'数码'));make4=memory.make||'';
 if(!film){
 const auto=btn4(d,'自动识别 · '+(state.current.model||(state.current.brand!=='CUSTOM'&&state.current.brand)||'未读到机型'),()=>{
 if((kit.roll||labMap.has(getModeStyle()))&&!confirm('恢复原图相机识别并移除胶卷？'))return;
 for(const o of [state,quick])if(labMap.has(o.style))o.style='brand_dual';
 kit.batch='统一器材';choose4(null,null,()=>d.close());renderStyleGrid()
 },!kit.body&&!kit.roll);auto.id='autoCam404';auto.style.width='100%';
 if(kit.body&&kit.roll)btn4(d,'仅保留胶卷',()=>choose4(null,stock4(),()=>d.close()))
 }else if(kit.roll)btn4(d,'移除胶卷',()=>choose4(kit.body,null,()=>d.close()));
 const box=input4(d,'搜索所有品牌或型号 · 中英文',search4,v=>{search4=v.trim();filter()});
 box.type='search';const filters=row4(d),list=node4(d,'div',null,'results4');
 function filter(){
  filters.replaceChildren();list.replaceChildren();list.scrollTop=0;
  const items=film?rolls:bodies4;
  const name=m=>{const cn=film?rollNames[m]:localName(m);return cn&&cn!==m?cn+' · '+m:m};
  const goto=(t,m)=>{type4=t;make4=m;remember();filter()};
  if(!search4){
   if(film&&make4){
    const back=btn4(filters,'‹  品牌列表   /   '+name(make4),()=>goto('',''),true);back.id='back404';back.style.flexBasis='100%';
    const group=items.filter(x=>x.make===make4);
    const kinds=['反转','彩色','黑白','电影卷','其他'].filter(k=>group.some(x=>tone404(x)===k));
    if(!kinds.includes(type4))type4='';
    for(const k of kinds){
     const count=group.filter(x=>tone404(x)===k).length;
     const chip=btn4(type4?filters:list,type4?k:k+' · '+count,()=>goto(k,make4),type4===k);chip.style.paddingInline='3px'
    }
    if(!type4)return
   }
   if(!film) for(const t of ['数码','胶片机','手机','自定义'])btn4(filters,t==='胶片机'?'胶片':t,()=>goto(t,''),type4===t)
  }
  if(!search4&&type4==='自定义'){
   const brand=input4(list,'品牌','',()=>{}),model=input4(list,'机型','',()=>{}),kind=select4(list,'机身类型',['数码','手机','胶片机'],'数码',()=>{}),size=select4(list,'胶片规格',['135','120','大画幅','Mini','Wide','Square','600','SX-70','i-Type'],'135',()=>{});
   btn4(list,'应用自定义机型',()=>{if(model.value.trim())choose4({make:brand.value.trim(),model:model.value.trim(),type:kind.value,size:size.value},stock4(),()=>d.close())});return
  }
  const filtered=items.filter(x=>search4?match4(name(x.make)+' '+(film?x.tag+' '+x.name+' '+x.title:x.model+' '+x.type),search4):!type4||type4===(film?tone404(x):x.type));
  if(!search4){
   const brands=[...new Set(filtered.map(x=>x.make))];
   if(!brands.includes(make4)){
    for(const m of brands){const b=btn4(list,name(m),()=>goto(film?"":type4,m));b.dataset.brand404=m;node4(b,'small',filtered.filter(x=>x.make===m).length+' 款  ›')}
    return
   }
   if(!film){const back=btn4(list,'‹  品牌列表     /     '+name(make4),()=>goto(type4,''),true);back.id='back404';back.style.cssText='position:sticky;top:0;z-index:1';}
  }
  const chosen=filtered.filter(x=>search4||x.make===make4);
  const selected=x=>film?kit.roll===x.id:kit.body?.make===x.make&&kit.body?.model===x.model&&kit.body.type===x.type;
  chosen.sort((x,y)=>Number(selected(y))-Number(selected(x))||Number(film?fits4(kit.body,y):fits4(y,stock4()))-Number(film?fits4(kit.body,x):fits4(x,stock4())));
  let count=0;
  for(const x of chosen){
   const ok=film?fits4(kit.body,x):fits4(x,stock4());
   
   const label=film?x.title:x.make+' '+x.model;
   const b=btn4(list,label,()=>{make4=x.make;type4=film?tone404(x):x.type;remember();return film?choose4(kit.body,x,()=>d.close()):choose4(x,stock4(),()=>d.close())},film?kit.roll===x.id:kit.body?.make===x.make&&kit.body?.model===x.model&&kit.body.type===x.type);
   node4(b,'small',(ok?'':'需切换 · ')+(film?(['电影卷','即时成像','特殊实验'].includes(kind4(x))?kind4(x)+' · ':'')+(sizes4(x).join(' / ')||'规格待核实'):x.type+(x.size?' · '+x.size:'')));
   if(film){const [,kind,iso,proc]=film407[x.title];b.style.flexWrap='wrap';const info=node4(b,'small',[iso?'ISO '+iso:'',proc,ok&&kit.body&&sizes4(x).includes(kit.body.size)?'匹配 '+kit.body.size:''].filter(Boolean).join(' · '));info.style.cssText='width:100%;text-align:left;opacity:.75'}
   b.setAttribute('aria-pressed',String(selected(x)));if(film)b.style.borderLeft='4px solid '+x.color;count++
  }
  if(!count)node4(list,'p','没有匹配项，请调整筛选或搜索型号。');
  list.scrollTop=0
 }
 filter()
}
function panel4(){
 const p=$('gearPane'),expanded=p.querySelector('details')?.open;p.replaceChildren();
 document.querySelectorAll('.style-card').forEach(c=>c.classList.toggle('active',c.dataset.style===getModeStyle()));
 node4(p,'strong','拍摄器材');
 const per=kit.batch==='逐张 EXIF',b=per?null:kit.body,s=per?null:stock4();
 for(const [title,txt] of [['相机',b?[b.make,b.model,b.type==='胶片机'?b.size:''].join(' '):s?'不显示机身':state.current.detectedCount===-1?'示例 · '+camera403(state.current):camera403(state.current)||'未读到机型 · 点选'],['胶卷',s?.title||'未选择'],['镜头',kit.lensMode==='auto'?b||s?'不沿用原图镜头':state.current.lens||'未读到镜头':kit.lensMode==='off'?'隐藏':kit.lens||'输入型号']]){
  const r=row4(p);const pick=btn4(r,title+'　'+txt+'  ›',()=>open4(title));pick.style.flex='1';pick.style.textAlign='left';
  if(title==='相机'&&b||title==='胶卷'&&s)btn4(r,'移除',()=>title==='相机'?choose4(null,s):choose4(b,null))
 }
 const extras=node4(p,'details');extras.open=!!expanded;node4(extras,'summary','规格与批量设置');
 node4(extras,'p','镜头资料含 Lensfun contributors 数据，经整理、增补与卡口归并。镜头库按 CC BY-SA 3.0 共享。github.com/lensfun/lensfun · creativecommons.org/licenses/by-sa/3.0/');
 select4(extras,'胶卷规格',['匹配机身','自由搭配'],kit.limit?'匹配机身':'自由搭配',v=>{
  kit.limit=v==='匹配机身';if(!fits4(b,s)){kit.limit=false;showToast('请先移除不匹配的机身或胶卷')}persist4()
 });
 node4(extras,'small',kit.limit?'按常见规格筛选，待核实的胶卷可搜索查看。':'已解除规格限制，胶卷仍只搭配胶片机。');
 select4(extras,'批量处理',['统一器材','逐张 EXIF'],kit.batch,v=>{kit.batch=v;persist4()});
 if(s){
  select4(extras,'配色',['跟随胶卷','跟随边框'],kit.tint?'跟随胶卷':'跟随边框',v=>{kit.tint=v==='跟随胶卷';persist4()});
  if(labMap.get(cfg().style)?.title){
   select4(extras,'专属边框',['原厂片边','白色相纸'],kit.stockPaper?'白色相纸':'原厂片边',v=>{kit.stockPaper=v==='白色相纸';persist4()});
   select4(extras,'漏光',['关闭','开启'],kit.leak?'开启':'关闭',v=>{kit.leak=v==='开启';persist4()})
  }
 }
 const actions=row4(p);
 btn4(actions,'☆ 收藏组合',()=>{const name=line4();sets.splice(0,sets.length,{name,data:{...kit}},...sets.filter(x=>x.name!==name).slice(0,29));localStorage.setItem('frame.sets4',JSON.stringify(sets));panel4()});
 btn4(actions,'恢复自动',()=>{Object.assign(kit,emptyKit);for(const o of [quick,state])if(labMap.get(o.style)?.title)o.style='smart';persist4()});
 if(sets.length)node4(p,'strong','常用组合');
 for(const x of sets){const r=row4(p);btn4(r,x.name,()=>{Object.assign(kit,emptyKit,x.data);for(const o of [quick,state])if(labMap.get(o.style)?.title)o.style=kit.roll||'brand_dual';persist4()});btn4(r,'删除',()=>{sets.splice(sets.indexOf(x),1);localStorage.setItem('frame.sets4',JSON.stringify(sets));panel4()})}
 marks4()
}
function marks4(){
 const p=$('marks4');p.replaceChildren();node4(p,'strong','器材水印');
 const r=row4(p);const pick=btn4(r,'选择机身',()=>open4('相机'));pick.id='source401';pick.style.flex='1';
 btn4(r,'恢复 EXIF',()=>{Object.assign(kit,{body:null,roll:'',lens:'',lensMode:'auto',batch:'统一器材',display:'自动'});for(const o of [state,quick])if(labMap.get(o.style))o.style='brand_dual';state.autoBadge=true;state.showBadge=true;persist4()});sync401();
 for(const [key,title,items] of [['display','显示内容',['自动','仅品牌','仅机型','仅胶卷','相机与胶卷','相机与镜头','相机、镜头与胶卷','完整参数','无水印']],['badge','品牌样式',['原厂风格','纯文字','极简图标']],['layout','排版',['跟随边框','居中','左右分栏','照片内侧']]]){
 select4(p,title,items,kit[key],v=>{kit[key]=v;persist4()})
 }
}
function family4(s){
 if(s.title)return '专属胶卷';
 if(['instant','polaroid','korea1','booth','analog0'].includes(s.id))return '拍立得';
 if(['strip','negative','slide','film_120'].includes(s.id)||['analog','film'].includes(s.cat))return '片边与扫描';
 if(['glass','overlay'].includes(s.id))return '虚化与叠印';
 if(['cinema','magazine'].includes(s.id))return s.id==='cinema'?'电影摄影':'海报与杂志';
 return ({brand:'品牌版式',classic:'画廊',ins:'INS 社交'})[s.cat]||labels[s.cat]||'其他设计'
}
const families4={'极简摄影':['极简摄影','画廊'],'品牌摄影':['品牌版式','专业摄影'],'胶片摄影':['专属胶卷','片边与扫描'],'人文纪实':['日系摄影','旅行记录','电影摄影','数码复古'],'艺术装裱':['实体装裱','艺术创作'],'创意设计':['拍立得','海报与杂志','韩系社交','INS 社交','创意视觉'],'特殊效果':['虚化与叠印','自然色彩']};
function menu4(){
 const d=dialog4('边框分类');
 const r=row4(d);
 function go(k,t){localStorage.group4=group4;paths[k]=t;goSection(k,t);d.close()}
 for(const [k,t] of [['all','首页'],['hot','热门'],['recent','最近'],['full','全部']])btn4(r,t,()=>go(k,t),state.cat===k);btn4(r,'收藏',()=>{go('all','首页');onlyStars=true;$('favOnly').classList.add('lit');renderStyleGrid()});
 const available=new Set(STYLES.filter(s=>!s.make||s.title).map(family4));
 const sections={...families4},rest=[...available].filter(k=>!Object.values(sections).flat().includes(k));
 if(rest.length)sections['更多设计']=rest;
 const images=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting&&d.open&&e.target.isConnected){
   const c=e.target;
   if(!state.current.img)continue;
   const img=state.current.img;
   if(!source){
    const k=Math.min(1,240/Math.max(img.width,img.height));
    source=surface(Math.max(1,Math.round(img.width*k)),Math.max(1,Math.round(img.height*k)));
    source.getContext('2d').drawImage(img,0,0,source.width,source.height);
    if(edits.has(img))edits.set(source,edits.get(img))
   }
   const o=cfg(),prev=o.style;
   try{o.style=c.dataset.frame409;renderToCanvas(c,{...state.current,originalItem:state.current,img:source},240);images.unobserve(c)}
   finally{o.style=prev}
  }
 },{root:d,rootMargin:'90px'});
 let source=null;
 d.classList.add('browse409');
 d.addEventListener('close',()=>{images.disconnect();d.classList.remove('browse409');if(source)source.width=0},{once:true});
 const opened=new Set(JSON.parse(localStorage.getItem('frame.open410')||'[]'));
 const remember=()=>localStorage.setItem('frame.open410',JSON.stringify([...opened]));
 function collapse(det){
  for(const c of det.querySelectorAll('canvas'))images.unobserve(c);
  for(const child of [...det.children])if(child.tagName!=='SUMMARY')child.remove();
  delete det.dataset.ready;
  opened.clear();remember();
  if(group4===det.firstElementChild.textContent)group4=localStorage.group4='';
 }
 function populate(det,sub,g){
  if(det.dataset.ready)return;det.dataset.ready='1';
  const line=(key,title,styles)=>{
   if(!styles.length)return;
   const part=node4(det,'section',null,'part409');
   const heading=btn4(part,title+'  ·  '+styles.length,()=>{
    if(opened.has(key)){
     opened.delete(key);heading.setAttribute('aria-expanded','false');
     for(const c of part.querySelectorAll('canvas'))images.unobserve(c);
     part.querySelector('.rail409')?.remove()
    }else{opened.add(key);expand();requestAnimationFrame(()=>{if(part.isConnected&&d.open){const delta=part.getBoundingClientRect().bottom-d.getBoundingClientRect().bottom+12;if(delta>0)d.scrollTop+=delta}})}
    remember()
   },state.cat===key);
   heading.classList.add('heading409');
   heading.setAttribute('aria-expanded','false');
   if(opened.has(key))expand();
   function expand(){
   heading.setAttribute('aria-expanded','true');
   const rail=node4(part,'div',null,'rail409');
   for(const style of styles){
    const b=btn4(rail,'',()=>{
     if(!selectFrame4(style.id))return;
     go(key,title);updateBrandPanelVisibility();updatePreview();
     const card=[...$('styleGrid').children].find(x=>x.dataset.style===style.id);
     if(card){card.scrollIntoView({block:'nearest'})}
    },getModeStyle()===style.id);
    b.dataset.pick409=style.id;
    const c=surface(1,1);c.dataset.frame409=style.id;b.append(c);
    node4(b,'span',style.title?style.model:style.name);
    images.observe(c);
   }
   const picked=rail.querySelector('.chosen');
   if(picked)requestAnimationFrame(()=>{rail.scrollLeft=Math.max(0,picked.offsetLeft-rail.clientWidth/3)})
   }
  };
  for(const f of sub.filter(k=>available.has(k))){
   if(f==='专属胶卷'){
    const stock=btn4(det,'按品牌选胶卷 ›',()=>{d.close();open4('胶卷')});stock.className='heading409';
    for(const m of Object.keys(rollNames))line('roll:'+m,rollNames[m]+' · '+m,rolls.filter(x=>x.make===m))
   }else line('f:'+f,f,STYLES.filter(s=>inGroup(s,'f:'+f)))
  }
 }
 for(const [g,sub] of Object.entries(sections)){
  const det=node4(d,'details');node4(det,'summary',g);
  det.ontoggle=()=>{
   if(!det.isConnected||!d.open)return;
   if(!det.open){if(det.dataset.ready)collapse(det);return}
   group4=localStorage.group4=g;
   for(const other of d.querySelectorAll('details'))if(det!==other&&other.open){collapse(other);other.open=false;}
   populate(det,sub,g);
   requestAnimationFrame(()=>{
    if(!det.open||!d.open)return;
    const target=det.querySelector('.heading409.chosen[aria-expanded=true]')||det.querySelector('.heading409[aria-expanded=true]')||det.querySelector('summary');
    d.scrollTop+=target.getBoundingClientRect().top-d.getBoundingClientRect().top-d.firstElementChild.offsetHeight-16
   })
  };
  det.open=g===group4
 }

}
function matches4(q){
 const p=$('hits4');p.replaceChildren();p.hidden=!q;if(!q)return;
 const bodies=bodies4.filter(b=>match4(b.make+' '+localName(b.make)+' '+b.model,q)),stocks=rolls.filter(s=>match4(s.tag+' '+s.name,q));
 if(bodies.length)btn4(p,'相机 '+bodies.length,()=>open4('相机',q));
 if(stocks.length)btn4(p,'胶卷 '+stocks.length,()=>open4('胶卷',q));
 const nl=glass405.filter(x=>lensMatch407(x,q)).length;if(nl)btn4(p,'镜头 '+nl,()=>open4('镜头',q));
 if(!p.childElementCount)p.hidden=true
}
function setup4(){
 const d=node4(document.body,'dialog',null,'kit4');d.id='chooser4';
 $('brandsJump').textContent='器材';$('brandsJump').onclick=()=>open4();
 $('category').onclick=menu4;$('labBtn').onclick=()=>open4(stock4()?'相机':'胶卷');
 $('searchFrame').placeholder='边框 / 品牌 / 型号';
 const h=document.createElement('div');h.className='row4 kit4';h.id='hits4';h.hidden=true;$('styleGrid').before(h);
 panel4();refreshSelection()
}
function current401(it=state.current){
 const unified=kit.batch!=='逐张 EXIF';
 const b=unified?kit.body:null;
 const stock=labMap.get(cfg().style)?.title||unified&&kit.roll;
 const make=b?b.make:stock?'':actualBrand(it)==='CUSTOM'?'':actualBrand(it);
 return {make,model:b?b.model:stock?'':it.model,lens:kit.lensMode==='off'?'':kit.lensMode==='manual'&&unified?kit.lens:b||stock?'':it.lens}
}
function badge401(make){
 if(!state.showBadge||!make||kit.badge!=='原厂风格'||['仅机型','仅胶卷','无水印'].includes(kit.display))return 'none';
 const variants=BRAND_MAP[make]?.variants||[];
 if(!state.autoBadge){
  const requested=kit.badges?.[make]||state.manualBadge;
  if(variants.some(x=>x.id===requested))return requested
 }
 return ({SONY:'sony_word',HASSELBLAD:'hassel_word',vivo:'vivo_word',OPPO:'oppo_word'})[make]||getDefaultVariant(make)
}
function sync401(){
 feedback408();
 status403();refresh404();
 refresh402();
 for(const b of document.querySelectorAll('[data-place402]'))b.setAttribute('aria-pressed',String(kit.layout===b.dataset.place402));
 if(!$('badgeSelectOpen'))return;
 const {make,model,lens}=current401(),vs=BRAND_MAP[make]?.variants?.filter(v=>v.id!=='none')||[];
 const manual=kit.badges?.[make]||state.manualBadge;
 state.manualBadge=vs.some(v=>v.id===manual)?manual:make==='HASSELBLAD'?'hassel_word':vs[0]?.id||'none';
 $('badgeSelect').value=state.manualBadge;
 $('badgeSelectOpen').textContent=uniqueMarks.get(state.manualBadge)?.label||'无可用徽标';
 $('inBrandOpen').textContent=make||'选择机身';$('inBrand').value=make||'CUSTOM';
 $('inBrandOpen').onclick=()=>open4('相机');
 $('inModel').readOnly=true;$('inModel').onclick=()=>open4('相机');$('inModel').value=model||'';$('inModel').placeholder='选择或自填机型';
 if(document.activeElement!==$('inLens'))$('inLens').value=lens||'';
 const picker=$('source401');if(picker)picker.textContent=[make,model].filter(Boolean).join('  ')||'选择机身';
 const visible=vs.length>0&&kit.badge==='原厂风格'&&!['仅机型','仅胶卷','无水印'].includes(kit.display);
 $('variantWrap').style.display='none';
 $('showBadgeRow').style.display=visible?'flex':'none';
 $('autoBadgeRow').style.display=visible&&state.showBadge&&vs.length>1?'flex':'none';
 $('manualBadgeWrap').style.display=visible&&state.showBadge&&!state.autoBadge?'flex':'none';
 $('autoBadge').checked=state.autoBadge;$('showBadge').checked=state.showBadge;
 $('brandBarOptions').style.display='flex';
}
function photoBar401(canvas,item,edge,info){
 const {brand,name,film,more,none,lens,stock,exposure}=info;
 const img=item.img,iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
 const k=edge?Math.min(1,edge/Math.max(iw,ih)):1,w=Math.max(1,Math.round(iw*k)),h=Math.max(1,Math.round(ih*k)),u=Math.min(w,h);
 const style=state.style,inside=kit.layout==='照片内侧',center=kit.layout==='居中'||kit.layout==='跟随边框'&&style!=='brand_bar'&&style!=='leica'&&!style.startsWith('sign_');
 const pad=inside||style==='brand_bar'||style==='leica'?0:Math.round(u*(.014+state.pad*.0025));
 const dark=inside||state.barTheme==='black',ink=dark?'#fafafa':'#17181a',soft=dark?'#d3d5d9':'#555b63';
 const mark=badge401(brand),mini=state.showBadge&&brand&&kit.badge==='极简图标';
 const model=String(name||'').replace(/^ILCE-7RM([2-5])$/i,(_,v)=>'α7R '+['','','II','III','IV','V'][v]).replace(/^ILCE-7M([2-4])$/i,(_,v)=>'α7 '+['','','II','III','IV'][v]);
 const clean=brand&&model.toLowerCase().startsWith(brand.toLowerCase())?model.slice(brand.length).trim():model;
 const word=/^(hassel_word|sony_word|canon_red|fuji_film|leica_word|vivo_word|oppo_word|nikon_yellow)$/.test(mark);
 const auto=kit.display==='自动',sig=none||kit.display.startsWith('仅')?'':state.signature.trim();
 const params=info.exposure;
 const detail=[film,more,auto&&state.showDate?item.date:''].filter(Boolean).join('   ·   ');
 const title=mark==='none'&&!mini?brand:'';
 const caption=clean||(!brand?model:'');
 const line2=[caption,detail,params,sig].filter(Boolean).join('   ·   ');
 const hasMain=!!(title||mark!=='none'||mini);
 const show=!none&&(hasMain||line2);
 const f=u*.04*Math.max(.7,Math.min(1.5,state.fontScale/100)),left=center?0:Math.round(u*.049);
 const right=params&&manual408(item)?params:style==='brand_bar'&&state.barRight==='sig'&&sig?sig:params||detail||sig;
 const bottom=params&&stock&&detail?detail:style==='brand_bar'&&state.barRight==='params'&&auto&&state.showLens&&lens?lens:detail&&right!==detail?detail:state.barRight==='both'&&sig&&right!==sig?sig:'';
 const foot=show?Math.round(f*(center?(line2&&hasMain?4.22:2.95):(caption&&hasMain||bottom?4.05:3.18))):pad;
 canvas.width=w+pad*2;canvas.height=h+pad+(inside?0:foot);
 const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
 c.fillStyle=dark?'#111214':'#fff';c.fillRect(0,0,W,H);c.drawImage(img,pad,pad,w,h);
 if(!show)return;
 if(inside){const g=c.createLinearGradient(0,H-foot*1.7,0,H);g.addColorStop(0,'#0000');g.addColorStop(1,'#000c');c.fillStyle=g;c.fillRect(0,H-foot*1.7,W,foot*1.7)}
 const cy=H-foot/2,y=cy-((center?line2:caption)&&hasMain?.54*f:0);
 const face='Arial, "Microsoft YaHei", sans-serif';
 c.textBaseline='middle';
 const text=(t,x,y,size,max,color,align='center',weight=400)=>{
  if(!t||max<=0)return;
  c.font=weight+' '+size+'px '+face;c.fillStyle=color;c.textAlign=align;c.fillText(t,x,y,max)
 };
 const logoH=f*(mark==='hassel_word'?1.44:word?1.68:1.27);
 const lw=mini?f:mark==='none'?0:measureBadgeWidth(mark,logoH);
 const max=center?w*.9:right?w*.40:w-left*2,sc=Math.min(1,max/Math.max(1,lw));
 const x=center?W/2:pad+left;
 c.save();c.translate(x-(center?lw*sc/2:0),y);c.scale(sc,sc);
 if(mini){c.strokeStyle=ink;c.lineWidth=.075*f;roundRect(c,0,-f*.35,f,f*.7,.1*f);c.stroke();c.beginPath();c.arc(f*.5,0,f*.21,0,7);c.stroke()}
 else if(lw)drawBadgeVariant(c,mark,0,-logoH/2,logoH,dark);
 c.restore();
 text(title,x,y,f,max,ink,center?'center':'left',600);
 if(center)text(line2,x,hasMain?cy+.79*f:cy,f*(hasMain?.73:.84),w*.9,hasMain?soft:ink);
 else{
  text(caption,x,hasMain?cy+.78*f:cy,hasMain?f*.68:f*.88,max,hasMain?soft:ink,'left');
  const rx=W-pad-left,span=hasMain||caption?w*.46:w-2*left;
  text(right,rx,bottom?cy-.45*f:cy,f*.78,span,ink,'right',500);
  text(bottom,rx,cy+.58*f,f*.61,span,soft,'right')
 }
 if(stock&&kit.tint&&film){c.fillStyle=stock.color;c.fillRect(center?W/2-f:W-pad-left-2*f,H-f*.37,2*f,Math.max(1,.065*f))}
}

function drawKit4(canvas,item,edge){
 const id=state.style,style=STYLES.find(s=>s.id===id)||smart;
 const single=kit.batch!=='逐张 EXIF',body=single?kit.body:null;
 const stock=style.title?style:single?stock4():null;
 const camera=body||(!stock?{make:actualBrand(item)==='CUSTOM'?'':actualBrand(item),model:item.model}:null);
 const lens=kit.lensMode==='off'?'':kit.lensMode==='manual'&&single?kit.lens:body||stock?'':item.lens;
 const mark=kit.display,none=options.hidden||mark==='无水印';
 const native401=['brand_bar','brand_dual','smart','leica'].includes(id)||style.make&&!style.title;
 const handwritten=manual408(item);
 const plain=!native401&&!none&&!stock&&!body&&kit.badge==='原厂风格'&&kit.layout==='跟随边框'&&kit.lensMode==='auto'&&!style.make&&state.autoBadge&&state.showBadge;
 const paper=['polaroid','gallery','dark_gallery'].includes(id);
 if(plain&&!paper&&!handwritten&&mark==='自动')return baseFrame4(canvas,item,edge);
 if(plain&&!paper&&mark==='完整参数'&&!handwritten){
  const ctx=canvas.getContext('2d'),write=ctx.fillText;
  const text=getParamString(item);
  let sawParams=!text,sawLens=!lens;
  ctx.fillText=function(t,...args){
   const str=String(t);if(text&&str.includes(text))sawParams=true;
   if(lens&&str.includes(lens))sawLens=true;
   return write.call(this,t,...args)
  };
  try{baseFrame4(canvas,item,edge)}finally{ctx.fillText=write}
  if(sawParams&&sawLens)return
 }
 const make=camera?.make||'',model=camera?.model||'';
 const showCam=!none&&mark!=='仅胶卷',showStock=!none&&(!camera&&stock&&mark==='仅品牌'||!['仅品牌','仅机型','相机与镜头'].includes(mark));
 const brand=showCam&&mark!=='仅机型'?make:'',name=showCam&&mark!=='仅品牌'?model:'';
 const film=showStock?stock?.title||'':'';
 const exposure=none?'':mark==='完整参数'?getParamString(item):mark==='自动'?handwritten||(native401&&!stock?getParamString(item):''):'';
 const more=none?'':[(['相机与镜头','相机、镜头与胶卷','完整参数'].includes(mark)||mark==='自动'&&kit.lensMode==='manual')?lens:'',style.title?exposure:''].filter(Boolean).join('   ·   ');
 if(['polaroid','gallery','dark_gallery'].includes(id)&&kit.layout==='跟随边框'&&['自动','完整参数'].includes(mark)&&!none){
  const cameraLine=[getBrandModelLabel({brand,model:name}),state.signature.trim()].filter(Boolean).join(' · ');
  const parameters=handwritten||(!stock||mark==='完整参数'?getParamString(item):'');
  const notes=[film,mark==='完整参数'||kit.lensMode==='manual'?lens:'',state.showDate?item.date:''].filter(Boolean).join('  ·  ');
  return baseFrame4(canvas,{...item,paper409:[cameraLine,notes,parameters]},edge)
 }
 if(native401)return photoBar401(canvas,item,edge,{brand,name,film,more,none,lens,stock,exposure});
 const old={...state},o=cfg(),oldOps={...options},backup={...o};
 const original=canvas.getContext('2d'),write=original.fillText;
 try{
  if(style.title){
   Object.assign(o,{filmMake:brand,filmModel:name,paper:kit.stockPaper,leak:kit.leak});
   activeKit={brand,name,film,more};
   if(none)options.hidden=true;
   baseFrame4(canvas,item,edge);return
  }
  if(style.make)state.style=style.combo?'brand_dual':'brand_bar';
  state.showBadge=false;state.autoBadge=false;state.manualBadge='none';
  const blank={...item,model:'',brand:'CUSTOM',realBrand:'',lens:'',iso:'',shutter:'',focal:'',aperture:'',badgeVariant:'none'};
  if(none||['brand_bar','brand_dual','smart','leica'].includes(state.style)||style.cat==='pro')options.hidden=true;
  original.fillText=function(t,...args){
   if(none||/KODAK 400TX|LEICA|ILCE-|HASSELBLAD|SHOT ON|CUSTOM|^CAMERA$|^SONY$|^EXIF$/i.test(String(t)))return;
   write.call(this,t,...args)
  };
  baseFrame4(canvas,blank,edge)
 }finally{original.fillText=write;activeKit=null;Object.assign(o,backup);Object.assign(state,old);Object.assign(options,oldOps)}
 if(![brand,name,film,more,exposure].some(Boolean))return;
 const w=canvas.width,h=canvas.height,u=Math.min(w,h),copy=surface(w,h),cc=copy.getContext('2d');cc.drawImage(canvas,0,0);
 const sample=cc.getImageData(1,h-2,1,1).data;
 const category=family4(style),inside=kit.layout==='照片内侧'||kit.layout==='跟随边框'&&['overlay','cinema','glass'].includes(id);
 const dark=inside||sample[0]*.3+sample[1]*.59+sample[2]*.11<128;
 const ink=dark?'#fcfaf5':'#18191b',accent=kit.tint&&stock?stock.color:ink;
 const center=kit.layout==='居中'||kit.layout==='跟随边框'&&['拍立得','画廊','日系摄影','电影摄影','艺术创作','品牌版式'].includes(category)&&id!=='brand_bar';
 const font=/片边|电影|数码/.test(category)?'monospace':/画廊|日系|艺术|装裱/.test(category)?'serif':'sans-serif';
 const f=Math.max(2,u*.038*state.fontScale/100),pad=.055*u;
 const variant=badge401(brand),mini=state.showBadge&&brand&&kit.badge==='极简图标';
 const cam=variant==='none'&&!mini?brand:'';
 const modelLine=brand&&name.toLowerCase().startsWith(brand.toLowerCase())?name.slice(brand.length).trim():name;
 const hasLogo=variant!=='none'||mini,primary=hasLogo||cam;
 const splitExposure=!!(exposure&&film&&primary&&!center);
 const sub=[modelLine,more,splitExposure?'':exposure].filter(Boolean).join('   ·   ');
 const subline=splitExposure||!!sub&&!!(primary||film);
 const foot=Math.ceil(f*(subline?4.14:3.1));
 canvas.height=inside?h:h+foot;const c=canvas.getContext('2d');c.drawImage(copy,0,0);copy.width=0;
 const top=canvas.height-foot;
 c.fillStyle=inside?'#090b10ad':sample[3]===255?'rgb('+[...sample].slice(0,3).join(',')+')':dark?'#121314':'#fff';c.fillRect(0,top,w,foot);
 c.textBaseline='middle';
 function label(t,x,y,a,max,size=f,bold=true){
  if(!t)return;
  c.fillStyle=ink;c.font=(bold?'600 ':'400 ')+size+'px '+font;c.textAlign=a;
  c.fillText(t,x,y,max)
 }
 const y=top+foot/2-(subline||center&&film&&primary?.56*f:0);
 const width=w-pad*2,x=center?w/2:pad;
 if(stock&&film&&kit.tint){c.fillStyle=accent;c.fillRect(center?w/2-f:pad,top+f*.35,2*f,.12*f)}
 if(hasLogo){
  const lh=f*(variant==='hassel_word'?1.39:1.28),bw=mini?f:measureBadgeWidth(variant,lh);
  const sc=Math.min(1,(center||!film?width:w*.45)/Math.max(1,bw));
  c.save();c.translate(x-(center?bw*sc/2:0),y);c.scale(sc,sc);
  if(mini){c.strokeStyle=ink;c.lineWidth=f*.07;c.strokeRect(0,-.36*f,f,.72*f);c.beginPath();c.arc(.5*f,0,.22*f,0,7);c.stroke()}else drawBadgeVariant(c,variant,0,-lh/2,lh,dark);c.restore()
 }
 label(cam,x,y,center?'center':'left',center||!film?width:w*.45);
 if(film&&(!center||!primary))label(film,center?w/2:primary?w-pad:pad,y,center?'center':primary?'right':'left',center||!primary?width:w*.42,primary?.85*f:f,!primary);
 const lower=[center&&primary?film:'',sub].filter(Boolean).join('   ·   ');
 const baseline=primary||film?top+foot/2+.76*f:y;
 label(lower,x,baseline,center?'center':'left',splitExposure?width*.46:width,primary||film?f*.68:f*.9,false);
 if(splitExposure)label(exposure,w-pad,baseline,'right',width*.51,f*.68,false)

}

organizeEditor();
function refresh402(){
 for(const b of document.querySelectorAll('[data-water402]')){
  if(b.textContent==='仅品牌'||b.textContent==='仅胶卷'){
   const solo=!!stock4()&&!kit.body;
   b.textContent=b.dataset.water402=solo?'仅胶卷':'仅品牌'
  }
 }
 for(const b of document.querySelectorAll('[data-water402]')){
  b.setAttribute('aria-pressed',String((options.hidden&&!prefs.simple?'无水印':kit.display)===b.dataset.water402))
 }
}
function modes402(root){
 const bar=node4(root,'div',null,'modes402');
 bar.setAttribute('aria-label','水印内容');
 for(const [key,title] of [['自动','自动'],['仅品牌','仅品牌'],['完整参数','详细'],['无水印','无水印']]){
  const b=btn4(bar,title,()=>{
   kit.display=b.dataset.water402;
   if(!prefs.simple){options.hidden=false;$('hideText').checked=false}
   
   persist4();refresh402()
  });
  b.dataset.water402=key
 }
 refresh402();return bar
}
function studio402(){
 const status=node4($('frames'),'button');status.id='exif403';$('frames').querySelector('.current').after(status);status403();
 const strip=modes402($('frames'));$('styleGrid').before(strip);
 const page=$('watermark');
 const basic=node4(page,'div',null,'kit4');basic.id='simple402';
 node4(basic,'strong','水印内容');modes402(basic);
 const position=row4(basic);position.classList.add('positions402');
 for(const [key,title] of [['跟随边框','默认'],['居中','居中'],['左右分栏','分栏'],['照片内侧','图内']]){
  const b=btn4(position,title,()=>{kit.layout=key;persist4()});b.dataset.place402=key
 }
 const group=(title,...nodes)=>{const d=node4(page,'details');node4(d,'summary',title);d.append(...nodes);return d};
 const marks=$('marks4'),panel=$('brandBarOptions'),sig=$('inSignature').parentElement,hide=$('hideText').parentElement;
 const others=[...page.children].filter(x=>![marks,panel,sig,hide,basic].includes(x));
 const advanced=group('自定义内容与徽标',marks,panel,hide);
 const sign=group('摄影师署名',sig);
 page.replaceChildren(basic,advanced,sign,...others);
 for(const el of others)if(el.tagName==='DETAILS')el.open=false;
 refresh402()
}

function refresh404(){
 const camera=$('quickCamera'),roll=$('quickRoll');if(!camera)return;
 const auto=kit.batch==='逐张 EXIF'||!kit.body;
 const cam=current401();
 const film=labMap.get(getModeStyle())?.title?labMap.get(getModeStyle()):kit.batch==='逐张 EXIF'?null:stock4();
 const label=cam.model||cam.make||(film?'选择机身':state.current.detectedCount<0?'自动识别':'未读到机型');
 camera.textContent=label+' ▾';camera.title=(auto?'自动识别 · ':'手动 · ')+[cam.make,cam.model].filter(Boolean).join(' ');
 roll.textContent=(film?.model||'选胶卷')+' ▾';roll.title=film?.title||'选择胶卷';
 const reset=$('restore404');
 reset.hidden=!kit.body&&!kit.roll&&kit.lensMode==='auto'&&kit.batch!=='逐张 EXIF'&&!film;
 if($('exif403')&&!prefs.simple){
   const noData=state.current.detectedCount===0||state.current.metadataError;
   $('exif403').hidden=!noData||!!film||!auto;
   if(noData&&auto&&!film){$('exif403').textContent=(state.current.metadataError?'参数读取失败':'未读到拍摄信息')+' · 手动选择机身 ›';$('exif403').onclick=()=>open4('相机')}
 }
}
function simplify404(){
 const bar=$('frames').querySelector('.current');
 const camera=btn4(bar,'机身',()=>open4('相机'));camera.id='quickCamera';camera.setAttribute('aria-label','选择相机');
 const roll=btn4(bar,'选胶卷',()=>open4('胶卷'));roll.id='quickRoll';roll.setAttribute('aria-label','选择胶卷');
 const reset=btn4(bar,'↺',()=>{
  Object.assign(kit,{body:null,roll:'',lensMode:'auto',lens:'',batch:'统一器材',display:'自动'});
  for(const o of [state,quick])if(labMap.has(o.style))o.style='brand_dual';
  options.hidden=$('hideText').checked=false;state.showBadge=state.autoBadge=true;persist4();renderStyleGrid();showToast('已恢复原图识别')
 });reset.id='restore404';reset.title='恢复原图识别';reset.setAttribute('aria-label',reset.title);
 bar.append(camera,roll,$('formatBtn'),reset,$('star'));
 const adjustments=$('adjust'),basic=node4(adjustments,'div',null,'direct404');
 basic.append($('rPad').parentElement,$('rFont').parentElement);
 adjustments.prepend(basic);
 const wm=$('simple402');
 const sign=$('inSignature').parentElement;
 const group=sign.closest('details');
 if(group&&group.parentElement===$('watermark')){wm.append(sign);group.remove()}
 const header=node4(wm,'div',null,'row4');
 const mark=btn4(header,'选择徽标',()=>{
  const {make}=current401();
  if(!BRAND_MAP[make]?.variants?.some(v=>v.id!=='none'))return open4('相机');
  $('badgeSelectOpen').click()
 });mark.id='choose404';
 btn4(header,'自动徽标',()=>{kit.badge='原厂风格';state.showBadge=state.autoBadge=true;if(['仅机型','仅胶卷','无水印'].includes(kit.display))kit.display='自动';options.hidden=$('hideText').checked=false;persist4()});
 wm.insertBefore(header,sign);
 for(const section of [adjustments,$('watermark'),$('library')]){
  for(const d of section.querySelectorAll(':scope > details'))d.addEventListener('toggle',()=>{
   if(d.open)for(const other of section.querySelectorAll(':scope > details'))if(other!==d)other.open=false
  })
 }
 refresh404()
}

init();setup4();studio402();simplify404();
for(const id of ['rPad','rFont','rRadius','rBlur','rShadow','gap','tolerance']){
 const i=$(id);if(i)reset406(i,i.defaultValue,i.parentElement.textContent.trim().split('\n')[0])
}
const workspace=document.querySelector('main');
const divider=document.querySelector('.splitter');
const controls=document.querySelector('.controls');
function resizePhoto(percent){
  const size=Math.round(Math.min(66,Math.max(24,percent)));
  workspace.style.setProperty('--preview',size+'%');
  divider.setAttribute('aria-valuenow',size);
}
divider.onpointerdown=e=>divider.setPointerCapture(e.pointerId);
divider.onpointermove=e=>{
  if(!divider.hasPointerCapture(e.pointerId))return;
  const rect=workspace.getBoundingClientRect();
  resizePhoto((e.clientY-rect.top+11)*100/rect.height);
};
divider.onkeydown=e=>{
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
    e.preventDefault();
    resizePhoto(Number(divider.getAttribute('aria-valuenow'))+(e.key==='ArrowUp'?-4:4));
  }
};
controls.querySelectorAll('details').forEach(panel=>{
  panel.addEventListener('toggle',()=>{
    if(!panel.open||!panel.matches(':focus-within'))return;
    const pane=panel.closest(".workspacePanel");
    const area=pane.getBoundingClientRect(),box=panel.getBoundingClientRect();
    if(box.bottom>area.bottom||box.top<area.top)pane.scrollTop+=box.top-area.top-6;
  });
});
;(()=>{
const box=document.createElement('dialog');
box.style.cssText='color:CanvasText;background:Canvas;border:none;border-radius:18px;padding:20px;width:min(410px,90vw);box-shadow:0 12px 90px #0007;max-height:85vh;color-scheme:light dark';
box.innerHTML='<strong>影框 EXIF Pro · 4.0.10</strong><p></p><div style="white-space:pre-wrap;overflow:auto;max-height:38vh;font-size:14px;line-height:1.6"></div><footer style="display:flex;gap:6px;flex-wrap:wrap;margin-top:16px"><button>立即更新</button><button>跳过此版本</button><button>关闭</button></footer>';
document.body.append(box);
const [go,skip,close]=box.querySelectorAll('button'),msg=box.querySelector('p'),notes=box.querySelector('div');
for(const b of [go,skip,close])b.style.cssText='background:#7772;color:inherit;padding:10px;border:0;border-radius:10px;font-size:14px';
go.style.background='#087970';go.style.color='white';
let version='',busy=false,auto=false;
window.updateResult=(state,text,v)=>{
 busy=state==='progress';
 if(state==='new')version=v;
 if(auto&&state!=='progress'){
  auto=false;
  if(state!=='new'||localStorage.skipBuild===v||+localStorage.remindAt>Date.now()||document.querySelector('dialog[open]'))return;
  box.showModal()
 }
 msg.textContent=state==='new'?'发现新版本 '+v:text;
 notes.textContent=state==='new'?text:'';
 go.hidden=!['new','retry','error'].includes(state);skip.hidden=state!=='new';
 go.textContent=state==='error'?'重试':state==='retry'?'重新安装':'立即更新';
 close.textContent=state==='new'?'稍后提醒':'关闭';
 go.onclick=()=>request(state==='error'?'':version);
};
function request(v){
 busy=true;updateResult('progress',v?'正在准备下载…':'正在检查更新…','');
 if(window.desktop?.update)desktop.update(v).then(r=>updateResult(...r)).catch(()=>updateResult('error','无法连接 GitHub 或文件校验失败，请稍后重试。',''));
 else if(window.Gallery?.checkUpdate)Gallery.checkUpdate(v);
 else updateResult('error','请在本地应用中检查更新。','')
}
window.openUpdates=()=>{auto=false;if(!box.open)box.showModal();if(!busy)request('')};
document.getElementById('downloadBuild').onclick=openUpdates;
skip.onclick=()=>{localStorage.skipBuild=version;box.close()};
close.onclick=()=>{if(!skip.hidden)localStorage.remindAt=Date.now()+86400000;box.close()};
const toggle=document.getElementById('autoBuild');
toggle.checked=localStorage.autoBuild==='1';
toggle.onchange=()=>localStorage.autoBuild=toggle.checked?'1':'0';
if(toggle.checked){auto=true;request('')}
})();
