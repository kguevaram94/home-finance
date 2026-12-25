import { getSessionTokenFromCookies, getUserForSessionToken } from "./session";
import type { SessionUser } from "./session";

export async function getCurrentUser(): Promise<SessionUser | null> {
  const token = await getSessionTokenFromCookies();
  return getUserForSessionToken(token);
}

export class UnauthorizedError extends Error {
  readonly name = "UnauthorizedError";
  constructor(message = "No autenticado") {
    super(message);
  }
}

export async function requireSession(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new UnauthorizedError();
  }
  return user;
}