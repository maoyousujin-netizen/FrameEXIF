const pw=require('playwright-core'),fs=require('fs'),assert=require('assert');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu']})
try{for(const f of ['app/index.html','android/src/main/assets/index.html']){
const mobile=f.startsWith('android'),p=await b.newPage({viewport:mobile?{width:390,height:844}:{width:1360,height:880}})
p.on('pageerror',e=>console.log(e.stack.slice(0,230)));p.setDefaultTimeout(3200);await p.goto('file://'+process.cwd()+'/'+f)
console.log(await p.evaluate(()=>[prefs.simple,document.body.className,previewCanvas.width,document.querySelector('#frames').innerText.slice(0,115)]))
for(const s of ['仅品牌','完整参数','无水印','自动']){
await p.click('#frames [data-water402="'+s+'"]');assert.equal(await p.evaluate(()=>kit.display),s)}
await p.screenshot({path:mobile?'/tmp/easy.png':'/tmp/desk.png'})
await p.click('#look');await p.getByText('专业 · 自定义',{exact:true}).click();await p.click('#done');await p.click('[data-page=watermark]')
await p.click('[data-place402="居中"]')
await p.screenshot({path:mobile?'/tmp/wm.png':'/tmp/dwm.png'})
}}finally{await b.close()}})()
