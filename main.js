// CÂBLE DUO — fenêtre de bureau (Electron)
const { app, BrowserWindow, shell, Menu, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

let mainWin = null;

function createWindow() {
  mainWin = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 900,
    title: 'CÂBLE DUO',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, preload: path.join(__dirname, 'preload.js') }
  });
  mainWin.loadFile(path.join(__dirname, 'dist', 'index.html'));
  // liens externes (mise à jour, site) dans le navigateur
  mainWin.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  mainWin.webContents.on('will-navigate', (e, url) => {
    if (/^https?:\/\//.test(url)) { e.preventDefault(); if (/^https:\/\//.test(url)) shell.openExternal(url); }
  });
}

function filtersFor(name) {
  if (/\.pdf$/i.test(name)) return [{ name: 'PDF', extensions: ['pdf'] }];
  if (/\.html?$/i.test(name)) return [{ name: 'HTML', extensions: ['html'] }];
  if (/\.json$/i.test(name)) return [{ name: 'CÂBLE DUO', extensions: ['json'] }];
  return [];
}

ipcMain.handle('cableduo:save-file', async (_e, { filename, data }) => {
  const res = await dialog.showSaveDialog(mainWin, { defaultPath: path.join(app.getPath('documents'), path.basename(String(filename || 'fichier'))), filters: filtersFor(filename) });
  if (res.canceled || !res.filePath) return false;
  fs.writeFileSync(res.filePath, String(data), 'utf8');
  return true;
});

ipcMain.handle('cableduo:save-pdf', async (_e, { filename, html }) => {
  const res = await dialog.showSaveDialog(mainWin, { defaultPath: path.join(app.getPath('documents'), path.basename(String(filename || 'dossier.pdf'))), filters: filtersFor('x.pdf') });
  if (res.canceled || !res.filePath) return false;
  const tmp = path.join(os.tmpdir(), 'cableduo-dossier-' + Date.now() + '.html');
  fs.writeFileSync(tmp, String(html), 'utf8');
  const win = new BrowserWindow({ show: false, webPreferences: { sandbox: true, javascript: false } });
  try {
    await win.loadFile(tmp);
    const pdf = await win.webContents.printToPDF({ pageSize: 'A4', printBackground: true, preferCSSPageSize: true });
    fs.writeFileSync(res.filePath, pdf);
    shell.openPath(res.filePath);
    return true;
  } finally {
    win.destroy();
    fs.unlink(tmp, () => {});
  }
});

Menu.setApplicationMenu(null);
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
