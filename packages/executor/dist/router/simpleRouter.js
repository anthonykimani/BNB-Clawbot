"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimpleRouter = void 0;
const ethers_1 = require("ethers");
class SimpleRouter {
    build(intent) {
        if (intent.method === "transfer") {
            const target = String(intent.args.to ?? "");
            const amount = String(intent.args.amount ?? "0");
            return {
                protocol: intent.protocol,
                action: intent.method,
                target,
                value: (0, ethers_1.parseEther)(amount),
                data: "0x"
            };
        }
        throw new Error(`Unsupported method: ${intent.method}`);
    }
}
exports.SimpleRouter = SimpleRouter;
