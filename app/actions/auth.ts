"use server";

import { redirect } from "next/navigation";
import { MongoServerError } from "mongodb";
import { generateToken, getDummyHash, hashPassword, hashToken, verifyPassword } from "@/lib/auth/crypto";
import { createSession, destroyAllSessions, destroySession } from "@/lib/auth/session";
import { DatabaseNotConfiguredError, getDb } from "@/lib/db/mongodb";
import { passwordResets, users } from "@/lib/db/schema";
import { env } from "@/lib/env";
import { GENERIC_ERROR_MESSAGE, NOT_CONFIGURED_MESSAGE, type FormState } from "@/lib/form-state";
import { serverEnv } from "@/lib/env.server";
import { isMailConfigured, sendPasswordResetEmail } from "@/lib/mail";
import {
  readForgotPassword,
  readLogin,
  readRegister,
  readResetPassword,
  validateForgotPassword,
  validateLogin,
  validateRegister,
  validateResetPassword,
  type ForgotPasswordInput,
  type LoginInput,
  type RegisterInput,
  type ResetPasswordInput,
} from "@/lib/validation/auth";
import { hasErrors } from "@/lib/validation/lead";

const RESET_TTL_MS = 60 * 60 * 1000; // 1 hour
const RESET_COOLDOWN_MS = 60 * 1000; // at most one email per minute per account
const MAIL_UNAVAILABLE_MESSAGE =
  "We can't send password reset emails right now. Please contact us and we'll help you regain access.";

function failure<T>(error: unknown, scope: string, values?: Partial<T>): FormState<T> {
  if (error instanceof DatabaseNotConfiguredError) return { status: "error", message: NOT_CONFIGURED_MESSAGE, values };
  console.error(`[auth] ${scope} failed`, error instanceof Error ? error.message : error);
  return { status: "error", message: GENERIC_ERROR_MESSAGE, values };
}

// --- Login -----------------------------------------------------------------

export async function login(_prev: FormState<LoginInput>, form: FormData): Promise<FormState<LoginInput>> {
  const input = readLogin(form);
  const values = { email: input.email };
  const fieldErrors = validateLogin(input);
  if (hasErrors(fieldErrors)) return { status: "error", message: "Please correct the highlighted fields.", fieldErrors, values };

  try {
    const db = await getDb();
    const user = await users(db).findOne({ email: input.email.toLowerCase() });
    // Always run a hash comparison so response time doesn't reveal whether the email exists.
    const ok = await verifyPassword(input.password, user?.passwordHash ?? (await getDummyHash()));
    if (!user || !ok) {
      return { status: "error", message: "That email and password don't match an account. Check them and try again.", values };
    }
    await createSession(user._id);
  } catch (error) {
    return failure(error, "login", values);
  }
  redirect("/account");
}

// --- Register --------------------------------------------------------------

export async function register(_prev: FormState<RegisterInput>, form: FormData): Promise<FormState<RegisterInput>> {
  const input = readRegister(form);
  const values = { fullName: input.fullName, businessName: input.businessName, email: input.email };
  const fieldErrors = validateRegister(input);
  if (hasErrors(fieldErrors)) return { status: "error", message: "Please correct the highlighted fields.", fieldErrors, values };

  try {
    const db = await getDb();
    const now = new Date();
    const { insertedId } = await users(db).insertOne({
      email: input.email.toLowerCase(),
      passwordHash: await hashPassword(input.password),
      fullName: input.fullName,
      businessName: input.businessName,
      createdAt: now,
      updatedAt: now,
    });
    await createSession(insertedId);
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      return {
        status: "error",
        message: "An account with this email already exists.",
        fieldErrors: { email: "An account with this email already exists. Try logging in instead." },
        values,
      };
    }
    return failure(error, "register", values);
  }
  redirect("/account");
}

// --- Logout ----------------------------------------------------------------

export async function logout(): Promise<void> {
  try {
    await destroySession();
  } catch (error) {
    console.error("[auth] logout failed", error instanceof Error ? error.message : error);
  }
  redirect("/login");
}

// --- Forgot password ---------------------------------------------------------

export async function requestPasswordReset(
  _prev: FormState<ForgotPasswordInput>,
  form: FormData,
): Promise<FormState<ForgotPasswordInput>> {
  const input = readForgotPassword(form);
  const fieldErrors = validateForgotPassword(input);
  if (hasErrors(fieldErrors)) return { status: "error", message: "Please correct the highlighted fields.", fieldErrors, values: input };

  // Same response whether or not the account exists, so the form can't be used to discover emails.
  const sent: FormState<ForgotPasswordInput> = { status: "success", message: input.email };

  // Checked before any lookup, so this answer is identical for every email address.
  if (serverEnv.isProduction && !isMailConfigured) {
    console.error("[auth] password reset requested but SMTP_URL / MAIL_FROM are not set");
    return { status: "error", message: MAIL_UNAVAILABLE_MESSAGE, values: input };
  }

  try {
    const db = await getDb();
    const user = await users(db).findOne({ email: input.email.toLowerCase() });
    if (!user) return sent;

    const now = new Date();
    const recent = await passwordResets(db).findOne({
      userId: user._id,
      createdAt: { $gt: new Date(now.getTime() - RESET_COOLDOWN_MS) },
    });
    if (recent) return sent;

    const token = generateToken();
    await passwordResets(db).deleteMany({ userId: user._id, usedAt: null });
    await passwordResets(db).insertOne({
      tokenHash: hashToken(token),
      userId: user._id,
      createdAt: now,
      expiresAt: new Date(now.getTime() + RESET_TTL_MS),
      usedAt: null,
    });

    const link = new URL(`/reset-password?token=${encodeURIComponent(token)}`, env.appUrl).toString();
    await sendPasswordResetEmail({ email: user.email, name: user.fullName }, link);
    return sent;
  } catch (error) {
    // Report delivery failures as success so the response never reveals that the account exists.
    if (!(error instanceof DatabaseNotConfiguredError)) {
      console.error("[auth] password reset email failed", error instanceof Error ? error.message : error);
      return sent;
    }
    return failure(error, "password reset request", input);
  }
}

// --- Reset password ----------------------------------------------------------

export async function resetPassword(
  _prev: FormState<ResetPasswordInput>,
  form: FormData,
): Promise<FormState<ResetPasswordInput>> {
  const input = readResetPassword(form);
  const fieldErrors = validateResetPassword(input);
  if (hasErrors(fieldErrors)) return { status: "error", message: "Please correct the highlighted fields.", fieldErrors };

  const expired: FormState<ResetPasswordInput> = {
    status: "error",
    message: "This reset link has expired or was already used. Request a new one to continue.",
  };
  if (!input.token) return expired;

  try {
    const db = await getDb();
    const now = new Date();
    // Claim the token atomically so it can only be used once.
    const reset = await passwordResets(db).findOneAndUpdate(
      { tokenHash: hashToken(input.token), usedAt: null, expiresAt: { $gt: now } },
      { $set: { usedAt: now } },
    );
    if (!reset) return expired;

    await users(db).updateOne(
      { _id: reset.userId },
      { $set: { passwordHash: await hashPassword(input.password), updatedAt: now } },
    );
    await destroyAllSessions(reset.userId);
    await createSession(reset.userId);
  } catch (error) {
    return failure(error, "password reset");
  }
  redirect("/account");
}
