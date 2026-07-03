/**
 * PricingEngine — pure calculation function.
 * No Express. No Mongo. No side effects.
 *
 * Unit convention from webhook: "1M_tokens"
 * Formula: cost = (usage / 1_000_000) * component.price
 *
 * @param {Object} plan         - The full pricing plan object from the repository
 * @param {string} pricingMode  - The requested serviceMode (e.g. "standard", "batch")
 * @param {Object} usage        - Map of dimension → token count
 *                                e.g. { input_token: 1000000, output_token: 200000 }
 *
 * @returns {{ breakdown: Array, totalCost: number }}
 *
 * @throws {Error} if the requested pricingMode is not found in the plan
 */
export const calculate = (plan, pricingMode, usage) => {
    // Find the matching pricing mode inside the plan
    const mode = plan.pricingModes.find(
        (m) => m.serviceMode.toLowerCase() === pricingMode.toLowerCase()
    );

    if (!mode) {
        const available = plan.pricingModes.map((m) => m.serviceMode).join(", ");
        const error = new Error(
            `Pricing mode "${pricingMode}" not found for ${plan.provider}/${plan.model}. Available: ${available}`
        );
        error.statusCode = 404;
        throw error;
    }

    let totalCost = 0;
    const breakdown = [];

    for (const component of mode.components) {
        const quantity = usage[component.dimension] ?? 0;
        const cost = (quantity / 1_000_000) * component.price;

        totalCost += cost;

        breakdown.push({
            dimension: component.dimension,
            usage: quantity,
            unitPrice: component.price,
            cost
        });
    }

    return { breakdown, totalCost };
};
