# RingFlow website

Public website for **RingFlow: Call Automation Workflows**. Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4 and **MongoDB**.

## Getting started

```bash
npm install
cp .env.example .env.local   # then set MONGODB_URI
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run check` (typecheck and lint).

## Environment

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | Local (`mongodb://127.0.0.1:27017`) or Atlas (`mongodb+srv://…`) connection string |
| `MONGODB_DB` | No | Database name. Defaults to `ringflow` |
| `SMTP_URL` | In production | SMTP URL for password reset emails, e.g. `smtps://user:pass@smtp.example.com:465` |
| `MAIL_FROM` | In production | Sender, e.g. `RingFlow <no-reply@yourdomain.com>` |
| `NEXT_PUBLIC_APP_URL` | Yes in production | Public site URL. Used in reset links, canonical URLs and the sitemap |

All database and email variables are server-only. They are never sent to the browser.

Without `MONGODB_URI`, pages still render and the forms show a clear "not connected" message. Without SMTP, development prints password reset links to the server console. Production tells the user that reset emails aren't available.

## Database

You don't need to run a migration. On the first connection the app creates each collection with a `$jsonSchema` validator and its indexes. This is idempotent and defined in [lib/db/schema.ts](lib/db/schema.ts).

| Collection | Contents | Indexes |
| --- | --- | --- |
| `leads` | Demo requests (`source: "demo_request"`) and contact messages (`source: "contact"`). `status` is `new`, `contacted`, `demo_scheduled`, `proposal_sent`, `converted` or `lost`, with a `statusHistory` array and internal `notes` | `status + createdAt`, `createdAt`, `email` |
| `users` | Email (lower-cased), scrypt password hash, full name, business name | `email` (unique) |
| `sessions` | SHA-256 hash of the session token, `userId`, `expiresAt` (30 days) | `tokenHash` (unique), `userId`, TTL on `expiresAt` |
| `password_resets` | SHA-256 hash of the reset token, `userId`, `expiresAt` (1 hour), `usedAt` | `tokenHash` (unique), `userId`, TTL on `expiresAt` |

The website only ever **inserts** leads with status `new`. Manage lead statuses in MongoDB Compass, Atlas or a future admin area.

## Authentication

- Passwords are hashed with Node's built-in scrypt.
- The `rf_session` cookie is httpOnly and SameSite=Lax, and Secure in production. It holds a random token; only its hash is stored.
- Login uses the same error message, and similar timing, for unknown emails and wrong passwords. Forgot-password gives the same answer for every email address.
- Reset links work once, expire after 1 hour, and can be requested at most once per minute per account. Resetting a password signs out every other session.

## Where things live

| Path | Purpose |
| --- | --- |
| `app/(site)/` | Public pages with the header and footer |
| `app/(auth)/` | Log in, register, forgot or reset password, account |
| `app/actions/leads.ts` | Server Actions: demo request and contact form |
| `app/actions/auth.ts` | Server Actions: login, register, logout, password reset |
| `lib/db/` | MongoDB connection, document types, validators and indexes |
| `lib/auth/` | Password hashing, tokens, sessions |
| `lib/mail.ts` | Transactional email (nodemailer over SMTP) |
| `lib/validation/` | Validation shared by the browser and the server |
| `lib/content.ts`, `lib/pricing.ts`, `lib/site.ts` | Site content, plans, navigation |
| `app/globals.css` | Brand colour tokens (navy, cream, orange) and animations |
