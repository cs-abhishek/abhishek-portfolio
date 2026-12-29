export type LensId = "all" | "fullstack" | "cloud" | "systems" | "ai";

export interface LensConfig {
  id: LensId;
  label: string;
  shortLabel: string;
  heroRole: string;
  heroAccent: string;
  heroSubpitch: string;
  highlightedSkillIds: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  type: "live" | "github" | "api" | "docs";
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  date: string;
  status: "LIVE" | "ACTIVE BUILD" | "COMPLETED" | "CAPSTONE RESEARCH" | "SIH 2025 PROTOTYPE";
  lenses: Exclude<LensId, "all">[];
  lensOrder: Record<LensId, number>;
  image: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  whatILearned: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  links: ProjectLink[];
  repoNote?: string;
  mermaid: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  duration: string;
  shortYear: string;
  mode: string;
  summary: string;
  bullets: string[];
  stack: string[];
  environment: string;
  lenses: Exclude<LensId, "all">[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
  lenses: Exclude<LensId, "all">[];
}

export interface ResearchItem {
  id: string;
  title: string;
  venue: string;
  date: string;
  status: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  score: string;
  coursework?: string[];
}

export interface AchievementItem {
  title: string;
  detail: string;
  date?: string;
  category: "Hackathon" | "DSA" | "Certification" | "Cloud" | "Exam" | "Event";
}

export interface PhotoSlotItem {
  id: string;
  title: string;
  meta: string;
  image: string;
  note: string;
}

export interface EngineeringStep {
  num: string;
  label: string;
  title: string;
  description: string;
  artifacts: string;
}

export interface MusicItem {
  title: string;
  artist: string;
  tag: string;
  tone: "cosmic" | "crimson" | "amber";
  accentFrom: string;
  accentTo: string;
  duration: string;
}

export const SITE_CONFIG = {
  brand: "AK",
  name: "Abhishek Kumar",
  shortName: "Abhishek",
  roleTitle: "Software Engineer",
  university: "Galgotias University",
  degree: "B.Tech CSE · 2023–2027",
  hometown: "Bettiah, Bihar",
  location: "Greater Noida, Uttar Pradesh, India",
  relocation: "Open to Relocation & Remote",
  email: "ak2952001@gmail.com",
  phone: "+91-9304971733",
  phoneHref: "tel:+919304971733",
  github: "https://github.com/cs-abhishek",
  githubUsername: "cs-abhishek",
  linkedin: "https://linkedin.com/in/csabhii",
  availability: "Open to 2027 roles",
  availabilityLong: "Open to 2027 Internships & Full-Time Roles",
  portraitPath: "/images/portrait.png",
  resumePath: "/resume/Abhishek_Kumar_Resume.pdf",
  formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://abhishek-portfolio-five-lac.vercel.app",
};

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const LENS_OPTIONS: LensConfig[] = [
  {
    id: "all",
    label: "All Disciplines",
    shortLabel: "All",
    heroRole: "Software Engineer",
    heroAccent: "software that scales.",
    heroSubpitch:
      "B.Tech CSE senior at Galgotias University building full-stack products, reliable backend systems, cloud infrastructure, and applied AI.",
    highlightedSkillIds: ["frontend", "backend", "systems", "cloud", "ai"],
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    shortLabel: "Full-Stack",
    heroRole: "Full-Stack Engineer",
    heroAccent: "production web apps.",
    heroSubpitch:
      "Delivering React 18, Next.js & TypeScript modules across 30+ enterprise REST APIs backed by FastAPI, Node.js, PostgreSQL, MySQL, and MongoDB.",
    highlightedSkillIds: ["frontend", "backend"],
  },
  {
    id: "cloud",
    label: "Cloud & Infra",
    shortLabel: "Cloud",
    heroRole: "Cloud & Infra Engineer",
    heroAccent: "hybrid resilience.",
    heroSubpitch:
      "Architecting AWS VPC, EC2, S3, IAM, Docker, Kubernetes, X.509 TLS pipelines, SHA-256 verified backups, and Linux/Windows operations.",
    highlightedSkillIds: ["cloud", "backend"],
  },
  {
    id: "systems",
    label: "Systems & C++",
    shortLabel: "Systems",
    heroRole: "Systems Engineer",
    heroAccent: "deterministic C++17.",
    heroSubpitch:
      "Building 512-node routing simulators, M/M/1 queuing models, pure-stdlib libpcap exports, strong OS/CN fundamentals, and 400+ DSA problems.",
    highlightedSkillIds: ["systems", "cloud"],
  },
  {
    id: "ai",
    label: "AI & Research",
    shortLabel: "AI",
    heroRole: "AI & Research Builder",
    heroAccent: "fluid intelligence.",
    heroSubpitch:
      "Designing isolated Python execution sandboxes for ARC Prize 2026 program synthesis, vector-search RAG dashboards, and IEEE manuscripts.",
    highlightedSkillIds: ["ai", "systems"],
  },
];

export const ENGINEERING_STEPS: EngineeringStep[] = [
  {
    num: "01",
    label: "Discover",
    title: "Understand constraints first",
    description:
      "Map real user workflows, latency budgets, failure modes, and API contracts before writing the first line of code.",
    artifacts: "Problem brief · Edge-case list · Telemetry targets",
  },
  {
    num: "02",
    label: "Architect",
    title: "Design clear system boundaries",
    description:
      "Sketch clean data models, module interfaces, and fallback paths with Mermaid blueprints so frontend, backend, and infra stay decoupled.",
    artifacts: "Mermaid diagram · DB schema · Security boundaries",
  },
  {
    num: "03",
    label: "Build",
    title: "Ship tight, readable slices",
    description:
      "Implement typed, minimal components and deterministic engines in focused iterations — whether Next.js App Router, FastAPI, or C++17.",
    artifacts: "TypeScript · C++17 / Python · Clean PR commits",
  },
  {
    num: "04",
    label: "Verify",
    title: "Test real paths, not assumptions",
    description:
      "Inspect Postman payloads, server logs, `.pcap` packet captures, checksums, and browser console output across desktop and mobile viewports.",
    artifacts: "Postman · Wireshark · SHA-256 checks · Type-check",
  },
  {
    num: "05",
    label: "Ship",
    title: "Deploy, observe, document",
    description:
      "Automate CI/CD pipelines, write crisp hand-off runbooks, monitor live health endpoints, and iterate directly from production telemetry.",
    artifacts: "GitHub Actions · Runbooks · Live health checks",
  },
];

export const MUSIC_FAVORITES: MusicItem[] = [
  {
    title: "Main on End",
    artist: "Alan Silvestri",
    tag: "Deep-work score",
    tone: "cosmic",
    accentFrom: "#312E81",
    accentTo: "#F59E0B",
    duration: "3:12",
  },
  {
    title: "Starboy",
    artist: "The Weeknd",
    tag: "Late-night coding",
    tone: "crimson",
    accentFrom: "#BE123C",
    accentTo: "#7C3AED",
    duration: "3:50",
  },
  {
    title: "Game of Thrones",
    artist: "Ramin Djawadi",
    tag: "Systems sessions",
    tone: "amber",
    accentFrom: "#0F172A",
    accentTo: "#D97706",
    duration: "1:46",
  },
];

export const BOOK_ITEM = {
  title: "Steve Jobs",
  author: "Walter Isaacson",
  note: "Craft, taste, and obsessing over the details users feel before they consciously notice them.",
  exploring: ["Sapiens", "Persuasion"],
};

export type ProjectColorFamily = "cobalt" | "emerald" | "botanical" | "amber" | "violet" | "sky";

export const PROJECT_THEMES: Record<
  string,
  { family: ProjectColorFamily; matBg: string; border: string; badgeBg: string; badgeText: string; bannerBg: string; dot: string }
> = {
  "netdiag-sim": {
    family: "cobalt",
    matBg: "linear-gradient(135deg, #E0F2FE 0%, #DBEAFE 52%, #E0E7FF 100%)",
    border: "rgba(37, 99, 235, 0.22)",
    badgeBg: "#EFF6FF",
    badgeText: "#1D4ED8",
    bannerBg: "radial-gradient(60% 90% at 18% 20%, rgba(59,130,246,0.22), transparent 70%), radial-gradient(50% 80% at 88% 80%, rgba(6,182,212,0.18), transparent 72%), #FFFFFF",
    dot: "#2563EB",
  },
  hybridbridge: {
    family: "emerald",
    matBg: "linear-gradient(135deg, #D1FAE5 0%, #CCFBF1 52%, #E0F2FE 100%)",
    border: "rgba(5, 150, 105, 0.24)",
    badgeBg: "#ECFDF5",
    badgeText: "#047857",
    bannerBg: "radial-gradient(60% 90% at 18% 20%, rgba(16,185,129,0.22), transparent 70%), radial-gradient(50% 80% at 88% 80%, rgba(14,165,233,0.18), transparent 72%), #FFFFFF",
    dot: "#059669",
  },
  vrikshup: {
    family: "botanical",
    matBg: "linear-gradient(135deg, #DCFCE7 0%, #FEF3C7 100%)",
    border: "rgba(21, 128, 61, 0.2)",
    badgeBg: "#F0FDF4",
    badgeText: "#15803D",
    bannerBg: "radial-gradient(60% 90% at 18% 20%, rgba(34,197,94,0.2), transparent 70%), radial-gradient(50% 80% at 88% 80%, rgba(245,158,11,0.18), transparent 72%), #FFFFFF",
    dot: "#16A34A",
  },
  "algoviz-studio": {
    family: "sky",
    matBg: "linear-gradient(135deg, #E0F2FE 0%, #EDE9FE 100%)",
    border: "rgba(14, 165, 233, 0.22)",
    badgeBg: "#F0F9FF",
    badgeText: "#0369A1",
    bannerBg: "radial-gradient(60% 90% at 18% 20%, rgba(14,165,233,0.2), transparent 70%), radial-gradient(50% 80% at 88% 80%, rgba(139,92,246,0.18), transparent 72%), #FFFFFF",
    dot: "#0284C7",
  },
  "arc-capstone": {
    family: "violet",
    matBg: "linear-gradient(135deg, #EDE9FE 0%, #FCE7F3 100%)",
    border: "rgba(124, 58, 237, 0.22)",
    badgeBg: "#F5F3FF",
    badgeText: "#6D28D9",
    bannerBg: "radial-gradient(60% 90% at 18% 20%, rgba(124,58,237,0.22), transparent 70%), radial-gradient(50% 80% at 88% 80%, rgba(236,72,153,0.18), transparent 72%), #FFFFFF",
    dot: "#7C3AED",
  },
  "global-news-pulse": {
    family: "violet",
    matBg: "linear-gradient(135deg, #F3E8FF 0%, #E0E7FF 52%, #FCE7F3 100%)",
    border: "rgba(168, 85, 247, 0.22)",
    badgeBg: "#FAF5FF",
    badgeText: "#7E22CE",
    bannerBg: "radial-gradient(60% 90% at 18% 20%, rgba(168,85,247,0.22), transparent 70%), radial-gradient(50% 80% at 88% 80%, rgba(59,130,246,0.18), transparent 72%), #FFFFFF",
    dot: "#9333EA",
  },
  moonfo: {
    family: "amber",
    matBg: "linear-gradient(135deg, #FFEDD5 0%, #DBEAFE 100%)",
    border: "rgba(242, 100, 25, 0.22)",
    badgeBg: "#FFF7ED",
    badgeText: "#C2410C",
    bannerBg: "radial-gradient(60% 90% at 18% 20%, rgba(242,100,25,0.2), transparent 70%), radial-gradient(50% 80% at 88% 80%, rgba(59,130,246,0.16), transparent 72%), #FFFFFF",
    dot: "#F26419",
  },
  "train-traffic-control": {
    family: "amber",
    matBg: "linear-gradient(135deg, #FEF3C7 0%, #CCFBF1 100%)",
    border: "rgba(217, 119, 6, 0.22)",
    badgeBg: "#FFFBEB",
    badgeText: "#B45309",
    bannerBg: "radial-gradient(60% 90% at 18% 20%, rgba(217,119,6,0.2), transparent 70%), radial-gradient(50% 80% at 88% 80%, rgba(20,184,166,0.18), transparent 72%), #FFFFFF",
    dot: "#D97706",
  },
};

export const SKILL_DOMAIN_STYLES: Record<string, { bg: string; border: string; text: string; dot: string; chipHover: string }> = {
  frontend: {
    bg: "#EFF6FF",
    border: "rgba(37, 99, 235, 0.18)",
    text: "#1D4ED8",
    dot: "#2563EB",
    chipHover: "hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700",
  },
  backend: {
    bg: "#ECFDF5",
    border: "rgba(5, 150, 105, 0.18)",
    text: "#047857",
    dot: "#059669",
    chipHover: "hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700",
  },
  systems: {
    bg: "#FFF7ED",
    border: "rgba(242, 100, 25, 0.2)",
    text: "#C2410C",
    dot: "#F26419",
    chipHover: "hover:border-orange-400 hover:bg-orange-50 hover:text-orange-700",
  },
  cloud: {
    bg: "#F0FDFA",
    border: "rgba(13, 148, 136, 0.2)",
    text: "#0F766E",
    dot: "#0D9488",
    chipHover: "hover:border-teal-400 hover:bg-teal-50 hover:text-teal-700",
  },
  ai: {
    bg: "#F5F3FF",
    border: "rgba(124, 58, 237, 0.2)",
    text: "#6D28D9",
    dot: "#7C3AED",
    chipHover: "hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700",
  },
};

export const IMPACT_METRICS = [
  { value: "512", label: "Simulated Nodes", detail: "C++17 core · 16 CR / 64 AG / 432 ED" },
  { value: "1,256", label: "Bidirectional Links", detail: "OSPF Dijkstra & dynamic ECMP" },
  { value: "30+", label: "Enterprise APIs", detail: "React.js, Next.js & TypeScript" },
  { value: "-20%", label: "DB Retrieval Latency", detail: "Indexing & query optimization" },
  { value: "400+", label: "DSA Problems", detail: "LeetCode & GeeksforGeeks" },
  { value: "2", label: "Internships", detail: "Cortexa & Devs Lane" },
  { value: "2", label: "IEEE Manuscripts", detail: "Empirical & architecture papers" },
  { value: "1st", label: "Technovation Hackathon", detail: "Sharda University · Jan 2025" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "netdiag-sim",
    title: "NetDiag-Sim",
    subtitle: "Multi-Node Network Diagnostics & Routing Resiliency Engine",
    role: "Lead Systems & Full-Stack Engineer",
    date: "Sept 2025",
    status: "LIVE",
    lenses: ["systems", "cloud", "fullstack"],
    lensOrder: { all: 1, systems: 1, cloud: 2, fullstack: 1, ai: 4 },
    image: "/images/project-netdiag-sim.jpg",
    featured: true,
    summary:
      "Production-deployed simulation engine and NOC console pairing a compiled C++17 routing core with FastAPI, Railway MySQL 9.7.4, raw Wireshark `.pcap` synthesis, and a 6-view React TypeScript dashboard.",
    problem:
      "Large multi-tier enterprise networks suffer silent routing blackholes and cascading tail-drop congestion under link failures. Diagnosing why OSPF converges poorly versus congestion-aware multipath routing typically requires costly hardware labs.",
    solution:
      "Engineered a deterministic `g++ -O3 -std=c++17` core modeling 512 nodes and 1,256 bidirectional links with M/M/1 queuing delay and tail-drop behavior. Added pure-stdlib `libpcap` (`0xa1b2c3d4`) export with RFC 1071 checksums, read-only SQL root-cause analysis over Railway MySQL 9.7.4, and an interactive 6-view React NOC console.",
    highlights: [
      "Compiled `g++ -O3 -std=c++17` engine simulating 512 nodes (16 Core `CR-*`, 64 Aggregation `AG-*`, 432 Edge `ED-*`) and 1,256 bidirectional links; scalable to 1,000+.",
      "Compares `OSPF_DIJKSTRA` against dynamic `CONGESTION_AWARE_ECMP` using M/M/1 queuing delay and tail-drop packet loss modeling.",
      "Pure stdlib binary `libpcap` (`0xa1b2c3d4`) `.pcap` generator with RFC 1071 IPv4/UDP/TCP header checksums for direct Wireshark inspection.",
      "Read-only SQL RCA runner connected to live Railway MySQL 9.7.4 with a 6-view React 18 + TypeScript NOC console.",
      "Presented at Smart India Hackathon 2025 with live production deployment across Vercel and Railway.",
    ],
    whatILearned: [
      "Translating textbook networking equations (M/M/1 queuing, RFC 1071 checksums) into fast, deterministic C++17 code.",
      "Packaging a native compiled binary cleanly inside a containerized FastAPI service deployed to Railway.",
      "Designing dense NOC telemetry tables and topology filters so failures read clearly in under 5 seconds.",
    ],
    metrics: [
      { label: "Nodes", value: "512" },
      { label: "Links", value: "1,256" },
      { label: "Engine", value: "C++17 -O3" },
      { label: "Database", value: "MySQL 9.7.4" },
    ],
    stack: [
      "C++17",
      "Python",
      "FastAPI",
      "MySQL 9.7",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Linux",
      "Wireshark / libpcap",
      "Docker",
      "GitHub Actions",
    ],
    links: [
      { label: "Live Console", url: "https://netdiag-sim.vercel.app/", type: "live" },
      { label: "API Docs", url: "https://netdiag-api-production.up.railway.app/docs", type: "docs" },
      { label: "GitHub", url: "https://github.com/cs-abhishek/netdiag-sim", type: "github" },
    ],
    mermaid: `flowchart LR
  UI["React 18 NOC Console\\n(Vercel · 6 Views)"] -->|REST / Telemetry| API["FastAPI Gateway\\n(Railway)"]
  API -->|Subprocess / JSON| CPP["C++17 Engine (-O3)\\n512 Nodes · 1,256 Links"]
  CPP -->|OSPF vs ECMP| MODEL["M/M/1 Queuing\\n& Tail-Drop Model"]
  CPP -->|0xa1b2c3d4 + RFC 1071| PCAP["libpcap Export\\n(.pcap for Wireshark)"]
  API -->|Read-Only SQL RCA| DB[("Railway MySQL 9.7.4")]`,
  },
  {
    id: "hybridbridge",
    title: "HybridBridge",
    subtitle: "AWS & On-Premises Hybrid Infrastructure Automation & Resiliency Suite",
    role: "Cloud Infrastructure & Full-Stack Builder",
    date: "Nov 2026",
    status: "LIVE",
    lenses: ["cloud", "systems", "fullstack"],
    lensOrder: { all: 2, cloud: 1, systems: 2, fullstack: 3, ai: 6 },
    image: "/images/project-hybridbridge.jpg",
    featured: true,
    summary:
      "Hybrid cloud control plane bridging simulated VirtualBox Linux and Hyper-V Windows Server endpoints with AWS VPC (`10.42.0.0/16`), complete with X.509 PKI, IAM auditing, SHA-256 backup verification, Kubernetes manifests, and 4 incident runbooks.",
    problem:
      "Teams migrating workloads between on-premises Windows/Linux servers and AWS VPCs face configuration drift, unverified database backups, overly permissive IAM policies, and fragmented incident response procedures.",
    solution:
      "Built a dual-mode (`AWS_MODE=local | live_aws`) hybrid infrastructure automation suite unifying certificate lifecycle management, least-privilege IAM audits, automated `pg_dump` backup integrity verification, Kubernetes NetworkPolicies/probes, and a React observability console.",
    highlights: [
      "Models VirtualBox Linux & Hyper-V Windows Server endpoints connected to AWS VPC (`10.42.0.0/16`) with seamless `AWS_MODE=local | live_aws` toggle.",
      "Cross-platform RSA-4096 X.509 Root CA & leaf certificate generator automating mutual TLS readiness.",
      "Automated least-privilege IAM policy auditor enforcing `aws:SecureTransport` and surfacing risky wildcards.",
      "`pg_dump` + gzip + SHA-256 backup, checksum verification, and dry-run restore automation pipeline.",
      "Kubernetes readiness/liveness probes, NetworkPolicy, and CronJob manifests paired with Draw.io/Mermaid blueprints, runbooks (`RB-001`–`RB-004`), and a 5-job CI/CD pipeline.",
    ],
    whatILearned: [
      "Designing cloud automation with a safe local emulation mode (`AWS_MODE=local`) before touching live IAM/VPC resources.",
      "Automating cryptographic verification (X.509 chains and SHA-256 backup manifests) across both Bash and PowerShell.",
      "Writing concise incident response runbooks that stay actionable under pressure.",
    ],
    metrics: [
      { label: "VPC CIDR", value: "10.42.0.0/16" },
      { label: "PKI Key", value: "RSA-4096" },
      { label: "Runbooks", value: "RB-001..004" },
      { label: "CI/CD Jobs", value: "5 Stages" },
    ],
    stack: [
      "AWS (EC2, S3, IAM, VPC, CloudWatch)",
      "Python",
      "FastAPI",
      "Bash",
      "PowerShell",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "X.509 TLS",
      "React",
      "TypeScript",
      "GitHub Actions",
    ],
    links: [{ label: "Live Console", url: "https://hybridbridge-wheat.vercel.app/", type: "live" }],
    repoNote: "Source repository is private; architecture & live console are publicly accessible.",
    mermaid: `flowchart LR
  subgraph ONPREM["On-Premises Endpoints"]
    LNX["VirtualBox Linux\\n(Bash / systemd)"]
    WIN["Hyper-V Windows Server\\n(PowerShell)"]
  end
  subgraph BRIDGE["HybridBridge Control Plane"]
    PKI["RSA-4096 X.509 CA\\n& IAM Auditor"]
    BKP["pg_dump + gzip\\nSHA-256 Verify/Restore"]
    API["FastAPI + React UI\\nAWS_MODE=local | live_aws"]
  end
  subgraph AWS["AWS VPC 10.42.0.0/16"]
    EC2["EC2 / K8s NetworkPolicy\\nProbes & CronJobs"]
    S3["S3 Backups & CloudWatch"]
  end
  LNX -->|mTLS| PKI
  WIN -->|mTLS| PKI
  PKI --> API
  BKP --> S3
  API --> EC2`,
  },
  {
    id: "vrikshup",
    title: "Vrikshup",
    subtitle: "Hyperlocal Curated Botanical Gifting Marketplace (vrikshup.in)",
    role: "Full-Stack Architect",
    date: "Oct – Dec 2026",
    status: "ACTIVE BUILD",
    lenses: ["fullstack"],
    lensOrder: { all: 3, fullstack: 2, cloud: 5, systems: 7, ai: 7 },
    image: "/images/project-vrikshup.svg",
    featured: true,
    summary:
      "Multi-actor hyperlocal commerce platform combining a curated botanical gifting storefront, magic-link vendor portals, OTP-verified Open Box Delivery workflows, and Razorpay checkout.",
    problem:
      "Local nurseries and botanical gift curators lack modern multi-vendor logistics tooling, leading to fragile deliveries, poor order transparency, and high friction during vendor onboarding.",
    solution:
      "Architected a full-stack Next.js and TypeScript marketplace with role-segregated portals, Zustand client state, MongoDB persistence, Firebase authentication/magic links, Razorpay payments, and delivery-time OTP Open Box verification.",
    highlights: [
      "Customer storefront engineered with Next.js App Router, Tailwind CSS, Shadcn UI, and Zustand.",
      "Passwordless magic-link vendor onboarding and fulfillment portals for local botanical partners.",
      "Open Box Delivery state machine secured by one-time verification codes (OTP) on handoff.",
      "Integrated Razorpay checkout workflow backed by MongoDB and Firebase services.",
    ],
    whatILearned: [
      "Modeling multi-actor order states cleanly across customers, local vendors, and delivery confirmation.",
      "Balancing snappy Zustand storefront state with authoritative server/webhook payment reconciliation.",
    ],
    metrics: [
      { label: "Actors", value: "3 Portals" },
      { label: "Checkout", value: "Razorpay" },
      { label: "Delivery", value: "OTP Open Box" },
      { label: "Domain", value: "vrikshup.in" },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Zustand",
      "MongoDB",
      "Firebase",
      "Razorpay",
    ],
    links: [],
    repoNote: "Active commercial build — architecture case study documented here.",
    mermaid: `flowchart LR
  CUST["Customer Storefront\\nNext.js + Zustand"] -->|Checkout| RZP["Razorpay Gateway"]
  CUST -->|Orders| DB[("MongoDB")]
  VENDOR["Magic-Link Vendor Portal\\nFirebase Auth"] -->|Fulfillment| DB
  DB -->|Dispatch| OBD["Open Box Delivery\\nOTP Verification"]
  RZP -->|Webhook Status| DB`,
  },
  {
    id: "algoviz-studio",
    title: "AlgoViz Studio",
    subtitle: "Interactive DSA Visualizer & Algorithm Practice Lab",
    role: "Creator & Full-Stack Developer",
    date: "Nov – Dec 2026",
    status: "COMPLETED",
    lenses: ["fullstack", "systems"],
    lensOrder: { all: 4, fullstack: 4, systems: 3, cloud: 7, ai: 5 },
    image: "/images/project-algoviz-studio.jpg",
    summary:
      "Step-by-step algorithm execution snapshot engine covering sorting, trees, graphs, and dynamic programming paired with complexity breakdowns, debugging sandboxes, test suites, and dual C++/Java implementations.",
    problem:
      "Static textbook pseudocode obscures pointer swaps, recursion stacks, and DP state transitions, slowing intuition building during systems and interview preparation.",
    solution:
      "Built an interactive React + TypeScript execution snapshot visualizer backed by Node.js/Express.js APIs that records deterministic step frames for stepping forward/backward through sorting, tree, graph, and DP algorithms alongside dual C++/Java reference code.",
    highlights: [
      "Deterministic step-by-step execution snapshot engine supporting forward/back playback and speed control.",
      "Covers sorting, binary/balanced trees, graph traversals, shortest paths, and dynamic programming tables.",
      "Side-by-side time/space complexity analysis, debugging sandbox, and curated test suites.",
      "Dual C++ and Java reference implementations aligned directly to visual execution frames.",
    ],
    whatILearned: [
      "Separating algorithm execution from rendering via immutable state snapshots makes scrubbing effortless.",
      "Keeping C++ and Java reference implementations strictly synced with visual state invariants.",
    ],
    metrics: [
      { label: "Domains", value: "4 Core Tracks" },
      { label: "Languages", value: "C++ & Java" },
      { label: "Playback", value: "Step Snapshots" },
      { label: "Backend", value: "Node / Express" },
    ],
    stack: ["React", "TypeScript", "CSS3", "Node.js", "Express.js", "C++", "Java"],
    links: [],
    repoNote: "Case study & architectural breakdown documented on this page.",
    mermaid: `flowchart LR
  INPUT["Problem Input\\n& Test Suite"] --> ENG["Snapshot Engine\\nStep State Recorder"]
  ENG --> VIZ["Interactive Stage\\nSort · Trees · Graphs · DP"]
  VIZ --> DBG["Complexity Panel\\n& Dual C++/Java Code"]
  API["Node.js / Express API"] --> INPUT`,
  },
  {
    id: "arc-capstone",
    title: "Iterative Code Synthesis for Fluid Intelligence",
    subtitle: "ARC Prize 2026 / Kaggle Multi-Iteration Reasoning Engine (7th-Sem Capstone)",
    role: "Lead Researcher & Developer",
    date: "Aug – Dec 2026",
    status: "CAPSTONE RESEARCH",
    lenses: ["ai", "systems"],
    lensOrder: { all: 5, ai: 1, systems: 4, fullstack: 7, cloud: 8 },
    image: "/images/project-arc-capstone.jpg",
    featured: true,
    summary:
      "B.Tech 7th-semester research capstone exploring multi-iteration program synthesis for ARC Prize 2026 abstract reasoning tasks using grid-to-text translation, isolated Python execution sandboxes, and critic-guided self-correction targeting IEEE/Scopus publication.",
    problem:
      "Single-shot LLM generation struggles on abstract spatial-transformation puzzles like ARC because symbolic hypotheses fail silently without grounded execution feedback against training pairs.",
    solution:
      "Designed a closed-loop architecture translating 2D integer grids into structured symbolic text, synthesizing candidate Python transform functions, running them inside an isolated sandbox critic, and feeding pixel-level diff diagnostics back into the next synthesis iteration.",
    highlights: [
      "Structured grid-to-text encoder preserving symmetry, object adjacency, color counts, and bounding-box geometry.",
      "Isolated Python execution sandbox evaluating candidate hypotheses strictly against ARC input/output training grids.",
      "Iterative self-correction critic loop surfacing mismatch diagnostics to refine program logic across rounds.",
      "Structured as B.Tech 7th-Semester Capstone targeting IEEE/Scopus venue publication.",
    ],
    whatILearned: [
      "Structured representation (objects + bounding boxes) drastically outperforms raw integer dumps for spatial reasoning.",
      "Concrete execution diffs beat generic retry prompts when guiding iterative code repair.",
    ],
    metrics: [
      { label: "Benchmark", value: "ARC Prize 2026" },
      { label: "Loop", value: "Critic-Guided" },
      { label: "Runtime", value: "Python Sandbox" },
      { label: "Target", value: "IEEE / Scopus" },
    ],
    stack: ["Python 3", "AI Agents", "Grid-to-Text Translation", "Execution Sandbox", "Kaggle"],
    links: [],
    repoNote: "Active capstone research targeting IEEE/Scopus submission.",
    mermaid: `flowchart LR
  GRID["ARC 2D Input/Output\\nTraining Grids"] --> ENC["Grid-to-Text\\nSymbolic Encoder"]
  ENC --> GEN["Code Synthesizer\\nCandidate Python Fn"]
  GEN --> SBX["Isolated Python\\nExecution Sandbox"]
  SBX --> CRIT["Critic & Diff Analyzer"]
  CRIT -->|Pass| OUT["Verified Transform\\nfor Test Grid"]
  CRIT -->|Mismatch Diagnostics| GEN`,
  },
  {
    id: "global-news-pulse",
    title: "Global News Pulse",
    subtitle: "AI-Powered Semantic News Search & Synthesis Dashboard",
    role: "Developer",
    date: "Mar 2026",
    status: "COMPLETED",
    lenses: ["ai", "fullstack"],
    lensOrder: { all: 6, ai: 2, fullstack: 5, cloud: 6, systems: 8 },
    image: "/images/project-global-news-pulse.jpg",
    summary:
      "Real-time semantic trend analyzer combining Endee high-performance vector search with low-latency Groq LLM synthesis inside an interactive Streamlit dashboard.",
    problem:
      "Keyword-based news feeds miss semantically related breaking events and bury cross-source context inside dozens of fragmented headlines.",
    solution:
      "Built a dense vector retrieval pipeline backed by Endee Vector DB paired with Groq API inference to cluster emerging topics and generate concise query-driven syntheses in near real time.",
    highlights: [
      "Semantic embedding and similarity retrieval orchestrated on Endee Vector DB.",
      "High-speed LLM synthesis powered by Groq API for structured, query-focused summaries.",
      "Interactive Streamlit UI enabling rapid exploration across clustered news trends.",
    ],
    whatILearned: [
      "Tuning retrieval chunking and top-K context reduces hallucination while keeping synthesis latency low.",
      "Endee's fast vector indexing makes interactive semantic exploration feel instantaneous.",
    ],
    metrics: [
      { label: "Vector DB", value: "Endee" },
      { label: "Inference", value: "Groq API" },
      { label: "UI Layer", value: "Streamlit" },
      { label: "Mode", value: "Semantic RAG" },
    ],
    stack: ["Python", "Endee Vector DB", "Groq API", "Streamlit"],
    links: [{ label: "GitHub", url: "https://github.com/cs-abhishek/endee", type: "github" }],
    mermaid: `flowchart LR
  NEWS["Live News Articles"] --> EMB["Embedding Pipeline"]
  EMB --> VDB[("Endee Vector DB")]
  Q["User Query"] --> VDB
  VDB -->|Top-K Semantic Context| LLM["Groq LLM Synthesis"]
  LLM --> UI["Streamlit Trend Dashboard"]`,
  },
  {
    id: "moonfo",
    title: "Moonfo",
    subtitle: "India-Focused Freelance Marketplace Web Platform",
    role: "Product & Frontend Engineer",
    date: "Oct 2026",
    status: "ACTIVE BUILD",
    lenses: ["fullstack"],
    lensOrder: { all: 7, fullstack: 6, cloud: 8, systems: 6, ai: 8 },
    image: "/images/project-moonfo.jpg",
    summary:
      "Modern Next.js App Router freelance platform tailored for Indian clients and independent builders with streamlined Firebase authentication and responsive Tailwind UI architecture.",
    problem:
      "Global freelance marketplaces impose steep fees and complex onboarding workflows poorly tuned to regional Indian freelance collaborations.",
    solution:
      "Built a lightweight, responsive marketplace foundation using Next.js App Router, TypeScript, Tailwind CSS, and Firebase Auth designed for fast discovery and low-friction onboarding.",
    highlights: [
      "Built on modern Next.js App Router with modular TypeScript component architecture.",
      "Firebase Authentication powering secure onboarding and session workflows.",
      "Responsive Tailwind UI tailored for India-first freelance use cases.",
    ],
    whatILearned: [
      "Structuring App Router layouts and auth guards cleanly for fast initial page loads.",
      "Designing focused onboarding steps that reduce drop-off on mobile connections.",
    ],
    metrics: [
      { label: "Framework", value: "Next.js App Router" },
      { label: "Auth", value: "Firebase Auth" },
      { label: "Language", value: "TypeScript" },
      { label: "Focus", value: "India Workflows" },
    ],
    stack: ["Next.js", "TypeScript", "Firebase Auth", "Tailwind CSS"],
    links: [],
    repoNote: "Active build — architecture & product flow documented here.",
    mermaid: `flowchart LR
  USER["Client / Freelancer"] --> APP["Next.js App Router\\nTypeScript + Tailwind"]
  APP --> AUTH["Firebase Auth"]
  APP --> FLOW["Discovery & Project\\nWorkflow Views"]`,
  },
  {
    id: "train-traffic-control",
    title: "AI-Powered Train Traffic Control System",
    subtitle: "Smart India Hackathon 2025 Optimization Prototype",
    role: "Prototype Developer",
    date: "Sept 2025",
    status: "SIH 2025 PROTOTYPE",
    lenses: ["ai", "systems"],
    lensOrder: { all: 8, ai: 3, systems: 5, cloud: 4, fullstack: 8 },
    image: "/images/project-train-traffic.jpg",
    summary:
      "Smart India Hackathon 2025 prototype exploring intelligent scheduling, precedence optimization, and conflict resolution for dense multi-corridor railway traffic.",
    problem:
      "Shared railway corridors face cascading delay propagation when express, passenger, and freight trains compete for limited track sections and platform blocks.",
    solution:
      "Prototyped a Python optimization and simulation engine modeling block occupancy, train priorities, and dynamic conflict resolution to reduce corridor wait conflicts.",
    highlights: [
      "Models multi-train corridor blocks, headway constraints, and priority-aware dispatch rules.",
      "Simulates conflict detection and resolution scenarios for Smart India Hackathon 2025 evaluation.",
      "Clean modular Python simulation code designed for rapid scenario experimentation.",
    ],
    whatILearned: [
      "Modeling discrete block-occupancy constraints clearly makes conflict detection tractable under tight hackathon timelines.",
      "Presenting scheduling trade-offs visually helps non-engineers verify dispatch decisions quickly.",
    ],
    metrics: [
      { label: "Event", value: "SIH 2025" },
      { label: "Core", value: "Python Sim" },
      { label: "Focus", value: "Scheduling" },
      { label: "Scope", value: "Conflict Opt." },
    ],
    stack: ["Python", "Optimization Logic", "Traffic Simulation"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/cs-abhishek/Railway-Traffic-Optimization-System",
        type: "github",
      },
    ],
    mermaid: `flowchart LR
  DATA["Corridor Schedule\\n& Track Blocks"] --> DET["Conflict Detector\\nHeadway & Overlap"]
  DET --> OPT["Priority-Aware\\nOptimization Engine"]
  OPT --> SIM["Traffic Simulation\\nDispatch Timeline"]`,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "cortexa",
    company: "Cortexa Private Limited",
    location: "Sector 63, Noida, UP",
    role: "Software Developer Intern (Full-Time) — Frontend & Enterprise Web Architecture",
    duration: "Aug 1, 2026 – Nov 29, 2026",
    shortYear: "2026",
    mode: "On-site · Full-Time",
    summary:
      "Delivered production enterprise React.js, Next.js, and TypeScript modules integrated across 30+ RESTful APIs with a focus on performance, reliability, and clean cross-team hand-off.",
    bullets: [
      "Delivered production enterprise React.js, Next.js & TypeScript web modules integrated across 30+ RESTful APIs.",
      "Analyzed payload bottlenecks and runtime telemetry to improve UI responsiveness and operational reliability.",
      "Diagnosed cross-layer Windows/Linux integration issues using Postman and server logs across staging and production workflows.",
      "Collaborated across engineering, QA & product teams in Jira and Git/GitHub, authoring clear technical documentation and hand-off guides.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "REST APIs", "Postman", "Jira", "Git/GitHub", "Linux/Windows"],
    environment: "Enterprise Web · 30+ APIs",
    lenses: ["fullstack", "systems"],
  },
  {
    id: "devs-lane",
    company: "Devs Lane",
    location: "Remote",
    role: "Core Developer Intern",
    duration: "Apr 2025 – Jul 2025",
    shortYear: "2025",
    mode: "Remote",
    summary:
      "Engineered cloud-hosted backend services on AWS and Linux spanning polyglot databases, deployment automation, and query latency optimization.",
    bullets: [
      "Engineered and maintained cloud-hosted backend services deployed on AWS (EC2, S3) and Linux managing PostgreSQL, MySQL, and MongoDB data flows.",
      "Automated deployment checks and environment configuration workflows using Bash, Python & Docker.",
      "Optimized database indexing and query paths across high-frequency reads, cutting retrieval latency by 20%.",
    ],
    stack: ["AWS (EC2, S3)", "Linux", "PostgreSQL", "MySQL", "MongoDB", "Bash", "Python", "Docker"],
    environment: "Cloud Backend · -20% Latency",
    lenses: ["cloud", "fullstack", "systems"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend & Full-Stack",
    description: "Production React/Next.js architecture, type-safe state, and clean UI craft.",
    lenses: ["fullstack"],
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Shadcn UI",
      "Zustand",
      "HTML5 / CSS3",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    title: "Backend, APIs & Data",
    description: "REST services, FastAPI/Node gateways, SQL/NoSQL modeling, and vector stores.",
    lenses: ["fullstack", "cloud"],
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "RESTful APIs",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase",
      "Razorpay",
      "Vector DBs (Endee)",
    ],
  },
  {
    id: "systems",
    title: "Systems & Languages",
    description: "Low-level C++17 engines, strong CS fundamentals, scripting, and problem solving.",
    lenses: ["systems", "ai"],
    skills: [
      "C++17",
      "Java",
      "Python 3",
      "SQL",
      "Bash Scripting",
      "PowerShell",
      "Data Structures & Algorithms",
      "OOP",
    ],
  },
  {
    id: "cloud",
    title: "Cloud, Infra & Security",
    description: "Hybrid VPC blueprints, containers, PKI/TLS, packet capture & CI/CD.",
    lenses: ["cloud", "systems"],
    skills: [
      "AWS (EC2, S3, IAM, VPC, CloudWatch)",
      "Docker",
      "Kubernetes",
      "Linux (Ubuntu/RHEL, systemd)",
      "Windows Server (Hyper-V)",
      "VirtualBox",
      "TCP/IP",
      "Wireshark / libpcap",
      "X.509 / TLS",
      "IAM / RBAC",
      "CI/CD (GitHub Actions)",
    ],
  },
  {
    id: "ai",
    title: "AI, Testing & Tooling",
    description: "RAG pipelines, agentic code synthesis, API verification, and technical authoring.",
    lenses: ["ai", "fullstack", "cloud"],
    skills: [
      "Groq API",
      "Vector Search / RAG",
      "Iterative Code Synthesis",
      "Git / GitHub",
      "Postman",
      "Jira",
      "LaTeX / Overleaf",
      "Draw.io",
      "Mermaid",
      "Software Testing",
    ],
  },
];

export const RESEARCH: ResearchItem[] = [
  {
    id: "ieee-enterprise-web",
    title:
      "Hybrid Rendering, Asynchronous State Memoization, and Payload Optimization in Enterprise React.js and Next.js Web Architectures: An Empirical Industrial Case Study",
    venue: "IEEE-Formatted Empirical Case Study",
    date: "Oct – Dec 2026",
    status: "Manuscript Prepared",
    description:
      "Empirical industrial study derived from production engineering work at Cortexa Private Limited examining rendering strategies, async memoization, and API payload optimization.",
    tags: ["Next.js", "React.js", "Performance", "Empirical Study"],
  },
  {
    id: "ieee-arch-2",
    title: "Technical Architecture Manuscript (Second IEEE-Formatted Paper)",
    venue: "IEEE-Formatted Technical Manuscript",
    date: "Oct 2026",
    status: "Manuscript Prepared",
    description:
      "Second systems and architecture-focused IEEE-formatted technical paper authored during the Fall 2026 engineering cycle.",
    tags: ["Systems Architecture", "LaTeX", "IEEE Format"],
  },
  {
    id: "arc-paper",
    title: "Iterative Code Synthesis for Fluid Intelligence (ARC Prize 2026)",
    venue: "B.Tech 7th-Sem Capstone · Target IEEE / Scopus",
    date: "Aug – Dec 2026",
    status: "In Progress",
    description:
      "Investigates grid-to-text representation, isolated Python execution sandboxes, and critic-guided self-correction loops for abstract reasoning benchmarks.",
    tags: ["ARC Prize 2026", "Program Synthesis", "AI Agents", "Sandbox Critic"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Galgotias University",
    location: "Greater Noida, UP",
    degree: "B.Tech in Computer Science & Engineering",
    period: "2023 – 2027",
    score: "CGPA: 7.3 / 10.0",
    coursework: [
      "Operating Systems (Linux & Windows)",
      "Computer Networks",
      "Computer Organization & Architecture",
      "DBMS (SQL)",
      "Data Structures & Algorithms",
      "Software Engineering",
    ],
  },
  {
    institution: "Modern Public School",
    location: "Motihari",
    degree: "Class XII · CBSE",
    period: "2021",
    score: "72%",
  },
  {
    institution: "St. Xavier's Higher Secondary School",
    location: "Bettiah",
    degree: "Class X · CBSE",
    period: "2019",
    score: "79%",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "1st Place — 6th Technovation Hackathon",
    detail: "Sharda University",
    date: "Jan 2025",
    category: "Hackathon",
  },
  {
    title: "Smart India Hackathon 2025",
    detail: "Architecture Presenter & Prototype Developer",
    date: "Sept 2025",
    category: "Hackathon",
  },
  {
    title: "400+ Problems Solved",
    detail: "LeetCode & GeeksforGeeks (Java, Python, C++ & SQL)",
    category: "DSA",
  },
  {
    title: "Postman API Fundamentals Student Expert",
    detail: "Verified API testing & workflow certification",
    date: "Feb 2025",
    category: "Certification",
  },
  {
    title: "SWAYAM-NPTEL Software Testing",
    detail: "Structured verification & QA methodologies",
    category: "Certification",
  },
  {
    title: "Google Cloud Arcade",
    detail: "Hands-on cloud infrastructure & GCP labs",
    category: "Cloud",
  },
  {
    title: "GATE CSE 2027 Candidate",
    detail: "Active prep in OS, Computer Networks, COA & DBMS",
    category: "Exam",
  },
  {
    title: "India AI Impact Summit 2026 Attendee",
    detail: "Bharat Mandapam, New Delhi",
    date: "Feb 2026",
    category: "Event",
  },
];

export const PHOTOGRAPHY_SLOTS: PhotoSlotItem[] = [
  {
    id: "photo-1",
    title: "Lunar Terminator Study",
    meta: "Canon EOS 1300D · 55–250mm · RAW",
    image: "/images/photo-lunar-1.jpg",
    note: "Drop export at public/images/photo-lunar-1.jpg",
  },
  {
    id: "photo-2",
    title: "Waxing Crescent & Cloud Layer",
    meta: "Canon EOS 1300D · 250mm · Low-Light",
    image: "/images/photo-lunar-2.jpg",
    note: "Drop export at public/images/photo-lunar-2.jpg",
  },
  {
    id: "photo-3",
    title: "Night Sky Optics",
    meta: "Canon EOS 1300D · 50mm · Long Exposure",
    image: "/images/photo-lunar-3.jpg",
    note: "Drop export at public/images/photo-lunar-3.jpg",
  },
];

export const CREATIVE_DISCIPLINES = [
  {
    title: "DSLR Astrophotography & Night Optics",
    detail:
      "RAW lunar and low-light captures using Canon EOS 1300D (50mm & 55–250mm telephoto), post-processed in Adobe Lightroom.",
    tools: ["Canon EOS 1300D", "50mm", "55–250mm Telephoto", "Adobe Lightroom"],
  },
  {
    title: "Visual Design & Video Editing",
    detail:
      "Event brand graphics, print standees, motion edits, and visual storytelling crafted with clean editorial restraint.",
    tools: ["Adobe Photoshop", "Canva Pro", "DaVinci Resolve"],
  },
];
