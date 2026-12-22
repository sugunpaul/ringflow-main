import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BenefitList, FaqList, FeatureGrid, IndustryGrid, PricingCards } from "@/components/site/cards";
import { HeroVisual } from "@/components/site/hero-visual";
import { CtaBanner, Eyebrow, Section, SectionHeading } from "@/components/site/section";
import { WorkflowDiagram } from "@/components/site/workflow-diagram";
import { ButtonLink } from "@/components/ui/button";
import { benefits, faqs, features, industries } from "@/lib/content";
import { plans } from "@/lib/pricing";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: "Never Miss a Business Enquiry Again",
    description: site.description,
    path: "/",
  }),
  title: { absolute: `RingFlow: Call Automation Workflows | ${site.tagline}` },
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream-50">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-48 right-0 size-[40rem] rounded-full bg-cream/70 blur-3xl" />
          <div className="absolute bottom-0 -left-40 size-[30rem] rounded-full bg-orange/10 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pt-32 pb-24 sm:px-8 sm:pt-38 lg:grid-cols-[1.1fr_1fr] lg:pt-42 lg:pb-32">
          <div className="animate-fade-up">
            <Eyebrow>{site.descriptor}</Eyebrow>
            <h1 className="mt-5 text-[2.6rem] leading-[1.05] font-extrabold text-balance sm:text-6xl lg:text-[4.25rem]">
              Never Miss a Business <span className="relative whitespace-nowrap text-navy">
                Enquiry
                <svg aria-hidden viewBox="0 0 220 16" className="absolute -bottom-2 left-0 h-3 w-full text-orange" preserveAspectRatio="none">
                  <path d="M2 12 C 60 2, 160 2, 218 10" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>{" "}
              Again.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-pretty text-navy/70">
              Turn incoming customer calls into WhatsApp conversations with RingFlow. Automate your call greeting, capture
              customer consent, and manage every enquiry from one powerful business dashboard.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/register" size="lg">
                Get Started <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/request-demo" variant="secondary" size="lg">
                Book a Free Demo
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-navy/70">
              {["Your greeting, your words", "Consent before every message", "One dashboard for every enquiry"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 aria-hidden className="size-4 text-orange" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Workflow */}
      <Section tone="navy" className="relative overflow-hidden">
        <SectionHeading
          tone="light"
          eyebrow="The RingFlow workflow"
          title="From a ringing phone to a real conversation"
          description="Every call follows the same clear path, so callers always get a response and your team always knows what happens next."
        />
        <div className="mt-16">
          <WorkflowDiagram tone="dark" />
        </div>
      </Section>

      {/* Features */}
      <Section id="features">
        <SectionHeading
          eyebrow="Key features"
          title="Everything you need to follow up on every call"
          description="RingFlow brings your greeting, consent, messages and enquiries together in one place."
        />
        <div className="mt-14">
          <FeatureGrid items={features} />
        </div>
        <div className="mt-10 text-center">
          <Link href="/features" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:underline">
            Explore all features <ArrowRight aria-hidden className="size-4 text-orange" />
          </Link>
        </div>
      </Section>

      {/* How it works */}
      <Section tone="cream" id="how-it-works">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="How RingFlow works"
              title="Set up once. Every caller gets a response."
              description="We help you configure your workflow, then RingFlow handles each call the same way, every time."
            />
            <ButtonLink href="/how-it-works" variant="navy" size="lg" className="mt-9">
              See the full process <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          </div>
          <ol className="space-y-4">
            {[
              { t: "Tell us about your business", d: "Share your numbers, locations and the enquiries you receive most often." },
              { t: "Shape your greeting and messages", d: "Write the greeting callers hear and the WhatsApp message they receive." },
              { t: "Go live with consent built in", d: "Callers choose whether to continue on WhatsApp, and every choice is recorded." },
              { t: "Manage enquiries from your dashboard", d: "Your team follows up, updates each lead's status and keeps nothing waiting." },
            ].map((s, i) => (
              <li key={s.t} className="flex gap-5 rounded-3xl bg-white p-6 shadow-sm shadow-navy/5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-orange font-display font-bold text-navy">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-bold">{s.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-navy/65">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Industries */}
      <Section id="industries">
        <SectionHeading
          eyebrow="Industries served"
          title="Built for businesses where a call starts the sale"
          description="From hotels to hospitals, RingFlow helps enquiry-driven teams answer faster and follow up better."
        />
        <div className="mt-14">
          <IndustryGrid items={industries} linkToDetail />
        </div>
      </Section>

      {/* Benefits */}
      <Section tone="navy">
        <div className="grid gap-14 lg:grid-cols-[1fr_2fr]">
          <SectionHeading
            tone="light"
            align="left"
            eyebrow="Benefits"
            title="What changes when every call gets a follow-up"
          />
          <BenefitList items={benefits} />
        </div>
      </Section>

      {/* Pricing */}
      <Section tone="mist" id="pricing">
        <SectionHeading
          eyebrow="Pricing overview"
          title="A plan for every stage of growth"
          description="Choose the plan that fits your locations and call volume. We'll confirm pricing for your business during your demo."
        />
        <div className="mt-16">
          <PricingCards plans={plans} />
        </div>
        <div className="mt-12 text-center">
          <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:underline">
            Compare plans in detail <ArrowRight aria-hidden className="size-4 text-orange" />
          </Link>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title="Frequently asked questions"
              description="Can't find what you're looking for? Our team is happy to help."
            />
            <ButtonLink href="/contact" variant="secondary" className="mt-8">
              Contact us
            </ButtonLink>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
