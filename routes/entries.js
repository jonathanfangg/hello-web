import { Router } from "express";
import * as entriesController from "../controllers/entriesController.js";
import { requireLogin } from "../middleware/requireLogin.js";

const router = Router();

const asyncHandler = (fn) => (req, res, next) => {
  fn(req, res, next).catch(next);
};

router.get("/", asyncHandler(entriesController.index));
router.post("/", requireLogin, asyncHandler(entriesController.create));
router.post(
  "/classic",
  requireLogin,
  asyncHandler(entriesController.createClassic),
);
router.get("/:id", asyncHandler(entriesController.show));
router.put("/:id", requireLogin, asyncHandler(entriesController.update));
router.patch(
  "/:id/favorite",
  requireLogin,
  asyncHandler(entriesController.favorite),
);
router.delete("/:id", requireLogin, asyncHandler(entriesController.destroy));

export default router;
