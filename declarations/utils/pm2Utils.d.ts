/// <reference types="node" preserve="true" />
import { ProcessDescription } from "pm2";
import { ActionResponse, Pm2ProcessResponse } from "../interfaces/IResponses";
import { Path as SpinalPath } from "spinal-core-connectorjs";
export declare function getHeapInfo(process: ProcessDescription): {
    heapSize: unknown;
    heapUsage: unknown;
    heapUsedSize: unknown;
};
export declare function waitUntil(condition: () => boolean, intervalMs: number): Promise<void>;
export declare function formatProcess(process: ProcessDescription): Pm2ProcessResponse;
export declare function executeCommand(command: "restart" | "stop" | "start" | "reload" | "delete", key: string | number): Promise<boolean>;
export declare function getProcessLogPath(process: ProcessDescription, logType: "out" | "err"): string | undefined;
export declare function uploadFileNewData(pathModel: SpinalPath, newContent: Buffer): Promise<boolean>;
export declare function readFileContent(pathModel: SpinalPath): Promise<string[] | null>;
export declare function executeIntervalProcessAction(callback: () => void, intervalMs: number): NodeJS.Timeout;
export declare function _initLogPathInHub(pm2LogPath: string): Promise<SpinalPath>;
export declare function splitActionResults(result: ActionResponse[]): {
    success: ActionResponse[];
    failed: ActionResponse[];
};
export declare function partitionResults<T extends string>(result: ActionResponse[], successKey: T): {
    [K in T]: ActionResponse[];
} & {
    failed: ActionResponse[];
};
export declare function generateUniqId(): string;
export declare function getHubDataForProcess(pm2Process: ProcessDescription, ipAddress?: string): {
    host: string;
    port: string;
    bosName: string;
};
export declare function hubDataIsValid(hubData: {
    host: string;
    port: string;
}): boolean;
export declare function isSameHub(hubData1: {
    host: string;
    port: string;
}, hubData2: {
    host: string;
    port: any;
}): boolean;
