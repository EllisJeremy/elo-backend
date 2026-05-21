import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import { clerkMiddleware } from "@clerk/express";
import { env } from "./setup/env.js";

import health from "./routes/health.js";
import webhooks from "./routes/webhooks/webhookIndex.js";
import { AppError } from "./utils/errors.js";

const port = process.env.PORT;
const app = express();

/* for debugging auth
app.use((req, _res, next) => {
  console.log(`${req.method} ${req.path}`, req.headers.authorization);
  next();
});
*/

app.use(clerkMiddleware());

app.use("", webhooks);

app.use(express.json());
app.use("/health", health);

app.use((error: Error, _req: Request, res: Response, next: NextFunction) => {
  if (error instanceof AppError) {
    res.status(error.status).json({ error: error.message });
  } else {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(8080, "0.0.0.0");
