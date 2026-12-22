import "server-only";

import { MongoClient, type Db } from "mongodb";
import { serverEnv } from "@/lib/env.server";
import { ensureSchema } from "@/lib/db/schema";

/**
 * One MongoClient per server process. In development the client is kept on
 * globalThis so hot reloads don't open a new connection pool each time.
 */
const globalForMongo = globalThis as unknown as {
  _ringflowMongo?: { client: MongoClient; ready: Promise<Db> };
};

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("MONGODB_URI is not set");
    this.name = "DatabaseNotConfiguredError";
  }
}

export const isDatabaseConfigured = Boolean(serverEnv.mongodbUri);

/**
 * Returns the connected database, creating the collections, validators and
 * indexes on first use. Throws DatabaseNotConfiguredError if MONGODB_URI is
 * missing.
 */
export function getDb(): Promise<Db> {
  if (!serverEnv.mongodbUri) return Promise.reject(new DatabaseNotConfiguredError());

  if (!globalForMongo._ringflowMongo) {
    const client = new MongoClient(serverEnv.mongodbUri, {
      appName: "ringflow-web",
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    const ready = client
      .connect()
      .then(async (c) => {
        const db = c.db(serverEnv.mongodbDb);
        await ensureSchema(db);
        return db;
      })
      .catch((error: unknown) => {
        // Allow the next request to retry instead of caching the failure.
        globalForMongo._ringflowMongo = undefined;
        void client.close().catch(() => {});
        throw error;
      });
    globalForMongo._ringflowMongo = { client, ready };
  }

  return globalForMongo._ringflowMongo.ready;
}
