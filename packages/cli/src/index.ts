import { defaultHooks, runAgentOnce, WatcherAgent } from "@bnbclaw/agent-kernel";
import { VaultExecutor } from "@bnbclaw/executor";
import fs from "fs";
import path from "path";

export async function runCli(): Promise<void> {
  const observedBalance = Number(process.env.BNBCLAW_OBS_BALANCE ?? 0.15);
  const hooks = {
    ...defaultHooks(),
    observe: async () => ({
      timestamp: Date.now(),
      chainId: 56,
      data: { balance: observedBalance }
    })
  };
  const context = {
    policy: {
      name: "demo",
      goal: "Demonstrate autonomous execution",
      maxActionsPerHour: 2
    },
    memory: {}
  };

  const safeRecipient = process.env.BNBCLAW_SAFE_RECIPIENT
    ?? "0x0000000000000000000000000000000000000000";

  const maxSweep = Number(process.env.BNBCLAW_MAX_SWEEP ?? 0.05);
  const reasoner = new WatcherAgent({
    safeRecipient,
    thresholds: {
      minBalance: 0.2,
      maxSlippageBps: 50,
      maxSweep
    }
  });

  const shouldExecute = process.env.BNBCLAW_EXECUTE === "true";
  const rpcUrl = process.env.BNBCLAW_RPC_URL ?? "";
  const privateKey = process.env.BNBCLAW_PRIVATE_KEY ?? "";
  const vaultAddress = process.env.BNBCLAW_VAULT_ADDRESS ?? "";
  const chainId = Number(process.env.BNBCLAW_CHAIN_ID ?? 56);

  const executor = shouldExecute && rpcUrl && privateKey && vaultAddress
    ? new VaultExecutor({ rpcUrl, privateKey, vaultAddress, chainId })
    : {
        execute: async () => ({ txHash: "0x" + "0".repeat(64) })
      };

  const result = await runAgentOnce(reasoner, executor, hooks, context);
  writeDemoFeed(result);
}

if (require.main === module) {
  runCli().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

function writeDemoFeed(result: { intent: unknown; txHash?: string } | { intent: unknown; error: string }): void {
  const hasError = "error" in result;
  const payload = {
    timestamp: new Date().toISOString(),
    status: hasError ? "error" : "ok",
    intent: result.intent,
    txHash: "txHash" in result ? result.txHash : undefined,
    error: hasError ? result.error : undefined
  };

  const outputPath = path.resolve(process.cwd(), "apps/demo/data/agent.json");
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2));
}
