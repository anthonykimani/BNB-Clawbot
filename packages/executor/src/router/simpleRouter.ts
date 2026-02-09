import { ActionIntent } from "@bnbclaw/intent-schema";
import { parseEther } from "ethers";

export interface VaultAction {
  protocol: string;
  action: string;
  target: string;
  value: bigint;
  data: string;
}

export class SimpleRouter {
  build(intent: ActionIntent): VaultAction {
    if (intent.method === "transfer") {
      const target = String(intent.args.to ?? "");
      const amount = String(intent.args.amount ?? "0");

      return {
        protocol: intent.protocol,
        action: intent.method,
        target,
        value: parseEther(amount),
        data: "0x"
      };
    }

    throw new Error(`Unsupported method: ${intent.method}`);
  }
}
