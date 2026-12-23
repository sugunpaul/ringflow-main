import "server-only";

import type { Collection, Db, Document, IndexDescription, ObjectId } from "mongodb";
import { CONTACT_METHOD_OPTIONS, LEAD_STATUSES, type ContactMethod, type LeadStatus } from "@/lib/validation/lead";

// ---------------------------------------------------------------------------
// Document types
// ---------------------------------------------------------------------------

/** The website creates "demo_request" and "contact"; Super Admins add "manual" leads. */
export type LeadSource = "demo_request" | "contact" | "manual";

export interface LeadDoc {
  _id?: ObjectId;
  source: LeadSource;
  /** New, Contacted, Qualified, Demo Scheduled, Proposal Sent, Converted or Lost. */
  status: LeadStatus;
  businessName: string | null;
  contactPerson: string;
  email: string;
  phone: string | null;
  industry: string | null;
  locations: string | null;
  dailyCalls: string | null;
  preferredContactMethod: ContactMethod | null;
  requirements: string | null;
  /** Internal sales notes. Never written by the public website. */
  notes: string | null;
  statusHistory: { status: LeadStatus; at: Date }[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserDoc {
  _id?: ObjectId;
  /** Lower-cased; unique. */
  email: string;
  /** scrypt hash, see lib/auth/password.ts */
  passwordHash: string;
  fullName: string;
  businessName: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SessionDoc {
  _id?: ObjectId;
  /** SHA-256 of the session token. The raw token only lives in the user's cookie. */
  tokenHash: string;
  userId: ObjectId;
  createdAt: Date;
  /** TTL index removes the document after this time. */
  expiresAt: Date;
}

export interface PasswordResetDoc {
  _id?: ObjectId;
  /** SHA-256 of the reset token sent by email. */
  tokenHash: string;
  userId: ObjectId;
  createdAt: Date;
  /** TTL index removes the document after this time. */
  expiresAt: Date;
  usedAt: Date | null;
}

export const COLLECTIONS = {
  leads: "leads",
  users: "users",
  sessions: "sessions",
  passwordResets: "password_resets",
} as const;

export function leads(db: Db): Collection<LeadDoc> {
  return db.collection<LeadDoc>(COLLECTIONS.leads);
}
export function users(db: Db): Collection<UserDoc> {
  return db.collection<UserDoc>(COLLECTIONS.users);
}
export function sessions(db: Db): Collection<SessionDoc> {
  return db.collection<SessionDoc>(COLLECTIONS.sessions);
}
export function passwordResets(db: Db): Collection<PasswordResetDoc> {
  return db.collection<PasswordResetDoc>(COLLECTIONS.passwordResets);
}

// ---------------------------------------------------------------------------
// Validators ($jsonSchema) and indexes
// ---------------------------------------------------------------------------

const str = (maxLength: number, minLength = 0) => ({ bsonType: "string", minLength, maxLength });
const nullableStr = (maxLength: number) => ({ bsonType: ["string", "null"], maxLength });
const leadStatusValues = LEAD_STATUSES.map((s) => s.value);

const leadSchema: Document = {
  bsonType: "object",
  required: ["source", "status", "contactPerson", "email", "statusHistory", "createdAt", "updatedAt"],
  properties: {
    source: { enum: ["demo_request", "contact", "manual"] },
    status: { enum: leadStatusValues },
    businessName: nullableStr(200),
    contactPerson: str(120, 1),
    email: { bsonType: "string", maxLength: 254, pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$" },
    phone: nullableStr(40),
    industry: nullableStr(80),
    locations: nullableStr(40),
    dailyCalls: nullableStr(40),
    preferredContactMethod: { enum: [...CONTACT_METHOD_OPTIONS.map((o) => o.value), null] },
    requirements: nullableStr(4000),
    notes: nullableStr(10000),
    statusHistory: {
      bsonType: "array",
      items: {
        bsonType: "object",
        required: ["status", "at"],
        properties: { status: { enum: leadStatusValues }, at: { bsonType: "date" } },
      },
    },
    createdAt: { bsonType: "date" },
    updatedAt: { bsonType: "date" },
  },
};

const userSchema: Document = {
  bsonType: "object",
  required: ["email", "passwordHash", "fullName", "businessName", "createdAt", "updatedAt"],
  properties: {
    email: { bsonType: "string", maxLength: 254, pattern: "^[^@\\sA-Z]+@[^@\\sA-Z]+\\.[^@\\sA-Z]+$" },
    passwordHash: str(512, 1),
    fullName: str(120, 1),
    businessName: str(200, 1),
    createdAt: { bsonType: "date" },
    updatedAt: { bsonType: "date" },
  },
};

const tokenSchema = (extraRequired: string[] = [], extra: Document = {}): Document => ({
  bsonType: "object",
  required: ["tokenHash", "userId", "createdAt", "expiresAt", ...extraRequired],
  properties: {
    tokenHash: str(128, 64),
    userId: { bsonType: "objectId" },
    createdAt: { bsonType: "date" },
    expiresAt: { bsonType: "date" },
    ...extra,
  },
});

const definitions: { name: string; schema: Document; indexes: IndexDescription[] }[] = [
  {
    name: COLLECTIONS.leads,
    schema: leadSchema,
    indexes: [
      { key: { status: 1, createdAt: -1 }, name: "status_createdAt" },
      { key: { createdAt: -1 }, name: "createdAt" },
      { key: { email: 1 }, name: "email" },
    ],
  },
  {
    name: COLLECTIONS.users,
    schema: userSchema,
    indexes: [{ key: { email: 1 }, name: "email_unique", unique: true }],
  },
  {
    name: COLLECTIONS.sessions,
    schema: tokenSchema(),
    indexes: [
      { key: { tokenHash: 1 }, name: "tokenHash_unique", unique: true },
      { key: { userId: 1 }, name: "userId" },
      { key: { expiresAt: 1 }, name: "expiresAt_ttl", expireAfterSeconds: 0 },
    ],
  },
  {
    name: COLLECTIONS.passwordResets,
    schema: tokenSchema(["usedAt"], { usedAt: { bsonType: ["date", "null"] } }),
    indexes: [
      { key: { tokenHash: 1 }, name: "tokenHash_unique", unique: true },
      { key: { userId: 1 }, name: "userId" },
      { key: { expiresAt: 1 }, name: "expiresAt_ttl", expireAfterSeconds: 0 },
    ],
  },
];

/**
 * Idempotently creates collections with their validators and indexes.
 * Safe to run on every cold start; existing collections get their
 * validator updated with collMod.
 */
export async function ensureSchema(db: Db): Promise<void> {
  const existing = new Set((await db.listCollections({}, { nameOnly: true }).toArray()).map((c) => c.name));

  for (const def of definitions) {
    const validator = { $jsonSchema: def.schema };
    const collMod = () =>
      db.command({ collMod: def.name, validator, validationLevel: "strict", validationAction: "error" });
    if (existing.has(def.name)) {
      await collMod();
    } else {
      try {
        await db.createCollection(def.name, { validator, validationLevel: "strict", validationAction: "error" });
      } catch (error) {
        // Another process created it first (NamespaceExists).
        if ((error as { code?: number }).code !== 48) throw error;
        await collMod();
      }
    }
    await db.collection(def.name).createIndexes(def.indexes);
  }
}
