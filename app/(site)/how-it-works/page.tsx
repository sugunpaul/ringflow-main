import { ArrowRight } from "lucide-react";
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/site/section";
import { WorkflowDiagram } from "@/components/site/workflow-diagram";
import { ButtonLink } from "@/components/ui/button";
import { workflowSteps } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How It Works",
  description:
    "See how RingFlow moves a caller from an incoming call to an automated greeting, consent, a WhatsApp message and a conversation with your team.",
  path: "/how-it-works",
});

const onboarding = [
  {
    title: "Discovery call",
    description: "We learn about your business, the calls you receive and the outcomes you want from them.",
  },
  {
    title: "Workflow design",
    description: "Together we write your greeting, consent prompt and WhatsApp messages for each kind of enquiry.",
  },
  {
    title: "Setup and testing",
    description: "We connect your workflow and test it end to end before any real customer hears it.",
  },
  {
    title: "Go live and improve",
    description: "Your team manages enquiries in the dashboard, and you refine messages as you learn what works.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="Five steps from a call to a conversation"
        description="RingFlow follows the same clear path for every caller, so customers always get a response and your team always has context."
      >
        <ButtonLink href="/request-demo" size="lg">
          See it in a demo <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
      </PageHero>

      <Section>
        <WorkflowDiagram detailed />
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="Step by step" title="What happens on every call" />
        <ol className="mx-auto mt-14 max-w-4xl space-y-5">
          {workflowSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.id} className="flex gap-6 rounded-3xl bg-white p-7 shadow-sm shadow-navy/5 sm:p-8">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-cream">
                  <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-navy/50 uppercase">
                    Step {i + 1} · {step.label}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-navy/70">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section tone="cream">
        <SectionHeading
          eyebrow="Getting started"
          title="How we set you up"
          description="You don't need technical experience. We guide you through each stage."
        />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {onboarding.map((s, i) => (
            <li key={s.title} className="rounded-3xl bg-white p-7">
              <span className="font-display text-4xl font-extrabold text-orange">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">{s.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBanner title="Ready to see your own workflow?" />
    </>
  );
}
