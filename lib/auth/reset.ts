import "server-only";

import { hashToken } from "@/lib/auth/crypto";
import { getDb, isDatabaseConfigured } from "@/lib/db/mongodb";
import { passwordResets } from "@/lib/db/schema";

/** True if the reset token exists, is unused and hasn't expired. Doesn't consume it. */
export async function isResetTokenUsable(token: string): Promise<boolean> {
  if (!token || token.length > 200 || !isDatabaseConfigured) return false;
  const db = await getDb();
  const doc = await passwordResets(db).findOne(
    { tokenHash: hashToken(token), usedAt: null, expiresAt: { $gt: new Date() } },
    { projection: { _id: 1 } },
  );
  return Boolean(doc);
}
