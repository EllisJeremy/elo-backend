import { Router } from "express";
import { Webhook } from "svix";
import express from "express";
import { env } from "../../setup/env.js";
import { createAccount } from "../../database/account.js";
import { deleteAccount } from "../../database/account.js";
import type { WebhookEvent } from "@clerk/express";

const router = Router();

router.post(
  "/clerk",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const payload = req.body;
    const headers = req.headers;

    const wh = new Webhook(env.CLERK_WEBHOOK_SECRET!);

    let evt: WebhookEvent;

    try {
      evt = wh.verify(payload, {
        "svix-id": headers["svix-id"] as string,
        "svix-timestamp": headers["svix-timestamp"] as string,
        "svix-signature": headers["svix-signature"] as string,
      }) as WebhookEvent;
    } catch (err) {
      console.error("Webhook signature verification failed.");
      res.status(400).send("Invalid signature");
      return;
    }

    switch (evt.type) {
      case "user.created": {
        const user = evt.data;
        await createAccount(user.id);
        break;
      }

      case "user.deleted": {
        const user = evt.data;
        if (user.id) {
          await deleteAccount(user.id);
        }
        break;
      }

      default:
        console.error("Unhandled event:", evt.type);
    }

    res.status(200).json({ received: true });
  },
);

export default router;
