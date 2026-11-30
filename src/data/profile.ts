export const profileData = {
  name: "Arjay Escabas",
  role: "AI Application & Full Stack Developer",
  resumeHref: "/resume",
  hero: {
    headline: "Arjay Escabas",
    subheadline: "AI Application & Full Stack Developer",
    description:
      "I design and build AI-powered applications, automation systems, crawling tools, auditing workflows, and data-driven products where AI is part of the actual system logic - not just a coding shortcut.",
    primaryCTA: { text: "View projects", href: "#projects" },
    secondaryCTA: { text: "Get in touch", href: "#contact" },
    stats: [
      { label: "Practical experience", value: "2+ years" },
      { label: "Core focus", value: "AI-powered applications" },
      { label: "Systems", value: "Automation systems" },
      { label: "Execution", value: "Full-stack execution" },
    ],
  },
  about: {
    title: "About Me",
    description:
      "I am a passionate Full-Stack Web Developer and AI Application Builder focused on building and shipping robust, end-to-end digital products. I have been coding since 2021, first as a hobby and then as my specialization while earning my BS in Information Technology at University of Mindanao Digos College (graduated June 2026). My work spans full-stack architecture—crafting responsive frontends, building reliable backend APIs, database processing, containerized environments with Docker, and integrating AI workflows and automation into clean, production-ready systems.",
    highlights: [
      {
        title: "Product-focused systems",
        description:
          "I build applications where AI, data, backend logic, and interface flows work together as part of the product.",
      },
      {
        title: "Engineering responsibility",
        description:
          "I use AI-assisted development for coding, debugging, prototyping, documentation, and learning without giving up system ownership.",
      },
      {
        title: "Practical execution",
        description:
          "I stay responsible for system design, code quality, debugging, integrations, and product functionality.",
      },
      {
        title: "Full-Stack Web & Docker",
        description:
          "I take pride in end-to-end web engineering—building solid frontends, resilient APIs, database workflows, and containerized deployments with Docker.",
      },
    ],
  },
  skills: {
    title: "Skills",
    description:
      "A practical mix of AI product work, migration tooling, auditing systems, automation workflows, and full-stack implementation.",
    categories: [
      {
        name: "AI application development",
        items: [
          "Anthropic Claude SDK",
          "OpenAI Responses API",
          "Gemini API",
          "Embedded AI assistants",
          "Multi-agent coding workflows (Onorca)",
          "LLM integration",
          "AI agents",
          "Prompt engineering",
          "Decision-support systems",
        ],
      },
      {
        name: "QA, testing & automation",
        items: [
          "Playwright (30+ E2E suites)",
          "Manual & regression testing",
          "CI quality gates (GitHub Actions)",
          "Vitest",
          "Automated regression testing",
          "SQL/RLS security testing",
          "Browser automation",
          "Puppeteer",
          "Auditing & validation workflows",
        ],
      },
      {
        name: "Full-stack development",
        items: ["TypeScript", "React", "Next.js", "Vue 3", "Laravel", "FastAPI", "Node.js", "PHP / WordPress"],
      },
      {
        name: "Data & infrastructure",
        items: ["PostgreSQL", "Supabase", "Redis", "Cloudflare R2"],
      },
      {
        name: "Design & product execution",
        items: ["UI/UX implementation", "Figma", "Responsive layouts", "shadcn/ui"],
      },
    ],
  },
  experience: {
    title: "Experience",
    description:
      "Recent work centered on practical product building, AI workflows, automation systems, and clean implementation.",
    items: [
      {
        role: "Senior Developer: AI, Full-Stack & QA Lead (Founding Developer)",
        company: "Old World Stone Imports USA (OWSI) & Gemstone Development LLC",
        location: "Philippines · Remote for Utah-based companies",
        period: "Sep 2026 – Present",
        current: true,
        highlighted: true,
        tags: [
          "Founding Developer",
          "AI Assistant Workflows",
          "4 Live Products",
          "QA & CI Quality Gates",
        ],
        impact: "Built websites and automated features that cut the team's operational workload by about 60%.",
        description:
          "One of the first two developers at sister companies Old World Stone Imports USA (OWSI) and Gemstone Development LLC, working with founder Skyler Berry. I build and maintain their web platforms, internal operations tools, and AI assistants, and I test everything I ship.",
        highlights: [
          "Lead developer on Gemstone Construction and OWSI Giveaways, and contributor on OWSI Notebook in a two-developer team.",
          "Lead developer of Grace, the AI design and sales assistant live on oldworldstoneimports.com: product search, room previews, cost estimates, and lead capture.",
          "Wrote 30+ Playwright E2E suites for OWSI Giveaways and set up the Gemstone CI pipeline (format, lint, type checks, tests, and build on every pull request).",
          "Use multi-agent AI coding workflows (Onorca) to prototype and review features faster, with automated tests and manual checks before every release.",
        ],
      },
      {
        role: "AI Application & Software Testing Developer",
        company: "Freelancer",
        period: "Jan 2024 – Aug 2026",
        description:
          "Built AI-powered application concepts, automation workflows, crawling/auditing systems, and backend-driven data tools.",
        highlights: [
          "CipherLens (github.com/EisenDev/cipherlens): scans a website or code repository for SSL/TLS, security header, and exposed-endpoint issues, then produces a scored report with AI remediation steps.",
          "SQAuto (github.com/EisenDev/SQAuto): restores a legacy SQL dump in a staging sandbox, repairs orphaned records, validates the data, and exports clean PostgreSQL, MySQL, or Excel files.",
          "Used AI-assisted development tools while staying responsible for system design, debugging, testing, and code quality.",
        ],
      },
      {
        role: "Full-Stack, QA & Automation Developer (OJT)",
        company: "Infosoft (Mini Clean Business Solutions)",
        period: "Apr – Jul 2026",
        description:
          "Developed full-stack systems involving database workflows, backend APIs, frontend dashboards, and automated processing pipelines.",
        highlights: [
          "Worked with SQL migration, browser automation, data extraction, validation, cloud storage, and deployment workflows.",
          "Used documentation-first planning and modular architecture to support safer implementation and maintainability.",
          "Built processing flows for validation, auditing, export handling, and structured data review.",
        ],
      },
    ],
  },
  techStack: {
    title: "Build stack",
    description:
      "Core technologies I use to build, connect, and ship AI-powered systems, migration tooling, and modern web products.",
    categories: [
      {
        name: "Frontend",
        items: ["Next.js", "React", "Vue 3", "TypeScript", "Tailwind CSS", "Inertia.js", "shadcn/ui"],
      },
      {
        name: "Backend",
        items: ["Laravel", "FastAPI", "Node.js", "PHP / WordPress", "Hono", "REST APIs", "WebSockets", "Webhooks"],
      },
      {
        name: "Data",
        items: ["PostgreSQL", "Supabase", "Redis"],
      },
      {
        name: "AI, QA & automation",
        items: ["Anthropic Claude", "OpenAI API", "Gemini API", "Onorca", "Playwright", "Vitest", "AI agents", "Puppeteer", "Workflow automation"],
      },
    ],
  },
  aiAutomation: {
    title: "AI Application Development",
    description:
      "How I approach AI as part of the product, workflow, and system logic.",
    items: [
      {
        title: "Embedded AI assistants & workflow acceleration",
        description:
          "Embedding AI assistants and automated review workflows directly into websites and internal platforms, such as Grace, the AI design and sales assistant on the OWSI store, to automate repetitive work and speed up daily operations.",
        tags: ["AI Assistants", "Tool calling", "Automation"],
      },
      {
        title: "AI-powered workflows",
        description:
          "Designing workflows where AI supports product actions such as schema explanation, anomaly review, auditing, analysis, prediction support, and decision assistance.",
        tags: ["Analysis", "Validation"],
      },
      {
        title: "Intelligent bots",
        description:
          "Building bots and agent-style workflows that gather, process, classify, or act on structured and unstructured data.",
        tags: ["Bots", "Agents"],
      },
      {
        title: "Crawling and auditing systems",
        description:
          "Creating systems that inspect repositories, infrastructure, websites, and assets through browser automation and structured review workflows.",
        tags: ["Crawling", "Auditing"],
      },
      {
        title: "Prediction and signal workflows",
        description:
          "Connecting multi-source inputs with AI-assisted analysis and algorithmic fallbacks to support analytical workflows without overclaiming outcomes.",
        tags: ["Signals", "Forecasting"],
      },
      {
        title: "AI-assisted development",
        description:
          "Running multi-agent coding workflows (Onorca, Claude, Codex) for coding, debugging, documentation, and review, while I stay responsible for the design, testing, and final code.",
        tags: ["Coding", "Quality"],
      },
    ],
  },
  tools: {
    title: "Tools I work with",
    description:
      "Supporting tools I use for development, AI-assisted work, design, and day-to-day execution.",
    categories: [
      {
        name: "Development & QA",
        items: ["Playwright", "Vitest", "Sentry", "GitHub", "Docker", "Postman", "VS Code", "Antigravity"],
      },
      {
        name: "AI Agents & Workflows",
        items: ["Onorca (multi-agent coding)", "ChatGPT", "Gemini CLI", "Codex CLI", "Claude"],
      },
      {
        name: "Design",
        items: ["Figma", "Canva"],
      },
      {
        name: "Productivity",
        items: ["Google Workspace", "Notion"],
      },
    ],
  },
  projects: {
    title: "Projects",
    description:
      "Live production platforms, business workspaces, and AI-powered systems built and shipped for real business operations.",
    items: [
      {
        title: "Gemstone Construction",
        category: "Construction operations / Project & financial workspace",
        description:
          "End-to-end construction management workspace, installable PWA, and public brand portal for Gemstone Development LLC in Utah. I led the architecture and most of the build. Unifies multi-project portfolio tracking, decimal-safe budgeting, AI-assisted bid intake & leveling, AP invoice ledgers, bank draw requests, and interactive multi-crew scheduling.",
        tech: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Supabase", "Anthropic Claude AI", "Leaflet Maps", "RingCentral SMS", "Web Push PWA", "Playwright"],
        status: "Lead Developer · Live Production",
        highlights: [
          "Full-featured construction financial engine covering project budgets, RFP bid requests, AI PDF bid intake & leveling, AP invoice ledgers, change orders, and bank draw requests",
          "Interactive multi-crew project scheduler with date-range selection, contractor RSVP portals, automated cron reminders, and RingCentral SMS notifications",
          "Installable PWA workspace and public custom-home showcase with interactive Leaflet jobsite maps, role-based team permissions, and snapshot backups",
          "Server-enforced authorization, decimal-safe financial transactions, and Anthropic Claude integration for automated plan reading and bid verification",
        ],
        websiteUrl: "https://gemstone-construction.owsiusa.com/",
        imageUrl: "/projects/gemstone-construction.png",
      },
      {
        title: "OWSI Giveaways",
        category: "Verified campaign platform / Live raffle & giveaway engine",
        description:
          "Custom giveaway and live raffle platform for Old World Stone Imports (OWSI) that replaced Gleam. I led the design and build and wrote most of its test suites. Eliminates unverified winners and manual redraws through pre-draw social proof verification, hybrid Meta API + screenshot review queues, passwordless participant portals, and synchronized live raffle wheel rooms.",
        tech: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS 4", "Anthropic AI", "Meta Graph API", "Resend", "Playwright"],
        status: "Lead Developer · Live Production",
        highlights: [
          "Hybrid task verification engine combining automated Facebook/Instagram comment checks via Meta API with a structured admin screenshot review queue",
          "Interactive shared live raffle wheel room supporting real-time synchronized draws, practice spins, weighted or equal-odds modes, and immutable audit trails",
          "Passwordless 6-digit email OTP participant portal (/portal) tracking verified chances, task statuses, prize claims, and real-time activity history",
          "Full admin campaign builder with Utah (America/Denver) timezone scheduling, legacy Gleam participant migration, and strict Supabase RLS security boundaries",
        ],
        websiteUrl: "https://giveaways.owsiusa.com/",
        imageUrl: "/projects/owsi-giveaways.png",
      },
      {
        title: "OWSI Notebook",
        category: "Interior design workspace / Collaborative canvas & client OS",
        description:
          "OneNote-inspired interior design workspace and client portal for Old World Stone & Gemstone Development, built by a two-developer team. Designers organize free-form notebook canvases, build Standard and Full House design boards, manage client intake, and share scoped pages with clients. I started the original app; my later work is the toolbar, drawing, table, and image-editing tools listed below.",
        tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Zustand", "TanStack Query", "Supabase", "PostgreSQL", "Yjs", "AWS S3", "ONNX Runtime", "Sentry"],
        status: "Contributor (2-Dev Team) · Live Production",
        highlights: [
          "Started the project: made the first commit and built the original Next.js app (board, ribbon, and client views)",
          "Built the OneNote-style ribbon interface with editing and viewing modes, plus a Playwright test suite for it",
          "Built the shapes and drawing tool: a 32-shape library, 8-point resizing, 360° rotation, and lines that anchor to shapes and images",
          "Added table editing to the canvas context menu: insert rows and columns, and tables that grow with their content",
          "Added background-enhancement and manual mask tools to Picture Studio, the board's AI room-visualization tool",
        ],
        websiteUrl: "https://notebook.owsiusa.com/",
        imageUrl: "/projects/owsi-notebook.png",
      },
      {
        title: "Grace: OWSI AI Design & Sales Assistant",
        category: "AI sales assistant / WordPress & WooCommerce plugin",
        description:
          "AI design consultant built into the Old World Stone Imports online store. Shoppers describe a room or upload a photo, and Grace recommends real products from the live catalog, shows them in the customer's own room, prices the job, and sends the finished design to the sales team.",
        tech: ["PHP", "WordPress", "WooCommerce Store API", "OpenAI Responses API", "OpenAI Image Edits", "Speech-to-text", "JavaScript", "Resend", "GoHighLevel webhooks"],
        status: "Lead Developer · Live Production",
        highlights: [
          "Tool-calling agent: the model can only use read-only tools (search products, product details, photos, estimates, room preview, design options), so every recommendation is a real product a logged-out shopper can buy",
          "Room visualizer: the server signs a render ticket listing exactly which products go on which surfaces, so the browser can't change the prompt; customer photos are never stored on the server",
          "Deterministic cost estimates: box and square-foot rounding matches the cart, three design tiers (Smart value, Designer pick, Luxury) are checked to stay in price order, and matching trim pieces are added automatically",
          "Lead handoff and guardrails: a 'Send to OWSI' form posts to the CRM and emails the team a design page rebuilt from the live catalog, with daily cost caps, rate limits, a honeypot, and a mic button with speech-to-text",
        ],
        websiteUrl: "https://oldworldstoneimports.com/",
        imageUrl: "/projects/owsi-grace-chat.png",
      },
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Got a workflow? Let’s automate it.",
    description:
      "Reach out through the platforms below if you want to discuss AI-powered products, automation workflows, system development, or practical implementation work.",
    primaryCTA: "GitHub",
    secondaryCTA: "Resume",
    location: "Remote / Global",
    availability: "Open to AI application development and automation-focused opportunities",
    socials: [
      { name: "Email", href: "mailto:arjayescabas102@gmail.com" },
      { name: "GitHub", href: "https://github.com/EisenDev" },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/arjay-escabas-8a30413a0/" },
      { name: "OnlineJobs.ph", href: "https://www.onlinejobs.ph/jobseekers/info/4691563" },
      { name: "Resume", href: "/resume" },
    ],
  },
};
