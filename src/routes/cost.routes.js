import { Router } from "express";
import { calculateCostHandler } from "../controllers/cost.controller.js";

const router = Router();

router.post("/calculate", calculateCostHandler);

export default router;