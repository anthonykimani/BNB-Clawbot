"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VaultExecutor = void 0;
const ethers_1 = require("ethers");
const simpleRouter_1 = require("./router/simpleRouter");
const AGENT_VAULT_ABI = [
    "function execute(string protocol, string action, address target, uint256 value, bytes data) external returns (bytes)",
    "event AgentAction(address indexed agent, string protocol, string action, address target, bytes data, uint256 value, bytes result)"
];
class VaultExecutor {
    constructor(config, router = new simpleRouter_1.SimpleRouter()) {
        this.provider = new ethers_1.JsonRpcProvider(config.rpcUrl, config.chainId);
        this.signer = new ethers_1.Wallet(config.privateKey, this.provider);
        this.vault = new ethers_1.Contract(config.vaultAddress, AGENT_VAULT_ABI, this.signer);
        this.router = router;
    }
    async execute(intent) {
        const action = this.router.build(intent);
        const tx = await this.vault.execute(action.protocol, action.action, action.target, action.value, action.data);
        const receipt = await tx.wait();
        return { txHash: receipt.hash, action };
    }
}
exports.VaultExecutor = VaultExecutor;
