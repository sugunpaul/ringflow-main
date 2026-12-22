import "server-only";

import { createTransport } from "nodemailer";
import { serverEnv } from "@/lib/env.server";

export const isMailConfigured = Boolean(serverEnv.smtpUrl && serverEnv.mailFrom);

let transport: ReturnType<typeof createTransport> | null = null;

function getTransport() {
  if (!serverEnv.smtpUrl) return null;
  transport ??= createTransport(serverEnv.smtpUrl);
  return transport;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/**
 * Sends the password reset email. Without SMTP settings, development builds
 * print the link to the server console; production throws so the caller can
 * report that email isn't available.
 */
export async function sendPasswordResetEmail(to: { email: string; name: string }, link: string): Promise<void> {
  const t = getTransport();
  if (!t || !serverEnv.mailFrom) {
    if (serverEnv.isProduction) throw new Error("Email is not configured (SMTP_URL / MAIL_FROM)");
    console.info(`\n[mail:dev] Password reset link for ${to.email}:\n${link}\n`);
    return;
  }

  const name = escapeHtml(to.name || "there");
  await t.sendMail({
    from: serverEnv.mailFrom,
    to: to.email,
    subject: "Reset your RingFlow password",
    text: `Hi ${to.name || "there"},\n\nUse this link to choose a new RingFlow password. It expires in 1 hour and can be used once:\n\n${link}\n\nIf you didn't ask to reset your password, you can ignore this email.\n\nRingFlow`,
    html: `<div style="font-family:Arial,sans-serif;color:#1B274A;max-width:520px">
  <h2 style="margin:0 0 16px">Reset your password</h2>
  <p>Hi ${name},</p>
  <p>Use the button below to choose a new RingFlow password. The link expires in 1 hour and can be used once.</p>
  <p style="margin:28px 0"><a href="${escapeHtml(link)}" style="background:#F38C2B;color:#1B274A;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">Choose a new password</a></p>
  <p style="color:#5a6380;font-size:13px">If you didn't ask to reset your password, you can ignore this email.</p>
</div>`,
  });
}
