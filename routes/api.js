import { Router } from "express";

const router = Router();

router.get("/info", (req, res) => {
  res.json({ framework: "Express", version: "5.2.1" });
});

router.get("/status", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

router.get("/error", (req, res) => {
  res.status(400).send("Bad request.");
});

export default router;
