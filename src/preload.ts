// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld("electronAPI", {
    getIpEncrypted: () => ipcRenderer.invoke("get-ip-encrypted")
});

contextBridge.exposeInMainWorld("bridge", {
    startWs: () => ipcRenderer.send("start-ws"),
    stopWs: () => ipcRenderer.send("stop-ws")
});