import { RegisterForm } from "@/components/auth/register-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Create an account",
  description: "Create a RingFlow account and start turning calls into WhatsApp conversations.",
  path: "/register",
});

export default function Page() {
  return <RegisterForm />;
}
