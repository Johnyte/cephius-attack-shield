// Mock data for the Cephius platform

export type ScanStatus = "queued" | "running" | "completed" | "failed";
export type ScanStepStatus = "pending" | "running" | "completed" | "failed" | "skipped";
export type VulnSeverity = "info" | "low" | "medium" | "high" | "critical";

export interface ScanStep {
  name: string;
  label: string;
  status: ScanStepStatus;
  itemsFound?: number;
  duration?: string;
}

export interface Scan {
  id: string;
  domain: string;
  status: ScanStatus;
  startedAt: string;
  completedAt?: string;
  progress: number;
  steps: ScanStep[];
  subdomainsFound: number;
  liveHosts: number;
  portsFound: number;
  techsDetected: number;
  vulnsFound: number;
}

export interface Port {
  id: string;
  host: string;
  port: number;
  protocol: string;
  service: string;
  banner?: string;
  state: "open" | "filtered" | "closed";
  risk: "low" | "medium" | "high" | "critical";
}

export interface Technology {
  id: string;
  host: string;
  name: string;
  category: string;
  version?: string;
  confidence: number;
}

export interface Vulnerability {
  id: string;
  templateId: string;
  title: string;
  host: string;
  severity: VulnSeverity;
  category: string;
  description: string;
  matchedAt: string;
  cve?: string;
  reference?: string;
  discoveredAt: string;
  status: "open" | "confirmed" | "false_positive" | "resolved";
}

export const mockSubdomains = [
  { id: "1", subdomain: "app.acmecorp.com", status: "live" as const, ip: "104.21.45.12", risk: "low" as const, lastSeen: "2026-03-09", statusCode: 200, title: "Acme App" },
  { id: "2", subdomain: "api.acmecorp.com", status: "live" as const, ip: "104.21.45.13", risk: "medium" as const, lastSeen: "2026-03-09", statusCode: 200, title: "Acme API" },
  { id: "3", subdomain: "staging.acmecorp.com", status: "live" as const, ip: "34.102.136.180", risk: "high" as const, lastSeen: "2026-03-08", statusCode: 200, title: "Staging Environment" },
  { id: "4", subdomain: "admin.acmecorp.com", status: "live" as const, ip: "34.102.136.181", risk: "critical" as const, lastSeen: "2026-03-09", statusCode: 200, title: "Admin Panel" },
  { id: "5", subdomain: "mail.acmecorp.com", status: "live" as const, ip: "142.250.185.27", risk: "low" as const, lastSeen: "2026-03-09", statusCode: 200, title: "Mail Server" },
  { id: "6", subdomain: "old-blog.acmecorp.com", status: "dead" as const, ip: "-", risk: "medium" as const, lastSeen: "2026-02-15", statusCode: 0, title: "-" },
  { id: "7", subdomain: "dev.acmecorp.com", status: "live" as const, ip: "10.0.1.50", risk: "high" as const, lastSeen: "2026-03-07", statusCode: 200, title: "Dev Environment" },
  { id: "8", subdomain: "vpn.acmecorp.com", status: "unknown" as const, ip: "203.0.113.5", risk: "medium" as const, lastSeen: "2026-03-01", statusCode: 0, title: "-" },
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

// ─── Scan Pipeline Data ────────────────────────────────────

export const mockPorts: Port[] = [
  { id: "p1", host: "app.acmecorp.com", port: 80, protocol: "tcp", service: "http", banner: "nginx/1.24.0", state: "open", risk: "low" },
  { id: "p2", host: "app.acmecorp.com", port: 443, protocol: "tcp", service: "https", banner: "nginx/1.24.0", state: "open", risk: "low" },
  { id: "p3", host: "api.acmecorp.com", port: 443, protocol: "tcp", service: "https", banner: "nginx/1.22.1", state: "open", risk: "low" },
  { id: "p4", host: "api.acmecorp.com", port: 8080, protocol: "tcp", service: "http-proxy", banner: "Express", state: "open", risk: "medium" },
  { id: "p5", host: "staging.acmecorp.com", port: 80, protocol: "tcp", service: "http", banner: "Apache/2.4.54", state: "open", risk: "low" },
  { id: "p6", host: "staging.acmecorp.com", port: 443, protocol: "tcp", service: "https", state: "open", risk: "low" },
  { id: "p7", host: "staging.acmecorp.com", port: 22, protocol: "tcp", service: "ssh", banner: "OpenSSH_8.9p1", state: "open", risk: "high" },
  { id: "p8", host: "admin.acmecorp.com", port: 80, protocol: "tcp", service: "http", banner: "Apache/2.4.41", state: "open", risk: "medium" },
  { id: "p9", host: "admin.acmecorp.com", port: 443, protocol: "tcp", service: "https", state: "open", risk: "low" },
  { id: "p10", host: "admin.acmecorp.com", port: 3306, protocol: "tcp", service: "mysql", banner: "MySQL 8.0.32", state: "open", risk: "critical" },
  { id: "p11", host: "mail.acmecorp.com", port: 25, protocol: "tcp", service: "smtp", banner: "Postfix", state: "open", risk: "medium" },
  { id: "p12", host: "mail.acmecorp.com", port: 443, protocol: "tcp", service: "https", state: "open", risk: "low" },
  { id: "p13", host: "mail.acmecorp.com", port: 993, protocol: "tcp", service: "imaps", banner: "Dovecot", state: "open", risk: "low" },
];

export const mockTechnologies: Technology[] = [
  { id: "t1", host: "app.acmecorp.com", name: "React", category: "JavaScript Framework", version: "18.2.0", confidence: 95 },
  { id: "t2", host: "app.acmecorp.com", name: "Nginx", category: "Web Server", version: "1.24.0", confidence: 100 },
  { id: "t3", host: "app.acmecorp.com", name: "Node.js", category: "Runtime", version: "20.x", confidence: 85 },
  { id: "t4", host: "app.acmecorp.com", name: "Cloudflare", category: "CDN", confidence: 100 },
  { id: "t5", host: "api.acmecorp.com", name: "Express", category: "Web Framework", version: "4.18", confidence: 90 },
  { id: "t6", host: "api.acmecorp.com", name: "Node.js", category: "Runtime", version: "20.x", confidence: 90 },
  { id: "t7", host: "api.acmecorp.com", name: "Nginx", category: "Web Server", version: "1.22.1", confidence: 100 },
  { id: "t8", host: "staging.acmecorp.com", name: "React", category: "JavaScript Framework", confidence: 80 },
  { id: "t9", host: "staging.acmecorp.com", name: "Apache", category: "Web Server", version: "2.4.54", confidence: 100 },
  { id: "t10", host: "admin.acmecorp.com", name: "PHP", category: "Programming Language", version: "8.1", confidence: 95 },
  { id: "t11", host: "admin.acmecorp.com", name: "Apache", category: "Web Server", version: "2.4.41", confidence: 100 },
  { id: "t12", host: "admin.acmecorp.com", name: "MySQL", category: "Database", version: "8.0.32", confidence: 100 },
  { id: "t13", host: "admin.acmecorp.com", name: "WordPress", category: "CMS", version: "6.4", confidence: 75 },
  { id: "t14", host: "mail.acmecorp.com", name: "Postfix", category: "Mail Server", confidence: 100 },
  { id: "t15", host: "mail.acmecorp.com", name: "Dovecot", category: "Mail Server", confidence: 100 },
];

export const mockVulnerabilities: Vulnerability[] = [
  {
    id: "v1", templateId: "exposed-panels/admin-panel", title: "Exposed Admin Panel (WordPress)",
    host: "admin.acmecorp.com", severity: "critical", category: "Exposure",
    description: "WordPress admin login page is publicly accessible without IP restriction or WAF protection.",
    matchedAt: "https://admin.acmecorp.com/wp-admin/", discoveredAt: "2026-03-09", status: "open",
  },
  {
    id: "v2", templateId: "cves/CVE-2024-4577", title: "CVE-2024-4577 - PHP CGI Argument Injection",
    host: "admin.acmecorp.com", severity: "critical", category: "CVE",
    description: "PHP CGI argument injection vulnerability allows remote code execution on Windows servers running PHP in CGI mode.",
    matchedAt: "https://admin.acmecorp.com/", cve: "CVE-2024-4577", discoveredAt: "2026-03-09", status: "open",
    reference: "https://nvd.nist.gov/vuln/detail/CVE-2024-4577",
  },
  {
    id: "v3", templateId: "misconfigurations/missing-hsts", title: "Missing HSTS Header",
    host: "app.acmecorp.com", severity: "medium", category: "Misconfiguration",
    description: "The HTTP Strict-Transport-Security header is not set. This allows downgrade attacks.",
    matchedAt: "https://app.acmecorp.com/", discoveredAt: "2026-03-07", status: "open",
  },
  {
    id: "v4", templateId: "misconfigurations/missing-csp", title: "Missing Content-Security-Policy",
    host: "app.acmecorp.com", severity: "medium", category: "Misconfiguration",
    description: "Content-Security-Policy header is not configured, increasing XSS risk.",
    matchedAt: "https://app.acmecorp.com/", discoveredAt: "2026-03-07", status: "open",
  },
  {
    id: "v5", templateId: "ssl/expired-ssl", title: "Expired SSL Certificate",
    host: "staging.acmecorp.com", severity: "high", category: "SSL/TLS",
    description: "SSL certificate expired on 2026-02-28. Visitors see browser security warnings.",
    matchedAt: "https://staging.acmecorp.com/", discoveredAt: "2026-03-08", status: "open",
  },
  {
    id: "v6", templateId: "exposed-panels/phpmyadmin", title: "Exposed phpMyAdmin Panel",
    host: "admin.acmecorp.com", severity: "high", category: "Exposure",
    description: "phpMyAdmin is publicly accessible. Database management interfaces should not be exposed.",
    matchedAt: "https://admin.acmecorp.com/phpmyadmin/", discoveredAt: "2026-03-09", status: "open",
  },
  {
    id: "v7", templateId: "default-logins/mysql-default", title: "MySQL Default Credentials",
    host: "admin.acmecorp.com", severity: "critical", category: "Default Credentials",
    description: "MySQL instance accepts connections with default root credentials.",
    matchedAt: "admin.acmecorp.com:3306", discoveredAt: "2026-03-09", status: "open",
  },
  {
    id: "v8", templateId: "misconfigurations/directory-listing", title: "Directory Listing Enabled",
    host: "dev.acmecorp.com", severity: "high", category: "Misconfiguration",
    description: "Apache directory listing is enabled, exposing file structure to unauthenticated users.",
    matchedAt: "https://dev.acmecorp.com/assets/", discoveredAt: "2026-03-07", status: "open",
  },
  {
    id: "v9", templateId: "misconfigurations/cors-wildcard", title: "CORS Wildcard Origin",
    host: "api.acmecorp.com", severity: "medium", category: "Misconfiguration",
    description: "Access-Control-Allow-Origin is set to *, allowing any origin to read responses.",
    matchedAt: "https://api.acmecorp.com/v1/", discoveredAt: "2026-03-05", status: "open",
  },
  {
    id: "v10", templateId: "info/server-version", title: "Server Version Disclosure",
    host: "mail.acmecorp.com", severity: "info", category: "Information",
    description: "The server discloses its version in HTTP headers: Postfix/3.6.4.",
    matchedAt: "mail.acmecorp.com:25", discoveredAt: "2026-03-04", status: "open",
  },
];

export const mockScans: Scan[] = [
  {
    id: "s1", domain: "acmecorp.com", status: "completed", startedAt: "2026-03-09T14:00:00Z", completedAt: "2026-03-09T14:35:00Z", progress: 100,
    steps: [
      { name: "subdomain_discovery", label: "Subdomain Discovery", status: "completed", itemsFound: 8, duration: "2m 14s" },
      { name: "live_detection", label: "Live Host Detection", status: "completed", itemsFound: 6, duration: "45s" },
      { name: "port_scan", label: "Port Scanning", status: "completed", itemsFound: 13, duration: "5m 32s" },
      { name: "tech_detection", label: "Technology Detection", status: "completed", itemsFound: 15, duration: "1m 18s" },
      { name: "vuln_scan", label: "Vulnerability Scanning", status: "completed", itemsFound: 10, duration: "8m 45s" },
    ],
    subdomainsFound: 8, liveHosts: 6, portsFound: 13, techsDetected: 15, vulnsFound: 10,
  },
  {
    id: "s2", domain: "acmecorp.com", status: "completed", startedAt: "2026-03-06T10:00:00Z", completedAt: "2026-03-06T10:28:00Z", progress: 100,
    steps: [
      { name: "subdomain_discovery", label: "Subdomain Discovery", status: "completed", itemsFound: 7, duration: "2m 05s" },
      { name: "live_detection", label: "Live Host Detection", status: "completed", itemsFound: 6, duration: "38s" },
      { name: "port_scan", label: "Port Scanning", status: "completed", itemsFound: 11, duration: "4m 50s" },
      { name: "tech_detection", label: "Technology Detection", status: "completed", itemsFound: 13, duration: "1m 10s" },
      { name: "vuln_scan", label: "Vulnerability Scanning", status: "completed", itemsFound: 7, duration: "7m 20s" },
    ],
    subdomainsFound: 7, liveHosts: 6, portsFound: 11, techsDetected: 13, vulnsFound: 7,
  },
  {
    id: "s3", domain: "acme-internal.net", status: "completed", startedAt: "2026-03-08T08:00:00Z", completedAt: "2026-03-08T08:15:00Z", progress: 100,
    steps: [
      { name: "subdomain_discovery", label: "Subdomain Discovery", status: "completed", itemsFound: 3, duration: "1m 20s" },
      { name: "live_detection", label: "Live Host Detection", status: "completed", itemsFound: 2, duration: "22s" },
      { name: "port_scan", label: "Port Scanning", status: "completed", itemsFound: 4, duration: "2m 10s" },
      { name: "tech_detection", label: "Technology Detection", status: "completed", itemsFound: 5, duration: "48s" },
      { name: "vuln_scan", label: "Vulnerability Scanning", status: "completed", itemsFound: 1, duration: "3m 05s" },
    ],
    subdomainsFound: 3, liveHosts: 2, portsFound: 4, techsDetected: 5, vulnsFound: 1,
  },
];

// Helper to create a new running scan simulation
export function createNewScan(domain: string): Scan {
  return {
    id: `s-${Date.now()}`,
    domain,
    status: "running",
    startedAt: new Date().toISOString(),
    progress: 0,
    steps: [
      { name: "subdomain_discovery", label: "Subdomain Discovery", status: "running" },
      { name: "live_detection", label: "Live Host Detection", status: "pending" },
      { name: "port_scan", label: "Port Scanning", status: "pending" },
      { name: "tech_detection", label: "Technology Detection", status: "pending" },
      { name: "vuln_scan", label: "Vulnerability Scanning", status: "pending" },
    ],
    subdomainsFound: 0, liveHosts: 0, portsFound: 0, techsDetected: 0, vulnsFound: 0,
  };
}
