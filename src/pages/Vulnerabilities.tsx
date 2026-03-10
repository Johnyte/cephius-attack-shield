import { useState } from "react";
import { mockVulnerabilities, type VulnSeverity } from "@/lib/mockData";
import { ShieldAlert, Search, ExternalLink, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const severityConfig: Record<VulnSeverity, { label: string; className: string }> = {
  info: { label: "Info", className: "bg-info/15 text-info border-info/30" },
  low: { label: "Low", className: "bg-risk-low/15 text-risk-low border-risk-low/30" },
  medium: { label: "Medium", className: "bg-risk-medium/15 text-risk-medium border-risk-medium/30" },
  high: { label: "High", className: "bg-risk-high/15 text-risk-high border-risk-high/30" },
  critical: { label: "Critical", className: "bg-risk-critical/15 text-risk-critical border-risk-critical/30" },
};

function SeverityBadge({ severity }: { severity: VulnSeverity }) {
  const c = severityConfig[severity];
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border", c.className)}>
      {c.label}
    </span>
  );
}

const severityOrder: VulnSeverity[] = ["critical", "high", "medium", "low", "info"];

const Vulnerabilities = () => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<VulnSeverity | "all">("all");

  const filtered = mockVulnerabilities
    .filter(v => activeFilter === "all" || v.severity === activeFilter)
    .filter(v =>
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      v.host.toLowerCase().includes(search.toLowerCase()) ||
      v.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => severityOrder.indexOf(a.severity) - severityOrder.indexOf(b.severity));

  const counts = severityOrder.reduce((acc, sev) => {
    acc[sev] = mockVulnerabilities.filter(v => v.severity === sev).length;
    return acc;
  }, {} as Record<VulnSeverity, number>);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Vulnerabilities</h1>
        <p className="text-sm text-muted-foreground mt-1">Nuclei-style template scan results across your attack surface</p>
      </div>

      {/* Severity summary */}
      <div className="grid grid-cols-5 gap-3">
        {severityOrder.map(sev => (
          <motion.button
            key={sev}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setActiveFilter(activeFilter === sev ? "all" : sev)}
            className={cn(
              "glass-card p-3 text-center cursor-pointer transition-all",
              activeFilter === sev && "ring-1 ring-primary"
            )}
          >
            <p className="text-xl font-bold text-foreground">{counts[sev]}</p>
            <SeverityBadge severity={sev} />
          </motion.button>
        ))}
      </div>

      {/* Search & filter */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search vulnerabilities, hosts, categories..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-8 h-9 text-xs bg-muted/50 border-border"
          />
        </div>
        {activeFilter !== "all" && (
          <Button variant="ghost" size="sm" onClick={() => setActiveFilter("all")} className="text-xs gap-1">
            <Filter className="h-3 w-3" /> Clear
          </Button>
        )}
      </div>

      {/* Vulnerability table */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2.5 px-3 text-xs text-muted-foreground font-medium">Severity</th>
                <th className="text-left py-2.5 px-3 text-xs text-muted-foreground font-medium">Title</th>
                <th className="text-left py-2.5 px-3 text-xs text-muted-foreground font-medium">Host</th>
                <th className="text-left py-2.5 px-3 text-xs text-muted-foreground font-medium">Category</th>
                <th className="text-left py-2.5 px-3 text-xs text-muted-foreground font-medium">CVE</th>
                <th className="text-left py-2.5 px-3 text-xs text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => (
                <tr key={v.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors group">
                  <td className="py-2.5 px-3"><SeverityBadge severity={v.severity} /></td>
                  <td className="py-2.5 px-3">
                    <div>
                      <span className="text-xs font-medium text-foreground">{v.title}</span>
                      <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{v.description}</p>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 font-mono text-xs text-muted-foreground">{v.host}</td>
                  <td className="py-2.5 px-3">
                    <span className="text-xs text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded">{v.category}</span>
                  </td>
                  <td className="py-2.5 px-3">
                    {v.cve ? (
                      <a href={v.reference} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1">
                        {v.cve} <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={cn(
                      "text-[10px] uppercase tracking-wider font-medium",
                      v.status === "open" && "text-destructive",
                      v.status === "confirmed" && "text-risk-medium",
                      v.status === "false_positive" && "text-muted-foreground",
                      v.status === "resolved" && "text-success",
                    )}>
                      {v.status.replace("_", " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Vulnerabilities;
