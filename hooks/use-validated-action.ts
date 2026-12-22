"use client";

import { useActionState, useRef, useState, type FormEvent } from "react";
import type { FormState } from "@/lib/form-state";
import type { FieldErrors } from "@/lib/validation/lead";

/**
 * Wires a form to a Server Action via useActionState, and runs the same
 * validation in the browser first so obvious mistakes never hit the server.
 */
export function useValidatedAction<T extends object>(
  action: (prev: FormState<T>, form: FormData) => Promise<FormState<T>>,
  read: (form: FormData) => T,
  validate: (input: T) => FieldErrors<T>,
) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" } as FormState<T>);
  const [clientErrors, setClientErrors] = useState<FieldErrors<T>>({});
  const [lastState, setLastState] = useState(state);
  const formRef = useRef<HTMLFormElement>(null);

  // A new server response replaces client-side errors.
  if (state !== lastState) {
    setLastState(state);
    setClientErrors({});
  }

  const hasClientErrors = Object.keys(clientErrors).length > 0;
  const serverErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errors: FieldErrors<T> = { ...serverErrors, ...clientErrors };
  const values = state.status === "error" ? state.values : undefined;
  const formError = hasClientErrors
    ? "Please correct the highlighted fields."
    : state.status === "error"
      ? state.message
      : "";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const found = validate(read(new FormData(event.currentTarget)));
    if (Object.keys(found).length > 0) {
      event.preventDefault();
      setClientErrors(found);
      const first = Object.keys(found)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else {
      setClientErrors({});
    }
  }

  return { state, formAction, pending, errors, values, formError, onSubmit, formRef };
}
