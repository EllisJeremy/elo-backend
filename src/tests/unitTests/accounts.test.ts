import {
  createClerkAccount,
  deleteClerkAccount,
  getToken,
} from "../testUtils/ClerkAccounts.js";
import sleep from "../../utils/sleep.js";
import { getAccount } from "../../database/account.js";
import * as fs from "node:fs";

const CLERK_ACCOUNT_ID = "user_39rLc5Gr947KK81EimqNUUXZNQS";

describe("account", () => {
  test("create account", async () => {
    const user = await createClerkAccount("example@gmail.com", "xaiUwd726!");
    await sleep(2000);

    let account = await getAccount(user.id);
    expect(account).not.toBeNull();
    expect(account?.clerk_user_id).toBe(user.id);

    await deleteClerkAccount(user.id);
    await sleep(2000);

    account = await getAccount(user.id);
    expect(account).toBeNull();
  });

  test("token", async () => {
    const jwt = await getToken(CLERK_ACCOUNT_ID);
    fs.writeFileSync("./token.txt", jwt);
    expect(jwt).toBeTruthy();
  });

  test("id", async () => {
    const account = await getAccount(CLERK_ACCOUNT_ID);
    expect(account.id).toBe(1);
  });
});
