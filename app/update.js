const https=require('https'),fs=require('fs'),path=require('path'),crypto=require('crypto')
const repo='maoyousujin-netizen/FrameEXIF'
function open(url,hops=0){
 return new Promise((resolve,reject)=>{
  const u=new URL(url)
  if(hops>4||u.protocol!=='https:'||!['github.com','api.github.com','release-assets.githubusercontent.com','objects.githubusercontent.com'].includes(u.hostname))return reject(Error('url'))
  const req=https.get(u,{headers:{'User-Agent':'FrameEXIF'}},res=>{
   if(res.statusCode===200)return resolve(res)
   res.resume()
   if([301,302,303,307,308].includes(res.statusCode)&&res.headers.location)return resolve(open(res.headers.location,hops+1))
   reject(Error('http'))
  })
  req.setTimeout(30000,()=>req.destroy(Error('timeout'))).on('error',reject)
 })
}
function newer(v,current){
 if(!/^v\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(v))throw Error('tag')
 const a=v.slice(1).split('.'),b=current.split('.')
 for(let i=0;i<3;i++)if(+a[i]!==+b[i])return +a[i]>+b[i]
 return false
}
module.exports=(app,win)=>{
 let pending=false,offer=''
 return async v=>{
  if(pending)return ['error','正在更新，请稍候。']
  pending=true
  let tmp
  try{
   let data=''
   const response=await open('https://api.github.com/repos/'+repo+'/releases/latest')
   response.setEncoding('utf8')
   for await(const part of response){data+=part;if(data.length>2000000)throw Error('length')}
   const r=JSON.parse(data),tag=r.tag_name
   if(r.draft||r.prerelease||!newer(tag,app.getVersion()))return ['ok','已是最新版本。']
   const arch=process.arch==='ia32'?'Win7-x86':'Win10-11-x64'
   const name='FrameEXIF-'+tag.slice(1)+'-'+arch+'-Setup.exe'
   const asset=r.assets.find(a=>a.name===name)
   if(!asset)return ['error','新版尚未发布对应的 Windows 安装包。']
   if(v!==tag||offer!==tag){offer=tag;return ['new',(r.body||'')+'\n\n更新会关闭编辑器，请先保存照片。便携版将转为安装版，原文件夹保留。',tag]}
   if(!/^sha256:[a-f0-9]{64}$/.test(asset.digest)||!(asset.size>0&&asset.size<600000000))throw Error('digest')
   tmp=fs.mkdtempSync(path.join(app.getPath('temp'),'FrameEXIF-'))
   const file=path.join(tmp,name),hash=crypto.createHash('sha256')
   let bytes=0
   const src=await open('https://github.com/'+repo+'/releases/download/'+tag+'/'+name)
   await require('stream/promises').pipeline(src,async function*(parts){
    for await(const part of parts){bytes+=part.length;if(bytes>asset.size)throw Error('size');hash.update(part);yield part}
   },fs.createWriteStream(file,{flags:'wx'}))
   if(bytes!==asset.size||'sha256:'+hash.digest('hex')!==asset.digest)throw Error('integrity')
   const child=require('child_process').spawn(file,['/S'],{detached:true,stdio:'ignore'})
   await new Promise((ok,bad)=>child.once('spawn',ok).once('error',bad))
   child.unref();tmp=null;app.quit();return ['ok','正在安装…']
  }finally{pending=false;if(tmp)fs.rmSync(tmp,{recursive:true,force:true})}
 }
}
