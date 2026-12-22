import { ArrowRight, Check } from "lucide-react";
import { FeatureGrid } from "@/components/site/cards";
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/site/section";
import { ButtonLink } from "@/components/ui/button";
import { features } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Features",
  description:
    "Automated call greetings, consent capture, call-to-WhatsApp workflows, message templates and a unified enquiry dashboard. Explore RingFlow features.",
  path: "/features",
});

const spotlights = [
  {
    eyebrow: "Greeting",
    title: "A first impression you control",
    description:
      "Every caller hears a clear, professional greeting that introduces your business. Update it whenever your hours, offers or seasons change.",
    points: ["Write or record your own greeting", "Different greetings per location", "Change it without technical help"],
  },
  {
    eyebrow: "Consent",
    title: "Ask first, then message",
    description:
      "RingFlow asks each caller whether they want to continue on WhatsApp before anything is sent, and records their answer with the enquiry.",
    points: ["Consent step in every workflow", "Choice stored with each enquiry", "No message without a yes"],
  },
  {
    eyebrow: "Dashboard",
    title: "Every enquiry, one place",
    description:
      "See who called, what they agreed to and where each conversation stands. Move leads through clear statuses so nothing is forgotten.",
    points: ["New, Contacted, Demo Scheduled, Proposal Sent, Converted, Lost", "Shared access for your team", "Reporting on calls and outcomes"],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Tools that turn every call into a conversation"
        description="RingFlow combines an automated greeting, consent capture, WhatsApp follow-up and enquiry management in one workflow."
      >
        <ButtonLink href="/request-demo" size="lg">
          Book a Free Demo <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
        <ButtonLink href="/pricing" variant="secondary" size="lg">
          View pricing
        </ButtonLink>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Overview" title="Everything in one workflow" />
        <div className="mt-14">
          <FeatureGrid items={features} />
        </div>
      </Section>

      <Section tone="mist">
        <div className="space-y-8">
          {spotlights.map((s, i) => (
            <article
              key={s.title}
              className="grid gap-10 rounded-[2rem] bg-white p-8 shadow-sm shadow-navy/5 sm:p-12 lg:grid-cols-2 lg:items-center"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                <SectionHeading align="left" eyebrow={s.eyebrow} title={s.title} description={s.description} />
              </div>
              <ul className="space-y-4 rounded-3xl bg-cream-50 p-8">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-navy/80">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-orange text-navy">
                      <Check aria-hidden className="size-3.5" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
