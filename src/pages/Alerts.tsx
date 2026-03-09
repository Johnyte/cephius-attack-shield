import { mockAlerts } from "@/lib/mockData";
import { Bell, ShieldAlert, Globe, Activity, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const iconMap: Record<string, typeof Bell> = {
  new_finding: ShieldAlert,
  new_asset: Globe,
  status_change: Activity,
  scan_complete: CheckCircle,
};

const Alerts = () => {
  const unread = mockAlerts.filter(a => !a.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Alerts</h1>
          <p className="text-sm text-muted-foreground mt-1">{unread} unread alert{unread !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="space-y-3">
        {mockAlerts.map((alert, i) => {
          const Icon = iconMap[alert.type] || Bell;
          return (
            <motion.div key={alert.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className={cn("glass-card p-4 flex items-start gap-3", !alert.read && "border-l-2 border-l-primary glow-primary")}
            >
              <div className={cn("p-2 rounded-lg shrink-0", alert.type === "new_finding" ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary")}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-foreground">{alert.title}</p>
                  {!alert.read && <span className="h-2 w-2 rounded-full bg-primary shrink-0 mt-1.5 animate-pulse-glow" />}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
                <p className="text-[10px] text-muted-foreground/60 mt-2">{new Date(alert.timestamp).toLocaleString()}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Alerts;
