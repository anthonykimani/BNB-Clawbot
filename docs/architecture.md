# Technical Architecture: BNBClaw

## 1) System Overview

BNBClaw is composed of four layers:

1. Agent Kernel (offchain)
2. Intent Schema (typed action DSL)
3. Executor (deterministic tx engine)
4. Onchain Agent Vault (BSC/opBNB contract)

## 2) High-Level Flow

```mermaid
sequenceDiagram
  participant Agent as Agent Kernel
  participant LLM as LLM Reasoner
  participant Exec as Executor
  participant Vault as Agent Vault
  participant Chain as BNB Chain

  Agent->>Chain: observe state (RPC)
  Agent->>LLM: send observation + policy
  LLM-->>Agent: typed action intent
  Agent->>Exec: validate + submit intent
  Exec->>Vault: call execute(action)
  Vault->>Chain: external protocol call
  Vault-->>Chain: emit AgentAction event
```

## 3) Components

### A) Agent Kernel

- Runs the observe/reason/decide loop.
- Manages agent memory and policy.
- Produces typed action intents only.

Inputs:
- RPC data (chain state, events, prices)
- Agent policy and limits
- LLM response

Outputs:
- Intent JSON blob

### B) Intent Schema (DSL)

All actions are typed and validated.

Example:

```json
{
  "protocol": "venus",
  "method": "repay",
  "args": {
    "asset": "BNB",
    "amount": "0.2"
  },
  "confidence": 0.91,
  "reason": "Health factor below threshold"
}
```

Rules:
- No free-text execution.
- Allowlist of protocols and functions.
- Max value and rate limits enforced in executor.

### C) Executor

- Deterministic translation of intents into transactions.
- Validates against allowlists and policy limits.
- Signs and submits transactions.
- Logs signed intent, tx hash, and LLM rationale.

### D) Onchain Agent Vault

- Holds funds or permissions.
- Executes calls on behalf of agent.
- Emits canonical events for verification.

Example event:

```solidity
event AgentAction(
  address indexed agent,
  string protocol,
  string action,
  bytes data
);
```

## 4) Trust Boundaries

- LLM is untrusted: intents must be validated.
- Executor is trusted but deterministic and auditable.
- Onchain vault enforces hard limits and allows user control.

## 5) Safety Model

- Protocol/function allowlists.
- Per-action max value.
- Daily execution budget.
- Pause/kill switch in vault.
- Human override for withdrawals.

## 6) Storage & Logs

- Agent memory stored locally for MVP.
- Optional IPFS storage for LLM logs.
- Onchain event links to offchain logs via hash.

## 7) MVP Scope

- One vault contract.
- One reference agent (DeFi Guardian or Watcher).
- One supported protocol integration.
- CLI runner with basic config.
