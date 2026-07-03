import * as cache from "../cache/planCache.js";
import { calculate } from "../utils/pricingEngine.js";

// This entire function is synchronous after warmUp.
// No DB. No network. Just memory reads and math.
export const calculateCost = (provider, model, pricingMode, usage) => {
    const plan = cache.findActive(provider, model);

    if (!plan) {
        throw Object.assign(
            new Error(`No active pricing plan found for "${provider} / ${model}"`),
            { statusCode: 404 }
        );
    }

    const { breakdown, totalCost } = calculate(plan, pricingMode, usage);

    return {
        provider:    plan.provider,
        model:       plan.model,
        pricingMode,
        breakdown,
        totalCost,
        currency: "USD"
    };
};
