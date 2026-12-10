// Jambatan selamat antara app (HTML) dan Electron
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('kiosApp', {
  saveFile: (name, arrayBuffer) => ipcRenderer.invoke('kios-save', name, arrayBuffer),
  version: () => ipcRenderer.invoke('kios-version'),
  checkUpdate: () => ipcRenderer.invoke('kios-check-update'),
  onUpdate: cb => ipcRenderer.on('kios-update', (_e, msg) => cb(msg))
});
