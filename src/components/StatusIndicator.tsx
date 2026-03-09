import { cn } from "@/lib/utils";

type StatusType = "live" | "dead" | "unknown";

const statusConfig: Record<StatusType, { label: string; dotClass: string; textClass: string }> = {
  live: { label: "Live", dotClass: "bg-success", textClass: "text-success" },
  dead: { label: "Dead", dotClass: "bg-destructive", textClass: "text-destructive" },
  unknown: { label: "Unknown", dotClass: "bg-muted-foreground", textClass: "text-muted-foreground" },
};

export function StatusIndicator({ status, className }: { status: StatusType; className?: string }) {
  const config = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium", config.textClass, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full animate-pulse-glow", config.dotClass)} />
      {config.label}
    </span>
  );
}
