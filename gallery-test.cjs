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
const assert=require('assert'),m=file.startsWith('android')?'m':'d'
await p.click('#category');await p.locator('#chooser4 summary').filter({hasText:'创意设计'}).click()
await p.waitForTimeout(700);console.log(await p.locator('#chooser4 details[open] .heading409').allTextContents())
const n=async k=>assert.equal(await p.locator('#chooser4 details[open] .rail409').count(),k)
const sub=async t=>p.locator('#chooser4 details[open] .heading409').filter({hasText:t}).first().click()
const group=async t=>{await p.locator('#chooser4 summary').filter({hasText:t}).click();await p.waitForTimeout(180)}
await n(0);await sub('拍立得');await n(1);await p.waitForTimeout(350)
await p.screenshot({path:'/tmp/one'+m+'.png'})
await sub('韩系社交');await n(2);await sub('拍立得');await n(1)
for(const t of ['拍立得','海报与杂志','INS 社交','创意视觉'])await sub(t)
await n(5);await group('创意设计');await group('创意设计');await n(0)
await sub('韩系社交');await group('品牌摄影');await group('创意设计');await n(0)
await sub('拍立得')
await p.click('[data-pick409="polaroid"]')
for(const mode of ['自动','完整参数']){
 await p.click('#frames [data-water402="'+mode+'"]')
 console.log(await p.evaluate(()=>[state.style,previewCanvas.width,previewCanvas.height]))
 await p.locator('#previewCanvas').screenshot({path:'/tmp/'+mode+m+'.png'})
}
await p.click('#category');await p.waitForTimeout(250);assert((await p.locator('#chooser4 details[open] summary').textContent())==='创意设计')
await n(1);await group('胶片摄影');await n(0)
await p.locator('#chooser4 .heading409').filter({hasText:'柯达'}).first().click()
await n(1);await p.click('#chooser4 .row4:first-child button');console.log(file,'PASS')
}}finally{await b.close()}})()
