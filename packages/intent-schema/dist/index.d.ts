export type ProtocolId = "venus" | "pancakeswap" | "generic";
export type ActionMethod = "supply" | "withdraw" | "borrow" | "repay" | "swap" | "transfer" | "custom";
export type IntentArgs = Record<string, string | number | boolean>;
export interface ActionIntent {
    protocol: ProtocolId;
    method: ActionMethod;
    args: IntentArgs;
    confidence: number;
    reason: string;
}
export interface IntentAllowlist {
    protocols: ProtocolId[];
    methods: ActionMethod[];
    maxValueByMethod: Partial<Record<ActionMethod, number>>;
}
export interface ValidationResult {
    ok: boolean;
    error?: string;
}
export declare const DEFAULT_ALLOWLIST: IntentAllowlist;
export declare function validateIntent(intent: ActionIntent, allowlist?: IntentAllowlist): ValidationResult;
