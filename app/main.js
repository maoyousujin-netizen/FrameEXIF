const {app,BrowserWindow,ipcMain,dialog,shell,Menu,session}=require('electron');
const path=require('path'),writeImage=require('./write');
let dir='',win;
app.disableHardwareAcceleration();
app.setAppUserModelId('app.frame.exif.desktop');
app.whenReady().then(()=>{
 Menu.setApplicationMenu(null);
 session.defaultSession.setPermissionRequestHandler((wc,p,cb)=>cb(false));
 session.defaultSession.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*']},(_,cb)=>cb({cancel:true}));
 win=new BrowserWindow({width:1360,height:880,minWidth:900,minHeight:600,backgroundColor:'#101113',show:false,icon:path.join(__dirname,'app.ico'),webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,preload:path.join(__dirname,'preload.js')}});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
 win.webContents.on('will-navigate',e=>e.preventDefault());
 function handle(k,fn){ipcMain.handle(k,(e,...args)=>{if(e.sender!==win.webContents||e.senderFrame!==win.webContents.mainFrame)throw Error('无效窗口');return fn(...args)})}
 handle('update',require('./update')(app,win));
 handle('dest',()=>dir);
 handle('select',async()=>{
  const r=await dialog.showOpenDialog(win,{title:'选择图片保存文件夹',defaultPath:dir||app.getPath('pictures'),properties:['openDirectory','createDirectory']});
  if(!r.canceled&&r.filePaths[0])dir=r.filePaths[0];return dir
 });
 handle('save',async(...args)=>{try{return {name:await writeImage(dir,...args)}}catch(e){return {error:e.code==='ENOSPC'?'磁盘空间不足':e.code==='EACCES'||e.code==='EPERM'?'目录不可写，请换一个文件夹':e.message}}});
 handle('reveal',()=>dir?shell.openPath(dir):'');
 win.once('ready-to-show',()=>win.show());
 win.loadFile(path.join(__dirname,'index.html'))
});
app.on('window-all-closed',()=>app.quit());
