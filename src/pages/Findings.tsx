import { mockFindings } from "@/lib/mockData";
import { RiskBadge } from "@/components/RiskBadge";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useState } from "react";

const Findings = () => {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");

  const filtered = mockFindings.filter(f => {
    const matchSearch = f.title.toLowerCase().includes(search.toLowerCase()) || f.asset.toLowerCase().includes(search.toLowerCase());
    const matchSeverity = severityFilter === "all" || f.severity === severityFilter;
    return matchSearch && matchSeverity;
  });

  const statusColors: Record<string, string> = {
    open: "bg-destructive/15 text-destructive border-destructive/30",
    acknowledged: "bg-warning/15 text-warning border-warning/30",
    resolved: "bg-success/15 text-success border-success/30",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Security Findings</h1>
        <p className="text-sm text-muted-foreground mt-1">Issues discovered across your attack surface</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search findings..." value={search} onChange={e => setSearch(e.target.value)} className="pl-8 h-9 text-xs bg-muted/50 border-border" />
        </div>
        <div className="flex gap-1.5">
          {["all", "critical", "high", "medium", "low"].map(s => (
            <button key={s} onClick={() => setSeverityFilter(s)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${severityFilter === s ? "bg-primary/20 text-primary" : "bg-muted/50 text-muted-foreground hover:text-foreground"}`}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium">Finding</th>
              <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium">Asset</th>
              <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium">Category</th>
              <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium">Severity</th>
              <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium">Status</th>
              <th className="text-left py-3 px-4 text-xs text-muted-foreground font-medium">Discovered</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((f, i) => (
              <motion.tr key={f.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-3.5 w-3.5 text-destructive shrink-0" />
                    <span className="text-xs font-medium text-foreground">{f.title}</span>
                  </div>
                </td>
                <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{f.asset}</td>
                <td className="py-3 px-4"><Badge variant="outline" className="text-[10px] border-border text-muted-foreground">{f.category}</Badge></td>
                <td className="py-3 px-4"><RiskBadge level={f.severity} /></td>
                <td className="py-3 px-4"><span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusColors[f.status]}`}>{f.status}</span></td>
                <td className="py-3 px-4 text-xs text-muted-foreground">{f.discovered}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Findings;
