"use client";

import Link from "next/link";
import { MailCheck } from "lucide-react";
import { requestPasswordReset } from "@/app/actions/auth";
import { AuthHeading, SubmitButton } from "@/components/auth/auth-shared";
import { Field, FormAlert, Input } from "@/components/ui/form";
import { useValidatedAction } from "@/hooks/use-validated-action";
import { readForgotPassword, validateForgotPassword } from "@/lib/validation/auth";

export function ForgotPasswordForm() {
  const { state, formAction, pending, errors, values, formError, onSubmit, formRef } = useValidatedAction(
    requestPasswordReset,
    readForgotPassword,
    validateForgotPassword,
  );

  if (state.status === "success") {
    return (
      <div role="status" className="text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-cream-100 text-navy">
          <MailCheck aria-hidden className="size-8" />
        </div>
        <h1 className="mt-6 text-3xl font-bold">Check your email</h1>
        <p className="mt-3 text-navy/65">
          If an account exists for <strong className="text-navy">{state.message}</strong>, you&apos;ll receive a link to
          reset your password shortly. The link expires in 1 hour.
        </p>
        <Link href="/login" className="mt-8 inline-block font-semibold text-navy underline underline-offset-2">
          Back to log in
        </Link>
      </div>
    );
  }

  return (
    <>
      <AuthHeading
        title="Reset your password"
        description="Enter the email you use for RingFlow and we'll send you a reset link."
      />
      <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={pending}>
        {formError ? <FormAlert tone="error">{formError}</FormAlert> : null}
        <fieldset disabled={pending}>
          <Field id="email" label="Email" error={errors.email}>
            <Input id="email" type="email" autoComplete="email" inputMode="email" defaultValue={values?.email} error={errors.email} />
          </Field>
        </fieldset>
        <SubmitButton pending={pending} label="Send reset link" pendingLabel="Sending link…" />
        <p className="text-center text-sm text-navy/65">
          Remembered it?{" "}
          <Link href="/login" className="font-semibold text-navy underline underline-offset-2">
            Log in
          </Link>
        </p>
      </form>
    </>
  );
}
