import { MetricCard } from "@/components/MetricCard";
import { mockFindings, mockAssets, mockSubdomains, mockScanHistory } from "@/lib/mockData";
import { FileText, Globe, Server, ShieldAlert, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const Reports = () => {
  const severityCounts = [
    { name: "Critical", value: mockFindings.filter(f => f.severity === "critical").length, color: "hsl(330, 80%, 55%)" },
    { name: "High", value: mockFindings.filter(f => f.severity === "high").length, color: "hsl(0, 72%, 55%)" },
    { name: "Medium", value: mockFindings.filter(f => f.severity === "medium").length, color: "hsl(38, 92%, 50%)" },
    { name: "Low", value: mockFindings.filter(f => f.severity === "low").length, color: "hsl(142, 70%, 45%)" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports</h1>
          <p className="text-sm text-muted-foreground mt-1">Attack surface summary and analytics</p>
        </div>
        <Button size="sm" variant="outline" className="gap-1.5 border-border text-muted-foreground hover:text-foreground">
          <Download className="h-4 w-4" /> Export PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Subdomains" value={mockSubdomains.length} icon={<Globe className="h-5 w-5" />} />
        <MetricCard title="Total Assets" value={mockAssets.length} icon={<Server className="h-5 w-5" />} />
        <MetricCard title="Open Findings" value={mockFindings.filter(f => f.status === "open").length} icon={<ShieldAlert className="h-5 w-5" />} />
        <MetricCard title="Resolved" value={mockFindings.filter(f => f.status === "resolved").length} change="Last 30 days" changeType="positive" icon={<FileText className="h-5 w-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5">
          <h2 className="text-sm font-semibold text-foreground mb-4">Asset Discovery Over Time</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={mockScanHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 18%)" />
              <XAxis dataKey="date" stroke="hsl(215, 12%, 50%)" fontSize={11} />
              <YAxis stroke="hsl(215, 12%, 50%)" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: 8, color: "hsl(210, 20%, 90%)", fontSize: 12 }} />
              <Bar dataKey="assets" fill="hsl(175, 80%, 50%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
          <h2 className="text-sm font-semibold text-foreground mb-4">Findings by Severity</h2>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={severityCounts} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                  {severityCounts.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: 8, color: "hsl(210, 20%, 90%)", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {severityCounts.map(s => (
              <div key={s.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name} ({s.value})
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Reports;
