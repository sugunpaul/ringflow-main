import { Spinner } from "@/components/ui/form";

export default function Loading() {
  return (
    <div role="status" className="flex min-h-[60vh] items-center justify-center gap-3 text-navy/60">
      <Spinner className="size-5 text-orange" />
      <span className="text-sm font-medium">Loading…</span>
    </div>
  );
}
