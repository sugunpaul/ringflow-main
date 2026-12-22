import { isValidEmail, type FieldErrors } from "@/lib/validation/lead";

/** Password rules for registration and reset. Returns an error message, or undefined if valid. */
export function validatePassword(password: string): string | undefined {
  if (!password) return "Create a password.";
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return "Include at least one letter and one number.";
  if (password.length > 128) return "Use 128 characters or fewer.";
  return undefined;
}

const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");
const raw = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

function checkEmail(email: string): string | undefined {
  if (!email) return "Enter your email address.";
  if (!isValidEmail(email)) return "Enter a valid email address.";
  return undefined;
}

// --- Login -----------------------------------------------------------------

export interface LoginInput {
  email: string;
  password: string;
}

export function readLogin(form: FormData): LoginInput {
  return { email: text(form.get("email")), password: raw(form.get("password")) };
}

export function validateLogin(input: LoginInput): FieldErrors<LoginInput> {
  const errors: FieldErrors<LoginInput> = {};
  const email = checkEmail(input.email);
  if (email) errors.email = email;
  if (!input.password) errors.password = "Enter your password.";
  return errors;
}

// --- Register --------------------------------------------------------------

export interface RegisterInput {
  fullName: string;
  businessName: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: string;
}

export function readRegister(form: FormData): RegisterInput {
  return {
    fullName: text(form.get("fullName")),
    businessName: text(form.get("businessName")),
    email: text(form.get("email")),
    password: raw(form.get("password")),
    confirmPassword: raw(form.get("confirmPassword")),
    terms: form.get("terms") === "on" ? "on" : "",
  };
}

export function validateRegister(input: RegisterInput): FieldErrors<RegisterInput> {
  const errors: FieldErrors<RegisterInput> = {};
  if (!input.fullName) errors.fullName = "Enter your full name.";
  else if (input.fullName.length > 120) errors.fullName = "Use 120 characters or fewer.";
  if (!input.businessName) errors.businessName = "Enter your business name.";
  else if (input.businessName.length > 200) errors.businessName = "Use 200 characters or fewer.";
  const email = checkEmail(input.email);
  if (email) errors.email = email;
  const pw = validatePassword(input.password);
  if (pw) errors.password = pw;
  else if (input.confirmPassword !== input.password) errors.confirmPassword = "Passwords don't match.";
  if (input.terms !== "on") errors.terms = "Please accept the Terms and Privacy Policy to continue.";
  return errors;
}

// --- Forgot / reset password ------------------------------------------------

export interface ForgotPasswordInput {
  email: string;
}

export function readForgotPassword(form: FormData): ForgotPasswordInput {
  return { email: text(form.get("email")) };
}

export function validateForgotPassword(input: ForgotPasswordInput): FieldErrors<ForgotPasswordInput> {
  const email = checkEmail(input.email);
  return email ? { email } : {};
}

export interface ResetPasswordInput {
  token: string;
  password: string;
  confirmPassword: string;
}

export function readResetPassword(form: FormData): ResetPasswordInput {
  return {
    token: text(form.get("token")),
    password: raw(form.get("password")),
    confirmPassword: raw(form.get("confirmPassword")),
  };
}

export function validateResetPassword(input: ResetPasswordInput): FieldErrors<ResetPasswordInput> {
  const errors: FieldErrors<ResetPasswordInput> = {};
  const pw = validatePassword(input.password);
  if (pw) errors.password = pw;
  else if (input.confirmPassword !== input.password) errors.confirmPassword = "Passwords don't match.";
  return errors;
}
