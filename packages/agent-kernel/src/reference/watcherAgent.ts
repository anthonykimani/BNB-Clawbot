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

export class WatcherAgent implements AgentReasoner {
  private readonly policy: WatcherPolicy;

  constructor(policy: WatcherPolicy) {
    this.policy = policy;
  }

  async reason(observation: Observation, context: AgentContext): Promise<ActionIntent> {
    const balance = Number(observation.data.balance ?? 0);
    const belowThreshold = balance < this.policy.thresholds.minBalance;

    if (belowThreshold) {
      const maxSweep = this.policy.thresholds.maxSweep;
      const sweepAmount = typeof maxSweep === "number" ? Math.min(balance, maxSweep) : balance;

      return {
        protocol: "generic",
        method: "transfer",
        args: {
          to: this.policy.safeRecipient,
          amount: sweepAmount
        },
        confidence: 0.72,
        reason: "Balance below threshold, sweeping to safe address"
      };
    }

    return {
      protocol: "generic",
      method: "custom",
      args: {
        note: "No action required"
      },
      confidence: 0.55,
      reason: `Balance ${balance} within threshold for ${context.policy.goal}`
    };
  }
}
