import { CalendarCheck, MessageSquareText, Presentation } from "lucide-react";
import { DemoRequestForm } from "@/components/forms/demo-request-form";
import { Eyebrow } from "@/components/site/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a Demo",
  description:
    "Book a free RingFlow demo. Tell us about your business and we'll show you how call automation and WhatsApp follow-up would work for your callers.",
  path: "/request-demo",
});

const expectations = [
  { icon: MessageSquareText, title: "We review your details", text: "We look at your industry, locations and call volume before we speak." },
  { icon: CalendarCheck, title: "We arrange a time", text: "We contact you by your preferred method to schedule the demo." },
  { icon: Presentation, title: "We show your workflow", text: "You see how RingFlow would greet, ask and follow up with your callers." },
];

export default function RequestDemoPage() {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-32 size-[36rem] rounded-full bg-cream/60 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-34 pb-16 sm:px-8 sm:pt-42 sm:pb-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="animate-fade-up lg:pt-6">
          <Eyebrow>Request a demo</Eyebrow>
          <h1 className="mt-5 text-4xl font-bold text-balance sm:text-5xl">Book a free RingFlow demo</h1>
          <p className="mt-6 text-lg leading-relaxed text-navy/70">
            Tell us a little about your business. We&apos;ll show you how RingFlow would handle your calls, from the
            first greeting to the WhatsApp conversation.
          </p>
          <h2 className="mt-12 font-sans text-xs font-semibold tracking-[0.16em] text-navy/50 uppercase">What happens next</h2>
          <ol className="mt-5 space-y-5">
            {expectations.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy text-cream">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-navy">{title}</p>
                  <p className="mt-0.5 text-sm text-navy/65">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <DemoRequestForm />
      </div>
    </section>
  );
}
