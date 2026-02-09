# Product Spec: BNBClaw

## 1) Summary

BNBClaw is an open, autonomous AI-agent framework for the BNB ecosystem. It lets builders spawn agents that observe onchain state, reason offchain, and execute deterministic transactions on BSC or opBNB via a verifiable onchain vault.

## 2) Problem

Most AI-onchain projects are either:
- Single-purpose bots with hardcoded logic, or
- LLM wrappers without verifiable onchain execution.

Builders need a minimal, reusable framework that makes autonomy safe, auditable, and reproducible.

## 3) Goals

- Provide a Polyclaw-style autonomous agent runtime for BNB Chain.
- Enforce typed action intents that are validated before execution.
- Emit canonical onchain events for every agent action.
- Ship at least one live, autonomous reference agent.

## 4) Non-Goals

- Token launches, airdrops, or fundraising mechanics.
- DAO governance or tokenized access control.
- Fully managed hosted service (initially CLI + local runtime).

## 5) Target Users

- Builders who want to automate onchain actions.
- Idea starters who want to prototype autonomous workflows.
- Protocol teams that want reference agents for their integrations.

## 6) User Stories

- As a builder, I can define a policy goal and allow an agent to manage it without manual clicks.
- As a judge, I can verify onchain actions and reproduce the build from a public repo.
- As a protocol team, I can add a new action module and expose it to agents safely.

## 7) Functional Requirements

- Agent kernel that performs `observe -> reason -> decide -> execute`.
- Intent DSL that forbids free-text transaction calls.
- Executor that maps intents to ABIs and signs transactions.
- Onchain agent vault contract that emits action events.
- At least one reference agent demonstrating autonomy.

## 8) Non-Functional Requirements

- Deterministic execution path for every intent.
- Auditable logs with LLM reasoning stored offchain and linked onchain.
- Safety guardrails: allowlists, max value limits, pause/kill switch.
- Reproducible build and demo with clear setup instructions.

## 9) Success Metrics

- At least one autonomous agent executing on BSC or opBNB.
- A verifiable contract address and transaction history.
- A public demo that can be reproduced in under 30 minutes.

## 10) Constraints

- Must be deployable and verifiable within hackathon timeline.
- Must not require privileged infrastructure or closed APIs.

## 11) Risks & Mitigations

- Risk: LLM produces unsafe actions. Mitigation: typed intents, allowlists, limits.
- Risk: Non-deterministic execution. Mitigation: executor validates and rejects invalid intents.
- Risk: Reproducibility gaps. Mitigation: scripts + documented environment setup.

## 12) Open Questions

- Which protocols will be in the initial allowlist (Venus, PancakeSwap, etc.)?
- Where to store agent memory (local, IPFS, or hybrid)?
- What minimum demo UX is needed for judges?
