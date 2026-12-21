const {ipcRenderer,contextBridge}=require('electron');
contextBridge.exposeInMainWorld('desktop',{
 select:()=>ipcRenderer.invoke('select'),dest:()=>ipcRenderer.invoke('dest'),
 save:(name,ext,bytes)=>ipcRenderer.invoke('save',name,ext,bytes),
 reveal:()=>ipcRenderer.invoke('reveal')
})
