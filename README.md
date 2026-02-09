# BNBClaw

BNBClaw is a Polyclaw-style autonomous agent framework for the BNB ecosystem.
Agents observe onchain state, reason offchain, and execute transactions on BSC or opBNB through a deterministic executor and an onchain vault.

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

## Quick Start (Planned)

1. Install dependencies in the monorepo root.
2. Configure RPC endpoints and a local wallet.
3. Run the reference agent and update the demo feed.

See `docs/runbook.md` for the full flow.

Details will be added as the build progresses.

## Notes

This repo is designed for OpenClaw/Good Vibes Only submission requirements:
- Onchain proof via contract address or tx hash.
- Reproducible build via public repo + setup steps.
- No token launch during the event.
