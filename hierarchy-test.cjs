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
await p.click('#quickCamera');await tap('胶片');await p.locator('[data-brand404]').filter({hasText:/HASSELBLAD/i}).first().click();await p.locator('.results4 button').filter({hasText:'500C/M'}).first().click()
await p.click('#quickCamera');await p.waitForSelector('#back404');await p.click('#autoCam404');require('assert')(!await p.evaluate(()=>kit.body))
await p.click('#quickRoll')
await p.locator('[data-brand404]').filter({hasText:/Kodak/i}).first().click();for(const t of ["反转","彩色","黑白","电影卷","其他"])await p.getByRole("button",{name:new RegExp("^"+t+" ·")}).waitFor();await p.getByRole("button",{name:/^彩色 ·/}).click();await tap("电影卷");await p.getByText("Kodak Vision3 50D",{exact:false}).first().waitFor();await tap("其他");await p.getByText("Kodak Aerochrome",{exact:false}).first().waitFor();await tap("彩色");await p.locator('.results4 button').filter({hasText:'Portra 400'}).first().click()
await p.click('#quickRoll');await p.waitForSelector('#back404');await p.screenshot({path:file.startsWith('android')?'/tmp/roll-m.png':'/tmp/roll-d.png'});console.log(file,'PASS')
}}finally{await b.close()}})()
