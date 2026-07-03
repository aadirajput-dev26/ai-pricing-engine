import express from "express";
import costRoutes        from "./routes/cost.routes.js";
import pricingPlanRoutes from "./routes/pricePlan.routes.js";

const app = express();

app.use(express.json());

app.get("/health-check", (req, res) => {
    res.status(200).json({ success: true, message: "Server is running" });
});

app.use("/api/v1/cost",           costRoutes);
app.use("/api/v1/pricing-plans",  pricingPlanRoutes);

export default app;