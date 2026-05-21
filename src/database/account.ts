import { pool } from "../setup/pool.js";
import { AppError } from "../utils/errors.js";
import { getAuth } from "@clerk/express";
import { Request } from "express";

export async function createAccount(clerkUserId: string) {
  await pool.query(
    `
      INSERT INTO accounts (clerk_user_id)
      VALUES ($1)
    `,
    [clerkUserId],
  );
}

export async function deleteAccount(clerkUserId: string) {
  await pool.query(
    `
      DELETE FROM accounts 
      WHERE clerk_user_id = $1
    `,
    [clerkUserId],
  );
}

type Account = {
  id: number;
  clerk_user_id: string;
  created_at: Date;
};

export async function getAccount(clerkUserId: string): Promise<Account | null> {
  const { rows } = await pool.query<Account>(
    `SELECT * FROM accounts WHERE clerk_user_id = $1`,
    [clerkUserId],
  );

  return rows[0] ?? null;
}

export async function getAccountId(req: Request): Promise<number> {
  const { userId } = getAuth(req);
  if (!userId) throw new AppError(401, "Unauthorized");

  const account = await getAccount(userId);
  if (!account) throw new AppError(404, "Account not found");

  return account.id;
}
