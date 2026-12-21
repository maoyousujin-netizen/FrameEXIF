const fs=require('fs').promises,path=require('path');
module.exports=async function writeImage(dir,stem,ext,bytes){
 if(!dir||!path.isAbsolute(dir)||typeof stem!=='string'||!stem||stem.length>150||/[<>:"/\\|?*\x00-\x1f]/.test(stem)||!['jpg','png'].includes(ext))throw Error('文件名或路径无效');
 const data=Buffer.from(bytes);
 if(ext==='jpg'?data.readUInt16BE(0)!==0xffd8:data.readUInt32BE(0)!==0x89504e47)throw Error('图像编码异常');
 for(let i=0;i<100000;i++){
  const name=stem+(i?' ('+i+')':'')+'.'+ext,target=path.join(dir,name);
  let fd;
  try{fd=await fs.open(target,'wx')}catch(e){if(e.code==='EEXIST')continue;throw e}
  try{await fd.writeFile(data);await fd.close();return name}
  catch(e){await fd.close().catch(()=>{});await fs.unlink(target).catch(()=>{});throw e}
 }
 throw Error('重名文件过多')
}
