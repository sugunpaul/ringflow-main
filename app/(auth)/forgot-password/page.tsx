import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Forgot password",
  description: "Reset the password for your RingFlow account.",
  path: "/forgot-password",
});

export default function Page() {
  return <ForgotPasswordForm />;
}
