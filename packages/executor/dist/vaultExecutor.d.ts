import { ActionIntent } from "@bnbclaw/intent-schema";
import { SimpleRouter, VaultAction } from "./router/simpleRouter";
export interface VaultExecutorConfig {
    rpcUrl: string;
    privateKey: string;
    vaultAddress: string;
    chainId: number;
}
export declare class VaultExecutor {
    private readonly provider;
    private readonly signer;
    private readonly vault;
    private readonly router;
    constructor(config: VaultExecutorConfig, router?: SimpleRouter);
    execute(intent: ActionIntent): Promise<{
        txHash: string;
        action: VaultAction;
    }>;
}
