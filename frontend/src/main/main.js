// Proceso principal de Electron: crea las ventanas y gestiona el ciclo de vida de la app.
const { app, BrowserWindow } = require('electron');
const path = require('node:path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1024,
    height: 768,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadFile(path.join(__dirname, '..', 'renderer', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  // macOS: volver a crear la ventana al pulsar el icono del dock si no hay ninguna abierta.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Cerrar la app al cerrar todas las ventanas (excepto en macOS).
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
