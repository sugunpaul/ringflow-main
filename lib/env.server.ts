import "server-only";

/**
 * Server-only environment variables. Importing this file from a Client
 * Component fails the build (via the `server-only` package), which keeps
 * secrets out of browser bundles.
 */
function optional(name: string): string | undefined {
  const value = process.env[name];
  return value === undefined || value === "" ? undefined : value;
}

export const serverEnv = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  isProduction: process.env.NODE_ENV === "production",
  /** Internal URL for server-to-server calls (falls back to the public API URL). */
  internalApiUrl:
    optional("INTERNAL_API_URL") ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:4000/api/v1",

  /** MongoDB connection string, e.g. mongodb://127.0.0.1:27017 or a mongodb+srv:// Atlas URI. */
  mongodbUri: optional("MONGODB_URI"),
  /** Database name. Defaults to "ringflow". */
  mongodbDb: optional("MONGODB_DB") ?? "ringflow",

  /** SMTP connection URL for transactional email, e.g. smtps://user:pass@smtp.example.com:465 */
  smtpUrl: optional("SMTP_URL"),
  /** From address for transactional email, e.g. "RingFlow <no-reply@example.com>". */
  mailFrom: optional("MAIL_FROM"),
} as const;
