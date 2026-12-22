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
await p.click('#quickCamera');await p.fill('#chooser4 input','500c/m');await p.click('.results4 button');await p.click('#quickRoll');await p.fill('#chooser4 input','portra 400');await p.click('.results4 button');await p.click('[data-style=brand_dual]');await p.waitForTimeout(650)
await p.screenshot({path:file.startsWith('android')?'/tmp/pro-mobile.png':'/tmp/pro-desktop.png'})
await p.click('#frames [data-water402="无水印"]');await p.click('#restore404');require('assert')(await p.evaluate(()=>!kit.body&&!kit.roll&&kit.display==='自动'));await p.click('[data-page=watermark]');await p.click('#choose404');await p.click('[data-pick=sony_alpha]');require('assert')(await p.evaluate(()=>badge401('SONY')==='sony_alpha'));console.log(file,'PASS')
}}finally{await b.close()}})()
