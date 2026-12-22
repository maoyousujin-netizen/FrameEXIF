const pw=require('playwright-core');
(async()=>{
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu']})
try{for(const file of ['android/src/main/assets/index.html','app/index.html']){
const p=await b.newPage({viewport:file.startsWith('android')?{width:390,height:840}:{width:1360,height:880}})
p.on('pageerror',e=>console.log(e.stack.slice(0,390)))
p.setDefaultTimeout(8000)
await p.addInitScript(()=>localStorage.setItem('look3',JSON.stringify({simple:false})));await p.goto('file://'+process.cwd()+'/'+file)
await p.locator('#fxHome header button').filter({hasText:'旧版图库'}).click()
await p.waitForSelector('#previewCanvas')
const assert=require('assert')
const buf=await p.evaluate(()=>{let c=surface(1200,800),g=c.getContext('2d');g.drawImage(state.current.img,0,0,1200,800);return c.toDataURL('image/jpeg').split(',')[1]})
await p.setInputFiles('#singleInput',{name:'扫描件.jpg',mimeType:'image/jpeg',buffer:Buffer.from(buf,'base64')})
await p.waitForFunction(()=>state.current.fileName==='扫描件.jpg'&&state.current.img)
await p.evaluate(()=>{
 if(state.current.detectedCount!==0)throw Error('unexpected metadata')
 const body=bodies4.find(x=>x.make==='Mamiya'&&x.model==='645 Pro'),roll=rolls.find(x=>x.title==='FUJIFILM Velvia 100')
 if(!body||!roll||!choose4(body,roll))throw Error('pair')
 selectFrame4('glass');kit.layout='左右分栏';kit.display='自动';updatePreview()
})
await p.click('[data-page=watermark]')
await p.evaluate(()=>$('inFocal').closest('details').open=true)
for(const [id,v] of Object.entries({inFocal:'80mm',inAperture:'F4',inShutter:'1/60s',inIso:'ISO100',inLens:'河口湖'}))await p.fill('#'+id,v)
const result=await p.evaluate(async()=>{
 const old=CanvasRenderingContext2D.prototype.fillText;let lines=[]
 CanvasRenderingContext2D.prototype.fillText=function(t,...a){lines.push(String(t));return old.call(this,t,...a)}
 delete document.querySelector('#previewCanvas').getContext('2d').fillText
 const img=state.current;const run=async(kind,ext='png',it=img)=>{lines=[];if(kind==='preview')updatePreview();else if(typeof renderAndDownload==='function'){window.Gallery={save:(n,m,data)=>data.length>1024};if(!await renderAndDownload(it,ext==='png'?'image/png':'image/jpeg',ext))throw Error('android export')}else{const b=await encode({kind,ext,it});if(!b.size)throw Error('empty export')}return lines.join('|')}
 const params='80mm  F4  1/60s  ISO100'
 const sample=await run('preview'),png=await run('single'),jpg=await run('batch','jpg')
 if(!sample||!png||!jpg)throw Error(JSON.stringify([sample,png,jpg,kit.display,options.hidden,img.edits408]));for(const t of [sample,png,jpg])for(const a of [params,'645 Pro','河口湖','Velvia 100'])if(!t.includes(a))throw Error(a+' '+t)
 if((await run('batch','png',{...img,edits408:null,focal:'',aperture:'',shutter:'',iso:''})).includes('80mm'))throw Error('leak')
 const url=$('previewCanvas').toDataURL()
 for(const style of ['minimal0','brand_bar','brand_dual','glass',stock4().id]){
 selectFrame4(style)
 for(const mode of ['自动','完整参数','仅胶卷','无水印']){
 kit.display=mode;const t=await run('preview')
 if(t.includes(params)!==['自动','完整参数'].includes(mode))throw Error(style+mode+t)
 }}
 CanvasRenderingContext2D.prototype.fillText=old;return {url,sample}
})
require('fs').writeFileSync('/tmp/result408.png',Buffer.from(result.url.split(',')[1],'base64'));console.log(file,result.sample,'PASS')
}}finally{await b.close()}})()
