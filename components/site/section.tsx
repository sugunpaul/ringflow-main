import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Tone = "white" | "mist" | "cream" | "navy";

const tones: Record<Tone, string> = {
  white: "bg-white",
  mist: "bg-mist",
  cream: "bg-cream-50",
  navy: "bg-navy text-white",
};

export function Section({
  id,
  tone = "white",
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-20 sm:py-28", tones[tone], className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase",
        tone === "dark" ? "text-navy/60" : "text-cream",
      )}
    >
      <span aria-hidden className="h-px w-6 bg-orange" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <Heading
        className={cn(
          "mt-4 text-3xl font-bold text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
          tone === "light" && "text-white",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className={cn("mt-5 text-lg leading-relaxed text-pretty", tone === "dark" ? "text-navy/70" : "text-white/70")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

/** Hero band at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-32 size-[36rem] rounded-full bg-cream/60 blur-3xl" />
        <div className="absolute -bottom-48 -left-24 size-[28rem] rounded-full bg-orange/10 blur-3xl" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.35]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-dots" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#1B274A" fillOpacity="0.12" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-dots)" />
        </svg>
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pt-34 pb-20 sm:px-8 sm:pt-42 sm:pb-24">
        <div className="max-w-3xl animate-fade-up">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-bold text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-navy/70">{description}</p>
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

/** Closing call to action used at the bottom of most pages. */
export function CtaBanner({
  title = "Make every call the start of a conversation.",
  description = "See how a RingFlow workflow would run for your callers. We'll walk you through it and answer your questions.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center sm:px-12 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-orange/15 blur-3xl" />
            <svg viewBox="0 0 800 300" className="absolute inset-x-0 bottom-0 w-full opacity-30" preserveAspectRatio="none">
              <path d="M0 220 C 200 160, 300 280, 400 220 S 600 160, 800 220" stroke="#E7D7BA" strokeWidth="1.5" fill="none" />
              <path d="M0 250 C 200 190, 300 310, 400 250 S 600 190, 800 250" stroke="#F38C2B" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-cream uppercase">Every Call. A Smarter Connection.</p>
            <h2 className="mt-4 text-3xl font-bold text-balance text-white sm:text-4xl">{title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">{description}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/register" size="lg">
                Get Started <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/request-demo" variant="light" size="lg">
                Book a Free Demo
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
