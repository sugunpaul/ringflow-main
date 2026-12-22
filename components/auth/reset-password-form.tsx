"use client";

import Link from "next/link";
import { resetPassword } from "@/app/actions/auth";
import { AuthHeading, SubmitButton } from "@/components/auth/auth-shared";
import { Field, FormAlert, Input } from "@/components/ui/form";
import { useValidatedAction } from "@/hooks/use-validated-action";
import { readResetPassword, validateResetPassword } from "@/lib/validation/auth";

const PASSWORD_HINT = "At least 8 characters, with a letter and a number.";

export function ResetPasswordForm({ token }: { token: string }) {
  const { formAction, pending, errors, formError, onSubmit, formRef } = useValidatedAction(
    resetPassword,
    readResetPassword,
    validateResetPassword,
  );

  return (
    <>
      <AuthHeading title="Choose a new password" description="Set a new password for your RingFlow account." />
      <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={pending}>
        <input type="hidden" name="token" value={token} />
        {formError ? <FormAlert tone="error">{formError}</FormAlert> : null}
        <fieldset disabled={pending} className="space-y-5">
          <Field id="password" label="New password" error={errors.password} hint={PASSWORD_HINT}>
            <Input id="password" type="password" autoComplete="new-password" error={errors.password} hint={PASSWORD_HINT} />
          </Field>
          <Field id="confirmPassword" label="Confirm new password" error={errors.confirmPassword}>
            <Input id="confirmPassword" type="password" autoComplete="new-password" error={errors.confirmPassword} />
          </Field>
        </fieldset>
        <SubmitButton pending={pending} label="Save new password" pendingLabel="Saving…" />
        <p className="text-center text-sm text-navy/65">
          <Link href="/forgot-password" className="font-semibold text-navy underline underline-offset-2">
            Request a new link
          </Link>
        </p>
      </form>
    </>
  );
}
