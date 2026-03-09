import { cn } from "@/lib/utils";

type RiskLevel = "low" | "medium" | "high" | "critical";

const riskConfig: Record<RiskLevel, { label: string; className: string }> = {
  low: { label: "Low", className: "bg-risk-low/15 text-risk-low border-risk-low/30" },
  medium: { label: "Medium", className: "bg-risk-medium/15 text-risk-medium border-risk-medium/30" },
  high: { label: "High", className: "bg-risk-high/15 text-risk-high border-risk-high/30" },
  critical: { label: "Critical", className: "bg-risk-critical/15 text-risk-critical border-risk-critical/30" },
};

export function RiskBadge({ level, className }: { level: RiskLevel; className?: string }) {
  const config = riskConfig[level];
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border", config.className, className)}>
      {config.label}
    </span>
  );
}
