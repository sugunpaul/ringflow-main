import { Suspense } from "react";
import { redirect } from "next/navigation";
import { CalendarCheck, LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";
import { AuthHeading } from "@/components/auth/auth-shared";
import { Button, ButtonLink } from "@/components/ui/button";
import { Spinner } from "@/components/ui/form";
import { getCurrentUser } from "@/lib/auth/session";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Your account",
  description: "Your RingFlow account.",
  path: "/account",
  noIndex: true,
});

export default function Page() {
  return (
    <Suspense
      fallback={
        <div role="status" className="flex items-center justify-center gap-3 py-16 text-navy/65">
          <Spinner className="size-5" /> Loading your account…
        </div>
      }
    >
      <AccountDetails />
    </Suspense>
  );
}

async function AccountDetails() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const firstName = user.fullName.split(" ")[0];
  return (
    <>
      <AuthHeading
        title={firstName ? `Welcome, ${firstName}` : "Welcome to RingFlow"}
        description="Your account is ready. The next step is setting up your call workflow with our team."
      />
      <dl className="divide-y divide-line rounded-2xl border border-line text-sm">
        {[
          { label: "Name", value: user.fullName },
          { label: "Business", value: user.businessName },
          { label: "Email", value: user.email },
        ].map((row) => (
          <div key={row.label} className="flex justify-between gap-4 px-5 py-4">
            <dt className="text-navy/60">{row.label}</dt>
            <dd className="truncate font-medium text-navy">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 rounded-2xl bg-cream-50 p-6">
        <p className="font-semibold text-navy">Set up your workflow</p>
        <p className="mt-1 text-sm text-navy/65">
          Book a session and we&apos;ll configure your greeting, consent step and WhatsApp messages with you.
        </p>
        <ButtonLink href="/request-demo" className="mt-5">
          <CalendarCheck aria-hidden className="size-4" /> Book a setup session
        </ButtonLink>
      </div>
      <form action={logout} className="mt-6">
        <Button type="submit" variant="ghost" className="w-full">
          <LogOut aria-hidden className="size-4" /> Log out
        </Button>
      </form>
    </>
  );
}
