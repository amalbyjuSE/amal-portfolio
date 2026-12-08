export const site = {
  name: "Amal Byju",
  shortName: "Amal",
  role: "Web Developer · Designer · Digital Content",
  headline: "I design, build & ship digital experiences people remember.",
  intro:
    "Full-stack engineer with 4+ years building production web apps, 500+ APIs and enterprise platforms — now focused on crafting fast, beautiful websites and the content that brings them to life.",
  location: "Dubai, UAE",
  email: "amalbyju35@gmail.com",
  phone: "+971 50 943 5347",
  phoneHref: "+971509435347",
  availability: "Open to full-time roles · Available to join immediately",
  resume: "/Amal_Byju_Resume.pdf",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/amalbaiju" },
    { label: "Instagram", href: "https://www.instagram.com/__amal_byju__" },
    { label: "Portfolio v1", href: "https://amalbyjuse.github.io/portfolio/" },
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/studio", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: 4, suffix: "+", label: "Years shipping production software" },
  { value: 500, suffix: "+", label: "REST APIs designed & delivered" },
  { value: 100, suffix: "+", label: "Pages modernised to React" },
  { value: 6, suffix: "", label: "Web & mobile platforms launched" },
];

export type SkillGroup = { title: string; blurb: string; items: { name: string; level: number }[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend & Web",
    blurb: "Responsive, accessible, high-performance interfaces.",
    items: [
      { name: "React 19 / Next.js 15", level: 90 },
      { name: "JavaScript / TypeScript", level: 92 },
      { name: "HTML5 / CSS3 / Tailwind CSS", level: 94 },
      { name: "Angular", level: 82 },
      { name: "Three.js / Motion", level: 75 },
    ],
  },
  {
    title: "Backend & Data",
    blurb: "The engine room: secure APIs and clean data.",
    items: [
      { name: "C# / .NET Core / Web API", level: 95 },
      { name: "PHP integrations", level: 75 },
      { name: "Python", level: 80 },
      { name: "SQL Server / PostgreSQL / MySQL", level: 90 },
      { name: "REST APIs & 3rd-party integrations", level: 95 },
    ],
  },
  {
    title: "Design & Content",
    blurb: "Visual identity, layouts and content that converts.",
    items: [
      { name: "UI / UX & layout design", level: 85 },
      { name: "Figma / Canva", level: 82 },
      { name: "Social & marketing creatives", level: 80 },
      { name: "Short-form video editing", level: 75 },
      { name: "CMS & content publishing", level: 85 },
    ],
  },
  {
    title: "Growth & Ops",
    blurb: "Measure, optimise and keep it running.",
    items: [
      { name: "SEO & on-page optimisation", level: 80 },
      { name: "Web performance (Core Web Vitals)", level: 85 },
      { name: "Analytics & Power BI reporting", level: 85 },
      { name: "Git / CI-CD / Azure / Docker", level: 82 },
      { name: "JWT / OAuth 2.0 / RBAC security", level: 90 },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  category: "Web" | "ERP" | "Mobile" | "Design";
  year: string;
  tagline: string;
  role: string;
  stack: string[];
  gradient: string;
  glyph: string;
  summary: string;
  challenge: string;
  solution: string[];
  outcomes: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "this-portfolio",
    title: "Portfolio 2026",
    category: "Web",
    year: "2026",
    tagline: "A 3D, motion-rich personal site built on the modern web stack.",
    role: "Design · Development · Content",
    stack: ["Next.js 15", "React 19", "Tailwind CSS v4", "Three.js", "Framer Motion", "TypeScript"],
    gradient: "from-[#ff5a1f] via-[#ff7a45] to-[#ffb08f]",
    glyph: "✦",
    summary:
      "The site you are looking at. Designed from a blank canvas and engineered for speed: statically exported, responsive down to 320px and animated with GPU-friendly transforms.",
    challenge:
      "Show both engineering depth and design taste in one place — without sacrificing load time, accessibility or SEO.",
    solution: [
      "Built a real-time WebGL hero with React Three Fiber, lazy-loaded so text paints first.",
      "Created a small design system — type scale, colour tokens, motion curves — in Tailwind v4 theme variables.",
      "Page transitions, smooth scrolling, magnetic buttons and scroll-triggered reveals with Framer Motion + Lenis.",
      "Static export with per-page metadata for SEO and instant hosting on GitHub Pages / any CDN.",
    ],
    outcomes: [
      { value: "7", label: "Pages" },
      { value: "100%", label: "Static export" },
      { value: "0", label: "Backend needed" },
    ],
  },
  {
    slug: "webart-erp-modernisation",
    title: "WebArt ERP Modernisation",
    category: "ERP",
    year: "2026",
    tagline: "Migrating a legacy Web Forms ERP to ASP.NET Core Web API + React.",
    role: "Senior Software Engineer",
    stack: ["React.js", "ASP.NET Core Web API", "C#", "SQL Server", "Power BI"],
    gradient: "from-[#1c1c1e] via-[#2a2a2d] to-[#3d3d40]",
    glyph: "⌘",
    summary:
      "Maintaining and modernising an enterprise ERP that runs procurement, purchase orders, inventory and material receipts for a manufacturing group.",
    challenge:
      "Move 100+ business-critical screens to a modern architecture while the legacy system keeps running every day.",
    solution: [
      "Re-designed screens as clean, responsive React interfaces backed by ASP.NET Core Web APIs.",
      "Optimised SQL queries and resolved data inconsistencies across procurement and inventory modules.",
      "Built Power BI sales dashboards presented directly to the CFO, CEO and President.",
    ],
    outcomes: [
      { value: "100+", label: "Pages migrated" },
      { value: "C-suite", label: "Reporting audience" },
      { value: "Daily", label: "Live operations supported" },
    ],
  },
  {
    slug: "va-g-lab",
    title: "VA G-Lab",
    category: "Mobile",
    year: "2025",
    tagline: "Gold-testing ERP — live on Google Play & the App Store.",
    role: "Full backend ownership",
    stack: [".NET Core", "REST APIs", "SQL Server", "JWT / RBAC"],
    gradient: "from-[#e9e6df] via-[#dcd8cf] to-[#cfcac0]",
    glyph: "Au",
    summary:
      "End-to-end digital workflow for a gold-testing lab: intake, testing, QA and certification, with dashboards and audit trails.",
    challenge:
      "Replace a paper-heavy, compliance-sensitive process with a mobile-first product customers trust.",
    solution: [
      "Designed the database, APIs and business workflow from scratch.",
      "Built reporting, dashboard and analytics APIs for operational visibility.",
      "Added notifications, audit logging and compliance tracking.",
    ],
    outcomes: [
      { value: "2", label: "App stores live" },
      { value: "100%", label: "Backend owned" },
      { value: "E2E", label: "Workflow automated" },
    ],
  },
  {
    slug: "visual-ace-platform",
    title: "Visual ACE Platform",
    category: "Web",
    year: "2025",
    tagline: "500+ APIs powering 4 mobile apps and 2 web platforms.",
    role: "Senior Software Engineer / API Lead",
    stack: [".NET Core", "React", "Angular", "OAuth 2.0", "SharePoint", "PHP apps"],
    gradient: "from-[#ff5a1f] via-[#ff7a45] to-[#ffb08f]",
    glyph: "{ }",
    summary:
      "API architecture and integrations for an enterprise business-management suite, connecting React and Angular front-ends to a shared backend.",
    challenge:
      "Keep many products, teams and third-party systems (SharePoint, PHP apps, Oracle, LMS, CMS) talking to each other securely.",
    solution: [
      "Designed API contracts, schemas and business logic for scalable modules.",
      "Integrated PHP-based apps, CMS and LMS platforms through REST.",
      "Secured access with JWT, OAuth 2.0 and role-based access control.",
    ],
    outcomes: [
      { value: "500+", label: "APIs delivered" },
      { value: "6", label: "Products powered" },
      { value: "3", label: "Auth layers" },
    ],
  },
  {
    slug: "university-employee-apis",
    title: "University HR Integration",
    category: "Web",
    year: "2024",
    tagline: "Third-party Web APIs for employee records & leave management.",
    role: "Backend API Developer",
    stack: ["C#", ".NET Core", "ASP.NET Web API", "SQL Server"],
    gradient: "from-[#1c1c1e] via-[#2a2a2d] to-[#3d3d40]",
    glyph: "HR",
    summary:
      "APIs that plugged into a university's existing client-provided services to manage employee information and leave workflows.",
    challenge: "Integrate cleanly with APIs we didn't own, without breaking existing processes.",
    solution: [
      "Built endpoints for employee information and leave requests.",
      "Cut API response time by 25% and handled 30% more traffic.",
      "Reduced manual testing effort by 40% through automation.",
    ],
    outcomes: [
      { value: "−25%", label: "Response time" },
      { value: "+30%", label: "Traffic headroom" },
      { value: "−40%", label: "Manual testing" },
    ],
  },
  {
    slug: "customer-self-service",
    title: "Customer Self-Service App",
    category: "Mobile",
    year: "2025",
    tagline: "Tickets, requests and real-time status updates for customers.",
    role: "Backend API Development",
    stack: [".NET Core", "REST APIs", "Notifications"],
    gradient: "from-[#e9e6df] via-[#dcd8cf] to-[#cfcac0]",
    glyph: "◎",
    summary:
      "A mobile experience that lets customers raise requests, track tickets and get notified without calling support.",
    challenge: "Make support feel instant and transparent.",
    solution: [
      "Designed request-processing, status and notification endpoints.",
      "Structured workflows to route and resolve issues faster.",
    ],
    outcomes: [
      { value: "24/7", label: "Self-service" },
      { value: "Real-time", label: "Status updates" },
      { value: "Mobile", label: "First" },
    ],
  },
];

export const experience = [
  {
    company: "Atraco Industrial Enterprises",
    role: "Senior Software Engineer",
    period: "06/2026 — Present",
    location: "Dubai, UAE",
    points: [
      "Own development and maintenance of live enterprise web applications (C#, ASP.NET, React.js, SQL Server).",
      "Modernising a legacy ERP to ASP.NET Core Web API + React — 100+ pages migrated so far.",
      "Build Power BI sales reports and present technology updates to the CFO, CEO and President.",
      "Translate business requirements from stakeholders into clean, usable interfaces.",
    ],
  },
  {
    company: "Visual ACE Enterprise Business Management ERP",
    role: "Senior Software Engineer / Backend API Developer",
    period: "01/2025 — 06/2026",
    location: "Dubai, UAE",
    points: [
      "Designed and delivered 500+ RESTful APIs across 4 mobile apps and 2 web platforms.",
      "Integrated React and Angular front-ends; connected SharePoint, PHP-based apps, Oracle, LMS and CMS.",
      "Implemented JWT, OAuth 2.0 and RBAC security; tuned SQL for speed.",
    ],
  },
  {
    company: "Claysys Technologies Pvt Ltd",
    role: "Software Engineer (Backend API Developer)",
    period: "08/2022 — 01/2025",
    location: "Kochi, India",
    points: [
      "Reduced API response time by 25% and scaled to 30% more traffic.",
      "Improved front-end/back-end integration efficiency by 15%.",
      "Cut manual testing effort by 40% through test automation.",
    ],
  },
  {
    company: "Besant Technologies",
    role: "Full Stack Developer",
    period: "03/2022 — 08/2022",
    location: "Chennai, India",
    points: [
      "Built responsive full-stack features with React, Python and MySQL.",
      "Improved UI performance and responsiveness by 25%.",
    ],
  },
];

export const education = [
  {
    title: "B.Sc. Computer Science",
    place: "University of Kerala — Marthoma College of Science & Technology",
    period: "2019 — 2022",
  },
  { title: "Full Stack Development (Python)", place: "Besant Technologies", period: "Certification" },
  { title: "Diploma in Computer Application", place: "NSS Computer Centre, Kerala", period: "Diploma" },
];

export const services = [
  {
    no: "01",
    title: "Website Development",
    text: "Fast, secure, SEO-ready websites and web apps in Next.js, React, PHP and Tailwind — from landing pages to full platforms, plus ongoing maintenance.",
    tags: ["Next.js 15", "React 19", "PHP", "Tailwind"],
  },
  {
    no: "02",
    title: "UI / UX & Web Design",
    text: "Modern, user-friendly layouts with a consistent visual identity — wireframes, design systems, landing pages and web graphics.",
    tags: ["Figma", "Design systems", "Prototyping"],
  },
  {
    no: "03",
    title: "Content Management",
    text: "Publishing news, blogs, announcements and landing pages on time — accurate, on-brand and organised with internal teams.",
    tags: ["CMS", "Copy", "Workflows"],
  },
  {
    no: "04",
    title: "Social Media & Content",
    text: "Planning, creating and scheduling posts for LinkedIn, Instagram, Facebook and X — and reading the analytics to improve.",
    tags: ["Content calendar", "Analytics", "Brand voice"],
  },
  {
    no: "05",
    title: "Graphic Design & Collateral",
    text: "Social posts, banners, podcast covers, newsletters, brochures and decks that keep every touchpoint consistent.",
    tags: ["Canva", "Adobe", "Newsletters"],
  },
  {
    no: "06",
    title: "Video & Motion",
    text: "Short-form reels, podcast clips and promo edits with subtitles, transitions, branding and motion graphics.",
    tags: ["CapCut", "Premiere Pro", "Motion"],
  },
  {
    no: "07",
    title: "Performance & SEO",
    text: "Core Web Vitals, on-page SEO, analytics and cross-browser testing so the site is found, fast and reliable.",
    tags: ["Lighthouse", "GA4", "Schema"],
  },
  {
    no: "08",
    title: "APIs & Integrations",
    text: "REST APIs and third-party integrations — CRMs, CMSs, payment and analytics — built on years of backend experience.",
    tags: [".NET", "REST", "OAuth 2.0"],
  },
];

export const process = [
  { step: "Discover", text: "Goals, audience, brand and what success looks like." },
  { step: "Design", text: "Wireframes, visual direction and a reusable design system." },
  { step: "Build", text: "Clean, typed, responsive code — reviewed and tested." },
  { step: "Launch & grow", text: "Content, SEO, social and analytics after go-live." },
];
