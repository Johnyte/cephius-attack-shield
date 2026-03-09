import { MetricCard } from "@/components/MetricCard";
import { RiskBadge } from "@/components/RiskBadge";
import { StatusIndicator } from "@/components/StatusIndicator";
import { mockSubdomains, mockFindings, mockScanHistory } from "@/lib/mockData";
import { Globe, Server, ShieldAlert, AlertTriangle, Activity } from "lucide-react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Dashboard = () => {
  const criticalFindings = mockFindings.filter(f => f.severity === "critical" || f.severity === "high").length;
  const openFindings = mockFindings.filter(f => f.status === "open").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Attack Surface Overview</h1>
        <p className="text-sm text-muted-foreground mt-1">Monitor your organization's external attack surface</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Assets" value={16} change="+2 this week" changeType="neutral" icon={<Server className="h-5 w-5" />} />
        <MetricCard title="Domains Monitored" value={2} change="2 active" changeType="positive" icon={<Globe className="h-5 w-5" />} />
        <MetricCard title="Open Findings" value={openFindings} change={`${criticalFindings} critical/high`} changeType="negative" icon={<ShieldAlert className="h-5 w-5" />} />
        <MetricCard title="Risk Score" value="72/100" change="↑ 5 since last scan" changeType="negative" icon={<AlertTriangle className="h-5 w-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Surface Trend</h2>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={mockScanHistory}>
              <defs>
                <linearGradient id="assetGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(175, 80%, 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(175, 80%, 50%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="findingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(0, 72%, 55%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(0, 72%, 55%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 18%)" />
              <XAxis dataKey="date" stroke="hsl(215, 12%, 50%)" fontSize={11} />
              <YAxis stroke="hsl(215, 12%, 50%)" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: 8, color: "hsl(210, 20%, 90%)", fontSize: 12 }} />
              <Area type="monotone" dataKey="assets" stroke="hsl(175, 80%, 50%)" fill="url(#assetGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="findings" stroke="hsl(0, 72%, 55%)" fill="url(#findingGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
          <h2 className="text-sm font-semibold text-foreground mb-4">Recent Findings</h2>
          <div className="space-y-3">
            {mockFindings.filter(f => f.status === "open").slice(0, 5).map(f => (
              <div key={f.id} className="flex items-start justify-between gap-2 p-2 rounded-md bg-muted/30">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{f.title}</p>
                  <p className="text-[10px] text-muted-foreground font-mono mt-0.5">{f.asset}</p>
                </div>
                <RiskBadge level={f.severity} />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
        <h2 className="text-sm font-semibold text-foreground mb-4">Discovered Subdomains</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Subdomain</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Status</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">IP Address</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Risk</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {mockSubdomains.slice(0, 5).map(s => (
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

export default Dashboard;
