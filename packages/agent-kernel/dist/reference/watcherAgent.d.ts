import { ActionIntent } from "@bnbclaw/intent-schema";
import { AgentContext, AgentReasoner, Observation } from "../index";
export interface WatcherThresholds {
    minBalance: number;
    maxSlippageBps: number;
    maxSweep?: number;
}
export interface WatcherPolicy {
    safeRecipient: string;
    thresholds: WatcherThresholds;
}
export declare class WatcherAgent implements AgentReasoner {
    private readonly policy;
    constructor(policy: WatcherPolicy);
    reason(observation: Observation, context: AgentContext): Promise<ActionIntent>;
}
