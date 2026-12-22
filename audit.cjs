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
const assert=require('assert')
console.log(await p.evaluate(()=>{
 const check=(a,n)=>{if(!a)throw Error(n)}
 const verify=(x,why)=>{if(!x)throw Error(why)}
 const start=(tab)=>{localStorage.removeItem('browse404'+tab);open4(tab)}
 const buttons=()=>[...document.querySelectorAll('#chooser4 .results4 button')]
 const click=(sel,t)=>{const a=[...document.querySelectorAll(sel)].find(v=>v.firstChild?.textContent.trim()===t);verify(a,sel+t);a.click()}
 const brand=m=>{const k=buttons().find(b=>b.dataset.brand404===m);verify(k,m);k.click()}
 for(const m of new Set(rolls.map(x=>x.make))){
 start('胶卷');brand(m);const choices=buttons().map(b=>b.textContent);let sum=0
 for(const t of choices){
 start('胶卷');brand(m);click('#chooser4 .results4 button',t)
 const h=buttons().filter(b=>b.hasAttribute('aria-pressed'));verify(h.length>0,m+t);sum+=h.length
 }
 verify(sum===rolls.filter(x=>x.make===m).length,m+' '+sum)
 }
 for(const t of ['数码','胶片机','手机'])for(const m of new Set(bodies4.filter(x=>x.type===t).map(x=>x.make))){
 start('相机');click('#chooser4 .row4 button',t==='胶片机'?'胶片':t);brand(m)
 verify(buttons().filter(b=>b.hasAttribute('aria-pressed')).length===bodies4.filter(x=>x.type===t&&x.make===m).length,m+t)
 }
 for(const m of new Set(glass405.map(x=>x.make)))for(const sys of new Set(glass405.filter(x=>x.make===m).flatMap(x=>x.mounts))){
 localStorage.setItem('lens407',JSON.stringify([m,sys,'',system407(current401())]));open4('镜头');
 const group=glass405.filter(x=>x.make===m&&x.mounts.includes(sys));
 for(const k of new Set(group.map(x=>x.type))){
 click('.results4 .row4 button',k)
 const names=buttons().map(b=>b.textContent);
 verify(group.filter(x=>x.type===k).every(x=>names.includes(x.model)),m+sys+k)
 }
 }
 localStorage.removeItem('lens407');localStorage.removeItem('browse404胶卷');localStorage.removeItem('browse404相机')
 const get=(mk,n)=>rolls.find(x=>x.make===mk&&x.model===n)
 const h=bodies4.find(x=>x.model==='503CW')
 check(fits4(h,get('LUCKY','C200'))&&!fits4(h,get('Kodak','UltraMax 400')),'120')
 check(!fits4(bodies4.find(x=>x.model==='Z8'),get('LUCKY','C200')),'digital')
 check(rolls.length===new Set(rolls.map(x=>x.id)).size,'film ids')
 for(const x of rolls)check(film407[x.title]&&labMap.has(x.id)&&kind4(x)&&rollNames[x.make],x.title)
 for(const b of bodies4)check(b.make&&b.model&&b.type,b.make)
 for(const x of glass405)check(x.mounts.length&&x.type&&x.title&&x.model,x.title)
 for(const t of ['F','Z']){const rows=glass405.filter(x=>lensMatch407(x,'尼康 '+t));check(rows.length>30&&rows.every(x=>x.mounts.includes('Nikon '+t)),t)}
 for(const [n,m] of [['FM2','Nikon F'],['Z8','Nikon Z'],['503CW','Hasselblad V'],['XPan','XPan'],['X2D 100C','Hasselblad X']])check(system407(bodies4.find(x=>x.model===n))===m,n)
 for(const mk of new Set(glass405.map(x=>x.make))){
 localStorage.removeItem('lens407');open4('镜头');const pick=[...document.querySelectorAll('.results4 button')].find(b=>b.firstChild.textContent===mk);check(pick,mk);pick.click()
 check(document.querySelector('.results4 button'),mk)
 }
 $('chooser4').close()
 return [rolls.length,new Set(rolls.map(x=>x.make)).size,glass405.length,new Set(glass405.map(x=>x.make)).size,bodies4.length]
}))
const row=t=>p.locator('.results4 button').filter({hasText:t}).first().click()
await p.click('#quickCamera');await p.fill('#chooser4 input','503CW');await row('503CW')
await p.click('#quickRoll');await row('乐凯');await row('彩色');await row('C200')
assert(await p.evaluate(()=>kit.body.model==='503CW'&&stock4().make==='LUCKY'))
await lens();await row('哈苏');await tap('变焦');await row('140-280')
assert(await p.evaluate(()=>kit.lensSystem==='Hasselblad V'))
await lens();await tap('Hasselblad V ▾');await row('Hasselblad X');await tap('变焦');assert(await p.locator('.results4 button').filter({hasText:'XCD'}).count()===3)
await tap('‹ 哈苏 Hasselblad');await row('尼康');await row('Nikon Z');await tap('定焦');await p.mouse.move(1,1);await p.screenshot({path:file.startsWith('android')?'/tmp/nm.png':'/tmp/nd.png'})
await tap('Nikon Z ▾');await row('Nikon F');await tap('定焦')
await p.fill('#chooser4 input','A067');assert(await p.locator('.results4 button').count()===1);console.log(file,'PASS')
}}finally{await b.close()}})()
