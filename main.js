// Pereka Kios 3D — proses utama Electron
const { app, BrowserWindow, ipcMain, dialog, Menu, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { autoUpdater } = require('electron-updater');

let win = null;

function send(text, extra) {
  if (win && !win.isDestroyed()) win.webContents.send('kios-update', Object.assign({ text }, extra || {}));
}

function createWindow() {
  win = new BrowserWindow({
    width: 1400,
    height: 880,
    minWidth: 900,
    minHeight: 600,
    title: 'Pereka Kios 3D',
    icon: path.join(__dirname, 'build', 'icon.png'),
    backgroundColor: '#f4f1ea',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      // canvas besar untuk Uji Render / PNG 3x
      backgroundThrottling: false
    }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // pautan luar dibuka dalam pelayar biasa
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
}

function buildMenu() {
  const tpl = [
    {
      label: 'Fail',
      submenu: [
        { label: 'Muat semula', accelerator: 'F5', role: 'reload' },
        { type: 'separator' },
        { label: 'Keluar', role: 'quit' }
      ]
    },
    {
      label: 'Paparan',
      submenu: [
        { label: 'Skrin penuh', role: 'togglefullscreen' },
        { label: 'Zum masuk', role: 'zoomIn' },
        { label: 'Zum keluar', role: 'zoomOut' },
        { label: 'Saiz asal', role: 'resetZoom' },
        { type: 'separator' },
        { label: 'Alat pembangun', accelerator: 'F12', role: 'toggleDevTools' }
      ]
    },
    {
      label: 'Bantuan',
      submenu: [
        { label: 'Semak kemas kini…', click: () => checkUpdates(true) },
        {
          label: 'Tentang',
          click: () => dialog.showMessageBox(win, {
            type: 'info', title: 'Tentang',
            message: 'Pereka Kios 3D', detail: 'Versi ' + app.getVersion()
          })
        }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(tpl));
}

/* ---------- simpan fail (PNG, JSON, ZIP) ---------- */
const FILTERS = {
  png: [{ name: 'Gambar PNG', extensions: ['png'] }],
  json: [{ name: 'Projek JSON', extensions: ['json'] }],
  zip: [{ name: 'Arkib ZIP', extensions: ['zip'] }],
  glb: [{ name: 'Model GLB', extensions: ['glb'] }]
};
ipcMain.handle('kios-save', async (_e, name, buf) => {
  try {
    const ext = String(name).split('.').pop().toLowerCase();
    const r = await dialog.showSaveDialog(win, {
      title: 'Simpan fail',
      defaultPath: path.join(app.getPath('pictures'), String(name)),
      filters: (FILTERS[ext] || []).concat([{ name: 'Semua fail', extensions: ['*'] }])
    });
    if (r.canceled || !r.filePath) return { ok: false };
    fs.writeFileSync(r.filePath, Buffer.from(buf));
    return { ok: true, path: r.filePath };
  } catch (err) {
    return { ok: false, error: 'Gagal simpan: ' + err.message };
  }
});
ipcMain.handle('kios-version', () => app.getVersion());
ipcMain.handle('kios-check-update', () => checkUpdates(true));

/* ---------- kemas kini automatik (GitHub Releases) ---------- */
let manual = false;
function checkUpdates(isManual) {
  manual = !!isManual;
  if (!app.isPackaged) {
    if (manual) send('Kemas kini hanya berfungsi pada versi .exe yang dipasang.');
    return;
  }
  autoUpdater.checkForUpdates().catch(err => {
    if (manual) send('Tidak dapat semak kemas kini: ' + err.message);
  });
}
autoUpdater.autoDownload = true;
autoUpdater.autoInstallOnAppQuit = true;
autoUpdater.on('checking-for-update', () => { if (manual) send('Menyemak kemas kini…'); });
autoUpdater.on('update-not-available', () => { if (manual) send('Anda sudah guna versi terkini (' + app.getVersion() + ').'); });
autoUpdater.on('update-available', info => send('Versi baharu ' + info.version + ' ditemui. Sedang dimuat turun…'));
autoUpdater.on('download-progress', p => send('Memuat turun kemas kini ' + Math.round(p.percent) + '%'));
autoUpdater.on('error', err => { if (manual) send('Ralat kemas kini: ' + (err && err.message)); });
autoUpdater.on('update-downloaded', async info => {
  const r = await dialog.showMessageBox(win, {
    type: 'question',
    buttons: ['Mula semula sekarang', 'Nanti'],
    defaultId: 0, cancelId: 1,
    title: 'Kemas kini sedia',
    message: 'Pereka Kios 3D versi ' + info.version + ' sudah dimuat turun.',
    detail: 'Projek anda tersimpan dan kekal selepas kemas kini. Mula semula untuk pasang sekarang, atau ia dipasang automatik bila anda tutup app.'
  });
  if (r.response === 0) setImmediate(() => autoUpdater.quitAndInstall());
});

/* satu tetingkap sahaja */
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    buildMenu();
    createWindow();
    setTimeout(() => checkUpdates(false), 4000);
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
