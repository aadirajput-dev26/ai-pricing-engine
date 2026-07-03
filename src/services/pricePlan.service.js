import * as repo  from "../repositories/pricePlan.repository.js";
import * as cache from "../cache/planCache.js";

// Called once at server start — loads all plans from DB into memory
export const warmUp = async () => {
    const plans = await repo.findAll();
    cache.setAll(plans);
    console.log(`[cache] loaded ${plans.length} plan(s) from MongoDB`);
};

// ── CREATE ─────────────────────────────────────────────────────────────────────
// Save to DB, then push into memory so /calculate sees it immediately
export const createPricingPlan = async (data) => {
    const plan = await repo.create(data);
    cache.add(plan);
    return plan;
};

// ── READ ───────────────────────────────────────────────────────────────────────
// Reads straight from memory — no DB round-trip
export const getAllPricingPlans = () => {
    return cache.getAll();
};

export const getPricingPlanById = (id) => {
    const plan = cache.getAll().find((p) => p._id.toString() === id);
    if (!plan) {
        throw Object.assign(
            new Error("Pricing plan not found"),
            { statusCode: 404 }
        );
    }
    return plan;
};

// ── UPDATE ─────────────────────────────────────────────────────────────────────
// Write to DB first, then replace the stale entry in memory
export const updatePricingPlan = async (id, data) => {
    const plan = await repo.update(id, data);
    if (!plan) {
        throw Object.assign(
            new Error("Pricing plan not found"),
            { statusCode: 404 }
        );
    }
    cache.update(id, plan); // memory is now in sync
    return plan;
};

// ── DELETE ─────────────────────────────────────────────────────────────────────
// Remove from DB, then evict from memory
export const deletePricingPlan = async (id) => {
    const plan = await repo.remove(id);
    if (!plan) {
        throw Object.assign(
            new Error("Pricing plan not found"),
            { statusCode: 404 }
        );
    }
    cache.remove(id); // memory is now in sync
    return plan;
};
