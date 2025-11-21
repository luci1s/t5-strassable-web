import { app, BrowserWindow } from "electron";
// "electron-squirrel-startup" seems broken when packaging with vite
//import started from "electron-squirrel-startup";
import path from "path";
import {
  installExtension,
  REACT_DEVELOPER_TOOLS,
} from "electron-devtools-installer";
import { ipcMain } from "electron/main";
import { ipcContext } from "@/ipc/context";
import { IPC_CHANNELS } from "./constants";
import os from "os";
import {WebSocketServer} from "ws";
import dotenv from "dotenv";
import CryptoJs from "crypto-js";
dotenv.config();

const inDevelopment = process.env.NODE_ENV === "development";

let mainWindow: BrowserWindow;
function createWindow() {
  const preload = path.join(__dirname, "preload.js");
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      devTools: inDevelopment,
      contextIsolation: true,
      nodeIntegration: true,
      nodeIntegrationInSubFrames: false,

      preload: preload,
    },
    titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "hidden",
    trafficLightPosition:
      process.platform === "darwin" ? { x: 5, y: 5 } : undefined,
  });
  ipcContext.setMainWindow(mainWindow);

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }
}

async function installExtensions() {
  try {
    const result = await installExtension(REACT_DEVELOPER_TOOLS);
    console.log(`Extensions installed successfully: ${result.name}`);
  } catch {
    console.error("Failed to install extensions");
  }
}

async function setupORPC() {
  const { rpcHandler } = await import("./ipc/handler");

  ipcMain.on(IPC_CHANNELS.START_ORPC_SERVER, (event) => {
    const [serverPort] = event.ports;

    serverPort.start();
    rpcHandler.upgrade(serverPort);
  });
}

let wss: WebSocketServer|null = null;
ipcMain.on("start-ws", () => {
  if (wss) return;

  wss = new WebSocketServer({
    port: Number(process.env.PORT),
  });

  wss.on("connection", ws => {
    ws.on("message", raw => {
      const msg = JSON.parse(raw.toString());

      switch (msg.type) {
        case "appToSoftware":
          mainWindow.webContents.send("receive-ws-message", msg.data);
          break;
      }
    });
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

ipcMain.on("send-ws-message", (_, message: string, data: any) => {
  console.log("Sending WS message to clients:", message, data);
  if (!wss) return;

  wss.clients.forEach(client => {
    if (client.readyState === 1) {
      client.send(message, data);
    }
  });
});

const getLocalIp = () => {
  const interfaces = os.networkInterfaces();
  for (const iFace of Object.values(interfaces)) {
    for (const cfg of iFace || []) {
      if (cfg.family === "IPv4" && !cfg.internal) return cfg.address;
    }
  }
};

export function encryptIPForClient(): string {
  const payload = JSON.stringify({
    ip: getLocalIp(),
    port: Number(process.env.PORT),
  });
  return CryptoJs.AES.encrypt(payload, process.env.AES_SECRET_KEY!).toString();
}

let ipEncrypted: string|null = null;
const createServer = () => {
  ipEncrypted = encryptIPForClient();
}

ipcMain.handle("get-ip-encrypted", () => ipEncrypted);

app.whenReady().then(createWindow).then(createServer).then(installExtensions).then(setupORPC);

//osX only
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
//osX only ends