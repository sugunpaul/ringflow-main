"use client";

import { useActionState, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";
import { submitDemoRequest } from "@/app/actions/leads";
import type { FormState } from "@/lib/form-state";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, FormAlert, HoneypotField, Input, Select, Spinner, Textarea } from "@/components/ui/form";
import {
  CONTACT_METHOD_OPTIONS,
  DAILY_CALL_OPTIONS,
  INDUSTRY_OPTIONS,
  LOCATION_OPTIONS,
  hasErrors,
  readDemoRequest,
  validateDemoRequest,
  type DemoRequestInput,
  type FieldErrors,
} from "@/lib/validation/lead";

const initialState: FormState<DemoRequestInput> = { status: "idle" };

const toOptions = (values: readonly string[]) => values.map((v) => ({ value: v, label: v }));

export function DemoRequestForm() {
  const [state, formAction, pending] = useActionState(submitDemoRequest, initialState);
  const [clientErrors, setClientErrors] = useState<FieldErrors<DemoRequestInput>>({});
  const [lastState, setLastState] = useState(state);
  const formRef = useRef<HTMLFormElement>(null);

  // A new server response replaces any client-side errors.
  if (state !== lastState) {
    setLastState(state);
    setClientErrors({});
  }

  if (state.status === "success") {
    return (
      <div className="rounded-[1.75rem] border border-line bg-white p-8 text-center sm:p-12" role="status">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 aria-hidden className="size-8" />
        </div>
        <h2 className="mt-6 text-2xl font-bold">Thank you, your demo request is in.</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-navy/70">
          Our team will review your details and contact you using your preferred method to arrange a time.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/how-it-works" variant="navy">
            See how RingFlow works
          </ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Back to home
          </ButtonLink>
        </div>
      </div>
    );
  }

  const serverErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errors: FieldErrors<DemoRequestInput> = { ...serverErrors, ...clientErrors };
  const values = state.status === "error" ? state.values : undefined;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const found = validateDemoRequest(readDemoRequest(new FormData(event.currentTarget)));
    if (hasErrors(found)) {
      event.preventDefault();
      setClientErrors(found);
      const first = Object.keys(found)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else {
      setClientErrors({});
    }
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-6 rounded-[1.75rem] border border-line bg-white p-6 shadow-xl shadow-navy/5 sm:p-10"
      aria-busy={pending}
    >
      <HoneypotField />

      {state.status === "error" && !hasErrors(clientErrors) ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      {hasErrors(clientErrors) ? <FormAlert tone="error">Please correct the highlighted fields.</FormAlert> : null}

      <fieldset disabled={pending} className="grid gap-6 sm:grid-cols-2">
        <legend className="sr-only">Your details</legend>
        <Field id="businessName" label="Business name" error={errors.businessName}>
          <Input id="businessName" autoComplete="organization" defaultValue={values?.businessName} error={errors.businessName} maxLength={200} />
        </Field>
        <Field id="contactPerson" label="Contact person" error={errors.contactPerson}>
          <Input id="contactPerson" autoComplete="name" defaultValue={values?.contactPerson} error={errors.contactPerson} maxLength={120} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <Input id="email" type="email" autoComplete="email" inputMode="email" defaultValue={values?.email} error={errors.email} />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone} hint="Include your country code.">
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+1 555 010 0000"
            defaultValue={values?.phone}
            error={errors.phone}
            hint="Include your country code."
          />
        </Field>
        <Field id="industry" label="Industry" error={errors.industry}>
          <Select
            id="industry"
            placeholder="Choose your industry"
            options={toOptions(INDUSTRY_OPTIONS)}
            defaultValue={values?.industry ?? ""}
            error={errors.industry}
            key={`industry-${values?.industry ?? ""}`}
          />
        </Field>
        <Field id="locations" label="Number of locations" error={errors.locations}>
          <Select
            id="locations"
            placeholder="Choose a range"
            options={toOptions(LOCATION_OPTIONS)}
            defaultValue={values?.locations ?? ""}
            error={errors.locations}
            key={`locations-${values?.locations ?? ""}`}
          />
        </Field>
        <Field id="dailyCalls" label="Estimated daily calls" error={errors.dailyCalls}>
          <Select
            id="dailyCalls"
            placeholder="Choose a range"
            options={toOptions(DAILY_CALL_OPTIONS)}
            defaultValue={values?.dailyCalls ?? ""}
            error={errors.dailyCalls}
            key={`dailyCalls-${values?.dailyCalls ?? ""}`}
          />
        </Field>
        <Field id="preferredContactMethod" label="Preferred contact method" error={errors.preferredContactMethod}>
          <Select
            id="preferredContactMethod"
            placeholder="Choose a method"
            options={CONTACT_METHOD_OPTIONS}
            defaultValue={values?.preferredContactMethod ?? ""}
            error={errors.preferredContactMethod}
            key={`method-${values?.preferredContactMethod ?? ""}`}
          />
        </Field>
        <Field
          id="requirements"
          label="Requirements"
          optional
          error={errors.requirements}
          hint="Tell us about your enquiries, current phone setup or anything you'd like to see."
          className="sm:col-span-2"
        >
          <Textarea
            id="requirements"
            rows={5}
            maxLength={4000}
            defaultValue={values?.requirements}
            error={errors.requirements}
            hint="Tell us about your enquiries, current phone setup or anything you'd like to see."
          />
        </Field>
      </fieldset>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-navy/55 sm:max-w-sm">
          By submitting, you agree that we may contact you about your request. See our{" "}
          <Link href="/privacy" className="font-medium text-navy underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={pending} className="sm:min-w-52">
          {pending ? (
            <>
              <Spinner /> Sendingâ€¦
            </>
          ) : (
            <>
              Request my demo <Send aria-hidden className="size-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
