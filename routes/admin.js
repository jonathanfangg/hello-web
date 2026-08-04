import { Router } from "express";
import * as adminController from "../controllers/adminController.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

router.get("/entries", requireAdmin, adminController.index);

export default router;
