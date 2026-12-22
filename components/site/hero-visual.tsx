import { Check, MessageCircle, PhoneIncoming, ShieldCheck } from "lucide-react";

/**
 * Decorative product illustration for the homepage hero: an incoming call,
 * the consent prompt, the WhatsApp follow-up and the enquiry in the dashboard.
 * Sample content only; it does not show real customers or metrics.
 */
export function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[34rem] select-none">
      <div className="absolute inset-6 rounded-[3rem] bg-gradient-to-br from-cream via-cream-100 to-orange/20 blur-2xl" />

      {/* Phone */}
      <div className="relative mx-auto w-[17rem] animate-float rounded-[2.75rem] bg-navy p-2.5 shadow-2xl shadow-navy/30 sm:w-[18.5rem]">
        <div className="overflow-hidden rounded-[2.25rem] bg-cream-50">
          <div className="flex items-center justify-between bg-navy px-5 pt-4 pb-5 text-white">
            <div>
              <p className="text-[10px] tracking-[0.16em] text-cream/70 uppercase">RingFlow workflow</p>
              <p className="mt-0.5 font-display text-sm font-bold">Seaside Suites</p>
            </div>
            <div className="relative">
              <span className="absolute inset-0 animate-ring rounded-full bg-orange/60" />
              <div className="relative flex size-9 items-center justify-center rounded-full bg-orange text-navy">
                <PhoneIncoming className="size-4" />
              </div>
            </div>
          </div>

          <div className="space-y-3 px-4 py-5">
            <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-[12px] leading-snug text-navy shadow-sm">
              Thanks for calling Seaside Suites. Would you like us to continue on WhatsApp?
            </div>
            <div className="ml-auto flex w-fit items-center gap-1.5 rounded-2xl rounded-tr-md bg-navy px-3.5 py-2 text-[12px] font-medium text-white">
              <ShieldCheck className="size-3.5 text-orange" /> Yes, please
            </div>
            <div className="max-w-[90%] rounded-2xl rounded-tl-md border border-[#cfe9d6] bg-[#e9f7ee] px-3.5 py-2.5 text-[12px] leading-snug text-navy shadow-sm">
              <p className="mb-1 flex items-center gap-1 text-[10px] font-semibold text-[#1d7a46]">
                <MessageCircle className="size-3" /> WhatsApp
              </p>
              Hello! Here are our room options and rates. Reply here with your dates and our team will help you book.
            </div>
            <div className="flex items-center gap-1 pl-1 text-[10px] text-navy/50">
              <Check className="size-3 text-[#1d7a46]" /> Delivered
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard card */}
      <div className="absolute -bottom-6 -left-2 w-56 animate-fade-up rounded-2xl border border-line bg-white p-4 shadow-xl shadow-navy/10 [animation-delay:400ms] sm:-left-8">
        <p className="text-[10px] font-semibold tracking-[0.14em] text-navy/50 uppercase">New enquiry</p>
        <p className="mt-1.5 font-display text-sm font-bold text-navy">Room availability</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">Consent given</span>
          <span className="rounded-full bg-cream-100 px-2 py-0.5 text-[10px] font-semibold text-navy">WhatsApp sent</span>
        </div>
      </div>

      {/* Greeting chip */}
      <div className="absolute top-16 -right-2 w-44 animate-fade-up rounded-2xl bg-white p-3.5 shadow-xl shadow-navy/10 [animation-delay:250ms] sm:-right-6">
        <p className="text-[10px] font-semibold tracking-[0.14em] text-navy/50 uppercase">Greeting</p>
        <div className="mt-2 flex h-6 items-end gap-[3px]">
          {[40, 70, 55, 90, 60, 80, 45, 65, 85, 50, 70, 40].map((h, i) => (
            <span key={i} className="w-1.5 rounded-full bg-orange" style={{ height: `${h}%`, opacity: 0.45 + (i % 3) * 0.2 }} />
          ))}
        </div>
      </div>
    </div>
  );
}
