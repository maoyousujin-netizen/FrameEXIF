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
const tap=t=>p.getByRole('button',{name:t,exact:true}).click()
const lens=async()=>{await p.click('#quickCamera');await tap('镜头')};
await lens();await p.locator('.results4 button').filter({hasText:'腾龙'}).click();await tap('变焦');await p.locator('.results4 button').filter({hasText:'A067'}).click()
console.log(await p.evaluate(()=>[kit.lens,current401().make,glass405.length,new Set(glass405.map(x=>x.make)).size]))
require('assert')(await p.evaluate(()=>kit.lens.includes('A067')&&current401().make==='SONY'))
await lens();await p.mouse.move(3,3);await p.screenshot({path:file.startsWith('android')?'/tmp/lens-m.png':'/tmp/lens-d.png'})
await p.fill('#chooser4 input','A067');await p.click('.results4 button');await lens();await tap('自动识别');require('assert')(await p.evaluate(()=>kit.lensMode==='auto'&&!kit.lens));console.log(file,'PASS')
}}finally{await b.close()}})()
