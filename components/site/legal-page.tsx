import type { ReactNode } from "react";
import { Eyebrow } from "@/components/site/section";
import { site } from "@/lib/site";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

export function LegalPage({ title, intro, sections }: { title: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <section className="bg-cream-50">
        <div className="mx-auto max-w-7xl px-5 pt-34 pb-14 sm:px-8 sm:pt-38">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="mt-5 text-4xl font-bold sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-navy/60">Last updated: {site.legalLastUpdated}</p>
        </div>
      </section>
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-xs font-semibold tracking-[0.16em] text-navy/50 uppercase">On this page</p>
              <ol className="mt-4 space-y-2.5 border-l border-line">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-navy/65 hover:border-orange hover:text-navy">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <article className="max-w-3xl space-y-10 text-[15px] leading-relaxed text-navy/80 [&_a]:font-medium [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-2 [&_li]:pl-1 [&_p+p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            <div className="text-lg text-navy/75">{intro}</div>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="text-xl font-bold sm:text-2xl">
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-4">{s.body}</div>
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
