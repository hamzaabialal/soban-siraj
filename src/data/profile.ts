// All data sourced from the Upwork profile.

export const profile = {
  displayName: "Muhammad Soban Siraj",
  firstName: "Muhammad Soban",
  lastName: "Siraj",
  title: "AI Automation Engineer",
  subtitle: "RPA · Make · n8n · Zapier · API & AI Agents",
  hourlyRate: "$20.00 / hr",
  availability: "30+ hrs / week",
  responseTime: "0–4 hours",
  language: "English — Fluent",
  identity: "ID Verified",
  upworkUrl: "https://www.upwork.com/",
  email: "sirajsoban1@gmail.com",
  location: "Pakistan",
  avatar: "/profile-picture.jpg",

  pitch:
    "Former Implementation & Automation Engineer at ThoughtfulAI, specializing in RPA, workflow automation, and AI-powered systems that help businesses eliminate manual work and scale operations efficiently.",

  bio: [
    "I design and build end-to-end automations using tools like Make (Integromat), n8n, and Zapier, while also working extensively with AI automation platforms such as Vapi, Retell, ElevenLabs, OpenAI, and other LLM-based services.",
    "My work often involves connecting AI agents, voice bots, CRMs, databases, payment systems, and internal tools through robust API-driven workflows.",
    "At ThoughtfulAI, I worked on production-grade automation systems, not proof-of-concepts — with a strong focus on reliability, scalability, and real business outcomes. I apply the same enterprise-level standards to freelance projects, ensuring automations are clean, maintainable, and future-proof.",
  ],

  closer: "I help businesses automate smarter — not just faster.",

  stats: {
    totalJobs: 17,
    totalHours: 1588,
    completedJobs: 13,
    inProgress: 4,
    successRate: 100,
    rating: 5.0,
  },

  services: [
    {
      title: "RPA bots",
      blurb: "for repetitive, rule-based business processes.",
      icon: "Bot",
    },
    {
      title: "AI voice agents & call automation",
      blurb: "Vapi, Retell, ElevenLabs.",
      icon: "Phone",
    },
    {
      title: "AI-driven workflows",
      blurb: "using LLMs for decision-making and data processing.",
      icon: "Brain",
    },
    {
      title: "API integrations",
      blurb: "REST, webhooks, custom endpoints.",
      icon: "Plug",
    },
    {
      title: "End-to-end automation architecture",
      blurb: "system design that survives production.",
      icon: "Boxes",
    },
    {
      title: "Error handling & monitoring",
      blurb: "production-ready deployments.",
      icon: "Shield",
    },
    {
      title: "Department coverage",
      blurb: "sales, customer support, operations, finance, marketing.",
      icon: "Layers",
    },
  ],

  insights: [
    { label: "Committed to Quality", count: 10 },
    { label: "Clear Communicator", count: 7 },
    { label: "Detail Oriented", count: 7 },
    { label: "Accountable for Outcomes", count: 6 },
    { label: "Reliable", count: 6 },
    { label: "Collaborative", count: 5 },
    { label: "Solution Oriented", count: 4 },
    { label: "Professional", count: 2 },
  ],

  tools: [
    "n8n",
    "Make",
    "Zapier",
    "Vapi",
    "Retell",
    "ElevenLabs",
    "OpenAI",
    "Notion",
    "Airtable",
    "Twilio",
    "Mailgun",
    "Stripe",
    "Close CRM",
    "QuickBooks",
    "Google Sheets",
    "Redis",
    "Docker",
    "Gotenberg",
    "Python",
    "Node.js",
    "REST APIs",
    "Webhooks",
  ],

  education: {
    school: "Islamia University Bahawalpur (IUB)",
    degree: "Bachelor's degree, Computer Science",
    years: "2021 – 2025",
  },

  experience: {
    company: "ThoughtfulAI",
    role: "Implementation & Automation Engineer",
    note: "Built production-grade automation systems — not proof-of-concepts.",
  },
} as const;

export type Project = {
  title: string;
  status: "completed" | "active";
  start: string;
  end?: string;
  hours?: number;
  rate?: string;
  earned: string;
  pricing: "hourly" | "fixed";
  description: string;
  tags: string[];
  rating?: number;
  testimonial?: { from: "client" | "freelancer"; text: string };
  client?: { country?: string; city?: string; spent?: string; hires?: string };
  image?: string;
};

export type Snapshot = {
  title: string;
  caption: string;
  src: string;
  tag: string;
  span?: 1 | 2;
};

// Visual proof — additional builds and workflow snapshots whose screenshots
// live in /public. These extend the Upwork case studies rather than replacing them.
export const snapshots: Snapshot[] = [
  {
    title: "Hostyo — Owner Portal",
    caption:
      "Custom owner-facing dashboard for a short-stay management business. Reservations, properties, owners and team management in one Next.js portal.",
    src: "/hostyo-portal-home.png",
    tag: "Next.js · Product",
    span: 2,
  },
  {
    title: "Hostyo — Finances View",
    caption:
      "Finances and payouts dashboard with monthly aggregation, owner-level breakdowns and exportable statements.",
    src: "/hostyo-portal-finances.png",
    tag: "Next.js · Finance",
  },
  {
    title: "Lavanhu — Django + Agno Agents",
    caption:
      "Autonomous LLM agent system on Django with the Agno framework — planning, tool use, and stateful memory wired into the product.",
    src: "/lavanhu-django-agno.png",
    tag: "Django · Agno · LLM Agents",
  },
  {
    title: "LinkedIn AI Automation",
    caption:
      "End-to-end LinkedIn outbound system — AI message generation, dedup, throttling and reply routing into the CRM.",
    src: "/linkedin-ai-automation.png",
    tag: "n8n · OpenAI · LinkedIn",
  },
  {
    title: "LinkedIn Outreach — n8n",
    caption:
      "Production n8n flow handling LinkedIn outreach at scale: idempotent profile enrichment, scheduling, and webhook-driven status updates.",
    src: "/linkedin-outreach-n8n.png",
    tag: "n8n · Outreach",
  },
  {
    title: "Calendar & Task Automation",
    caption:
      "Calendar-driven task automation: event triggers, intelligent assignment and downstream notifications across Slack and email.",
    src: "/calendar-task-automation.png",
    tag: "Automation · Calendar",
  },
  {
    title: "n8n at production scale",
    caption:
      "A real workflow map from a client engagement — dozens of nodes, multiple branches, idempotency locks and error paths.",
    src: "/workflow-1.jpeg",
    tag: "n8n · Snapshot",
    span: 2,
  },
  {
    title: "n8n at production scale",
    caption:
      "Another production n8n graph showing concurrent branches, queue handling and downstream sub-workflows.",
    src: "/workflow-2.jpeg",
    tag: "n8n · Snapshot",
  },
  {
    title: "n8n at production scale",
    caption:
      "A condensed look at a long-running n8n system — proof that the workflows above are not toys.",
    src: "/workflow-3.jpeg",
    tag: "n8n · Snapshot",
  },
];

export const projects: Project[] = [
  {
    title: "AI & Automation System Owner",
    status: "completed",
    start: "Feb 13, 2026",
    end: "Feb 23, 2026",
    hours: 5,
    rate: "$10.00 / hr",
    earned: "$45.00",
    pricing: "hourly",
    description:
      "Owner-level oversight of an AI & automation system: architecture review, workflow audits and rapid fixes.",
    tags: ["AI", "Automation", "Systems"],
    rating: 5.0,
  },
  {
    title: "n8n automation — multi-source data extraction with AI",
    status: "completed",
    start: "Jan 27, 2026",
    end: "Feb 17, 2026",
    earned: "$400.00",
    pricing: "fixed",
    description:
      "n8n workflow that extracts data from images, PDFs, Excel files and complex Google Drive folder structures, plus Gmail attachments, and consolidates everything into a structured spreadsheet. Trigger-based, with logging, validation, and graceful error handling.",
    tags: ["n8n", "AI", "PDF", "Google Drive", "Gmail"],
    rating: 5.0,
    image: "/lifasec-data-extraction.png",
    testimonial: {
      from: "client",
      text: "Muhammad delivered high-quality work on time and communicated clearly throughout the project. Very reliable and easy to work with. He even went above the contract requirements, taking meetings to walk me through the nodes of the n8n workflow that was created.",
    },
  },
  {
    title: "AI Automation Engineer (n8n / Make / Zapier + OpenAI)",
    status: "completed",
    start: "Jan 22, 2026",
    end: "Feb 4, 2026",
    hours: 75,
    rate: "$15.00 / hr",
    earned: "$1,125.00",
    pricing: "hourly",
    description:
      "Full automation engineering for an AI agency stack — n8n, Make, Zapier and API-driven automations. Clean, scalable workflows delivered end-to-end.",
    tags: ["n8n", "Make", "Zapier", "OpenAI", "APIs"],
    rating: 5.0,
    testimonial: {
      from: "client",
      text: "Muhammad at Automyra AI agency did an amazing job on this project. He's highly skilled with n8n, Make, Zapier, and API-driven automations, and he clearly understands how to build clean, scalable workflows. Communication was solid, execution was excellent throughout. I'd gladly work with him again and would strongly recommend him to anyone looking for a top-tier automation engineer.",
    },
  },
  {
    title: "Integrations — multi-system automation engineering",
    status: "completed",
    start: "Jan 5, 2026",
    end: "Jan 22, 2026",
    hours: 80,
    rate: "$15.00 / hr",
    earned: "$1,192.50",
    pricing: "hourly",
    description:
      "Designed and implemented complex automations connecting multiple systems, APIs and business processes. Custom code, n8n workflows, and AI-driven integrations at production grade.",
    tags: ["n8n", "APIs", "Integrations", "AI"],
    rating: 5.0,
    testimonial: {
      from: "client",
      text: "Muhammad is an excellent developer with deep expertise in automation, n8n workflows, and backend integrations. What stood out most was his ability to think beyond basic implementation — he understands edge cases, error handling, scalability, and how automations behave in real-world production environments. If you're looking for someone who can handle custom code, n8n automations, and AI-driven integrations at a high level, Muhammad and the Automyra AI team are a great choice.",
    },
  },
  {
    title:
      "Make.com Automation Engineer — PropertyPilot SaaS (milestone based)",
    status: "completed",
    start: "Nov 27, 2025",
    end: "Dec 28, 2025",
    earned: "$740.00",
    pricing: "fixed",
    description:
      "Backend Make.com workflows for a UK letting-agency automation platform: rent reminders, late-rent escalation, maintenance issue intake, AI classification, contractor assignment, WhatsApp/SMS/Email routing, plus logging and dashboard updates.",
    tags: ["Make.com", "Google Sheets", "WhatsApp", "Twilio", "AI Routing"],
    rating: 5.0,
    client: {
      country: "United Kingdom",
      city: "Wallasey",
      spent: "$2,741",
      hires: "5 hires",
    },
  },
  {
    title: "Virtual CTO / Head of Engineering — Fintech Automation",
    status: "completed",
    start: "Nov 20, 2025",
    end: "Nov 28, 2025",
    hours: 16,
    rate: "$15.00 / hr",
    earned: "$240.00",
    pricing: "hourly",
    description:
      "Mapped and rebuilt the automation stack for Rabbit Funding (US direct lender refinancing high-cost MCAs). Stack: Close CRM, Jotform, Zapier/Make, QuickBooks, credit-report tools and multiple lender portals.",
    tags: ["n8n", "Close CRM", "Zapier", "Make", "QuickBooks", "Fintech"],
    rating: 5.0,
    testimonial: {
      from: "client",
      text: "Muhammad is a true n8n expert. He quickly understood our systems, mapped out the automations, and delivered everything exactly as needed – often improving on our original ideas. He works fast, communicates clearly, and is extremely efficient with his time. If you need someone to build or clean up your automation stack, I highly recommend working with him.",
    },
    client: {
      country: "USA",
      city: "Brooklyn",
      spent: "$10,000+",
      hires: "7 hires",
    },
  },
  {
    title: "n8n Workflow Configuration Specialist",
    status: "completed",
    start: "Nov 14, 2025",
    end: "Nov 24, 2025",
    hours: 41,
    rate: "$20.00 / hr",
    earned: "$720.06",
    pricing: "hourly",
    description:
      "End-to-end configuration of an n8n workflow with strong understanding of n8n capabilities and edge-case handling.",
    tags: ["n8n", "Workflow Automation"],
    rating: 5.0,
    testimonial: {
      from: "client",
      text: "The project went smoothly, the freelancer was responsive, and the results met my expectations.",
    },
    client: {
      country: "United Kingdom",
      city: "London",
      spent: "$770",
      hires: "1 hire",
    },
  },
  {
    title: "n8n Workflow — Revolut Business + Notion Reservations",
    status: "completed",
    start: "Nov 5, 2025",
    end: "Nov 13, 2025",
    earned: "$385.00",
    pricing: "fixed",
    description:
      "Reliable, idempotent and fully auditable n8n workflow for owner payouts via Revolut Business 10 days after Check-Out, with Mailgun confirmations, internal funds segregation (Management Fee, VAT, Cleaning), Notion status updates, retries with idempotency keys, and a monthly internal PDF report.",
    tags: [
      "n8n",
      "Revolut",
      "Notion",
      "Mailgun",
      "Idempotency",
      "PDF Reports",
    ],
    rating: 5.0,
    image: "/owner-payout-flow-n8n.png",
    testimonial: {
      from: "client",
      text: "A True Expert, Highly Recommended!!! Working with Muhammad Soban has been an exceptional experience. He built a very complex n8n workflow for me and handled every stage of the project with real professionalism, patience, and deep technical skill. He didn't stop until everything worked exactly the way it should. If you need someone who delivers high-quality automation work and genuinely cares about the outcome, Muhammad Soban is the right choice.",
    },
  },
  {
    title:
      "Hostex → n8n → Notion Automation (Redis, dual workers, monthly PDFs)",
    status: "completed",
    start: "Oct 30, 2025",
    end: "Nov 4, 2025",
    earned: "$270.00",
    pricing: "fixed",
    description:
      "Hostex webhooks → n8n in queue mode with Redis (Bull queue) for concurrency control, idempotency locks via SET NX PX, Notion 'Reservations' DB sync, a second worker for property/cleaning enrichment, and a third scheduled worker that generates monthly PDF payout reports via Gotenberg and emails them per owner.",
    tags: [
      "n8n",
      "Redis",
      "Notion",
      "Hostex",
      "Docker",
      "Gotenberg",
      "Idempotency",
    ],
    rating: 5.0,
    testimonial: {
      from: "client",
      text: "Working with Muhammad has been an absolute pleasure. He consistently went above and beyond to ensure the project was completed exactly to my satisfaction — even putting in time over weekends and providing daily updates without fail. His professionalism, dedication, and attention to detail truly set him apart. It's rare to find someone so committed to delivering excellence.",
    },
    client: {
      country: "Cyprus",
      city: "Nicosia",
      spent: "$3,184",
      hires: "9 hires",
    },
  },
  {
    title: "Easy data scraping job",
    status: "completed",
    start: "Sep 15, 2025",
    end: "Oct 28, 2025",
    earned: "$50.00",
    pricing: "fixed",
    description:
      "Scraped the WindEnergy Hamburg exhibitor directory — full company descriptions, emails and websites for every exhibitor including everything past the 'Load more' button.",
    tags: ["Web Scraping", "Python"],
    rating: 5.0,
    testimonial: {
      from: "client",
      text: "Thank you Muhammad, excellent work, delivered on time, it was a pleasure working with you!",
    },
    client: {
      country: "Israel",
      city: "Tel Aviv",
      spent: "$8,478",
      hires: "397 hires",
    },
  },
  {
    title: "Python Developer for Accounting Automation",
    status: "completed",
    start: "Feb 7, 2025",
    end: "Jul 12, 2025",
    hours: 315,
    rate: "$25.00 / hr",
    earned: "$7,870.83",
    pricing: "hourly",
    description:
      "Automated manual accounting processes — Python scripts to pull and compute financial data, deep Excel ↔ Python integration, plus a Retool UI for non-technical operators.",
    tags: ["Python", "Excel", "Retool", "Finance Automation"],
    rating: 4.0,
    client: {
      country: "USA",
      city: "Dover",
      spent: "$180,000+",
      hires: "36 hires",
    },
  },
];

export const activeProjects: Project[] = [
  {
    title: "AI & Automation System Owner",
    status: "active",
    start: "Feb 24, 2026",
    hours: 238,
    rate: "$15.00 / hr",
    earned: "$3,570.00",
    pricing: "hourly",
    description:
      "Ongoing ownership and continuous improvement of an AI & automation system.",
    tags: ["AI", "Automation", "Ownership"],
  },
  {
    title: "AI Voice Agent Developer (Vapi / Retell / Twilio)",
    status: "active",
    start: "Jan 26, 2026",
    hours: 312,
    rate: "$15.00 / hr",
    earned: "$4,680.00",
    pricing: "hourly",
    description:
      "Building production AI voice agents on Vapi and Retell with Twilio telephony — call flows, function calling, and tight backend integration.",
    tags: ["Vapi", "Retell", "Twilio", "Voice AI"],
  },
  {
    title: "AI Agent Developer (Autonomous LLM Systems)",
    status: "active",
    start: "Jan 26, 2026",
    hours: 438,
    rate: "$15.00 / hr",
    earned: "$6,570.00",
    pricing: "hourly",
    description:
      "Designing autonomous LLM agents with planning, tool use and long-running memory — wired into real business systems and observability.",
    tags: ["LLM", "Agents", "OpenAI", "Tool Use"],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Words" },
  { href: "#contact", label: "Contact" },
];
