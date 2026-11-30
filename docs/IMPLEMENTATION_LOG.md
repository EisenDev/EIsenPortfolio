# Implementation Log: my-portfolio

This log tracks major implementation milestones and content updates for the my-portfolio project.

## [2026-05-12] - Documentation Foundation
### Completed
- Established `GEMINI.md` and `AGENTS.md` as the project guidance layer.
- Created the core documentation set covering architecture, design system, content, roadmap, and components.
- Defined the monochrome premium direction and documentation-first workflow.

## [2026-05-12] - Phase 2: Project Setup
### Completed
- Initialized the Next.js + TypeScript + Tailwind project structure.
- Added core dependencies including Framer Motion, next-themes, and Lucide.
- Implemented the base layout shell and foundational UI components.
- Verified the project with lint and production build checks.

## [2026-05-12] - Phase 3: Design System Implementation
### Completed
- Implemented shared UI primitives and layout components.
- Added `Navigation`, `Footer`, `SectionHeader`, and `MotionWrapper`.
- Applied the visual token system in global styles.

## [2026-05-12] - Phase 4: Core Sections Development
### Completed
- Added centralized profile data in `src/data/profile.ts`.
- Implemented Hero, About, Skills, Experience, and Tech Stack sections.
- Connected the homepage sections to the shared profile data model.

## [2026-05-12] - Phase 5: Specialized Sections
### Completed
- Added AI workflow, tools, projects, and contact section support.
- Expanded navigation and homepage composition.
- Kept all section content data-driven through `profile.ts`.

## [2026-05-12] - Phases 6 to 9: Polish, Accessibility, and Visual Upgrade
### Completed
- Added contact CTA and motion polish.
- Improved mobile responsiveness and accessibility semantics.
- Added reduced-motion support and keyboard/focus refinements.
- Upgraded the visual system to the Champagne and Obsidian direction with glassmorphism and editorial rhythm.

## [2026-05-13] - Phase 10: Content Integration
### Completed
- Updated branding to `AE.` and repositioned Arjay as an AI Application & Full Stack Developer.
- Simplified all-caps wording and replaced placeholder contact details with real links.
- Added and refined the standalone resume route.
- Updated the selected work section and experience wording.

## [2026-05-14] - Phase 10: Content Refinement
### Completed
- Tightened homepage wording and section labels.
- Improved the hero first-load animation with a subtle stagger.
- Updated footer and contact content for clearer positioning.

## [2026-05-14] - Phase 12: Real Project Content Integration
### Completed
- Integrated real README-level project content into the homepage selected work section.
- Strengthened SQAuto content around migration safety, staging workflows, deterministic validation, and AI-assisted review.
- Strengthened LumeCore content around forensic auditing, security checks, browser forensics, and asset analysis.
- Strengthened Atelier content around discovery, booking workflows, Vault assets, private pricing, and AI-ready architecture.
- Strengthened Kairos content as an experimental analytical system with a non-financial-advice disclaimer.
- Improved resume content using stronger project summaries, technical skills, and experience entries.

### Technical Decisions
- Kept homepage cards concise while reserving denser technical detail for the resume.
- Preserved independent/practice-style experience wording without adding fake companies or current-employment claims.

## [2026-05-14] - Project Repository CTA Update
### Completed
- Updated project CTAs to point directly to GitHub repositories.
- Added repository links for SQAuto, LumeCore, Atelier, and Kairos.
- Changed project CTA wording from `Explore Project` to `View Repository`.
- Framed architecture complexity using modular, experimental, and pipeline-oriented wording where appropriate.

### Notes
- Live VM demos were intentionally not used because hosting these systems as demos is expensive.

## [2026-05-14] - Resume PDF Link Update
### Completed
- Restored the resume flow to a generated PDF asset instead of an HTML resume page.
- Updated resume links to open the PDF in a new tab.
- Added a generator script for `public/Arjay-Escabas-Resume.pdf`.
- Centered the resume header in the generated PDF layout.

### Verification
- `npm run lint` - pending
- `npm run build` - pending

## [2026-05-14] - Resume HTML Route Fix
### Completed
- Resume route changed from PDF redirect to a raw HTML resume page at `/resume`.
- Resume accent color aligned with the portfolio gold/champagne accent instead of blue/teal.
- Resume structure improved using a cleaner professional reference with compact sections and table-like skills layout.
- Added browser-based print/save PDF workflow through a screen-only print button.
- Updated hero, navigation, contact, and footer Resume links back to `/resume`.

### Verification
- `npm run lint` - passed
- `npm run build` - passed
- `npm run dev` - started successfully on `http://localhost:3003`
- Local browser-style HTTP probing from the sandbox could not connect to the dev server, so final visual verification remains manual.

## [2026-05-14] - Resume PDF Restore
### Completed
- Tightened resume spacing in the generated PDF layout to reduce wasted vertical space.
- Updated the PDF generator content to match the current resume structure and wording.
- Restored `/resume` to redirect to `Arjay-Escabas-Resume.pdf`.
- Kept homepage portfolio content unchanged while switching only the resume delivery format.

## [2026-05-14] - Contact CTA Copy Update
### Completed
- Updated the contact section headline from problem-solving language to workflow automation language.
- Synced the change in both `docs/CONTENT_GUIDE.md` and the rendered profile data source.

## [2026-05-14] - Hero Responsive Alignment Update
### Completed
- Updated the hero section for cleaner mobile and tablet spacing.
- Centered the hero name and sub-label across all breakpoints.
- Scaled the hero visual stack down on smaller screens to prevent overflow.

## [2026-05-14] - Hero Portrait Swap
### Completed
- Removed the experimental hover-card cursor effect from the hero visual cards.
- Replaced the `AE` badge block in the hero card with an illustrated portrait asset based on the provided reference image.

## [2026-05-14] - Hero Cursor Hover Effect
### Completed
- Added a mouse-following circular hover effect to the hero visual card and both floating cards.
- Used a bright outer halo with a differently tinted inner circle so the interaction reads clearly on the dark hero surface.

## [2026-05-14] - Hero Typing Label
### Completed
- Added a small typing animation beside the hero portrait inside the right-side visual card.
- Configured the label to cycle through five short words with type-and-erase behavior.

## [2026-05-18] - Hero Title Positioning Update
### Completed
- Updated the main portfolio title/subheadline to `AI Application & Full Stack Developer`.
- Synced the same positioning across profile data, metadata, roadmap wording, and content guidance.

## [2026-05-18] - About Education Line
### Completed
- Added `University of Mindanao Digos College` as a short supporting education line in the About section.
- Kept the section focused on development and product execution instead of turning it into a full academic biography.

## [2026-05-18] - Brand Logo Swap
### Completed
- Replaced the visible `AE.` text brand mark in the navigation and footer with the exact provided `portfolioapplogo.png` asset.
- Kept the surrounding layout unchanged while swapping only the brand graphic.

## [2026-05-18] - App Icon Correction
### Completed
- Restored the navigation and footer brand mark back to the `AE.` text logo.
- Applied `portfolioapplogo.png` to the browser/app icon metadata instead of using it as the header brand mark.
- Replaced the actual file-based app icons in `src/app/` (`favicon.ico`, `icon.png`, `apple-icon.png`) so browsers stop falling back to the generic Next.js tab icon.

## [2026-07-12] - Hero Section Light Mode Support
### Completed
- Migrated Hero section styling from a hardcoded dark background (`bg-[#0a0a0a]`) to a theme-aware background (`bg-background`).
- Replaced hardcoded black portrait shadows in `HeroSection` with theme-aware gradient shadows using `from-background` and `via-background`.
- Fixed theme-toggle split-screen visual mismatch by removing `transition-colors duration-500` from the Hero section background and heading, ensuring the background, heading, and gradient overlays transition instantly together.
- Adjusted light mode grayscale opacity and contrast values for the background portrait (`opacity-[0.35]`, `contrast-115`) to perfectly match the user's reference design.

### Verification
- `npm run lint` - passed.
- `npm run build` - passed.

## [2026-07-12] - Project Highlights and Contact Theme Inversion
### Completed
- **Project Swaps & Reordering:** Reordered projects to primary focus order: 1. CipherLens, 2. Atelier, 3. SQAuto, 4. Kairos. Replaced the former "LumeCore" case study entry with comprehensive "CipherLens" platform details.
- **Real screenshots Integration:** Integrated actual interface screenshots into the projects section (`public/projects/cipherlens.png`, `public/projects/atelier.png`, `public/projects/sqauto.png`). Updated card components to conditionally display these screenshots with a smooth zoom transition effect on hover, falling back gracefully to the original accent-gradient thumbnail for Kairos.
- **Atelier Content Audit:** Updated the "Atelier" project card metadata and tech stack using direct details from its codebase (removed Supabase/PayMongo, added Docker+Traefik, PostgreSQL, and Nodemailer) to accurately represent the shipped product.
- **Inverted Contact Section:** Redesigned the "Get in Touch" section to dynamically invert colors relative to the theme: renders a premium dark-obsidian background (`#111111`) in light-mode, and switches smoothly to a warm light-champagne background (`#F6F3ED`) in dark-mode, matching the user's reference design structure.

### Verification
- `npm run lint` - passed.
- `npm run build` - passed.

## [2026-07-12] - Resume Update: LumeCore to CipherLens
### Completed
- **Project Swap on Resume:** Replaced "LumeCore" with "CipherLens" inside `scripts/generate-resume-pdf.mjs`.
- **Content Alignment:** Synced the CipherLens description, tech stack, and highlights with `src/data/profile.ts` to ensure consistency.
- **PDF Regeneration:** Re-generated `public/Arjay-Escabas-Resume.pdf` with the updated content.

### Verification
- `npm run lint` - passed.
- `npm run build` - passed.

## [2026-08-26] - Resume and Experience Company Update
### Completed
- **Resume Experience Companies:** Added `Freelancer` to the *AI Application Developer / Automation Builder* role and `Infosoft (Mini Clean Business Solutions)` to the *Full-Stack Automation & System Developer* role in `scripts/generate-resume-pdf.mjs`.
- **PDF Layout Update:** Rendered the company line in accent styling below the role titles in the generated PDF while maintaining single-page dimensions.
- **Profile Data Sync:** Updated `src/data/profile.ts` with the matching company names so the web Experience section reflects the same company attribution.
- **PDF Regeneration:** Re-generated `public/Arjay-Escabas-Resume.pdf`.

### Verification
- `npm run lint` - passed
- `npm run build` - passed

## [2026-08-26] - Atelier Project Details & Asset Update
### Completed
- **Image Asset Swap:** Replaced `public/projects/atelier.png` with the new screenshot asset.
- **Website URL Update:** Updated Atelier live website URL to `https://atelier.novaryn.tech/`.
- **Content & Tech Stack Alignment:** Updated Atelier description, tech stack chips (Next.js 15, React 19, TypeScript, Prisma 7, PostgreSQL, Tailwind CSS, Cloudflare R2, PDF-Lib, Docker, Traefik), and comprehensive feature highlights in `src/data/profile.ts`.

### Verification
- `npm run lint` - passed
- `npm run build` - passed

## [2026-08-26] - Resume 3-Project Expansion & About Me Full-Stack Update
### Completed
- **Resume Projects Expansion:** Added `Atelier` to the Resume PDF featured projects list with the sequence: `Atelier`, `SQAuto`, `CipherLens`.
- **Resume Single-Page Typography:** Refined typography scale and section padding in `scripts/generate-resume-pdf.mjs` to keep the 3 featured projects, 2 experience entries, skills, education, and summary on a single clean page.
- **About Me Section Update:** Updated `About Me` narrative in `src/data/profile.ts` to proudly emphasize full-stack web engineering, Docker containerization, backend APIs, and product craft. Added a 4th highlight card (*"Full-Stack Web & Docker"*) completing a balanced 2x2 grid.
- **PDF Regeneration:** Re-generated `public/Arjay-Escabas-Resume.pdf`.

### Verification
- `npm run lint` - passed
- `npm run build` - passed

## [2026-08-29] - Resume Repositioning: Web Development, Automation & AI
### Completed
- **Summary Repositioning:** Re-anchored the resume summary around *Full-Stack Web Development* as the core discipline, *Automation* as the workflow engine, and *AI Engineering* as the intelligence layer.
- **Skills Categorization:** Re-ordered technical skill categories to prioritize Web Development (Languages, Frontend, Backend & APIs, Databases & ORM), followed by Automation & Tools, AI Engineering, and DevOps & Cloud.
- **Experience & Projects Alignment:** Refined experience roles (*Full-Stack Web & Automation Developer* and *AI & Full-Stack Application Developer*) and project narratives to highlight this 3-tier engineering focus.
- **PDF Regeneration:** Re-generated `public/Arjay-Escabas-Resume.pdf` with balanced single-page margins (Final y: 55.9).

### Verification
- `npm run lint` - passed
- `npm run build` - passed

## [2026-08-30] - Project Swap: Kairos to Avenor Case Study
### Completed
- **Project Swap:** Replaced experimental concept "Kairos" with real active case study "Avenor" (AI-first Career Management Platform / Modular Monolith).
- **Screenshot Asset:** Added `public/projects/avenor.png` from `/home/eisen/Downloads/avenor-portfolio.png`.
- **Data & Architecture Alignment:** Populated `src/data/profile.ts` with Avenor's domain-driven modular monolith architecture, Next.js 16 + React 19 + TypeScript + Prisma + PostgreSQL + Docker stack, multi-provider AI abstractions (Gemini, OpenAI, Anthropic), Google Workspace APIs, and repository link (`https://github.com/EisenDev/Avenor`).

### Verification
- `npm run lint` - passed
- `npm run build` - passed

## [2026-09-01] - Experience Timeline & Continuous Practice Update
### Completed
- **Infosoft Timeline:** Updated *Infosoft (Mini Clean Business Solutions)* timeline to `2026` across both the resume PDF generator script and portfolio `profileData.experience`.
- **Freelancer Experience:** Preserved `AI Application Developer / Automation Builder` (`Freelancer`, `2024 – 2026`) with its core AI automation, crawling/auditing, and system ownership highlights.
- **Continuous Applied Practice:** Expanded the 3rd experience item in `src/data/profile.ts` to `2023 – 2026` (*"Continuous Applied Practice: Tools, UI/UX, AI & Third-Party APIs"*), reflecting continuous daily hands-on learning across design systems, tools, APIs, and AI integrations.
- **PDF Alignment & Regeneration:** Dynamically right-aligned period dates to margin in `scripts/generate-resume-pdf.mjs` and regenerated `public/Arjay-Escabas-Resume.pdf` with single-page layout (Final y: 67.5).

### Verification
- `npm run lint` - passed
- `npm run build` - passed

## [2026-10-04] - Current Senior Developer Role & AI Workflow (Onorca) Integration
### Completed
- **Current Experience Addition:** Added new highlighted top experience entry for `Senior Developer (Founding Developer)` across sister enterprises `Old World Stone Imports USA (OWSI)` and `Gemstone Development LLC` (Utah, USA - Skyler Berry ventures).
- **Multi-Enterprise Scope & Deliverables:** Documented technical leadership as one of the first two founding engineers handling both companies and future expansions, delivering 3 core platforms (family enterprise portal, internal Gemstone operations platform, and internal SaaS-ready architecture).
- **Visual Highlighting on Timeline:** Upgraded `ExperienceSection` with an active pulsing beacon node, elevated container card with subtle accent glow, tags chip list, and "Current Role" status badge for immediate visual prominence at the very top of the timeline.
- **AI Workflow & Onorca Integration:** Added `Onorca` and embedded AI assistants across `profileData.skills` (AI application development), `profileData.techStack` (AI & automation), `profileData.aiAutomation` (Embedded AI assistants & workflow acceleration), and `profileData.tools` (AI Agents & Workflows).
- **Resume PDF Regeneration:** Synchronized `scripts/generate-resume-pdf.mjs` with the Senior Developer role, summary updates, Onorca tool additions, and tuned vertical spacing to preserve single-page layout (Final y: 66.4).
- **Measurable Impact Addition:** Added key impact metric (*"Implemented websites and automated features that reduced company operational workload by 60%"*) across `profileData.experience`, a dedicated `TrendingUp` impact banner in `ExperienceSection`, and the resume PDF.

## [2026-10-29] - Live Production Projects Integration (Gemstone Construction, OWSI Giveaways, OWSI Notebook)
### Completed
- **Project Replacements:** Replaced `CipherLens`, `Atelier`, and `SQAuto` in `src/data/profile.ts` and `scripts/generate-resume-pdf.mjs` with the three live production platforms built for Old World Stone Imports (OWSI) and Gemstone Development LLC:
  1. **Gemstone Construction** (`https://gemstone-construction.owsiusa.com/`) — Sole Developer · Live Production.
  2. **OWSI Giveaways** (`https://giveaways.owsiusa.com/`) — Sole Developer · Live Production.
  3. **OWSI Notebook** (`https://notebook.owsiusa.com/`) — Core Contributor (2-Dev Team) · Live Production.
- **Live Landing Page Screenshots:** Captured high-resolution 16:9 landing page screenshots directly from the production URLs and saved them to `public/projects/gemstone-construction.png`, `public/projects/owsi-giveaways.png`, and `public/projects/owsi-notebook.png`.
- **Codebase-Verified Details:** Populated accurate stack chips and architectural highlights from the local production repositories (`/home/eisen/workspace/Gemstone Constructions`, `/home/eisen/workspace/OWSI-giveaway`, and `/home/eisen/workspace/owsi-new/owsi-app`).
- **Resume PDF Sync & Multi-Role Screening Optimization:** Upgraded `scripts/generate-resume-pdf.mjs` and regenerated `public/Arjay-Escabas-Resume.pdf` targeting **AI Developer / AI Engineer**, **Full-Stack Developer**, and **QA / Web / Software Tester** screenings:
  - Added multi-role headline (`SENIOR FULL-STACK DEVELOPER | AI ENGINEER | QA & TEST AUTOMATION`).
  - Re-ordered `WORK EXPERIENCE` directly above `FEATURED PRODUCTION PROJECTS` and placed `EDUCATION` at the bottom so current US enterprise experience leads the resume.
  - Added dedicated `AI Engineering & LLMs` and `QA & Test Automation` skill rows (Anthropic Claude SDK, Gemini API, Onorca, Playwright E2E, Vitest, SQL/RLS Security Testing, Sentry).
  - Fixed PDF Type1 `/WinAnsiEncoding` character escaping so bullets (`•`), en-dashes (`–`), and em-dashes (`—`) render cleanly, and added per-glyph width calculation so right-aligned dates and live project URLs align accurately within single-page bounds (`Final y: 38.5`).





## [2026-12-01] - Grace AI Assistant Project, Accurate Credits, and Resume Accuracy Pass
### Completed
- **Project Swap:** Replaced `Avenor` with **Grace: OWSI AI Design & Sales Assistant** (WordPress/WooCommerce plugin, OpenAI Responses API tool-calling agent, signed room-visualizer renders, deterministic estimates, Resend + GoHighLevel lead handoff). Details verified from `/home/eisen/workspace/Chatbot-OWSIUSA/owsi-chat-v2`. Thumbnail `public/projects/owsi-grace-chat.png` captured from the live site with the widget open.
- **Testimonial:** Added an optional `testimonial` field to project items, rendered as a quote block in `ProjectsSection`. Grace carries Skyler Berry's reply from the team chat (Nov 10, 2026).
- **Credit labels (verified against git authorship):** Gemstone Construction and OWSI Giveaways changed from "Sole Developer" to "Lead Developer"; OWSI Notebook changed to "Contributor (2-Dev Team)" with highlights limited to features Arjay committed (ribbon/view modes + Playwright suite, shapes/drawing tool, table editing, Picture Studio mask tools).
- **Experience:** Removed the "Continuous Applied Practice" entry (coding-since-2021 moved into About). Added months (OWSI Sep 2026 – Present, Infosoft Apr – Jul 2026), aligned titles with the resume, changed location to "Philippines · Remote for Utah-based companies", and added CipherLens/SQAuto GitHub links with one-line results.
- **Wording:** "enterprises" → "companies", "zero-regression" → "catching regressions before each release", "AI Visual Studio" → "AI room-visualization tools", Onorca described as "multi-agent coding workflows". The 60% workload figure appears once on the resume and once in the portfolio impact banner.
- **Contact:** Added an Email (`mailto:`) button with the `Mail` icon; mailto links open without `target="_blank"`.
- **Resume PDF:** New summary, full LinkedIn URL, Grace project, Gemstone CI pipeline, and 30+ Playwright suites. Regenerated at single page (Final y: 36.8; contact line reduced to 7.2pt to fit the full LinkedIn URL).

### Deviations from the review notes
- Notebook's GitHub Actions (lint/build, security, nightly backups) were authored by Asnari Pacalna, so they are **not** claimed. Only Gemstone's `checks.yml` (authored by EisenDev) is cited as Arjay's CI work.
- "35+ Playwright suites" was reduced to "30+": 33 of the 36 `*.e2e.mjs` suites in `giveaway/web/tests/` were created by Arjay/EisenDev.
- Graduation year not added (not provided).

### Verification
- `npm run lint` - passed
- `npm run build` - passed
- Visual check of the Grace card, contact section, and resume PDF render

## [2026-12-01] - Review Polish: Notebook Origin, Dates, Graduation, Labels
### Completed
- **OWSI Notebook:** Credited Arjay with starting the project (first commit Sep 3 and the original Next.js app on Sep 4, verified in git) on the site and resume.
- **60% wording:** Site impact banner now matches the resume ("cut the team's operational workload by about 60%").
- **Dates & education:** Freelancer is now Jan 2024 – Aug 2026 on both the site and resume. Added "Graduated June 2026" (BS IT, University of Mindanao Digos College) to the resume Education row and to About.
- **Testimonial:** Removed Skyler Berry's casual quote from the Grace card at the user's request. The optional `testimonial` block stays in `ProjectsSection`, typed through a `testimonialOf()` helper, ready for a formal quote.
- **Labels:** The Skills section title and footer link now say "Skills", matching the nav. Added Hono to the resume's Backend skills row.
- **Resume PDF:** Regenerated as one page (Final y: 36.8).

### Verification
- `npm run lint` - passed
- `npm run build` - passed

## [2026-12-01] - Resume Header and OJT Label
### Completed
- Removed "Senior" from the resume headline (now `FULL-STACK DEVELOPER | AI ENGINEER | QA & TEST AUTOMATION`), so it no longer clashes with "Graduated June 2026".
- Labeled the Infosoft entry as OJT on the site and resume: "Full-Stack, QA & Automation Developer (OJT)".
- Kept Hono, which is verified in the EisenDev/IRIS-TS, KAIROS, portfolio, and Verity repos.
- Resume PDF regenerated (Final y: 36.8).

## [2026-12-01] - Founding Developer Title and Footer Cleanup
### Completed
- OWSI role renamed from "Senior Developer" to "Founding Developer: AI, Full-Stack & QA Lead" on the site and "Founding Developer — AI, Full-Stack & QA Lead" on the resume, matching the actual title. No "Senior" remains in the site or resume.
- Removed the duplicate copyright line from `ContactSection`. The site `Footer` keeps the only copyright line, which uses the current year.
- Resume PDF regenerated (Final y: 36.8). Lint and build passed.
