import { clerkSession } from "../../lib/clerkSession.js";

export async function createClerkAccount(email: string, password: string) {
  try {
    const user = await clerkSession.users.createUser({
      emailAddress: [email],
      password,
    });
    return user;
  } catch (error) {
    console.error(error);
  }
}

export async function deleteClerkAccount(userId: string) {
  const user = await clerkSession.users.deleteUser(userId);
  return user;
}

export async function getToken(userId: string) {
  try {
    const session = await clerkSession.sessions.createSession({
      userId,
    });
    const { jwt } = await clerkSession.sessions.getToken(session.id, "testing");

    return jwt;
  } catch (error) {
    console.error(error);
  }
}
