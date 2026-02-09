export type ProtocolId = "venus" | "pancakeswap" | "generic";

export type ActionMethod =
  | "supply"
  | "withdraw"
  | "borrow"
  | "repay"
  | "swap"
  | "transfer"
  | "custom";

export type IntentArgs = Record<string, string | number | boolean>;

export interface ActionIntent {
  protocol: ProtocolId;
  method: ActionMethod;
  args: IntentArgs;
  confidence: number;
  reason: string;
}

export interface IntentAllowlist {
  protocols: ProtocolId[];
  methods: ActionMethod[];
  maxValueByMethod: Partial<Record<ActionMethod, number>>;
}

export interface ValidationResult {
  ok: boolean;
  error?: string;
}

export const DEFAULT_ALLOWLIST: IntentAllowlist = {
  protocols: ["venus", "pancakeswap", "generic"],
  methods: ["supply", "withdraw", "borrow", "repay", "swap", "transfer", "custom"],
  maxValueByMethod: {
    supply: 1,
    withdraw: 1,
    borrow: 0.5,
    repay: 1,
    swap: 0.5,
    transfer: 0.2
  }
};

export function validateIntent(
  intent: ActionIntent,
  allowlist: IntentAllowlist = DEFAULT_ALLOWLIST
): ValidationResult {
  if (!allowlist.protocols.includes(intent.protocol)) {
    return { ok: false, error: "Protocol not allowed" };
  }

  if (!allowlist.methods.includes(intent.method)) {
    return { ok: false, error: "Method not allowed" };
  }

  if (intent.confidence < 0 || intent.confidence > 1) {
    return { ok: false, error: "Confidence out of range" };
  }

  if (!intent.reason || intent.reason.trim().length < 3) {
    return { ok: false, error: "Reason required" };
  }

  const maxValue = allowlist.maxValueByMethod[intent.method];
  if (typeof maxValue === "number") {
    const amount = Number(intent.args.amount ?? 0);
    if (Number.isFinite(amount) && amount > maxValue) {
      return { ok: false, error: "Amount exceeds limit" };
    }
  }

  return { ok: true };
}
