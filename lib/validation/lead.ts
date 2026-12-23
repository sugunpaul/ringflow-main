import { industries } from "@/lib/content";

/** Lead statuses, matching the `leads` validator (shared with ringflow-backEnd and the Super Admin's pipeline). */
export const LEAD_STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "demo_scheduled", label: "Demo Scheduled" },
  { value: "proposal_sent", label: "Proposal Sent" },
  { value: "converted", label: "Converted" },
  { value: "lost", label: "Lost" },
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number]["value"];

export const INDUSTRY_OPTIONS = industries.map((i) => i.name);

export const LOCATION_OPTIONS = ["1", "2–5", "6–20", "21–50", "More than 50"] as const;

export const DAILY_CALL_OPTIONS = [
  "Fewer than 20",
  "20–50",
  "51–200",
  "201–500",
  "More than 500",
  "Not sure",
] as const;

export const CONTACT_METHOD_OPTIONS = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone call" },
  { value: "whatsapp", label: "WhatsApp" },
] as const;

export type ContactMethod = (typeof CONTACT_METHOD_OPTIONS)[number]["value"];

export interface DemoRequestInput {
  businessName: string;
  contactPerson: string;
  email: string;
  phone: string;
  industry: string;
  locations: string;
  dailyCalls: string;
  preferredContactMethod: string;
  requirements: string;
}

export interface ContactInput {
  name: string;
  email: string;
  businessName: string;
  phone: string;
  message: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
// Digits with optional +, spaces, dashes, dots and brackets; 7–15 digits.
const PHONE_CHARS_RE = /^\+?[\d\s().-]+$/;

function text(value: FormDataEntryValue | null | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_RE.test(value);
}

export function isValidPhone(value: string): boolean {
  if (!PHONE_CHARS_RE.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function readDemoRequest(form: FormData): DemoRequestInput {
  return {
    businessName: text(form.get("businessName")),
    contactPerson: text(form.get("contactPerson")),
    email: text(form.get("email")),
    phone: text(form.get("phone")),
    industry: text(form.get("industry")),
    locations: text(form.get("locations")),
    dailyCalls: text(form.get("dailyCalls")),
    preferredContactMethod: text(form.get("preferredContactMethod")),
    requirements: text(form.get("requirements")),
  };
}

export function validateDemoRequest(input: DemoRequestInput): FieldErrors<DemoRequestInput> {
  const errors: FieldErrors<DemoRequestInput> = {};

  if (!input.businessName) errors.businessName = "Enter your business name.";
  else if (input.businessName.length > 200) errors.businessName = "Use 200 characters or fewer.";

  if (!input.contactPerson) errors.contactPerson = "Enter the name of the contact person.";
  else if (input.contactPerson.length > 120) errors.contactPerson = "Use 120 characters or fewer.";

  if (!input.email) errors.email = "Enter your email address.";
  else if (!isValidEmail(input.email)) errors.email = "Enter a valid email address, like name@company.com.";

  if (!input.phone) errors.phone = "Enter your phone number.";
  else if (!isValidPhone(input.phone))
    errors.phone = "Enter a valid phone number with country code, like +44 20 7946 0000.";

  if (!INDUSTRY_OPTIONS.includes(input.industry)) errors.industry = "Choose your industry.";

  if (!(LOCATION_OPTIONS as readonly string[]).includes(input.locations))
    errors.locations = "Choose the number of locations.";

  if (!(DAILY_CALL_OPTIONS as readonly string[]).includes(input.dailyCalls))
    errors.dailyCalls = "Choose your estimated daily calls.";

  if (!CONTACT_METHOD_OPTIONS.some((o) => o.value === input.preferredContactMethod))
    errors.preferredContactMethod = "Choose how you would like us to contact you.";

  if (input.requirements.length > 4000) errors.requirements = "Use 4,000 characters or fewer.";

  return errors;
}

export function readContact(form: FormData): ContactInput {
  return {
    name: text(form.get("name")),
    email: text(form.get("email")),
    businessName: text(form.get("businessName")),
    phone: text(form.get("phone")),
    message: text(form.get("message")),
  };
}

export function validateContact(input: ContactInput): FieldErrors<ContactInput> {
  const errors: FieldErrors<ContactInput> = {};

  if (!input.name) errors.name = "Enter your name.";
  else if (input.name.length > 120) errors.name = "Use 120 characters or fewer.";

  if (!input.email) errors.email = "Enter your email address.";
  else if (!isValidEmail(input.email)) errors.email = "Enter a valid email address, like name@company.com.";

  if (input.businessName.length > 200) errors.businessName = "Use 200 characters or fewer.";

  if (input.phone && !isValidPhone(input.phone))
    errors.phone = "Enter a valid phone number with country code, or leave it blank.";

  if (!input.message) errors.message = "Tell us how we can help.";
  else if (input.message.length < 10) errors.message = "Add a little more detail (at least 10 characters).";
  else if (input.message.length > 4000) errors.message = "Use 4,000 characters or fewer.";

  return errors;
}

export function hasErrors(errors: object): boolean {
  return Object.keys(errors).length > 0;
}
