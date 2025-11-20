import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import os from "os";
import WebSocket from "ws";
import dotenv from "dotenv";
import CryptoJs from "crypto-js";
dotenv.config();

if (started) {
  app.quit();
}

let wss = null;
ipcMain.on("start-ws", () => {
  if (wss) return;

  wss = new WebSocket.Server({
    port: Number(process.env.PORT),
  });

  wss.on("connection", ws => {

    ws.send('appToSoftware');

    ws.on("close", () => {
      console.log("Client disconnected");
    });
  });
});

ipcMain.on("stop-ws", () => {
  if (wss) {
    wss.close();
    wss = null;
  }
});

const getLocalIp = () => {
  const interfaces = os.networkInterfaces();
  for (const iFace of Object.values(interfaces)) {
    for (const cfg of iFace) {
      if (cfg.family === "IPv4" && !cfg.internal) return cfg.address;
    }
  }
}

export function encryptIPForClient(): string {
  const payload = JSON.stringify({
    ip: getLocalIp(),
    port: Number(process.env.PORT),
  });
  return CryptoJs.AES.encrypt(payload, process.env.AES_SECRET_KEY).toString();
}

let ipEncrypted: string|null = null;
const createServer = () => {
  ipEncrypted = encryptIPForClient();
}

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
  mainWindow.setMenuBarVisibility(false);
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', () => {
    createWindow();
    createServer();
});

ipcMain.handle("get-ip-encrypted", () => ipEncrypted);

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
