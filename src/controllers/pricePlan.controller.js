import {
    createPricingPlan,
    getAllPricingPlans,
    getPricingPlanById,
    updatePricingPlan,
    deletePricingPlan
} from "../services/pricePlan.service.js";

// POST /api/v1/pricing-plans
export const create = async (req, res) => {
    try {
        const plan = await createPricingPlan(req.body);
        res.status(201).json({ success: true, data: plan });
    } catch (error) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message });
    }
};

// GET /api/v1/pricing-plans
export const getAll = (req, res) => {
    try {
        const plans = getAllPricingPlans();
        res.status(200).json({ success: true, data: plans });
    } catch (error) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message });
    }
};

// GET /api/v1/pricing-plans/:id
export const getById = (req, res) => {
    try {
        const plan = getPricingPlanById(req.params.id);
        res.status(200).json({ success: true, data: plan });
    } catch (error) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message });
    }
};

// PUT /api/v1/pricing-plans/:id
export const update = async (req, res) => {
    try {
        const plan = await updatePricingPlan(req.params.id, req.body);
        res.status(200).json({ success: true, data: plan });
    } catch (error) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message });
    }
};

// DELETE /api/v1/pricing-plans/:id
export const remove = async (req, res) => {
    try {
        await deletePricingPlan(req.params.id);
        res.status(200).json({ success: true, message: "Pricing plan deleted" });
    } catch (error) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message });
    }
};
