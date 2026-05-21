import { createClerkClient } from "@clerk/backend";
import { env } from "../setup/env.js";

export const clerkSession = createClerkClient({
  secretKey: env.CLERK_SECRET_KEY,
});
