import { Compass, Handshake, Lock, MessageCircleHeart } from "lucide-react";
import { CtaBanner, PageHero, Section, SectionHeading } from "@/components/site/section";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "RingFlow is an independent SaaS product that helps enquiry-driven businesses turn incoming calls into consented WhatsApp conversations.",
  path: "/about",
});

const values = [
  {
    icon: MessageCircleHeart,
    title: "Respect for the customer",
    description: "Customers decide how they want to be contacted. Consent is part of every workflow, not an afterthought.",
  },
  {
    icon: Compass,
    title: "Clarity over complexity",
    description: "Businesses should understand exactly what their callers hear and receive. We keep workflows simple and visible.",
  },
  {
    icon: Handshake,
    title: "Honest partnership",
    description: "We tell you what's possible for your setup before you commit, and we help you get it right.",
  },
  {
    icon: Lock,
    title: "Care with data",
    description: "Enquiry details belong to you and your customers. We handle them carefully and only for the service you use.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About RingFlow"
        title={site.tagline}
        description="RingFlow is an independent product built for businesses whose customers still pick up the phone, and who deserve a fast, thoughtful response every time."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading align="left" eyebrow="Why we exist" title="A phone call is often a customer's first step" />
          <div className="space-y-5 text-lg leading-relaxed text-navy/75">
            <p>
              When a customer calls a hotel, a clinic or an estate agent, they are usually ready to act. But calls arrive at
              busy moments, after hours and while teams are with other customers. Too often, the enquiry ends when the call
              does.
            </p>
            <p>
              RingFlow gives every caller a clear next step. A professional greeting, a simple consent question and a
              WhatsApp message keep the conversation going, while your team gets a single place to follow up.
            </p>
            <p>
              Our goal is straightforward: help businesses respond to every enquiry, in a way customers welcome.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <SectionHeading eyebrow="What we believe" title="The principles behind the product" />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, description }) => (
            <li key={title} className="rounded-3xl bg-white p-7">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-orange text-navy">
                <Icon aria-hidden className="size-6" strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">{description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner title="Let's talk about your enquiries" />
    </>
  );
}
