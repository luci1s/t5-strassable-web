import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function connectSocket() {
    console.log(socket);
    if (!socket) {
        socket = io(`ws://localhost:${import.meta.env.VITE_WEBSOCKET_PORT}`, {
            withCredentials: true,
        });
    }
    return socket;
}

export function disconnectSocket() {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
}
