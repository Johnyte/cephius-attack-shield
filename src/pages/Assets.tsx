import { mockAssets } from "@/lib/mockData";
import { RiskBadge } from "@/components/RiskBadge";
import { Badge } from "@/components/ui/badge";
import { Server, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useState } from "react";

const Assets = () => {
  const [search, setSearch] = useState("");
  const filtered = mockAssets.filter(a => a.hostname.toLowerCase().includes(search.toLowerCase()) || a.type.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Asset Inventory</h1>
        <p className="text-sm text-muted-foreground mt-1">All discovered assets across your attack surface</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search assets..." value={search} onChange={e => setSearch(e.target.value)} className="pl-8 h-9 text-xs bg-muted/50 border-border" />
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map((asset, i) => (
          <motion.div key={asset.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Server className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-sm font-medium text-foreground">{asset.hostname}</p>
                  <p className="text-xs text-muted-foreground">{asset.type} · {asset.ip}</p>
                </div>
              </div>
              <RiskBadge level={asset.risk} />
            </div>
            <div className="mt-4 flex flex-wrap gap-4">
              <div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">Open Ports</p>
                <div className="flex gap-1.5">
                  {asset.ports.map(p => (
                    <Badge key={p} variant="outline" className="font-mono text-[10px] border-border text-muted-foreground">{p}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">Technologies</p>
                <div className="flex flex-wrap gap-1.5">
                  {asset.tech.map(t => (
                    <Badge key={t} variant="secondary" className="text-[10px]">{t}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Assets;
