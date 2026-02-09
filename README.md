# BNBClaw

BNBClaw is an autonomous agent framework for the BNB ecosystem. It lets builders run agents that observe onchain state, decide actions offchain, and execute verifiable transactions on BSC or opBNB via a deterministic executor and an onchain vault.

## What It Does

- Runs agents on a `observe -> reason -> decide -> execute` loop.
- Enforces typed action intents (no free-text transactions).
- Executes through an onchain vault that emits canonical `AgentAction` events.
- Ships with a reference Watcher agent and a demo UI.

## What This Repo Contains

- Product and architecture documentation for the hackathon build.
- A minimal monorepo layout for the agent kernel, intent schema, executor, and demo app.
- Contracts folder for the onchain vault and related interfaces.

## Repository Layout

- `docs/product-spec.md` — product definition, scope, and requirements.
- `docs/architecture.md` — technical architecture and system flow.
- `docs/roadmap.md` — build plan and milestones.
- `packages/intent-schema` — typed intent DSL and validation.
- `packages/agent-kernel` — observe/reason/decide loop.
- `packages/executor` — intent to transaction execution.
- `packages/cli` — local dev tooling and agent runner.
- `contracts` — onchain agent vault and events.
- `apps/demo` — reference UI + demo flow.

## Quick Start

1. Install dependencies and build:

```bash
npm install
npm run build
```

2. Run the agent in dry mode (no onchain tx):

```bash
node packages/cli/dist/index.js
```

3. Run onchain with testnet config:

```bash
export BNBCLAW_EXECUTE=true
export BNBCLAW_RPC_URL=https://data-seed-prebsc-1-s1.binance.org:8545/
export BNBCLAW_PRIVATE_KEY=0xYOUR_KEY
export BNBCLAW_VAULT_ADDRESS=0xYourVault
export BNBCLAW_CHAIN_ID=97
export BNBCLAW_SAFE_RECIPIENT=0xYourEOA

node packages/cli/dist/index.js
```

See `docs/runbook.md` for deploy + allowlist steps.

## Notes
