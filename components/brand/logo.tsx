import Link from "next/link";
import { cn } from "@/lib/utils";

/** The RingFlow mark: a call wave flowing into a conversation bubble. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn("size-9", className)}>
      <rect width="40" height="40" rx="11" fill="#1B274A" />
      <path
        d="M11 25.5c0-6.4 5.1-11.5 11.5-11.5S34 19.1 34 25.5c0 .9-.1 1.7-.3 2.5"
        fill="none"
        stroke="#E7D7BA"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M16 25.5a6.5 6.5 0 0 1 13 0"
        fill="none"
        stroke="#F38C2B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="22.5" cy="25.5" r="2.4" fill="#F38C2B" />
      <path d="M6 31.5h7.5" stroke="#E7D7BA" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  showDescriptor = false,
  className,
}: {
  tone?: "dark" | "light";
  showDescriptor?: boolean;
  className?: string;
}) {
  return (
    <Link href="/" aria-label="RingFlow home" className={cn("group inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-xl font-bold tracking-tight", tone === "dark" ? "text-navy" : "text-white")}>
          Ring<span className="text-orange">Flow</span>
        </span>
        {showDescriptor ? (
          <span
            className={cn(
              "mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase",
              tone === "dark" ? "text-navy/55" : "text-cream/70",
            )}
          >
            Call Automation Workflows
          </span>
        ) : null}
      </span>
    </Link>
  );
}
