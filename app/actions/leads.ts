"use server";

import { DatabaseNotConfiguredError, getDb } from "@/lib/db/mongodb";
import { leads, type LeadDoc } from "@/lib/db/schema";
import { GENERIC_ERROR_MESSAGE, NOT_CONFIGURED_MESSAGE, type FormState } from "@/lib/form-state";
import {
  hasErrors,
  readContact,
  readDemoRequest,
  validateContact,
  validateDemoRequest,
  type ContactInput,
  type ContactMethod,
  type DemoRequestInput,
} from "@/lib/validation/lead";

/** Bots tend to fill every field; people never see this one. */
function isSpam(form: FormData): boolean {
  const trap = form.get("company_website");
  return typeof trap === "string" && trap.trim() !== "";
}

type NewLead = Omit<LeadDoc, "_id" | "status" | "notes" | "statusHistory" | "createdAt" | "updatedAt">;

async function saveLead(lead: NewLead): Promise<"ok" | "not_configured" | "failed"> {
  try {
    const db = await getDb();
    const now = new Date();
    await leads(db).insertOne({
      ...lead,
      status: "new",
      notes: null,
      statusHistory: [{ status: "new", at: now }],
      createdAt: now,
      updatedAt: now,
    });
    return "ok";
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) return "not_configured";
    console.error("[leads] insert failed", error instanceof Error ? error.message : error);
    return "failed";
  }
}

export async function submitDemoRequest(
  _prev: FormState<DemoRequestInput>,
  form: FormData,
): Promise<FormState<DemoRequestInput>> {
  if (isSpam(form)) return { status: "success" };

  const values = readDemoRequest(form);
  const fieldErrors = validateDemoRequest(values);
  if (hasErrors(fieldErrors)) {
    return { status: "error", message: "Please correct the highlighted fields.", fieldErrors, values };
  }

  const result = await saveLead({
    source: "demo_request",
    businessName: values.businessName,
    contactPerson: values.contactPerson,
    email: values.email.toLowerCase(),
    phone: values.phone,
    industry: values.industry,
    locations: values.locations,
    dailyCalls: values.dailyCalls,
    preferredContactMethod: values.preferredContactMethod as ContactMethod,
    requirements: values.requirements || null,
  });

  if (result === "not_configured") return { status: "error", message: NOT_CONFIGURED_MESSAGE, values };
  if (result === "failed") return { status: "error", message: GENERIC_ERROR_MESSAGE, values };
  return { status: "success" };
}

export async function submitContact(
  _prev: FormState<ContactInput>,
  form: FormData,
): Promise<FormState<ContactInput>> {
  if (isSpam(form)) return { status: "success" };

  const values = readContact(form);
  const fieldErrors = validateContact(values);
  if (hasErrors(fieldErrors)) {
    return { status: "error", message: "Please correct the highlighted fields.", fieldErrors, values };
  }

  const result = await saveLead({
    source: "contact",
    businessName: values.businessName || null,
    contactPerson: values.name,
    email: values.email.toLowerCase(),
    phone: values.phone || null,
    industry: null,
    locations: null,
    dailyCalls: null,
    preferredContactMethod: null,
    requirements: values.message,
  });

  if (result === "not_configured") return { status: "error", message: NOT_CONFIGURED_MESSAGE, values };
  if (result === "failed") return { status: "error", message: GENERIC_ERROR_MESSAGE, values };
  return { status: "success" };
}
