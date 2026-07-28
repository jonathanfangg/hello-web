import { Router } from "express";
import * as entriesController from "../controllers/entriesController.js";

const router = Router();

const asyncHandler = (fn) => (req, res, next) => {
  fn(req, res, next).catch(next);
};

router.get("/", asyncHandler(entriesController.index));
router.post("/", asyncHandler(entriesController.create));
router.post("/classic", asyncHandler(entriesController.createClassic));
router.get("/:id", asyncHandler(entriesController.show));
router.put("/:id", asyncHandler(entriesController.update));
router.patch("/:id/favorite", asyncHandler(entriesController.favorite));
router.delete("/:id", asyncHandler(entriesController.destroy));

export default router;
