export type WsResponse<TData> = {
    success: boolean;
    data?: TData;
    message?: string;
};

export type SetupTransfer = {
    transferId: string;
    ip: string;
    portWs: number;
    portHttp: number;
};