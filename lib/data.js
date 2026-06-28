// ─────────────────────────────────────────────────────────────────────────────
// CareerOS — data layer
// All numbers here are realistic 2026 India benchmarks for a candidate
// transitioning from a ₹20k/month software-trainer role (B.Com, no production
// experience yet). Salary figures are CTC ranges synthesised from Glassdoor
// India, AmbitionBox, Naukri and 6figr (2026). They are deliberately NOT the
// "fresher at a top product company" numbers — they are what THIS profile can
// realistically reach at each stage.
// ─────────────────────────────────────────────────────────────────────────────

export const COLORS = {
  BG: "#050F1B",
  CARD: "#091929",
  CARD2: "#0E2340",
  BORD: "#16334F",
  CYA: "#00C0F0",
  GOLD: "#F5A623",
  GRN: "#0DCF7C",
  RED: "#FF4D6D",
  AMB: "#FF9100",
  TXT: "#D8EEFF",
  MUT: "#5F7A96",
};

const { CYA, GOLD, GRN, RED, AMB } = COLORS;

export const profile = {
  name: "Software Trainer → Engineer",
  location: "Hyderabad, Telangana",
  current: "Software Trainer · ₹20k/month (₹2.4 LPA) · no PF",
  teaches: "HTML, CSS, JavaScript, React, Node.js, Python, SQL",
  target: "₹15 LPA in ~18–24 months → ₹30 LPA → ₹50 LPA+",
  tagline: "Hyderabad · Trainer → AI / Full-Stack Engineer · realistic path to 15 LPA",
};

// Honest self-assessment scores (0–100)
export const scores = [
  { label: "Communication & Teaching", sub: "Your real moat", value: 95, color: GRN },
  { label: "Engineering Depth", sub: "Fixable in 4–6 months", value: 30, color: AMB },
  { label: "Cloud & DevOps", sub: "Below the bar", value: 15, color: RED },
  { label: "AI Engineering", sub: "Your biggest blocker today", value: 12, color: RED },
  { label: "System Design", sub: "Needs focused study", value: 8, color: RED },
  { label: "Portfolio (shipped work)", sub: "Most urgent action item", value: 5, color: RED },
];

export const readiness = { now: 30, target: 85, salaryTarget: "15L" };

export const radarData = [
  { s: "Comm.", now: 95, goal: 95 },
  { s: "AI Eng", now: 12, goal: 80 },
  { s: "Sys Design", now: 8, goal: 60 },
  { s: "Cloud", now: 15, goal: 60 },
  { s: "Portfolio", now: 5, goal: 90 },
  { s: "Eng Depth", now: 30, goal: 78 },
];

// Realistic salary trajectory (LPA). Note: ₹20k/month = ₹2.4 LPA today.
export const salaryData = [
  { t: "Now", v: 2.4, note: "₹20k/mo" },
  { t: "6 mo", v: 8, note: "first eng role" },
  { t: "12 mo", v: 11 },
  { t: "18–24 mo", v: 15, note: "the real 15 LPA mark" },
  { t: "3–4 yr", v: 25 },
  { t: "5–7 yr", v: 45 },
  { t: "8–10 yr", v: 80, note: "stretch → 1 Cr" },
];

export const salaryNote =
  "Honest correction to earlier drafts: 15 LPA is realistically an 18–24 month mark, not a 12-month one — your FIRST engineering role will likely be ₹7–12 LPA. That first role (and the title change from 'Trainer' to 'Engineer') is the real unlock. ₹1 Cr is a genuine stretch reserved for top performers, founders, or niche experts 8–10+ years in — keep it as a north star, not a plan.";

// ─────────────────────────────────────────────────────────────────────────────
// WILL COMPANIES INTERVIEW ME? — honest answer
// ─────────────────────────────────────────────────────────────────────────────
export const interviewReality = {
  headline: "Yes — but WHERE you apply matters more than your resume.",
  summary:
    "You will get interviews. You will not get them everywhere, and cold-applying through portals is the weakest channel for your profile. The companies that will talk to you are the ones that hire on demonstrated skill — and the single highest-leverage move is a referral, which skips the résumé filter entirely.",
  willTalk: [
    { who: "AI & early-stage startups", why: "Hire on portfolio and ability to ship. Founders read GitHub, not degrees. Your communication is a visible plus." },
    { who: "GCCs with skills-based hiring", why: "Many Hyderabad global capability centres now run skills-first tracks. A strong project portfolio clears the first gate." },
    { who: "Mid-size product companies", why: "Care that you can build and explain. Trainer background reframed as 'engineer who can teach' lands well." },
    { who: "Service companies (TCS-tier)", why: "Lower technical bar and high volume — easier to enter, lower starting pay. A realistic stepping stone, not the goal." },
  ],
  harder: [
    { who: "Large MNCs with strict ATS", why: "Some auto-filter on 'CS degree' or experience keywords before a human ever sees you. Referrals bypass this." },
    { who: "FAANG / top product cos without DSA", why: "First 2 rounds are pure DSA. Not your near-term target — revisit after 1–2 years of real engineering + 150–250 LeetCode problems." },
  ],
  unlocks: [
    { k: "Portfolio beats pedigree", v: "3 deployed projects on GitHub with live demos outrank a B.Com at every skills-first company. This is your real qualification." },
    { k: "Referrals are the cheat code", v: "A referral skips the ATS résumé filter. Connect with engineers/founders, be genuinely useful first, then ask. This is the #1 thing that gets you in the room." },
    { k: "Reframe the résumé", v: "Title = 'AI Engineer | Full-Stack Developer', never 'Trainer'. Projects listed ABOVE work experience. Drop educator framing." },
    { k: "Apply at ~60% match", v: "Job descriptions are wishlists, not checklists. If you meet ~60%, apply. Men/under-confident candidates both lose offers by self-rejecting." },
  ],
  pfReality: {
    title: "About your ₹20k salary with no PF",
    points: [
      "No PF usually means a small or unregistered employer (EPF is mandatory at 20+ employees). It does NOT block you from interviews now — but it can complicate formal background verification later.",
      "Start a paper trail today: save your appointment/offer letter, any payslips, and 2 years of bank statements showing salary credits. These substitute for PF during BGV at your next company.",
      "Do not anchor your worth to ₹20k. Even a ₹8 LPA role is ~3.3× your current pay. Negotiate against the market rate for your skills, never against your current number — and don't disclose ₹20k unless forced; talk expected CTC instead.",
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// ROLES — realistic ranges + live-jobs query keys + per-role expected skills
// `query`      → Adzuna `what` + LinkedIn/Indeed keyword
// `naukriSlug` → Naukri URL slug
// `benchIndia`/`benchHyd` → fallback estimates (≈ total live postings across
//   major portals) shown when no live API key is configured.
// ─────────────────────────────────────────────────────────────────────────────
export const roles = [
  {
    id: "fullstack",
    emoji: "🧩",
    title: "Full-Stack Developer (AI-integrated)",
    query: "full stack developer",
    naukriSlug: "full-stack-developer",
    fit: 86,
    fitColor: GRN,
    entry: "6–12 LPA",
    twelveMo: "8–12 LPA",
    mid: "12–22 LPA",
    senior: "20–40 LPA",
    timeline: "4–7 months to first role",
    dsa: "Medium",
    benchIndia: 28000,
    benchHyd: 2600,
    cos: ["Hyderabad startups", "GCCs (Hyd)", "Razorpay", "Zoho", "Freshworks", "remote-first product cos"],
    skills: ["React", "Node.js / Express", "TypeScript", "REST APIs", "MongoDB / SQL", "Git", "one cloud (AWS basics)", "LLM API integration (bonus)"],
    desc: "Build and ship complete web features, frontend to backend. The most accessible target for you — it maps directly onto what you already teach (React + Node).",
    strength: "Highest skill overlap with your current teaching. Add 'AI-integrated' (LLM features) and you stand out from generic full-stack candidates.",
    gap: "You teach it; you haven't shipped production apps with it. Close this with 3 deployed projects — that's the whole job for the next 90 days.",
  },
  {
    id: "ai-eng",
    emoji: "🤖",
    title: "AI Application Engineer (GenAI / LLM apps)",
    query: "ai engineer",
    naukriSlug: "ai-engineer",
    fit: 80,
    fitColor: CYA,
    entry: "8–14 LPA",
    twelveMo: "9–13 LPA",
    mid: "18–30 LPA",
    senior: "35–60 LPA",
    timeline: "5–9 months",
    dsa: "Low–Medium",
    benchIndia: 9000,
    benchHyd: 1000,
    cos: ["Sarvam AI", "Yellow.ai", "Haptik", "Freshworks AI", "AI startups (Hyd/Blr)", "Microsoft / GCC AI teams"],
    skills: ["Python", "LangChain / LangGraph", "RAG + vector DBs", "context engineering", "LLM API orchestration", "evals", "MCP (early-mover)", "React for AI UIs"],
    desc: "Build AI-powered features inside products — RAG pipelines, agents, LLM integrations. This is the role the AI direction points at, and it's reachable, but as a strong first or second role, not a fresher 15 LPA.",
    strength: "Your interest is here and demand is high. A trainer who can build AND explain AI features is genuinely valuable to product teams and PMs.",
    gap: "Needs real shipped AI projects, not tutorials. Build the RAG assistant + agent + text-to-SQL projects and this opens up.",
  },
  {
    id: "data-analyst",
    emoji: "📊",
    title: "Data Analyst → Analytics Engineer",
    query: "data analyst",
    naukriSlug: "data-analyst",
    fit: 78,
    fitColor: GOLD,
    entry: "5–9 LPA",
    twelveMo: "7–11 LPA",
    mid: "10–18 LPA",
    senior: "16–28 LPA",
    timeline: "3–6 months (fastest to a first role)",
    dsa: "Low",
    benchIndia: 22000,
    benchHyd: 2200,
    cos: ["Genpact", "Deloitte", "Amazon", "GCCs (Hyd)", "BFSI (banks)", "product startups"],
    skills: ["SQL (non-negotiable)", "Excel", "Python (Pandas)", "Power BI / Tableau", "basic statistics", "LLMs for analysis (bonus)"],
    desc: "Turn data into decisions with SQL, Python and BI tools. A high-probability fallback the earlier plan skipped — note this is data ANALYST, not data SCIENTIST (which does need heavier stats/ML). Your B.Com is a real asset here: you understand business and numbers.",
    strength: "Lowest barrier, very high opening volume, lowest DSA pressure, and commerce-friendly. The safest route to escaping ₹20k fast.",
    gap: "Lower ceiling early than AI roles — but climbs to 15+ as you move toward analytics/data engineering and add cloud.",
  },
  {
    id: "backend",
    emoji: "⚙️",
    title: "Backend Developer (Node / Python)",
    query: "backend developer",
    naukriSlug: "backend-developer",
    fit: 74,
    fitColor: CYA,
    entry: "6–12 LPA",
    twelveMo: "8–12 LPA",
    mid: "12–22 LPA",
    senior: "20–40 LPA",
    timeline: "5–8 months",
    dsa: "High (for product companies)",
    benchIndia: 18000,
    benchHyd: 1800,
    cos: ["product startups", "GCCs (Hyd)", "PhonePe", "Swiggy", "fintech", "SaaS companies"],
    skills: ["Node.js or Python (FastAPI)", "REST / API design", "SQL + one NoSQL", "auth & caching", "Docker", "DSA (for product cos)", "system design basics"],
    desc: "Own the server side: APIs, data, performance. Solid pay, but the product companies paying 15+ gate this behind DSA rounds.",
    strength: "You already teach Node — backend is a natural deepening, and AI features increasingly live in the backend.",
    gap: "To hit 15+ at product companies you must grind DSA (150–250 problems). Service/startup backend roles are reachable without it at lower pay.",
  },
  {
    id: "solutions",
    emoji: "🤝",
    title: "AI Solutions / Forward-Deployed Engineer",
    query: "solutions engineer",
    naukriSlug: "solutions-engineer",
    fit: 76,
    fitColor: AMB,
    entry: "10–16 LPA",
    twelveMo: "usually role #2",
    mid: "20–35 LPA",
    senior: "40–80 LPA",
    timeline: "12–24 months (after 1 engineering role)",
    dsa: "Low",
    benchIndia: 4000,
    benchHyd: 400,
    cos: ["AWS / Google Cloud ProServe", "Salesforce", "ServiceNow", "enterprise AI vendors", "Palantir / Scale (expanding in India)"],
    skills: ["solid engineering foundation", "client communication", "running workshops/demos", "AI implementation", "pre-sales fluency", "cloud"],
    desc: "Engineering + consulting combined: help clients implement AI, run workshops, build solutions embedded with their teams. Your strongest long-term fit because it pays for exactly your communication moat.",
    strength: "Built for exceptional communicators. Workshops, explaining complex topics, prepping people — that IS this job. Higher pay and lower DSA than pure engineering.",
    gap: "Almost always wants 1–2 years of real engineering first. This is your 18–24 month target, not your entry point.",
  },
  {
    id: "devrel",
    emoji: "📢",
    title: "Developer Relations / Advocate",
    query: "developer advocate",
    naukriSlug: "developer-advocate",
    fit: 88,
    fitColor: GRN,
    entry: "8–16 LPA",
    twelveMo: "8–16 LPA",
    mid: "18–35 LPA",
    senior: "35–70 LPA",
    timeline: "6–12 months (fastest path to a TITLE)",
    dsa: "Low",
    benchIndia: 700,
    benchHyd: 70,
    cos: ["AWS India", "Google Developer Programs", "Postman", "MongoDB", "AI API companies", "Sarvam AI"],
    skills: ["technical content / writing", "demo building", "community", "public speaking", "enough coding to be credible", "social presence"],
    desc: "Technical content, developer education, demos, community, API evangelism. Your teaching and communication IS the core requirement.",
    strength: "Highest raw skill-match to who you are today and the fastest way to a real tech title. Exceptional for your specific strengths.",
    gap: "Few openings (niche) and a real risk of being typecast as 'not a real engineer'. If you start here, keep building engineering depth and a clear 18-month plan to pivot.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SKILLS SYLLABUS — current to 2026. Context engineering ("loop engineering")
// leads because the field has shifted from prompt engineering to curating the
// model's whole context window: retrieval, memory, tools, agent loops, evals.
// ─────────────────────────────────────────────────────────────────────────────
export const skills = [
  {
    name: "Context Engineering",
    aka: "this is the \"loop engineering\" you heard about",
    tag: "CRITICAL · 2026 META-SKILL",
    tagColor: RED,
    when: "Weeks 1–4",
    why: "The field moved past prompt engineering. The job now is engineering the whole context an LLM/agent sees — retrieved docs (RAG), memory, tool definitions, history, output format, and the agent loop itself. Karpathy, Anthropic and others all call this the core skill of serious LLM apps. Start here.",
    resources: [
      "Anthropic — 'Effective context engineering for AI agents' (anthropic.com/engineering)",
      "Simon Willison's blog + the '12-Factor Agents' framework",
      "LangChain docs on memory, retrieval & agent state",
    ],
    project: "RAG assistant over your own course notes — students ask questions, get cited answers. Then deliberately engineer context: chunking, retrieval, memory, eval.",
  },
  {
    name: "LangChain + LangGraph",
    tag: "CRITICAL",
    tagColor: RED,
    when: "Weeks 1–5",
    why: "The standard frameworks for building LLM apps and agentic flows. Nearly every AI engineering role lists them. LangGraph specifically covers multi-step agents.",
    resources: [
      "python.langchain.com — official docs (primary source)",
      "langchain-ai.github.io/langgraph — agentic flows",
      "YouTube: Sam Witteveen, Patrick Loeber",
    ],
    project: "Use LangGraph for the multi-agent research tool (project #2).",
  },
  {
    name: "Vector Databases",
    tag: "CRITICAL",
    tagColor: RED,
    when: "Weeks 2–3",
    why: "Every RAG/AI product uses semantic search. Chroma is free and runs locally in minutes; pgvector for SQL-native; Pinecone for managed production scale.",
    resources: [
      "trychroma.com — start here, runs locally, no key needed",
      "github.com/pgvector/pgvector — Postgres-native",
      "docs.pinecone.io — production scale",
    ],
    project: "Semantic search over 50+ PDFs — search by meaning, not keywords.",
  },
  {
    name: "RAG patterns + Evals",
    tag: "HIGH",
    tagColor: AMB,
    when: "Weeks 3–5",
    why: "Building a RAG demo is easy; making it reliable is the skill teams pay for. 'Evals' (measuring agent quality systematically) are increasingly a hiring requirement, not an afterthought.",
    resources: [
      "Anthropic + OpenAI cookbooks on RAG and evals",
      "ragas (github.com/explodinggradients/ragas) — RAG evaluation",
      "Hamel Husain's writing on LLM evals",
    ],
    project: "Add an eval harness to your RAG assistant — measure answer accuracy and retrieval quality, show the numbers in your README.",
  },
  {
    name: "MCP (Model Context Protocol)",
    tag: "EARLY MOVER",
    tagColor: GRN,
    when: "Weeks 6–8",
    why: "Anthropic's open standard for connecting agents to tools and data. Adoption is rising fast and few engineers know it yet — a real early-mover edge right now.",
    resources: [
      "modelcontextprotocol.io — official docs",
      "github.com/modelcontextprotocol — example servers",
    ],
    project: "Build a custom MCP server that connects an AI assistant to a Postgres database or an API you care about.",
  },
  {
    name: "TypeScript",
    tag: "HIGH",
    tagColor: AMB,
    when: "Weeks 5–7",
    why: "Professional teams run on TypeScript. JS-only reads as junior to anyone reviewing your GitHub. Non-negotiable for full-stack and AI-app roles.",
    resources: [
      "totaltypescript.com — Matt Pocock (the best resource)",
      "typescriptlang.org/docs/handbook — official reference",
    ],
    project: "Port your strongest React project to TypeScript — it forces real understanding.",
  },
  {
    name: "Docker + Deployment",
    tag: "HIGH",
    tagColor: AMB,
    when: "Weeks 6–8",
    why: "You can't ship a real product without containers and a deploy story. Lower barrier than it looks — budget 1–2 weeks.",
    resources: [
      "YouTube: TechWorld with Nana — clear, practical Docker course",
      "labs.play-with-docker.com — free browser lab, no install",
      "Vercel + Railway docs — simplest deploy targets",
    ],
    project: "Containerise and publicly deploy your RAG assistant so anyone can use it from a URL.",
  },
  {
    name: "Cloud Fundamentals (AWS)",
    tag: "MEDIUM",
    tagColor: CYA,
    when: "Weeks 8–11",
    why: "EC2, S3, Lambda, API Gateway cover ~80% of a first AI/full-stack role. Cloud fluency is table stakes now and adds a real salary premium.",
    resources: [
      "aws.amazon.com — create the free tier account today",
      "Stephane Maarek's AWS course (Udemy) — most structured path",
    ],
    project: "Deploy an AI app on Lambda + API Gateway + S3 end-to-end.",
  },
  {
    name: "System Design Basics",
    tag: "MEDIUM",
    tagColor: CYA,
    when: "Weeks 9–14",
    why: "Most offers above 15 LPA include a system design round. You need vocabulary and calm confidence, not mastery, to start.",
    resources: [
      "YouTube: Gaurav Sen — watch the core series",
      "Book: 'System Design Interview' — Alex Xu (Vol 1)",
      "YouTube: Exponent — mock interviews",
    ],
    project: "Document the architecture of your AI app and practise explaining the trade-offs out loud.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 90-DAY → 18-MONTH ROADMAP (realistic)
// ─────────────────────────────────────────────────────────────────────────────
export const phases = [
  {
    id: "p1", label: "Phase 1", range: "Days 1–30", title: "Foundation Sprint", color: RED,
    focus: "Context engineering + LangChain + Vector DBs",
    outcomes: [
      "Learn context engineering + LangChain fundamentals (docs + tutorials)",
      "Set up Chroma locally; understand embeddings & retrieval",
      "Ship Portfolio Project #1: AI Course Assistant (RAG)",
      "Set up a clean GitHub profile with pinned repos + READMEs",
      "Join LangChain Discord + Hugging Face forums",
    ],
    warning: "Do NOT apply to jobs yet. Every week of building now is worth three weeks of applications later.",
  },
  {
    id: "p2", label: "Phase 2", range: "Days 31–60", title: "Portfolio Build", color: AMB,
    focus: "LangGraph agents + TypeScript + Docker + evals",
    outcomes: [
      "Learn LangGraph; build a 2-agent system as practice",
      "Ship Portfolio Project #2: Multi-Agent Research Tool",
      "Learn TypeScript; port the RAG project to TS",
      "Add an eval harness; show accuracy numbers in your README",
      "Dockerise both projects; start weekly build-logs on LinkedIn/X",
    ],
    warning: "Build in public — post progress AND mistakes. Hiring managers scroll LinkedIn; founders follow builders.",
  },
  {
    id: "p3", label: "Phase 3", range: "Days 61–90", title: "Launch Window", color: GOLD,
    focus: "System design + AWS + applications begin",
    outcomes: [
      "Ship Portfolio Project #3: Text-to-SQL interface",
      "Start Gaurav Sen system design series",
      "Deploy all 3 projects to the cloud (Vercel + Railway + AWS)",
      "Begin applying: 5 targeted applications/week + 5 referral outreach/week",
      "Target AI startups, GCCs, and product startups — not TCS/Infosys",
    ],
    warning: "Lead with referrals. A referral skips the résumé filter; cold portal applications are your weakest channel.",
  },
  {
    id: "p4", label: "Phase 4", range: "Months 4–7", title: "First Offer", color: GRN,
    focus: "Interviews + negotiation + closing",
    outcomes: [
      "Keep applying — expect 20–40 applications + several rejections before the first offer",
      "Accept a strong first engineering role even at ₹7–12 LPA",
      "The title change from 'Trainer' to 'Engineer' is the unlock — protect it",
      "Keep 5 founder/CTO outreach messages per week going",
      "Start MCP + advanced LangGraph patterns",
    ],
    warning: "Don't hold out for 15 LPA from day one. A ₹8 LPA engineering role is ~3.3× your pay now and transforms every future application.",
  },
  {
    id: "p5", label: "Phase 5", range: "Months 8–24", title: "Reach 15 LPA", color: CYA,
    focus: "Excellence → promotion or strategic move",
    outcomes: [
      "Be the most reliable engineer on the team in role #1",
      "Deepen system design + cloud (Alex Xu Vol 2)",
      "After 9–15 months: internal promotion or a strategic move to ₹15–20 LPA",
      "Position toward AI Solutions Engineer / Senior AI App Engineer",
      "Mentor others — it compounds your learning and your reputation",
    ],
    warning: "Don't job-hop at 3 months. Minimum 9–12 months in role #1 — credibility compounds with time, and recruiters notice churn.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// PORTFOLIO PROJECTS
// ─────────────────────────────────────────────────────────────────────────────
export const projects = [
  {
    name: "AI Course Assistant", tag: "RAG Pipeline", priority: "BUILD FIRST", color: RED, weeks: "2–3 weeks",
    stack: "LangChain + Chroma + Next.js + Claude/OpenAI API",
    story: "You're a trainer — so your first project should teach, using AI. A chatbot that answers student questions from your actual course notes (RAG): upload PDFs, ask in plain English, get cited answers.",
    why: "Shows RAG + context engineering. A unique angle no CS grad has. Instantly relatable to any hiring manager, with a real user and use case.",
  },
  {
    name: "Multi-Agent Research Tool", tag: "Agentic AI", priority: "BUILD SECOND", color: AMB, weeks: "3–4 weeks",
    stack: "LangGraph + TypeScript + Next.js + a web-search API",
    story: "An agent that takes any topic, autonomously searches the web, synthesises multiple sources, and produces a structured, cited report.",
    why: "Demonstrates agentic architecture and orchestration — the most in-demand AI engineering skill right now. Proves you understand agent loops, not just prompting.",
  },
  {
    name: "Text-to-SQL Interface", tag: "Enterprise AI", priority: "BUILD THIRD", color: CYA, weeks: "2–3 weeks",
    stack: "LangChain + SQLite/Postgres + FastAPI + React + TypeScript",
    story: "Non-technical users ask questions in plain English; the system writes SQL, queries the DB, and returns readable answers. Wire it to a sample e-commerce or HR database.",
    why: "An extremely common enterprise use case — hiring managers immediately see business value. Shows backend + AI + frontend in one.",
  },
  {
    name: "MCP Tool Server", tag: "Early Mover", priority: "OPTIONAL / STANDOUT", color: GRN, weeks: "1–2 weeks",
    stack: "MCP SDK + Node/Python + a real data source",
    story: "A custom MCP server that lets an AI assistant query a database or external API through Anthropic's Model Context Protocol.",
    why: "Very few engineers have shipped MCP yet. A working MCP repo signals you're at the frontier — disproportionately impressive for a junior profile.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// RESUME POSITIONING
// ─────────────────────────────────────────────────────────────────────────────
export const resume = {
  currentLabel: "Software Trainer",
  currentSub: "Teaching HTML, CSS, JavaScript, React, Node.js, Python, SQL",
  newTitle: "AI Engineer | Full-Stack Developer",
  newSummary:
    "Building AI-powered applications with LangChain, LangGraph, RAG and vector databases. Previously led technical education for 100s of learners across JavaScript, React and Node.js — now applying that systems clarity to architecting intelligent products.",
  structure: [
    { pos: "1", label: "Title", detail: "AI Engineer | Full-Stack Developer — never 'Software Trainer'." },
    { pos: "2", label: "2-line summary", detail: "AI-engineering focus, projects-first language. Remove all educator framing." },
    { pos: "3", label: "Featured projects", detail: "Listed ABOVE work experience. 3 projects: name, stack, GitHub link, live demo." },
    { pos: "4", label: "Work experience", detail: "Reframe: 'Full-stack curriculum design · 100s of learners · JavaScript, React, Node.js · interview prep'." },
    { pos: "5", label: "Skills", detail: "AI: LangChain, LangGraph, RAG, vector DBs, MCP · Backend: Node, Python, FastAPI · Frontend: React, TypeScript · Cloud: AWS." },
  ],
  outreach: [
    { platform: "LinkedIn", color: CYA, tactic: "Connect with AI-startup founders and CTOs in Hyderabad and Bangalore. Open with genuine curiosity about their work + a line on what you've built — no ask on the first message. Then request a referral once there's rapport." },
    { platform: "GitHub", color: GRN, tactic: "Star and watch the tools you use (LangChain, LangGraph). Submit small docs or bug-fix PRs. This puts you on the radar of the exact people who make hiring decisions at AI companies." },
    { platform: "Twitter / X", color: AMB, tactic: "Post weekly build logs: 'what I built with LangChain this week + what broke and why'. AI founders live on X; consistent building-in-public attracts inbound." },
    { platform: "Communities", color: GOLD, tactic: "LangChain Discord, Hugging Face forums, AI Builders India. Answer questions before asking them — helpfulness is the fastest reputation-builder in technical communities." },
  ],
};
