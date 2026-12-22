import Link from "next/link";
import { ArrowRight, CalendarCheck, HelpCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { Eyebrow } from "@/components/site/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with the RingFlow team about call automation, WhatsApp follow-up and enquiry management.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-48 -left-24 size-[30rem] rounded-full bg-orange/10 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-34 pb-16 sm:px-8 sm:pt-42 sm:pb-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="animate-fade-up lg:pt-6">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-5 text-4xl font-bold text-balance sm:text-5xl">Let&apos;s talk</h1>
          <p className="mt-6 text-lg leading-relaxed text-navy/70">
            Have a question about RingFlow, pricing or your setup? Send us a message and our team will get back to you.
          </p>
          <div className="mt-12 space-y-4">
            <Link
              href="/request-demo"
              className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm shadow-navy/5 transition hover:shadow-md"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange text-navy">
                <CalendarCheck aria-hidden className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-navy">Want to see RingFlow in action?</span>
                <span className="block text-sm text-navy/65">Request a free demo instead.</span>
              </span>
              <ArrowRight aria-hidden className="size-5 text-navy/40 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#faq"
              className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm shadow-navy/5 transition hover:shadow-md"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy text-cream">
                <HelpCircle aria-hidden className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-navy">Common questions</span>
                <span className="block text-sm text-navy/65">Read the answers in our FAQ.</span>
              </span>
              <ArrowRight aria-hidden className="size-5 text-navy/40 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
