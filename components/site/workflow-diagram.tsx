import { workflowSteps } from "@/lib/content";
import { cn } from "@/lib/utils";

function Connector({ vertical = false }: { vertical?: boolean }) {
  return vertical ? (
    <svg aria-hidden viewBox="0 0 8 40" className="mx-auto h-10 w-2 text-orange">
      <line x1="4" y1="0" x2="4" y2="40" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="animate-flow" />
    </svg>
  ) : (
    <svg aria-hidden viewBox="0 0 64 8" preserveAspectRatio="none" className="mt-9 h-2 w-full text-orange">
      <line x1="0" y1="4" x2="64" y2="4" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="animate-flow" />
    </svg>
  );
}

/**
 * INCOMING CALL → AUTOMATED GREETING → CUSTOMER CONSENT → WHATSAPP MESSAGE → CUSTOMER CONVERSATION.
 * Horizontal on large screens, vertical on small ones.
 */
export function WorkflowDiagram({ tone = "light", detailed = false }: { tone?: "light" | "dark"; detailed?: boolean }) {
  const dark = tone === "dark";
  return (
    <div role="group" aria-label="The RingFlow workflow">
      {/* Large screens */}
      <ol className="hidden grid-cols-[1fr_3rem_1fr_3rem_1fr_3rem_1fr_3rem_1fr] items-start lg:grid">
        {workflowSteps.map((step, i) => (
          <li key={step.id} className="contents">
            <StepNode index={i} dark={dark} detailed={detailed} />
            {i < workflowSteps.length - 1 ? <Connector /> : null}
          </li>
        ))}
      </ol>

      {/* Small and medium screens */}
      <ol className="mx-auto max-w-md lg:hidden">
        {workflowSteps.map((step, i) => (
          <li key={step.id}>
            <StepNode index={i} dark={dark} detailed={detailed} horizontal />
            {i < workflowSteps.length - 1 ? <Connector vertical /> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function StepNode({
  index,
  dark,
  detailed,
  horizontal = false,
}: {
  index: number;
  dark: boolean;
  detailed: boolean;
  horizontal?: boolean;
}) {
  const step = workflowSteps[index]!;
  const Icon = step.icon;
  const last = index === workflowSteps.length - 1;
  return (
    <div
      className={cn("animate-fade-up", horizontal ? "flex items-start gap-4" : "flex flex-col items-center text-center")}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="relative shrink-0">
        {index === 0 ? (
          <span aria-hidden className="absolute inset-0 animate-ring rounded-2xl bg-orange/40" />
        ) : null}
        <div
          className={cn(
            "relative flex size-[4.5rem] items-center justify-center rounded-2xl shadow-lg",
            last ? "bg-orange text-navy shadow-orange/25" : dark ? "bg-white/10 text-cream ring-1 ring-white/15" : "bg-navy text-cream shadow-navy/15",
          )}
        >
          <Icon aria-hidden className="size-7" strokeWidth={1.75} />
        </div>
      </div>
      <div className={horizontal ? "pt-1.5" : "mt-5"}>
        <p className={cn("text-[11px] font-semibold tracking-[0.16em] uppercase", dark ? "text-orange" : "text-navy/50")}>
          Step {index + 1}
        </p>
        <p className={cn("mt-1 font-display text-base font-bold", dark ? "text-white" : "text-navy")}>{step.label}</p>
        {detailed ? (
          <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-white/65" : "text-navy/65")}>{step.description}</p>
        ) : null}
      </div>
    </div>
  );
}
