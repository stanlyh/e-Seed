// Preload: puente seguro entre el proceso principal y la interfaz (renderer).
// Solo lo que se expone aquí es accesible desde la página como `window.api`.
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('api', {
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },
});
