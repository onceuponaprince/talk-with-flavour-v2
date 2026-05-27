import { cn } from "@/lib/utils";

/**
 * borai numbered sections + reference mono tracking (Portfolio design)
 */
export function SectionLabel({
  num,
  children,
  className,
  invert = false,
}: {
  num: string;
  children: React.ReactNode;
  className?: string;
  invert?: boolean;
}) {
  const muted = invert ? "text-ink/40" : "text-ink-muted";
  const line = invert ? "bg-ink/20" : "bg-rule";

  return (
    <div className={cn("mb-12 flex items-center gap-4", className)}>
      <span className={cn("font-mono text-[10px] tracking-[0.4em]", muted)}>
        {num}
      </span>
      <div className={cn("h-px w-8", line)} />
      <span className={cn("font-mono text-[10px] tracking-[0.4em] uppercase", muted)}>
        {children}
      </span>
    </div>
  );
}
