# Runbook

## Foundry Setup

Install Foundry if needed:

```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

Run tests:

```bash
forge test
```

Deploy vault:

```bash
export VAULT_OWNER=0xYourAddress
forge script script/DeployAgentVault.s.sol --rpc-url $BSC_RPC_URL --broadcast
```

## Agent Runner

Build packages:

```bash
npm install
npm run build
```

Run in dry mode (no onchain tx):

```bash
node packages/cli/dist/index.js
```

Run with onchain execution:

```bash
export BNBCLAW_EXECUTE=true
export BNBCLAW_RPC_URL=https://bsc-testnet.example
export BNBCLAW_PRIVATE_KEY=0xYOUR_KEY
export BNBCLAW_VAULT_ADDRESS=0xYourVault
export BNBCLAW_CHAIN_ID=97
node packages/cli/dist/index.js
```

This writes the demo feed to `apps/demo/data/agent.json`.

## Demo UI

Serve the demo folder locally:

```bash
npx serve apps/demo
```

Open `http://localhost:3000` and verify the UI reflects the latest agent output.
