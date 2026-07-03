import { Router } from "express";
import { create, getAll, getById, update, remove } from "../controllers/pricePlan.controller.js";
import { adminAuth } from "../middleware/auth.js";

const router = Router();

// Protect all CRUD endpoints – require `authkey` header matching AUTH_SECRET_ADMIN
router.post("/",    adminAuth, create);
router.get("/",     adminAuth, getAll);
router.get("/:id",  adminAuth, getById);
router.put("/:id",  adminAuth, update);
router.delete("/:id", adminAuth, remove);

export default router;
