import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { footerNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo tone="light" showDescriptor />
            <p className="mt-6 font-display text-lg font-semibold text-cream">{site.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Turn incoming calls into consented WhatsApp conversations, and manage every enquiry from one dashboard.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-cream/80 uppercase">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-sm text-white/65 transition-colors hover:text-orange">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© RingFlow. All rights reserved.</p>
          <p>WhatsApp is a trademark of its respective owner. RingFlow is an independent product.</p>
        </div>
      </div>
    </footer>
  );
}
