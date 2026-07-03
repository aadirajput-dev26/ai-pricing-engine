import mongoose, { model } from "mongoose";

const pricingPlanSchema = new mongoose.Schema({
    provider: {
        type: String,
        required: true
    },
    model: {
        type: String,
        required: true
    },
    serviceType: {
        type: String,
        required: true
    },
    effectiveFrom: {
        type: Date,
        required: true
    },
    effectiveTo: {
        type: Date,
        default: null
    },
    pricingModes: [
        {
            serviceMode: {
                type: String,
                required: true
            },
            components: [
                {
                    dimension: {
                        type: String,
                        enum: ["input_token", "cached_input_token", "output_token"],
                        required: true
                    },
                    unit: {
                        type: String,
                        default: "1M_tokens"
                    },
                    price: {
                        type: Number,
                        required: true
                    }
                }
            ]
        }
    ]
}, {
    timestamps: true
});

// Speed up lookups for the /calculate hot path
pricingPlanSchema.index({ provider: 1, model: 1, effectiveFrom: -1 });

const PricingPlan = model("PricingPlan", pricingPlanSchema);
export default PricingPlan;
