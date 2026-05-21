import clerk from "./clerkWebhook.js";
import { Router } from "express";
import express from "express";

const router = Router();

router.use("/webhooks", express.raw({ type: "application/json" }), clerk);

export default router;
