/* All the page can do: say what it needs, and hear what goes on. */
const { contextBridge, ipcRenderer } = require('electron');
const HEARD = [
    'desk',
    'pointer',
    'idle',
    'locked',
    'music',
    'own',
    'panel',
    'home',
    'freed',
    'tug',
    'out',
    'time',
    'news',
    'snap',
  ],
  SAID = ['ready', 'keep', 'solid', 'riding', 'panel', 'type', 'own', 'carry', 'drop', 'shake', 'rest', 'time', 'book'];
contextBridge.exposeInMainWorld('desktop', {
  begin: () => ipcRenderer.invoke('begin'),
  programs: () => ipcRenderer.invoke('programs'),
  newest: () => ipcRenderer.invoke('newest'),
  take: () => ipcRenderer.invoke('take'),
  book: () => ipcRenderer.invoke('book'),
  film: id => ipcRenderer.invoke('film', id),
  store: moment => ipcRenderer.invoke('store', moment),
  save: (bytes, name) => ipcRenderer.invoke('save', bytes, name),
  copy: bytes => ipcRenderer.invoke('copy', bytes),
  backup: () => ipcRenderer.invoke('backup'),
  restore: () => ipcRenderer.invoke('restore'),
  say: (what, ...more) => SAID.includes(what) && ipcRenderer.send(what, ...more),
  on: (what, fn) => HEARD.includes(what) && ipcRenderer.on(what, (_, value) => fn(value)),
});
