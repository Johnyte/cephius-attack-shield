// Mock data for the Cephius platform

export const mockSubdomains = [
  { id: "1", subdomain: "app.acmecorp.com", status: "live" as const, ip: "104.21.45.12", risk: "low" as const, lastSeen: "2026-03-09" },
  { id: "2", subdomain: "api.acmecorp.com", status: "live" as const, ip: "104.21.45.13", risk: "medium" as const, lastSeen: "2026-03-09" },
  { id: "3", subdomain: "staging.acmecorp.com", status: "live" as const, ip: "34.102.136.180", risk: "high" as const, lastSeen: "2026-03-08" },
  { id: "4", subdomain: "admin.acmecorp.com", status: "live" as const, ip: "34.102.136.181", risk: "critical" as const, lastSeen: "2026-03-09" },
  { id: "5", subdomain: "mail.acmecorp.com", status: "live" as const, ip: "142.250.185.27", risk: "low" as const, lastSeen: "2026-03-09" },
  { id: "6", subdomain: "old-blog.acmecorp.com", status: "dead" as const, ip: "-", risk: "medium" as const, lastSeen: "2026-02-15" },
  { id: "7", subdomain: "dev.acmecorp.com", status: "live" as const, ip: "10.0.1.50", risk: "high" as const, lastSeen: "2026-03-07" },
  { id: "8", subdomain: "vpn.acmecorp.com", status: "unknown" as const, ip: "203.0.113.5", risk: "medium" as const, lastSeen: "2026-03-01" },
];

export const mockAssets = [
  { id: "1", hostname: "app.acmecorp.com", ip: "104.21.45.12", type: "Web App", tech: ["React", "Nginx", "Node.js"], ports: [80, 443], risk: "low" as const },
  { id: "2", hostname: "api.acmecorp.com", ip: "104.21.45.13", type: "API", tech: ["Express", "Node.js"], ports: [443, 8080], risk: "medium" as const },
  { id: "3", hostname: "staging.acmecorp.com", ip: "34.102.136.180", type: "Web App", tech: ["React", "Apache"], ports: [80, 443, 22], risk: "high" as const },
  { id: "4", hostname: "admin.acmecorp.com", ip: "34.102.136.181", type: "Admin Panel", tech: ["PHP", "Apache", "MySQL"], ports: [80, 443, 3306], risk: "critical" as const },
  { id: "5", hostname: "mail.acmecorp.com", ip: "142.250.185.27", type: "Mail Server", tech: ["Postfix", "Dovecot"], ports: [25, 443, 993], risk: "low" as const },
];

export const mockFindings = [
  { id: "1", title: "Expired SSL Certificate", asset: "staging.acmecorp.com", severity: "high" as const, category: "SSL/TLS", discovered: "2026-03-08", status: "open" },
  { id: "2", title: "Exposed Admin Panel", asset: "admin.acmecorp.com", severity: "critical" as const, category: "Exposure", discovered: "2026-03-09", status: "open" },
  { id: "3", title: "Missing Security Headers", asset: "app.acmecorp.com", severity: "medium" as const, category: "Headers", discovered: "2026-03-07", status: "open" },
  { id: "4", title: "Open MySQL Port (3306)", asset: "admin.acmecorp.com", severity: "critical" as const, category: "Ports", discovered: "2026-03-09", status: "open" },
  { id: "5", title: "SSH Port Exposed", asset: "staging.acmecorp.com", severity: "high" as const, category: "Ports", discovered: "2026-03-08", status: "acknowledged" },
  { id: "6", title: "Weak TLS Configuration", asset: "api.acmecorp.com", severity: "medium" as const, category: "SSL/TLS", discovered: "2026-03-06", status: "resolved" },
  { id: "7", title: "Directory Listing Enabled", asset: "dev.acmecorp.com", severity: "high" as const, category: "Exposure", discovered: "2026-03-07", status: "open" },
  { id: "8", title: "CORS Misconfiguration", asset: "api.acmecorp.com", severity: "medium" as const, category: "Headers", discovered: "2026-03-05", status: "open" },
  { id: "9", title: "Informational: Server Version Disclosed", asset: "mail.acmecorp.com", severity: "low" as const, category: "Headers", discovered: "2026-03-04", status: "open" },
];

export const mockAlerts = [
  { id: "1", type: "new_finding", title: "New Critical Finding: Exposed Admin Panel", message: "admin.acmecorp.com has an exposed admin panel without authentication.", timestamp: "2026-03-09T14:30:00Z", read: false },
  { id: "2", type: "new_finding", title: "New Critical Finding: Open MySQL Port", message: "admin.acmecorp.com has port 3306 open to the internet.", timestamp: "2026-03-09T14:25:00Z", read: false },
  { id: "3", type: "new_asset", title: "New Subdomain Discovered: dev.acmecorp.com", message: "A new subdomain dev.acmecorp.com was discovered during the latest scan.", timestamp: "2026-03-07T10:00:00Z", read: true },
  { id: "4", type: "status_change", title: "Asset Status Changed: old-blog.acmecorp.com", message: "old-blog.acmecorp.com is no longer responding. Status changed to dead.", timestamp: "2026-03-05T08:00:00Z", read: true },
  { id: "5", type: "scan_complete", title: "Scan Complete: Full Surface Scan", message: "Completed full attack surface scan. 2 new findings, 1 new asset discovered.", timestamp: "2026-03-09T14:35:00Z", read: false },
];

export const mockDomains = [
  { id: "1", domain: "acmecorp.com", subdomains: 8, assets: 5, findings: 8, risk: "critical" as const, addedAt: "2026-01-15" },
  { id: "2", domain: "acme-internal.net", subdomains: 3, assets: 2, findings: 1, risk: "low" as const, addedAt: "2026-02-20" },
];

export const mockScanHistory = [
  { date: "Mar 3", assets: 12, findings: 3 },
  { date: "Mar 4", assets: 13, findings: 4 },
  { date: "Mar 5", assets: 13, findings: 5 },
  { date: "Mar 6", assets: 14, findings: 5 },
  { date: "Mar 7", assets: 15, findings: 6 },
  { date: "Mar 8", assets: 15, findings: 7 },
  { date: "Mar 9", assets: 16, findings: 8 },
];
