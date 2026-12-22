import { Suspense } from "react";
import { AuthHeading } from "@/components/auth/auth-shared";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { ButtonLink } from "@/components/ui/button";
import { Spinner } from "@/components/ui/form";
import { isResetTokenUsable } from "@/lib/auth/reset";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Choose a new password",
  description: "Set a new password for your RingFlow account.",
  path: "/reset-password",
  noIndex: true,
});

export default function Page({ searchParams }: PageProps<"/reset-password">) {
  return (
    <Suspense
      fallback={
        <div role="status" className="flex items-center justify-center gap-3 py-16 text-navy/65">
          <Spinner className="size-5" /> Checking your reset link…
        </div>
      }
    >
      <ResetPasswordGate searchParams={searchParams} />
    </Suspense>
  );
}

async function ResetPasswordGate({ searchParams }: { searchParams: PageProps<"/reset-password">["searchParams"] }) {
  const { token } = await searchParams;
  const value = typeof token === "string" ? token : "";

  let usable = false;
  try {
    usable = await isResetTokenUsable(value);
  } catch (error) {
    console.error("[auth] reset token check failed", error instanceof Error ? error.message : error);
  }

  if (!usable) {
    return (
      <>
        <AuthHeading
          title="This link has expired"
          description="Password reset links can be used once and expire after 1 hour. Request a new one to continue."
        />
        <ButtonLink href="/forgot-password" size="lg" className="w-full">
          Request a new link
        </ButtonLink>
      </>
    );
  }

  return <ResetPasswordForm token={value} />;
}
