import { FaqList, PricingCards } from "@/components/site/cards";
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/site/section";
import { plans } from "@/lib/pricing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Compare the RingFlow Starter, Professional and Enterprise plans and find the right call automation workflow for your business.",
  path: "/pricing",
});

const pricingFaqs = [
  {
    question: "Why isn't a price shown for each plan?",
    answer:
      "Pricing depends on your number of locations, call volume and region. Request a demo and we'll recommend a plan and share pricing for your business.",
  },
  {
    question: "Can I change plans later?",
    answer: "Yes. As your business grows you can move to a plan with more locations and team features.",
  },
  {
    question: "Are messaging or telephony costs included?",
    answer:
      "Some third-party charges depend on your phone and messaging providers. We explain what applies to you before you sign up.",
  },
  {
    question: "Do you offer a demo before I decide?",
    answer: "Yes. Book a free demo and we'll show you how a RingFlow workflow would run for your callers.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple plans that grow with you"
        description="Start with one location and expand to many. Every plan includes the automated greeting, consent capture and the enquiry dashboard."
      />

      <Section tone="mist">
        <PricingCards plans={plans} />
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Pricing questions" title="Good to know" />
          <div className="mt-12">
            <FaqList items={pricingFaqs} />
          </div>
        </div>
      </Section>

      <CtaBanner
        title="Let's find the right plan for you"
        description="Tell us about your locations and call volume, and we'll recommend a plan in your demo."
      />
    </>
  );
}
