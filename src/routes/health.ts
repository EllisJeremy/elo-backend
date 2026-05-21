import { pool } from "../setup/pool.js";
import { Request, Response, Router } from "express";
import { getAuth } from "@clerk/express";
import { AppError } from "../utils/errors.js";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.send("backend is running.");
});

router.get("/debug", (req: Request, res: Response) => {
  const { userId } = getAuth(req);
  if (!userId) throw new AppError(401, "Unauthorized");

  res.send("debug complete");
});

router.get("/db", async (_req: Request, res: Response) => {
  const result = await pool.query("SELECT NOW() AS now");
  res.json({
    status: "ok",
    dbTime: result.rows[0].now,
  });
});

export default router;
