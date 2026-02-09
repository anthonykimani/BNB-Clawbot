import { ActionIntent, ValidationResult, validateIntent } from "@bnbclaw/intent-schema";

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
  execute(intent: ActionIntent): Promise<{ txHash: string }>;
}

export interface AgentHooks {
  observe(): Promise<Observation>;
  validate(intent: ActionIntent): ValidationResult;
}

export async function runAgentOnce(
  reasoner: AgentReasoner,
  executor: AgentExecutor,
  hooks: AgentHooks,
  context: AgentContext
): Promise<{ intent: ActionIntent; txHash?: string } | { intent: ActionIntent; error: string }> {
  const observation = await hooks.observe();
  const intent = await reasoner.reason(observation, context);
  const validation = hooks.validate(intent);

  if (!validation.ok) {
    return { intent, error: validation.error ?? "Intent validation failed" };
  }

  if (intent.method === "custom") {
    return { intent };
  }

  const result = await executor.execute(intent);
  return { intent, txHash: result.txHash };
}

export function defaultHooks(): AgentHooks {
  return {
    observe: async () => ({ timestamp: Date.now(), chainId: 56, data: {} }),
    validate: (intent) => validateIntent(intent)
  };
}

export { WatcherAgent } from "./reference/watcherAgent";
