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
console.log(file,await p.evaluate(()=>[typeof kit,typeof setup4,document.querySelector('#dock')?.innerText,document.querySelector('#previewCanvas').width]))
await p.click('[data-page=equipment]');await p.click('#gearPane button')
await p.fill('#chooser4 input','500c/m');await p.click('.results4 button')
await p.getByText('胶卷　未选择',{exact:false}).first().click()
await p.fill('#chooser4 input','portra 400');await p.click('.results4 button')
await p.click('[data-page=frames]')
await p.click('[data-style=minimal0]')
await p.screenshot({path:'/tmp/'+file.split('/')[0]+'.png'})
console.log(await p.evaluate(()=>{const failed=[],c=surface(1,1);let n=0;const prev=state.style;for(const s of STYLES){try{state.style=s.id;renderToCanvas(c,state.current,220);if(!c.width||!c.height)throw Error('size');n++}catch(e){failed.push(s.id+e.message)}}state.style=prev;return [n,line4(),failed.slice(0,4),[...new Set(STYLES.map(family4))]]}))
console.log(await p.evaluate(()=>{
 const ok=(condition,msg)=>{if(!condition)throw Error(msg)}
 const hass=kit.body,portra=stock4(),c=surface(1,1);
 ok(hass.model==='500C/M'&&portra.model==='Portra 400','pair')
 const get=(m,n)=>rolls.find(s=>s.make===m&&s.model===n)
 const v=get('Kodak','UltraMax 400'),b=bodies4.find(b=>b.model==='FM2')
 ok(!fits4(hass,v)&&fits4(b,v),'135 rule');kit.limit=false;ok(fits4(hass,v)&&!fits4(bodies4.find(b=>b.type==='数码'),portra),'free');kit.limit=true
 selectFrame4(portra.id);choose4(hass,get('ILFORD','HP5 Plus 400'));ok(cfg().style===kit.roll,'stock reset')
 choose4(hass,portra);selectFrame4('minimal0')
 const collect=()=>{let lines=[];const ctx=c.getContext('2d'),old=ctx.fillText;ctx.fillText=function(t,...args){lines.push(t);old.call(this,t,...args)};renderToCanvas(c,state.current,480);ctx.fillText=old;return lines.join(' ')}
 kit.display='仅胶卷';ok(!collect().includes('500C/M')&&collect().includes('Portra'),'stock only')
 kit.display='无水印';ok(!collect().includes('Portra'),'hidden')
 kit.display='自动';kit.lensMode='manual';kit.lens='Planar 80mm';state.format='gate_66'
 ok(collect().includes('Planar')&&collect().includes('500C/M'),'lens')
 kit.batch='逐张 EXIF';ok(!collect().includes('500C/M'),'exif');kit.batch='统一器材'
 for(const style of ['minimal0','brand_bar','japan1','cinema','polaroid','glass',portra.id]){selectFrame4(style);const t=collect();ok(t.includes('500C/M')&&t.includes('Portra'),style+' '+t)}
 selectFrame4('minimal0');persist4()
 return [rolls.length,bodies4.length,filmBodies.length,line4(),c.toDataURL('image/jpeg').length]
}))
await p.click('#category')
await p.getByText('胶片摄影',{exact:true}).first().click()
await p.locator('#chooser4 button').filter({hasText:'柯达'}).first().click()
await p.click("#chooser4 .row4:first-child button")
await p.click('#category')
console.log('remember',await p.locator('#chooser4 details[open] summary').allTextContents())
await p.click('#chooser4 .row4:first-child button')
await p.fill('#searchFrame','索尼')
console.log('Sony matches',await p.locator('#hits4').innerText(),await p.locator('#styleGrid .style-card').count())
await p.reload()
console.log('restored',await p.evaluate(()=>line4()))

await p.close()
}}finally{await b.close()}})()
