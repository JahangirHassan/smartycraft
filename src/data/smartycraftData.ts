export type CaseStudyKey =
  | "vibeo"
  | "nextcall"
  | "teamsync"
  | "cloudvoice"
  | "mousewait"
  | "voip";

export type SocialIconKey =
  | "facebook"
  | "linkedin"
  | "x"
  | "instagram"
  | "youtube";

export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
  ctaLabel: string;
  consultationTopic: string;
  image: string;
  fallbackImage: string;
  stickyTop: string;
  zIndex: number;
  cardClass: string;
  badgeClass: string;
  titleClass: string;
  descClass: string;
  borderClass: string;
  tagClass: string;
  buttonClass: string;
  imageBgClass: string;
}

export interface MetricItem {
  value: string;
  line1: string;
  line2: string;
}

export interface CaseStudyItem {
  key: CaseStudyKey;
  title: string;
  dotColor: string;
  category: string;
  headline: string;
  image: string;
  fallbackImage: string;
  summary: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  column: 1 | 2 | 3;
  heightClass: string;
  showCategoryTop?: boolean;
}

export interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  image: string;
  fallbackImage: string;
  alt: string;
  caseStudyKey: CaseStudyKey;
  tags: string[];
}

export interface BlogArticle {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  fallbackImage: string;
}

export interface FooterServiceLink {
  label: string;
  href: string;
  topic?: string;
}

export interface SocialLinkItem {
  name: string;
  href: string;
  icon: SocialIconKey;
}

export const NAV_LINKS = [
  { id: "hero-section", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Case Studies" },
  { id: "blogs", label: "Insights" },
  { id: "contact", label: "Contact" },
];

export const CONSULTATION_TOPICS = [
  "General Consultation",
  "AI & Machine Learning",
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "E-Commerce Solutions",
  "Cloud & DevOps",
  "ERP & Enterprise Systems",
  "FinTech & Digital Banking",
  "CRM & Workflow Automation",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-ml",
    badge: "Intelligent Systems",
    title: "AI & Machine Learning",
    description:
      "We deliver cutting-edge AI solutions that transform complex data into actionable intelligence.",
    tags: ["Custom ML Models", "Generative AI Pipelines", "Predictive Analytics"],
    ctaLabel: "Learn About AI & Machine Learning",
    consultationTopic: "AI & Machine Learning",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
    fallbackImage:
      "https://placehold.co/900x700/09090b/38bdf8?text=AI+%26+Machine+Learning",
    stickyTop: "6.5rem",
    zIndex: 1,
    cardClass: "bg-[#09090b] text-white border border-zinc-800",
    badgeClass: "bg-white/10 text-white border border-white/20",
    titleClass: "text-white",
    descClass: "text-zinc-300",
    borderClass: "border-white/15",
    tagClass: "bg-white/10 text-zinc-300 border border-white/10",
    buttonClass: "bg-white hover:bg-zinc-100 text-slate-950",
    imageBgClass: "bg-zinc-900",
  },
  {
    id: "web-dev",
    badge: "Enterprise Web Systems",
    title: "Web Development",
    description:
      "High-performance, secure, and scalable web solutions tailored to your business needs.",
    tags: ["Full-Stack Web Apps", "Headless Micro-Frontends", "Multi-Tenant SaaS"],
    ctaLabel: "Learn About Web Development",
    consultationTopic: "Web Development",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85",
    fallbackImage:
      "https://placehold.co/900x700/0284c7/ffffff?text=Web+Development",
    stickyTop: "7.5rem",
    zIndex: 2,
    cardClass: "bg-[#0284c7] text-white border border-sky-500",
    badgeClass: "bg-white/20 text-white border border-white/30",
    titleClass: "text-white",
    descClass: "text-blue-100",
    borderClass: "border-white/20",
    tagClass: "bg-white/15 text-white border border-white/20",
    buttonClass: "bg-white hover:bg-blue-50 text-slate-950",
    imageBgClass: "bg-sky-900",
  },
  {
    id: "mobile-dev",
    badge: "Native & Cross-Platform",
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps designed for exceptional user experiences.",
    tags: [
      "Native iOS (Swift)",
      "Native Android (Kotlin)",
      "Cross-Platform (Flutter / React Native)",
    ],
    ctaLabel: "Learn About Mobile App Development",
    consultationTopic: "Mobile App Development",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=85",
    fallbackImage:
      "https://placehold.co/900x700/e2e8f0/0f172a?text=Mobile+App+Development",
    stickyTop: "8.5rem",
    zIndex: 3,
    cardClass: "bg-[#e2e8f0] text-slate-950 border border-zinc-300",
    badgeClass: "bg-slate-900/10 text-slate-900 border border-slate-900/15",
    titleClass: "text-slate-950",
    descClass: "text-zinc-700",
    borderClass: "border-slate-900/10",
    tagClass: "bg-white/70 text-slate-800 border border-zinc-300/60",
    buttonClass: "bg-slate-950 hover:bg-slate-800 text-white",
    imageBgClass: "bg-slate-300",
  },
  {
    id: "ui-ux",
    badge: "Human-Centered Design",
    title: "UI/UX Design",
    description:
      "Human-centered design that balances aesthetic beauty with functional clarity.",
    tags: ["Design Systems", "High-Fidelity Prototypes", "User Journey Maps"],
    ctaLabel: "Learn About UI/UX Design",
    consultationTopic: "UI/UX Design",
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85",
    fallbackImage:
      "https://placehold.co/900x700/cbd5e1/0f172a?text=UI%2FUX+Design",
    stickyTop: "9.5rem",
    zIndex: 4,
    cardClass: "bg-[#cbd5e1] text-slate-950 border border-slate-300",
    badgeClass: "bg-slate-900/10 text-slate-900 border border-slate-900/15",
    titleClass: "text-slate-950",
    descClass: "text-zinc-700",
    borderClass: "border-slate-900/10",
    tagClass: "bg-white/70 text-slate-800 border border-slate-300/80",
    buttonClass: "bg-slate-950 hover:bg-slate-800 text-white",
    imageBgClass: "bg-slate-400",
  },
  {
    id: "ecommerce",
    badge: "Modern Commerce",
    title: "E-Commerce Solutions",
    description:
      "Scalable e-commerce platforms and headless storefronts engineered for high conversion.",
    tags: [
      "Headless Storefronts",
      "Custom Shopify Plus Themes",
      "Multi-Currency Gateways",
    ],
    ctaLabel: "Learn About E-Commerce Solutions",
    consultationTopic: "E-Commerce Solutions",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    fallbackImage:
      "https://placehold.co/900x700/ffffff/0f172a?text=E-Commerce+Solutions",
    stickyTop: "10.5rem",
    zIndex: 5,
    cardClass: "bg-[#ffffff] text-slate-950 border border-zinc-200/90",
    badgeClass: "bg-zinc-100 text-slate-900 border border-zinc-200",
    titleClass: "text-slate-950",
    descClass: "text-zinc-600",
    borderClass: "border-zinc-200",
    tagClass: "bg-zinc-100 text-zinc-700 border border-zinc-200/80",
    buttonClass: "bg-slate-950 hover:bg-slate-800 text-white",
    imageBgClass: "bg-zinc-100",
  },
];

export const METRICS: MetricItem[] = [
  { value: "7+", line1: "Years delivering", line2: "digital products" },
  { value: "50+", line1: "Products launched", line2: "for ambitious teams" },
  { value: "12+", line1: "Industries", line2: "transformed" },
  { value: "92%", line1: "Of clients return for", line2: "long-term partnerships" },
];

export const CASE_STUDIES: Record<CaseStudyKey, CaseStudyItem> = {
  vibeo: {
    key: "vibeo",
    title: "Vibeo",
    dotColor: "bg-sky-400",
    category: "Social & Media Platform",
    headline: "AI-curated social discovery & real-time content streaming",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=85",
    fallbackImage:
      "https://placehold.co/1000x800/0f172a/38bdf8?text=Vibeo+Case+Study",
    summary:
      "We partnered with Vibeo to architect a low-latency video discovery and creator monetization ecosystem powered by real-time behavioral recommendation models.",
    metrics: [
      { value: "3.4x", label: "Session Retention" },
      { value: "42ms", label: "Feed Latency" },
      { value: "1.2M+", label: "Monthly Active Users" },
    ],
    tags: ["AI Recommendations", "React Native", "Edge Streaming"],
    column: 1,
    heightClass: "h-[360px] sm:h-[400px] lg:h-[430px]",
    showCategoryTop: true,
  },
  nextcall: {
    key: "nextcall",
    title: "NextCall",
    dotColor: "bg-emerald-400",
    category: "AI Telecom & CRM",
    headline: "Automated enterprise call routing & live sentiment intelligence",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    fallbackImage:
      "https://placehold.co/1000x800/0f172a/34d399?text=NextCall+Case+Study",
    summary:
      "An intelligent cloud telephony suite featuring real-time speech-to-text transcription, automated lead scoring, and instant CRM webhook synchronization.",
    metrics: [
      { value: "68%", label: "Faster Routing" },
      { value: "99.99%", label: "Voice Uptime" },
      { value: "45%", label: "Agent Productivity" },
    ],
    tags: ["Generative AI", "WebRTC", "Enterprise SaaS"],
    column: 1,
    heightClass: "h-[360px] sm:h-[400px] lg:h-[430px]",
    showCategoryTop: true,
  },
  teamsync: {
    key: "teamsync",
    title: "TeamSync",
    dotColor: "bg-amber-400",
    category: "Enterprise Productivity",
    headline: "Distributed workforce orchestration & sprint analytics",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
    fallbackImage:
      "https://placehold.co/1000x700/0f172a/fbbf24?text=TeamSync+Case+Study",
    summary:
      "A unified workspace platform connecting engineering velocity metrics, async standups, and automated resource forecasting for distributed product organizations.",
    metrics: [
      { value: "30%", label: "Sprint Predictability" },
      { value: "12k+", label: "Daily Teams" },
      { value: "4.9/5", label: "User Satisfaction" },
    ],
    tags: ["Next.js", "Predictive Analytics", "Design System"],
    column: 2,
    heightClass: "h-[240px] sm:h-[260px] lg:h-[280px]",
    showCategoryTop: false,
  },
  cloudvoice: {
    key: "cloudvoice",
    title: "CloudVoice",
    dotColor: "bg-cyan-400",
    category: "Cloud Infrastructure",
    headline: "Ultra-low latency global WebRTC voice infrastructure",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85",
    fallbackImage:
      "https://placehold.co/1000x700/0f172a/22d3ee?text=CloudVoice+Case+Study",
    summary:
      "Multi-region SIP trunking and programmable voice APIs engineered for global enterprise contact centers with zero-downtime failover.",
    metrics: [
      { value: "60%", label: "Latency Reduction" },
      { value: "40+", label: "Global PoPs" },
      { value: "10M+", label: "Daily Minutes" },
    ],
    tags: ["Cloud DevOps", "Distributed Systems", "Go & Rust"],
    column: 2,
    heightClass: "h-[250px] sm:h-[270px] lg:h-[290px]",
    showCategoryTop: false,
  },
  mousewait: {
    key: "mousewait",
    title: "MouseWait",
    dotColor: "bg-violet-400",
    category: "Consumer Mobile App",
    headline: "Real-time park wait predictions & 1M+ community engagement",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",
    fallbackImage:
      "https://placehold.co/1000x800/0f172a/a78bfa?text=MouseWait+Case+Study",
    summary:
      "Crowdsourced live theme park telemetry, predictive wait-time modeling, and community social feeds serving over a million passionate park visitors.",
    metrics: [
      { value: "1M+", label: "App Downloads" },
      { value: "94%", label: "Forecast Accuracy" },
      { value: "18m", label: "Avg Daily Usage" },
    ],
    tags: ["iOS & Android", "ML Forecasting", "Real-Time Geo"],
    column: 3,
    heightClass: "h-[360px] sm:h-[400px] lg:h-[430px]",
    showCategoryTop: true,
  },
  voip: {
    key: "voip",
    title: "VOIP Distributor",
    dotColor: "bg-sky-400",
    category: "B2B E-Commerce & ERP",
    headline: "Automated hardware provisioning & multi-tier ERP portal",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=85",
    fallbackImage:
      "https://placehold.co/1000x800/0f172a/38bdf8?text=VOIP+Distributor+Case+Study",
    summary:
      "A high-volume headless B2B commerce and zero-touch hardware provisioning portal integrated directly with warehouse ERP and carrier APIs.",
    metrics: [
      { value: "+115%", label: "B2B Order Volume" },
      { value: "85%", label: "Auto-Provisioned" },
      { value: "2.1s", label: "Checkout Speed" },
    ],
    tags: ["Headless Commerce", "ERP Integration", "Multi-Currency"],
    column: 3,
    heightClass: "h-[360px] sm:h-[400px] lg:h-[430px]",
    showCategoryTop: true,
  },
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 0,
    quote:
      "They made a complex challenge feel clear—and worked with us like part of our own team.",
    author: "David Miller",
    role: "VP of Engineering, CloudVoice",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    fallbackImage:
      "https://placehold.co/600x800/18181b/ffffff?text=CloudVoice",
    alt: "Team members collaborating around a computer",
    caseStudyKey: "cloudvoice",
    tags: ["Cloud DevOps", "Global WebRTC"],
  },
  {
    id: 1,
    quote:
      "Thoughtful questions. Clear communication. A shared focus on getting our real-time streaming experience right.",
    author: "Sarah Jenkins",
    role: "Chief Product Officer, Vibeo",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
    fallbackImage:
      "https://placehold.co/600x800/18181b/ffffff?text=Vibeo",
    alt: "Product design team review",
    caseStudyKey: "vibeo",
    tags: ["AI Recommendations", "Edge Streaming"],
  },
  {
    id: 2,
    quote:
      "SmartyCraft rebuilt our B2B commerce and zero-touch provisioning portal with architectural precision. Order throughput doubled with seamless ERP sync.",
    author: "Marcus Vance",
    role: "Head of Infrastructure, VOIP Distributor",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    fallbackImage:
      "https://placehold.co/600x800/18181b/ffffff?text=VOIP+Distributor",
    alt: "Engineering leadership collaboration",
    caseStudyKey: "voip",
    tags: ["Headless Commerce", "ERP Integration"],
  },
  {
    id: 3,
    quote:
      "Our live park telemetry and predictive wait-time models now serve over a million visitors reliably across iOS and Android.",
    author: "Elena Rostova",
    role: "Director of Technology, MouseWait",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    fallbackImage:
      "https://placehold.co/600x800/18181b/ffffff?text=MouseWait",
    alt: "Mobile software engineering team",
    caseStudyKey: "mousewait",
    tags: ["ML Forecasting", "iOS & Android"],
  },
  {
    id: 4,
    quote:
      "SmartyCraft unified our distributed sprint analytics and resource forecasting into a fast, clear workspace our teams rely on daily.",
    author: "Jonathan Reed",
    role: "CTO & Co-Founder, TeamSync",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    fallbackImage:
      "https://placehold.co/600x800/18181b/ffffff?text=TeamSync",
    alt: "Product engineering team",
    caseStudyKey: "teamsync",
    tags: ["Next.js", "Predictive Analytics"],
  },
  {
    id: 5,
    quote:
      "They engineered real-time call routing, live sentiment intelligence, and instant CRM sync with a rare balance of speed and reliability.",
    author: "Alexander Wright",
    role: "VP of Product, NextCall",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    fallbackImage:
      "https://placehold.co/600x800/18181b/ffffff?text=NextCall",
    alt: "AI engineering team",
    caseStudyKey: "nextcall",
    tags: ["Generative AI", "WebRTC & CRM"],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 0,
    category: "Artificial Intelligence",
    title: "Building AI Native Products",
    excerpt:
      "Most AI prototypes never reach production. Here is the practical playbook we use to take AI features from a demo to a dependable part of the product.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    fallbackImage:
      "https://placehold.co/1200x760/09090b/38bdf8?text=Building+AI+Native+Products",
  },
  {
    id: 1,
    category: "Software Development",
    title: "Choosing the Right Tech Stack",
    excerpt:
      "Picking a stack is a business decision, not a popularity contest. A simple framework for choosing technology you will still be happy with in three years.",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1400&q=80",
    fallbackImage:
      "https://placehold.co/1200x760/0f172a/ffffff?text=Choosing+the+Right+Tech+Stack",
  },
  {
    id: 2,
    category: "UI/UX Design",
    title: "UX Principles for SaaS Dashboards",
    excerpt:
      "Dashboards fail when they show everything and answer nothing. These design principles help users find what matters in seconds.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    fallbackImage:
      "https://placehold.co/1200x760/0f172a/38bdf8?text=UX+Principles+for+SaaS+Dashboards",
  },
  {
    id: 3,
    category: "Mobile Development",
    title: "Cross-Platform vs Native Mobile",
    excerpt:
      "Should you build once with a cross-platform framework or go fully native? A clear look at the trade-offs for startups and growing businesses.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=80",
    fallbackImage:
      "https://placehold.co/1200x760/0f172a/ffffff?text=Cross-Platform+vs+Native+Mobile",
  },
  {
    id: 4,
    category: "Cloud & DevOps",
    title: "Cloud & DevOps Practices",
    excerpt:
      "Shipping often should not mean breaking often. The DevOps habits that make deployments boring, which is exactly what you want.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80",
    fallbackImage:
      "https://placehold.co/1200x760/0f172a/38bdf8?text=Cloud+%26+DevOps+Practices",
  },
];

export const FOOTER_SERVICES: FooterServiceLink[] = [
  { label: "AI & Machine Learning", href: "#ai-ml" },
  { label: "Web Development", href: "#web-dev" },
  { label: "Mobile App Development", href: "#mobile-dev" },
  { label: "UI/UX Design", href: "#ui-ux" },
  { label: "E-Commerce Solutions", href: "#ecommerce" },
  { label: "Cloud & DevOps", href: "#projects", topic: "Cloud & DevOps" },
  {
    label: "ERP & Enterprise Systems",
    href: "#projects",
    topic: "ERP & Enterprise Systems",
  },
  {
    label: "FinTech & Digital Banking",
    href: "#projects",
    topic: "FinTech & Digital Banking",
  },
  {
    label: "CRM & Workflow Automation",
    href: "#projects",
    topic: "CRM & Workflow Automation",
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/smartycraftllc",
    icon: "facebook",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/smartycraftllc/",
    icon: "linkedin",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/smartycraftllc",
    icon: "x",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/smartycraftllc",
    icon: "instagram",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@smartycraftllc",
    icon: "youtube",
  },
];
