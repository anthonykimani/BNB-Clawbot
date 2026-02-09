import { ActionIntent } from "@bnbclaw/intent-schema";
import { Contract, JsonRpcProvider, Wallet } from "ethers";
import { SimpleRouter, VaultAction } from "./router/simpleRouter";

const AGENT_VAULT_ABI = [
  "function execute(string protocol, string action, address target, uint256 value, bytes data) external returns (bytes)",
  "event AgentAction(address indexed agent, string protocol, string action, address target, bytes data, uint256 value, bytes result)"
];

export interface VaultExecutorConfig {
  rpcUrl: string;
  privateKey: string;
  vaultAddress: string;
  chainId: number;
}

export class VaultExecutor {
  private readonly provider: JsonRpcProvider;
  private readonly signer: Wallet;
  private readonly vault: Contract;
  private readonly router: SimpleRouter;

  constructor(config: VaultExecutorConfig, router: SimpleRouter = new SimpleRouter()) {
    this.provider = new JsonRpcProvider(config.rpcUrl, config.chainId);
    this.signer = new Wallet(config.privateKey, this.provider);
    this.vault = new Contract(config.vaultAddress, AGENT_VAULT_ABI, this.signer);
    this.router = router;
  }

  async execute(intent: ActionIntent): Promise<{ txHash: string; action: VaultAction }> {
    const action = this.router.build(intent);
    const tx = await this.vault.execute(
      action.protocol,
      action.action,
      action.target,
      action.value,
      action.data
    );

    const receipt = await tx.wait();
    return { txHash: receipt.hash, action };
  }
}
