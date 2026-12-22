import type { FieldErrors } from "@/lib/validation/lead";

/** State returned by form Server Actions and read with useActionState. */
export type FormState<T> =
  | { status: "idle" }
  | { status: "success"; message?: string }
  | { status: "error"; message: string; fieldErrors?: FieldErrors<T>; values?: Partial<T> };

export const NOT_CONFIGURED_MESSAGE =
  "This feature isn't available yet because the website isn't connected to its database. Please try again later.";

export const GENERIC_ERROR_MESSAGE = "Something went wrong on our side. Please try again in a moment.";
