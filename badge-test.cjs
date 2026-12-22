const pw=require('playwright-core'),fs=require('fs');
(async()=>{let b=await pw.chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu']});try{
for(let f of ['app/index.html','android/src/main/assets/index.html']){
let p=await b.newPage({viewport:{width:1350,height:880}});p.setDefaultTimeout(10000);p.on('pageerror',e=>console.log(e.message));await p.addInitScript(()=>localStorage.setItem('look3',JSON.stringify({simple:false})));await p.goto('file://'+process.cwd()+'/'+f);
await p.click('[data-page=watermark]')
await p.evaluate(()=>{choose4(bodies4.find(x=>x.model==='503CW'),null);selectFrame4('brand_dual');kit.display='完整参数';kit.layout='居中';updatePreview()})
await p.click('#watermark > details:first-of-type > summary')
await p.click('#autoBadgeRow label');await p.click('#badgeSelectOpen')
console.log(await p.locator('[data-pick]').allTextContents());await p.click('[data-pick=hassel_word]')
console.log(await p.evaluate(()=>[inModel.value,document.getElementById('inBrandOpen').textContent,badge401('HASSELBLAD')]))

console.log(await p.evaluate(()=>{
 const assert=(ok,m)=>{if(!ok)throw Error(m)}
 assert(badge401('HASSELBLAD')==='hassel_word','manual')
 const c=surface(1,1),ctx=c.getContext('2d'),old=ctx.fillText;let words=[]
 ctx.fillText=function(t,...a){words.push(t);return old.call(this,t,...a)}
 function draw(){words=[];renderToCanvas(c,state.current,900);return words.join('')}
 assert(draw().includes('HASSELBLAD503CW'),'lettering')
 choose4(bodies4.find(x=>x.make==='Nikon'&&x.model==='Z8'),null)
 assert(!/ILCE|EOS|HASSELBLAD|503CW/.test(draw())&&inModel.value==='Z8'&&!inLens.value,'mixed equipment')
 assert(badge401('Nikon')==='nikon_yellow','Nikon')
 const a=draw();state.showBadge=false;assert(badge401('Nikon')==='none','hide')
 state.showBadge=true;state.autoBadge=true
 let count=0
 for(const size of [[240,360],[560,200],[350,350]])for(const layout of ['居中','左右分栏','照片内侧'])for(const b of BRANDS){
  kit.body={make:b.id,model:'Very Long Model Name 490001 Large Edition'}
  kit.layout=layout
  const shot={...state.current,img:surface(...size)}
  renderToCanvas(c,shot,540);assert(c.width>0&&c.height>0,'size');count++
 }
 document.querySelector('#marks4 .row4 button:last-child').click()
 assert(!kit.body&&inModel.value===state.current.model,'restore')
 return count
}))
}}finally{await b.close()}})()
