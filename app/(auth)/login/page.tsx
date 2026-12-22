import { LoginForm } from "@/components/auth/login-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Log in",
  description: "Log in to your RingFlow account.",
  path: "/login",
});

export default function Page() {
  return <LoginForm />;
}
