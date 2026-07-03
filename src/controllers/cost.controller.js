import { calculateCost } from "../services/cost.service.js";

export const calculateCostHandler = (req, res) => {
    const t0 = performance.now();

    try {
        const { provider, model, pricingMode, usage } = req.body;

        // Fully synchronous — memory read + math, no await needed
        const result = calculateCost(provider, model, pricingMode, usage);

        res.set("X-Response-Time", `${(performance.now() - t0).toFixed(2)}ms`);
        res.status(200).json({ success: true, data: result });

    } catch (error) {
        res.set("X-Response-Time", `${(performance.now() - t0).toFixed(2)}ms`);
        res.status(error.statusCode || 500).json({ success: false, message: error.message });
    }
};
