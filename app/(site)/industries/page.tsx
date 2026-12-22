import { ArrowRight, Check } from "lucide-react";
import { CtaBanner, PageHero, Section } from "@/components/site/section";
import { ButtonLink } from "@/components/ui/button";
import { industries } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries",
  description:
    "RingFlow helps hotels, resorts, vacation rentals, real estate, clinics, travel agencies, schools and professional services turn calls into conversations.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="For every business where enquiries start with a call"
        description="RingFlow adapts to the questions your callers ask, whether they're booking a room, viewing a property or asking about admissions."
      >
        <ButtonLink href="/request-demo" size="lg">
          Discuss your industry <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
      </PageHero>

      <Section>
        <nav aria-label="Industries" className="mb-14">
          <ul className="flex flex-wrap justify-center gap-2">
            {industries.map((i) => (
              <li key={i.slug}>
                <a
                  href={`#${i.slug}`}
                  className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium text-navy/75 transition-colors hover:border-orange hover:text-navy"
                >
                  {i.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-6 md:grid-cols-2">
          {industries.map(({ slug, name, summary, examples, icon: Icon }) => (
            <article
              key={slug}
              id={slug}
              className="scroll-mt-24 rounded-[1.75rem] border border-line bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-navy/5 sm:p-10"
            >
              <div className="flex size-14 items-center justify-center rounded-2xl bg-navy text-cream">
                <Icon aria-hidden className="size-7" strokeWidth={1.75} />
              </div>
              <h2 className="mt-6 text-2xl font-bold">{name}</h2>
              <p className="mt-3 leading-relaxed text-navy/70">{summary}</p>
              <h3 className="mt-7 font-sans text-xs font-semibold tracking-[0.16em] text-navy/50 uppercase">
                Typical enquiries
              </h3>
              <ul className="mt-3 space-y-2.5">
                {examples.map((e) => (
                  <li key={e} className="flex gap-2.5 text-sm text-navy/80">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-orange" strokeWidth={2.5} />
                    {e}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <CtaBanner
        title="Don't see your industry?"
        description="If your customers call before they buy or book, RingFlow can help. Tell us how your enquiries work."
      />
    </>
  );
}
