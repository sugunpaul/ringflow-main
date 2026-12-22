import "server-only";

import { cookies } from "next/headers";
import type { ObjectId } from "mongodb";
import { generateToken, hashToken } from "@/lib/auth/crypto";
import { getDb, isDatabaseConfigured } from "@/lib/db/mongodb";
import { sessions, users } from "@/lib/db/schema";
import { serverEnv } from "@/lib/env.server";

export const SESSION_COOKIE = "rf_session";
const SESSION_DAYS = 30;

export interface CurrentUser {
  id: string;
  email: string;
  fullName: string;
  businessName: string;
}

/** Creates a session for the user and sets the session cookie. Call from a Server Action. */
export async function createSession(userId: ObjectId): Promise<void> {
  const token = generateToken();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const db = await getDb();
  await sessions(db).insertOne({ tokenHash: hashToken(token), userId, createdAt: now, expiresAt });

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: serverEnv.isProduction,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/** Deletes the current session (if any) and clears the cookie. Call from a Server Action. */
export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token && isDatabaseConfigured) {
    const db = await getDb();
    await sessions(db).deleteOne({ tokenHash: hashToken(token) });
  }
  store.delete(SESSION_COOKIE);
}

/** Removes every session for a user, e.g. after a password reset. */
export async function destroyAllSessions(userId: ObjectId): Promise<void> {
  const db = await getDb();
  await sessions(db).deleteMany({ userId });
}

/**
 * Returns the signed-in user, or null. Reads the request cookie, so with
 * Cache Components it must render inside a <Suspense> boundary.
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || !isDatabaseConfigured) return null;

  const db = await getDb();
  const session = await sessions(db).findOne({ tokenHash: hashToken(token), expiresAt: { $gt: new Date() } });
  if (!session) return null;

  const user = await users(db).findOne(
    { _id: session.userId },
    { projection: { email: 1, fullName: 1, businessName: 1 } },
  );
  if (!user) return null;

  return { id: user._id.toHexString(), email: user.email, fullName: user.fullName, businessName: user.businessName };
}
