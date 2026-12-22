import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import type { Benefit, Faq, Feature, Industry } from "@/lib/content";
import { formatPlanPrice, type Plan } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export function FeatureGrid({ items, columns = 4 }: { items: Feature[]; columns?: 3 | 4 }) {
  return (
    <ul className={cn("grid gap-5 sm:grid-cols-2", columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
      {items.map(({ title, description, icon: Icon }) => (
        <li
          key={title}
          className="group rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-cream hover:shadow-xl hover:shadow-navy/5"
        >
          <div className="flex size-12 items-center justify-center rounded-2xl bg-cream-100 text-navy transition-colors group-hover:bg-orange">
            <Icon aria-hidden className="size-6" strokeWidth={1.75} />
          </div>
          <h3 className="mt-6 text-lg font-bold">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-navy/65">{description}</p>
        </li>
      ))}
    </ul>
  );
}

export function BenefitList({ items }: { items: Benefit[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ title, description, icon: Icon }) => (
        <li key={title} className="flex gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-orange">
            <Icon aria-hidden className="size-5" strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/65">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function IndustryGrid({ items, linkToDetail = false }: { items: Industry[]; linkToDetail?: boolean }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ slug, name, summary, icon: Icon }) => {
        const body = (
          <>
            <div className="flex items-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-navy text-cream">
                <Icon aria-hidden className="size-6" strokeWidth={1.75} />
              </div>
              <h3 className="text-lg font-bold">{name}</h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-navy/65">{summary}</p>
            {linkToDetail ? (
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                See how it helps
                <ArrowRight aria-hidden className="size-4 text-orange transition-transform group-hover:translate-x-1" />
              </span>
            ) : null}
          </>
        );
        const classes =
          "group block h-full rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-cream hover:shadow-xl hover:shadow-navy/5";
        return (
          <li key={slug}>
            {linkToDetail ? (
              <Link href={`/industries#${slug}`} className={classes}>
                {body}
              </Link>
            ) : (
              <div className={classes}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function PricingCards({ plans }: { plans: Plan[] }) {
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {plans.map((plan) => {
        const price = formatPlanPrice(plan);
        const featured = Boolean(plan.highlighted);
        return (
          <li
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-[1.75rem] p-8",
              featured ? "bg-navy text-white shadow-2xl shadow-navy/25 lg:-my-4 lg:py-12" : "border border-line bg-white",
            )}
          >
            {featured ? (
              <span className="absolute -top-3 left-8 rounded-full bg-orange px-3 py-1 text-xs font-bold text-navy">
                Recommended for teams
              </span>
            ) : null}
            <h3 className={cn("text-xl font-bold", featured && "text-white")}>{plan.name}</h3>
            <p className={cn("mt-2 text-sm leading-relaxed", featured ? "text-white/70" : "text-navy/65")}>{plan.audience}</p>
            <p className="mt-7 flex items-baseline gap-2">
              <span className={cn("font-display text-3xl font-bold", featured ? "text-cream" : "text-navy")}>
                {price.primary}
              </span>
              {price.secondary ? (
                <span className={cn("text-sm", featured ? "text-white/60" : "text-navy/55")}>{price.secondary}</span>
              ) : null}
            </p>
            <ul className="mt-7 flex-1 space-y-3.5 text-sm">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-orange" strokeWidth={2.5} />
                  <span className={featured ? "text-white/85" : "text-navy/80"}>{f}</span>
                </li>
              ))}
            </ul>
            <ButtonLink
              href={plan.cta.href}
              variant={featured ? "primary" : "navy"}
              size="lg"
              className="mt-9 w-full"
            >
              {plan.cta.label}
            </ButtonLink>
          </li>
        );
      })}
    </ul>
  );
}

/** Accessible accordion using native details/summary: no JavaScript needed. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {items.map((faq) => (
        <details key={faq.question} className="group px-6 sm:px-8 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-display text-base font-semibold text-navy sm:text-lg">
            {faq.question}
            <span
              aria-hidden
              className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-cream-100 transition-colors group-open:bg-orange"
            >
              <span className="absolute h-0.5 w-3 rounded bg-navy" />
              <span className="absolute h-3 w-0.5 rounded bg-navy transition-transform group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className="-mt-1 pb-6 pr-12 text-sm leading-relaxed text-navy/70 sm:text-base">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
