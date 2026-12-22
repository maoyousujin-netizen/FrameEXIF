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
await p.click('[data-page=adjust]')
await p.evaluate(()=>document.querySelector('#cropSliders').closest('details').open=true)
await p.waitForTimeout(250)
await p.evaluate(()=>{const inputs=document.querySelectorAll('#cropSliders input');for(const input of inputs){input.value=26;input.dispatchEvent(new Event('input'))}})
await p.click('#cropSliders .undo406')
require('assert')(await p.evaluate(()=>currentCrop().tilt===0&&currentCrop().wide===26))
await p.mouse.move(1,1);await p.screenshot({path:file.startsWith('android')?'/tmp/reset-m.png':'/tmp/reset-d.png'})
console.log(await p.evaluate(()=>{
 const test=(i,v,orig)=>{i.value=v;i.dispatchEvent(new Event('input'));i.parentElement.querySelector('.undo406').click();if(+i.value!==orig)throw Error(i.id+' got '+i.value)}
 for(const i of document.querySelectorAll('#cropSliders input'))i.parentElement.querySelector('.undo406').click()
 $('linked').checked=true;test($('margins').querySelector('input'),13,0);if(studio.bottom!==13||studio.top!==0)throw Error('linked')
 test($('rPad'),16,10);test($('joinGap'),8,2);addLayer('line')
 const sliders=[...document.querySelectorAll('input[type=range]')]
 return [sliders.length,sliders.filter(i=>!i.parentElement.querySelector('.undo406')).map(i=>i.id),currentCrop()]
}));console.log(file,'PASS')
}}finally{await b.close()}})()
