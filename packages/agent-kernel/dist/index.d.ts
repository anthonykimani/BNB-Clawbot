import { ActionIntent, ValidationResult } from "@bnbclaw/intent-schema";
export interface Observation {
    timestamp: number;
    chainId: number;
    data: Record<string, unknown>;
}
export interface AgentPolicy {
    name: string;
    goal: string;
    maxActionsPerHour: number;
}
export interface AgentContext {
    policy: AgentPolicy;
    memory: Record<string, unknown>;
}
export interface AgentReasoner {
    reason(observation: Observation, context: AgentContext): Promise<ActionIntent>;
}
export interface AgentExecutor {
    execute(intent: ActionIntent): Promise<{
        txHash: string;
    }>;
}
export interface AgentHooks {
    observe(): Promise<Observation>;
    validate(intent: ActionIntent): ValidationResult;
}
export declare function runAgentOnce(reasoner: AgentReasoner, executor: AgentExecutor, hooks: AgentHooks, context: AgentContext): Promise<{
    intent: ActionIntent;
    txHash?: string;
} | {
    intent: ActionIntent;
    error: string;
}>;
export declare function defaultHooks(): AgentHooks;
export { WatcherAgent } from "./reference/watcherAgent";
