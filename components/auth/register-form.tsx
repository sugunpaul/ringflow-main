"use client";

import Link from "next/link";
import { register } from "@/app/actions/auth";
import { AuthHeading, SubmitButton } from "@/components/auth/auth-shared";
import { Field, FormAlert, Input } from "@/components/ui/form";
import { useValidatedAction } from "@/hooks/use-validated-action";
import { readRegister, validateRegister } from "@/lib/validation/auth";

const PASSWORD_HINT = "At least 8 characters, with a letter and a number.";

export function RegisterForm() {
  const { formAction, pending, errors, values, formError, onSubmit, formRef } = useValidatedAction(
    register,
    readRegister,
    validateRegister,
  );

  return (
    <>
      <AuthHeading
        title="Create your account"
        description={
          <>
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-navy underline underline-offset-2">
              Log in
            </Link>
          </>
        }
      />
      <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={pending}>
        {formError ? <FormAlert tone="error">{formError}</FormAlert> : null}
        <fieldset disabled={pending} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="fullName" label="Full name" error={errors.fullName}>
              <Input id="fullName" autoComplete="name" defaultValue={values?.fullName} error={errors.fullName} maxLength={120} />
            </Field>
            <Field id="businessName" label="Business name" error={errors.businessName}>
              <Input
                id="businessName"
                autoComplete="organization"
                defaultValue={values?.businessName}
                error={errors.businessName}
                maxLength={200}
              />
            </Field>
          </div>
          <Field id="email" label="Work email" error={errors.email}>
            <Input id="email" type="email" autoComplete="email" inputMode="email" defaultValue={values?.email} error={errors.email} />
          </Field>
          <Field id="password" label="Password" error={errors.password} hint={PASSWORD_HINT}>
            <Input id="password" type="password" autoComplete="new-password" error={errors.password} hint={PASSWORD_HINT} />
          </Field>
          <Field id="confirmPassword" label="Confirm password" error={errors.confirmPassword}>
            <Input id="confirmPassword" type="password" autoComplete="new-password" error={errors.confirmPassword} />
          </Field>
          <div>
            <label className="flex items-start gap-3 text-sm text-navy/75">
              <input
                type="checkbox"
                name="terms"
                aria-invalid={errors.terms ? true : undefined}
                aria-describedby={errors.terms ? "terms-error" : undefined}
                className="mt-0.5 size-4 rounded border-line accent-orange"
              />
              <span>
                I agree to the{" "}
                <Link href="/terms" className="font-medium text-navy underline underline-offset-2">
                  Terms and Conditions
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="font-medium text-navy underline underline-offset-2">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.terms ? (
              <p id="terms-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.terms}
              </p>
            ) : null}
          </div>
        </fieldset>
        <SubmitButton pending={pending} label="Create account" pendingLabel="Creating account…" />
      </form>
    </>
  );
}
