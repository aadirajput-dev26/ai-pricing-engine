import PricingPlan from "../models/pricingPlan.js";

// .lean() returns plain JS objects instead of Mongoose documents.
// Faster and lighter — exactly what we want to store in the cache.

export const create = async (data) => {
    const plan = await new PricingPlan(data).save();
    return plan.toObject(); // plain object for the cache
};

export const findAll = async () => {
    return await PricingPlan.find().sort({ effectiveFrom: -1 }).lean();
};

export const findById = async (id) => {
    return await PricingPlan.findById(id).lean();
};

export const update = async (id, data) => {
    return await PricingPlan.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    }).lean();
};

export const remove = async (id) => {
    return await PricingPlan.findByIdAndDelete(id).lean();
};
