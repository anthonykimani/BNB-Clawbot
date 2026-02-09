import { ActionIntent } from "@bnbclaw/intent-schema";
export interface VaultAction {
    protocol: string;
    action: string;
    target: string;
    value: bigint;
    data: string;
}
export declare class SimpleRouter {
    build(intent: ActionIntent): VaultAction;
}
