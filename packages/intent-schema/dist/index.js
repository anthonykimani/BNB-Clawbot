"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_ALLOWLIST = void 0;
exports.validateIntent = validateIntent;
exports.DEFAULT_ALLOWLIST = {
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
function validateIntent(intent, allowlist = exports.DEFAULT_ALLOWLIST) {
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
