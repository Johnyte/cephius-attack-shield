import { mockDomains, mockSubdomains } from "@/lib/mockData";
import { RiskBadge } from "@/components/RiskBadge";
import { StatusIndicator } from "@/components/StatusIndicator";
import { Globe, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useState } from "react";

const Domains = () => {
  const [search, setSearch] = useState("");
  const filteredSubs = mockSubdomains.filter(s => s.subdomain.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Domains</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage monitored domains and discovered subdomains</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" /> Add Domain
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockDomains.map(d => (
          <motion.div key={d.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" />
                <span className="font-mono text-sm font-medium text-foreground">{d.domain}</span>
              </div>
              <RiskBadge level={d.risk} />
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4 text-center">
              <div><p className="text-lg font-bold text-foreground">{d.subdomains}</p><p className="text-[10px] text-muted-foreground uppercase">Subdomains</p></div>
              <div><p className="text-lg font-bold text-foreground">{d.assets}</p><p className="text-[10px] text-muted-foreground uppercase">Assets</p></div>
              <div><p className="text-lg font-bold text-foreground">{d.findings}</p><p className="text-[10px] text-muted-foreground uppercase">Findings</p></div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-foreground">All Subdomains</h2>
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input placeholder="Search subdomains..." value={search} onChange={e => setSearch(e.target.value)} className="pl-8 h-8 text-xs bg-muted/50 border-border" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Subdomain</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Status</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">IP</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Risk</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubs.map(s => (
                <tr key={s.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="py-2.5 px-3 font-mono text-xs text-foreground">{s.subdomain}</td>
                  <td className="py-2.5 px-3"><StatusIndicator status={s.status} /></td>
                  <td className="py-2.5 px-3 font-mono text-xs text-muted-foreground">{s.ip}</td>
                  <td className="py-2.5 px-3"><RiskBadge level={s.risk} /></td>
                  <td className="py-2.5 px-3 text-xs text-muted-foreground">{s.lastSeen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Domains;
