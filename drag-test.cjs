const pw=require('playwright-core'),fs=require('fs'),assert=require('assert'),path=require('path'),os=require('os');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu']})
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'frame-test-'));
try{
const p=await b.newPage({viewport:{width:1330,height:880}});p.on('pageerror',e=>console.log(e.stack.slice(0,300)))
await p.goto('file://'+process.cwd()+'/app/index.html')
p.on("console",m=>console.log(m.text().slice(0,180)));await p.evaluate(()=>{for(const type of ["dragenter","dragover","drop"])window.addEventListener(type,e=>console.log(type,e.target.id,e.dataTransfer.types.join(","),e.dataTransfer.files.length,e.dataTransfer.dropEffect,e.defaultPrevented),false)})
const client=await p.context().newCDPSession(p)
await p.evaluate(()=>window.addEventListener("drop",e=>console.log("entries",...[...e.dataTransfer.items].map(i=>{const t=i.webkitGetAsEntry();return JSON.stringify([t?.isDirectory,t?.name,i.getAsFile()?.name])})),true))
const paths=await p.evaluate(()=>{let c=document.createElement('canvas');c.width=480;c.height=270;return ['jpeg','png','webp'].map(k=>c.toDataURL('image/'+k).split(',')[1])})
let jpg=Buffer.from(paths[0],'base64')
const tiff=Buffer.alloc(80);tiff.write('II');tiff.writeUInt16LE(42,2);tiff.writeUInt32LE(8,4);tiff.writeUInt16LE(2,8)
for(const [i,value] of ['SONY','ILCE-7RM2'].entries()){const j=10+i*12;tiff.writeUInt16LE(271+i,j);tiff.writeUInt16LE(2,j+2);tiff.writeUInt32LE(value.length+1,j+4);tiff.writeUInt32LE(40+i*16,j+8);tiff.write(value,40+i*16)}
const tag=Buffer.concat([Buffer.from([255,225,0,88]),Buffer.from('Exif\0\0'),tiff])
const write=(n,data)=>{let f=path.join(dir,n);fs.writeFileSync(f,data);return f}
const a=write('桌面 原图.jpg',Buffer.concat([jpg.subarray(0,2),tag,jpg.subarray(2)])),z=write('无参数.jpg',jpg)
async function drop(files,x){for(let type of ['dragEnter','dragOver','drop'])await client.send('Input.dispatchDragEvent',{type,x,y:370,data:{items:[],files,dragOperationsMask:1}})
await p.waitForTimeout(1600);console.log(await p.evaluate(()=>[queue.length,state.current.brand,state.current.model,previewCanvas.height,document.querySelector('#exif403')?.innerText]))}
await drop([a],340);await drop([z],1110)
await p.setInputFiles("#singleInput",a);await p.waitForTimeout(1600);console.log(await p.evaluate(()=>[queue.length,state.current.detectedCount,state.current.model,document.getElementById("toast")?.textContent]))
assert.deepEqual(await p.evaluate(()=>queue.map(t=>t.model)),['ILCE-7RM2',''])
await p.click('#prevPic');assert.match(await p.innerText('#exif403'),/SONY/)
await p.click('#nextPic');assert.match(await p.innerText('#exif403'),/未读到/)
const folder=path.join(dir,'folder');fs.mkdirSync(folder);fs.mkdirSync(path.join(folder,'sub'))
fs.copyFileSync(a,path.join(folder,'sub','sample.jpg'))
await drop([folder],380);console.log(await p.evaluate(()=>toast.textContent))
assert.equal(await p.evaluate(()=>queue.length),3)
const orig=fs.readFileSync(a)
const pad=Buffer.alloc(65537);pad[0]=255;pad[1]=226;pad[2]=255;pad[3]=255
const late=write('late.JPG',Buffer.concat([orig.subarray(0,2),...Array(66).fill(pad),orig.subarray(2)]))
const xmp=Buffer.from('http://ns.adobe.com/xap/1.0/\0<rdf:Description tiff:Make="Nikon" tiff:Model="Z8" exif:FNumber="28/10" />')
const x=write('xmp.jpg',Buffer.concat([jpg.subarray(0,2),Buffer.from([255,225,0,xmp.length+2]),xmp,jpg.subarray(2)]))
await drop([late,x],1140)
assert.deepEqual(await p.evaluate(()=>queue.slice(-2).map(t=>[t.brand,t.model,t.aperture])),[['SONY','ILCE-7RM2',''],['Nikon','Z8','F2.8']])
await p.click('#nextPic')
await p.evaluate(()=>{kit.display='无水印';updatePreview()})
await p.click('#exif403')
assert.equal(await p.evaluate(()=>kit.display),'自动')
const chunks=[Buffer.from([137,80,78,71,13,10,26,10,0,0,0,80,101,88,73,102]),Buffer.from('RIFFxxxxWEBPEXIFP\0\0\0')]
for(const target of ['app/index.html','android/src/main/assets/index.html']){
 await p.goto('file://'+process.cwd()+'/'+target)
 for(const hdr of chunks){
 const r=await p.evaluate(async bytes=>metadata403(new Blob([new Uint8Array(bytes)])),Array.from(Buffer.concat([hdr,tiff])))
 assert.equal(r.Model,'ILCE-7RM2')
 }
 await p.setInputFiles('#singleInput',late)
 await p.waitForFunction(()=>state.current.detectedCount===2)
 assert.match(await p.innerText('#exif403'),/SONY/)
 console.log('PASS',target)
}
}finally{await b.close();fs.rmSync(dir,{recursive:true,force:true})}})()
