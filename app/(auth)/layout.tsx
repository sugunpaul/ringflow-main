import Link from "next/link";
import { ArrowLeft, MessageCircle, PhoneIncoming, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { site } from "@/lib/site";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.05fr]">
      <aside className="relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -right-32 size-[30rem] rounded-full bg-orange/15 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 size-[26rem] rounded-full bg-cream/10 blur-3xl" />
        </div>
        <Logo tone="light" showDescriptor className="relative" />
        <div className="relative max-w-md">
          <p className="font-display text-4xl leading-tight font-bold text-white">{site.tagline}</p>
          <p className="mt-5 text-white/65">
            Greet every caller, ask for consent and continue the conversation on WhatsApp, all from one dashboard.
          </p>
          <ul className="mt-10 space-y-4 text-sm text-white/80">
            {[
              { icon: PhoneIncoming, text: "Automated call greeting" },
              { icon: ShieldCheck, text: "Consent recorded with every enquiry" },
              { icon: MessageCircle, text: "WhatsApp follow-up in seconds" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 text-orange">
                  <Icon aria-hidden className="size-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-white/45">© RingFlow. All rights reserved.</p>
      </aside>

      <div className="flex flex-col bg-white">
        <div className="flex items-center justify-between px-5 py-5 sm:px-10">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-navy/65 hover:text-navy"
          >
            <ArrowLeft aria-hidden className="size-4" /> Back to website
          </Link>
        </div>
        <main id="main" className="flex flex-1 items-center justify-center px-5 pb-16 sm:px-10">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}
