"use client";

import { useActionState, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";
import { submitContact } from "@/app/actions/leads";
import type { FormState } from "@/lib/form-state";
import { Button } from "@/components/ui/button";
import { Field, FormAlert, HoneypotField, Input, Spinner, Textarea } from "@/components/ui/form";
import {
  hasErrors,
  readContact,
  validateContact,
  type ContactInput,
  type FieldErrors,
} from "@/lib/validation/lead";

const initialState: FormState<ContactInput> = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const [clientErrors, setClientErrors] = useState<FieldErrors<ContactInput>>({});
  const [lastState, setLastState] = useState(state);
  const formRef = useRef<HTMLFormElement>(null);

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
        <h2 className="mt-6 text-2xl font-bold">Thanks for getting in touch.</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-navy/70">
          We&apos;ve received your message and will reply by email.
        </p>
      </div>
    );
  }

  const serverErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errors: FieldErrors<ContactInput> = { ...serverErrors, ...clientErrors };
  const values = state.status === "error" ? state.values : undefined;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const found = validateContact(readContact(new FormData(event.currentTarget)));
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
      aria-busy={pending}
      className="relative space-y-6 rounded-[1.75rem] border border-line bg-white p-6 shadow-xl shadow-navy/5 sm:p-10"
    >
      <HoneypotField />

      {state.status === "error" && !hasErrors(clientErrors) ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      {hasErrors(clientErrors) ? <FormAlert tone="error">Please correct the highlighted fields.</FormAlert> : null}

      <fieldset disabled={pending} className="grid gap-6 sm:grid-cols-2">
        <legend className="sr-only">Your message</legend>
        <Field id="name" label="Your name" error={errors.name}>
          <Input id="name" autoComplete="name" defaultValue={values?.name} error={errors.name} maxLength={120} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <Input id="email" type="email" autoComplete="email" inputMode="email" defaultValue={values?.email} error={errors.email} />
        </Field>
        <Field id="businessName" label="Business name" optional error={errors.businessName}>
          <Input id="businessName" autoComplete="organization" defaultValue={values?.businessName} error={errors.businessName} maxLength={200} />
        </Field>
        <Field id="phone" label="Phone number" optional error={errors.phone}>
          <Input id="phone" type="tel" autoComplete="tel" inputMode="tel" defaultValue={values?.phone} error={errors.phone} />
        </Field>
        <Field id="message" label="How can we help?" error={errors.message} className="sm:col-span-2">
          <Textarea id="message" rows={6} maxLength={4000} defaultValue={values?.message} error={errors.message} />
        </Field>
      </fieldset>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-navy/55 sm:max-w-sm">
          We use your details only to respond to your message. See our{" "}
          <Link href="/privacy" className="font-medium text-navy underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={pending} className="sm:min-w-44">
          {pending ? (
            <>
              <Spinner /> Sendingâ€¦
            </>
          ) : (
            <>
              Send message <Send aria-hidden className="size-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
