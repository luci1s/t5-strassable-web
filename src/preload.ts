import {contextBridge, ipcRenderer } from "electron";
import { IPC_CHANNELS } from "./constants";

window.addEventListener("message", (event) => {
  if (event.data === IPC_CHANNELS.START_ORPC_SERVER) {
    const [serverPort] = event.ports;

    ipcRenderer.postMessage(IPC_CHANNELS.START_ORPC_SERVER, null, [serverPort]);
  }
});

contextBridge.exposeInMainWorld("electronAPI", {
  getIpEncrypted: () => ipcRenderer.invoke("get-ip-encrypted"),
});

contextBridge.exposeInMainWorld("bridge", {
  startWs: () => ipcRenderer.send("start-ws"),
  stopWs: () => ipcRenderer.send("stop-ws"),
  sendWsMessage: (message: string, data: any) => ipcRenderer.send("send-ws-message", message, data),
  receiveWsMessage: (cb) => ipcRenderer.on("receive-ws-message", (_, data) => cb(data)),
});
