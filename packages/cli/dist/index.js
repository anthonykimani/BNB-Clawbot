"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runCli = runCli;
const agent_kernel_1 = require("@bnbclaw/agent-kernel");
const executor_1 = require("@bnbclaw/executor");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function runCli() {
    const observedBalance = Number(process.env.BNBCLAW_OBS_BALANCE ?? 0.15);
    const hooks = {
        ...(0, agent_kernel_1.defaultHooks)(),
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
    const reasoner = new agent_kernel_1.WatcherAgent({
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
        ? new executor_1.VaultExecutor({ rpcUrl, privateKey, vaultAddress, chainId })
        : {
            execute: async () => ({ txHash: "0x" + "0".repeat(64) })
        };
    const result = await (0, agent_kernel_1.runAgentOnce)(reasoner, executor, hooks, context);
    writeDemoFeed(result);
}
if (require.main === module) {
    runCli().catch((error) => {
        console.error(error);
        process.exit(1);
    });
}
function writeDemoFeed(result) {
    const hasError = "error" in result;
    const payload = {
        timestamp: new Date().toISOString(),
        status: hasError ? "error" : "ok",
        intent: result.intent,
        txHash: "txHash" in result ? result.txHash : undefined,
        error: hasError ? result.error : undefined
    };
    const outputPath = path_1.default.resolve(process.cwd(), "apps/demo/data/agent.json");
    fs_1.default.mkdirSync(path_1.default.dirname(outputPath), { recursive: true });
    fs_1.default.writeFileSync(outputPath, JSON.stringify(payload, null, 2));
}
