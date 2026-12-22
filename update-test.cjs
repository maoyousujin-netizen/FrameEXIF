const https=require('https'),assert=require('assert'),{Readable}=require('stream'),{EventEmitter}=require('events')
let tag='v3.1.3',digest='sha256:'+'0'.repeat(64)
https.get=(u,o,cb)=>{
 const e=new EventEmitter()
 e.setTimeout=()=>e
 const r=Readable.from([Buffer.from(u.hostname==='api.github.com'?JSON.stringify({tag_name:tag,body:'更新',assets:[{name:'FrameEXIF-4.0.11-Win10-11-x64-Setup.exe',size:3,digest}]}):'bad')])
 r.statusCode=200;cb(r);return e
}
const check=require('./app/update')({getVersion:()=> '4.0.10',getPath:()=>'/tmp'})
;(async()=>{assert.equal((await check(''))[0],'ok');tag='v4.0.10';assert.equal((await check(''))[0],'ok');tag='v4.0.11';assert.equal((await check(''))[0],'new');await assert.rejects(check(tag),/integrity/);console.log('passed')})()
