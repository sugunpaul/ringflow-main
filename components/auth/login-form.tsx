"use client";

import Link from "next/link";
import { login } from "@/app/actions/auth";
import { AuthHeading, SubmitButton } from "@/components/auth/auth-shared";
import { Field, FormAlert, Input } from "@/components/ui/form";
import { useValidatedAction } from "@/hooks/use-validated-action";
import { readLogin, validateLogin } from "@/lib/validation/auth";

export function LoginForm() {
  const { formAction, pending, errors, values, formError, onSubmit, formRef } = useValidatedAction(
    login,
    readLogin,
    validateLogin,
  );

  return (
    <>
      <AuthHeading
        title="Welcome back"
        description={
          <>
            New to RingFlow?{" "}
            <Link href="/register" className="font-semibold text-navy underline underline-offset-2">
              Create an account
            </Link>
          </>
        }
      />
      <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={pending}>
        {formError ? <FormAlert tone="error">{formError}</FormAlert> : null}
        <fieldset disabled={pending} className="space-y-5">
          <Field id="email" label="Email" error={errors.email}>
            <Input id="email" type="email" autoComplete="email" inputMode="email" defaultValue={values?.email} error={errors.email} />
          </Field>
          <Field id="password" label="Password" error={errors.password}>
            <Input id="password" type="password" autoComplete="current-password" error={errors.password} />
          </Field>
        </fieldset>
        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-sm font-medium text-navy/70 hover:text-navy hover:underline">
            Forgot password?
          </Link>
        </div>
        <SubmitButton pending={pending} label="Log in" pendingLabel="Logging in…" />
      </form>
    </>
  );
}
