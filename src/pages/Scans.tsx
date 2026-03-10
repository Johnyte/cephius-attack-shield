import { useState, useEffect, useCallback } from "react";
import { mockScans, mockDomains, createNewScan, type Scan, type ScanStep } from "@/lib/mockData";
import { RiskBadge } from "@/components/RiskBadge";
import {
  Radar, Play, CheckCircle2, XCircle, Clock, Loader2,
  Globe, Server, Wifi, Cpu, ShieldAlert, ChevronDown, ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const stepIcons: Record<string, React.ElementType> = {
  subdomain_discovery: Globe,
  live_detection: Wifi,
  port_scan: Server,
  tech_detection: Cpu,
  vuln_scan: ShieldAlert,
};

function StepStatusIcon({ status }: { status: ScanStep["status"] }) {
  switch (status) {
    case "completed": return <CheckCircle2 className="h-4 w-4 text-success" />;
    case "running": return <Loader2 className="h-4 w-4 text-primary animate-spin" />;
    case "failed": return <XCircle className="h-4 w-4 text-destructive" />;
    case "skipped": return <XCircle className="h-4 w-4 text-muted-foreground" />;
    default: return <Clock className="h-4 w-4 text-muted-foreground/50" />;
  }
}

function ScanStatusBadge({ status }: { status: Scan["status"] }) {
  const config = {
    queued: { label: "Queued", className: "bg-muted text-muted-foreground border-border" },
    running: { label: "Running", className: "bg-primary/15 text-primary border-primary/30 animate-pulse-glow" },
    completed: { label: "Completed", className: "bg-success/15 text-success border-success/30" },
    failed: { label: "Failed", className: "bg-destructive/15 text-destructive border-destructive/30" },
  };
  const c = config[status];
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border", c.className)}>
      {c.label}
    </span>
  );
}

function ScanCard({ scan, defaultExpanded = false }: { scan: Scan; defaultExpanded?: boolean }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const startDate = new Date(scan.startedAt);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card overflow-hidden"
    >
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-muted/20 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <div className={cn(
            "h-9 w-9 rounded-lg flex items-center justify-center",
            scan.status === "running" ? "bg-primary/20 glow-primary" : "bg-muted/50"
          )}>
            <Radar className={cn("h-4.5 w-4.5", scan.status === "running" ? "text-primary animate-spin" : "text-muted-foreground")} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-medium text-foreground">{scan.domain}</span>
              <ScanStatusBadge status={scan.status} />
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              {startDate.toLocaleDateString()} at {startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              {scan.completedAt && ` · ${getTimeDiff(scan.startedAt, scan.completedAt)}`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {scan.status === "running" && (
            <div className="flex items-center gap-2">
              <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${scan.progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <span className="text-xs text-muted-foreground font-mono">{scan.progress}%</span>
            </div>
          )}
          {expanded ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border/50 p-4 space-y-4">
              {/* Pipeline Steps */}
              <div className="space-y-1">
                {scan.steps.map((step, i) => {
                  const Icon = stepIcons[step.name] || Globe;
                  return (
                    <div
                      key={step.name}
                      className={cn(
                        "flex items-center justify-between px-3 py-2.5 rounded-md transition-colors",
                        step.status === "running" && "bg-primary/5 border border-primary/20",
                        step.status === "completed" && "bg-muted/20",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <span className="text-[10px] font-mono w-4 text-center">{i + 1}</span>
                          <div className="h-px w-3 bg-border" />
                        </div>
                        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm text-foreground">{step.label}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        {step.itemsFound !== undefined && (
                          <span className="text-xs font-mono text-primary">{step.itemsFound} found</span>
                        )}
                        {step.duration && (
                          <span className="text-[10px] text-muted-foreground font-mono">{step.duration}</span>
                        )}
                        <StepStatusIcon status={step.status} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Summary Stats */}
              {scan.status === "completed" && (
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { label: "Subdomains", value: scan.subdomainsFound, icon: Globe },
                    { label: "Live Hosts", value: scan.liveHosts, icon: Wifi },
                    { label: "Open Ports", value: scan.portsFound, icon: Server },
                    { label: "Technologies", value: scan.techsDetected, icon: Cpu },
                    { label: "Vulnerabilities", value: scan.vulnsFound, icon: ShieldAlert },
                  ].map(s => (
                    <div key={s.label} className="bg-muted/30 rounded-md p-3 text-center">
                      <s.icon className="h-3.5 w-3.5 text-muted-foreground mx-auto mb-1" />
                      <p className="text-lg font-bold text-foreground">{s.value}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{s.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function getTimeDiff(start: string, end: string): string {
  const diff = new Date(end).getTime() - new Date(start).getTime();
  const mins = Math.floor(diff / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

const Scans = () => {
  const [scans, setScans] = useState<Scan[]>(mockScans);
  const [selectedDomain, setSelectedDomain] = useState(mockDomains[0].domain);
  const [isScanning, setIsScanning] = useState(false);

  const simulateScan = useCallback(() => {
    const newScan = createNewScan(selectedDomain);
    setScans(prev => [newScan, ...prev]);
    setIsScanning(true);

    const stepResults = [
      { itemsFound: 8, duration: "2m 14s" },
      { itemsFound: 6, duration: "45s" },
      { itemsFound: 13, duration: "5m 32s" },
      { itemsFound: 15, duration: "1m 18s" },
      { itemsFound: 10, duration: "8m 45s" },
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      setScans(prev => {
        const updated = [...prev];
        const scan = { ...updated[0] };
        const steps = scan.steps.map(s => ({ ...s }));

        // Complete current step
        steps[stepIndex].status = "completed";
        steps[stepIndex].itemsFound = stepResults[stepIndex].itemsFound;
        steps[stepIndex].duration = stepResults[stepIndex].duration;

        stepIndex++;
        scan.progress = Math.round((stepIndex / steps.length) * 100);

        if (stepIndex < steps.length) {
          steps[stepIndex].status = "running";
        } else {
          scan.status = "completed";
          scan.completedAt = new Date().toISOString();
          scan.subdomainsFound = 8;
          scan.liveHosts = 6;
          scan.portsFound = 13;
          scan.techsDetected = 15;
          scan.vulnsFound = 10;
          setIsScanning(false);
          clearInterval(interval);
        }

        scan.steps = steps;
        updated[0] = scan;
        return updated;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [selectedDomain]);

  const runningCount = scans.filter(s => s.status === "running").length;
  const completedCount = scans.filter(s => s.status === "completed").length;
  const totalVulns = scans.reduce((sum, s) => sum + s.vulnsFound, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Scans</h1>
          <p className="text-sm text-muted-foreground mt-1">Attack surface discovery pipeline &amp; scan history</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedDomain} onValueChange={setSelectedDomain}>
            <SelectTrigger className="w-48 h-9 text-xs bg-muted/50 border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {mockDomains.map(d => (
                <SelectItem key={d.id} value={d.domain}>{d.domain}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button size="sm" className="gap-1.5" onClick={simulateScan} disabled={isScanning}>
            {isScanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {isScanning ? "Scanning…" : "New Scan"}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Scans", value: scans.length, icon: Radar },
          { label: "Running", value: runningCount, icon: Loader2 },
          { label: "Completed", value: completedCount, icon: CheckCircle2 },
          { label: "Total Vulns Found", value: totalVulns, icon: ShieldAlert },
        ].map(s => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <s.icon className="h-4 w-4 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{s.label}</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Scan List */}
      <div className="space-y-3">
        {scans.map((scan, i) => (
          <ScanCard key={scan.id} scan={scan} defaultExpanded={i === 0} />
        ))}
      </div>
    </div>
  );
};

export default Scans;
