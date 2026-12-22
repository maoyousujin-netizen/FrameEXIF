const pw=require('playwright-core');(async()=>{let b=await pw.chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--disable-gpu']});try{for(let f of ['app/index.html','android/src/main/assets/index.html']){
let p=await b.newPage({viewport:{width:f.startsWith('app')?1360:390,height:850}});p.setDefaultTimeout(4000);p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,300)));await p.goto('file://'+process.cwd()+'/'+f);
await p.click('#fxHome header button:first-of-type');await p.click('#fxNotice button')
await p.click('#fxHome aside button:nth-of-type(2)');await p.locator('#fxHome main .fxRow button').first().click();await p.click('#fxPop button:first-of-type')
await p.click('#fxHome header button:nth-of-type(2)');await p.click('#fxZoom');console.log(f,await p.locator('.fxFull').boundingBox());await p.keyboard.press('Escape')
await p.click('.fxEntry')
console.log(await p.evaluate(()=>{let out=surface(1,1),bad=[],cards=[...document.querySelectorAll('#fxHome main .fxRow button')];for(let b of cards){b.click();document.querySelector('#fxPop').close();if($('fxPop').querySelector('canvas').width<2)bad.push(b.textContent)}return [cards.length,bad]}))
await p.close()}}finally{await b.close()}})()
