const { app, BrowserWindow, dialog, shell } = require('electron');
const path = require('path');

app.setName('MyNotes');

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  let mainWindow = null;

  function createWindow() {
    mainWindow = new BrowserWindow({
      width: 1440,
      height: 920,
      minWidth: 900,
      minHeight: 600,
      title: 'MyNotes',
      icon: path.join(__dirname, 'icon.png'),
      autoHideMenuBar: true,
      backgroundColor: '#f2f3f7',
      show: false,
      webPreferences: {
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true
      }
    });

    // Allow microphone for audio notes (Marco's own app, local only).
    mainWindow.webContents.session.setPermissionRequestHandler((webContents, permission, callback) => {
      callback(permission === 'media' || permission === 'audioCapture');
    });
    mainWindow.webContents.session.setPermissionCheckHandler((webContents, permission) => {
      return permission === 'media' || permission === 'audioCapture';
    });

    mainWindow.removeMenu();
    mainWindow.loadFile(path.join(__dirname, 'index.html'));
    mainWindow.once('ready-to-show', () => {
      mainWindow.maximize();
      mainWindow.show();
    });

    // Never open browser windows/popups from inside the app.
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      if (url.startsWith('http://') || url.startsWith('https://')) {
        shell.openExternal(url);
      }
      return { action: 'deny' };
    });

    // Exports (PNG / backup JSON): ask Marco where to save.
    mainWindow.webContents.session.on('will-download', (event, item) => {
      const defaultPath = path.join(app.getPath('downloads'), item.getFilename());
      const savePath = dialog.showSaveDialogSync(mainWindow, {
        title: 'حفظ الملف',
        defaultPath
      });
      if (savePath) {
        item.setSavePath(savePath);
      } else {
        event.preventDefault();
      }
    });

    mainWindow.on('closed', () => {
      mainWindow = null;
    });
  }

  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(createWindow);

  app.on('window-all-closed', () => {
    app.quit();
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
}
