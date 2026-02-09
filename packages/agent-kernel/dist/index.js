"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WatcherAgent = void 0;
exports.runAgentOnce = runAgentOnce;
exports.defaultHooks = defaultHooks;
const intent_schema_1 = require("@bnbclaw/intent-schema");
async function runAgentOnce(reasoner, executor, hooks, context) {
    const observation = await hooks.observe();
    const intent = await reasoner.reason(observation, context);
    const validation = hooks.validate(intent);
    if (!validation.ok) {
        return { intent, error: validation.error ?? "Intent validation failed" };
    }
    if (intent.method === "custom") {
        return { intent };
    }
    const result = await executor.execute(intent);
    return { intent, txHash: result.txHash };
}
function defaultHooks() {
    return {
        observe: async () => ({ timestamp: Date.now(), chainId: 56, data: {} }),
        validate: (intent) => (0, intent_schema_1.validateIntent)(intent)
    };
}
var watcherAgent_1 = require("./reference/watcherAgent");
Object.defineProperty(exports, "WatcherAgent", { enumerable: true, get: function () { return watcherAgent_1.WatcherAgent; } });
