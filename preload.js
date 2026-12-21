// CÂBLE DUO — passerelle sécurisée entre la page et Electron
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('cableDuoDesktop', {
  // enregistre un fichier texte (projet .json, dossier .html) avec une boîte de dialogue
  saveFile: (filename, data) => ipcRenderer.invoke('cableduo:save-file', { filename, data }),
  // convertit le dossier HTML en PDF A4 et l'enregistre
  savePdf: (filename, html) => ipcRenderer.invoke('cableduo:save-pdf', { filename, html })
});
