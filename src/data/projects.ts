/**
 * ADD A PROJECT: copy any object below, change the fields, save. It appears on the
 * Projects page, gets its own detail page, shows up in Quick view and the chatbot
 * learns about it. Nothing else to edit.
 *
 * Fields marked TODO are placeholders for you to fill in.
 * Videos: put files in /public/videos (e.g. dealflow.mp4) and posters in /public/posters.
 */

export type Project = {
  slug: string;
  name: string;
  kind: "web" | "mobile";
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  how: string[];
  features: string[];
  stack: string[];
  stats: { value: string; label: string }[];
  video?: string; // short clip for the card and the full video on the detail page
  poster?: string;
  live?: string; // public URL; enables the Live status badge
  github?: string;
  store?: string; // APK / Play Store link for mobile apps
};

export const projects: Project[] = [
  {
    slug: "dealflow",
    name: "DealFlow",
    kind: "web",
    tagline: "An autonomous VC analyst that reads the internet every morning.",
    summary:
      "A full-stack investment platform. A daily pipeline finds startups, ranks them, and sends the best to a five-agent committee that votes on whether to invest.",
    problem:
      "Early-stage investors miss good startups because discovery is manual and scattered across Hacker News, Reddit, RSS feeds and the YC directory.",
    solution:
      "DealFlow ingests those sources every day, classifies and deduplicates what it finds, ranks the candidates and routes the top ones to a committee of five specialist agents. A locked, versioned rubric turns their votes into a verdict, so the same scores always produce the same decision.",
    how: [
      "A job runs daily at 06:00 UTC and ingests startups from four sources.",
      "Entries are classified, deduplicated and ranked.",
      "Top candidates go to five agents: Technical, Finance, Marketing, Legal and Founder.",
      "Deterministic weighted voting returns INVEST, PASS or INSUFFICIENT_EVIDENCE against the versioned rubric.",
      "Disagreement history is stored and each decision exports as a PDF investment memo.",
    ],
    features: [
      "Locked, versioned scoring rubric",
      "Stored disagreement history between agents",
      "PDF-exportable investment memos",
      "Parity tests: identical scores always give identical verdicts",
    ],
    stack: ["Next.js", "Python", "PostgreSQL", "LLM agents"],
    stats: [
      { value: "5", label: "agents in the committee" },
      { value: "06:00 UTC", label: "daily pipeline" },
      { value: "4", label: "data sources" },
    ],
    video: "/videos/dealflow.mp4",
    poster: "/posters/dealflow.jpg",
    live: undefined, // TODO: "https://your-dealflow-url.vercel.app"
    github: undefined, // TODO: "https://github.com/abdullah804-stack/dealflow"
  },
  {
    slug: "fluxo",
    name: "Fluxo",
    kind: "web",
    tagline: "Send a WhatsApp voice note. Get a structured order.",
    summary:
      "A business operating system on the Meta WhatsApp Cloud API that turns text, voice notes and payment screenshots into orders, in English, Urdu and Hindi.",
    problem:
      "Small businesses take orders over WhatsApp in mixed languages, voice notes and screenshots, then retype everything by hand.",
    solution:
      "Fluxo reads each message, extracts the order with a confidence score per field, and drops it on a live dashboard. The AI only interprets: it never writes SQL or executes code.",
    how: [
      "A customer sends text, a voice note or a payment screenshot to the business number.",
      "The webhook receives it; voice goes through Whisper and images through a vision model.",
      "The order is extracted with per-field confidence scoring in English, Urdu or Hindi.",
      "Validated data lands in PostgreSQL and streams to the dashboard over Server-Sent Events.",
      "Vercel Cron sends payment reminders and weekly reports.",
    ],
    features: [
      "Kanban order board with live updates",
      "Analytics dashboard",
      "PDF invoices",
      "Payment reminders and weekly reports",
      "19 natural-language WhatsApp commands",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Groq", "Whisper", "WhatsApp Cloud API"],
    stats: [
      { value: "19", label: "WhatsApp commands" },
      { value: "3", label: "languages" },
      { value: "3", label: "input types: text, voice, image" },
    ],
    video: "/videos/fluxo.mp4",
    poster: "/posters/fluxo.jpg",
    live: undefined, // TODO
    github: undefined, // TODO
  },
  {
    slug: "sheetforge",
    name: "SheetForge",
    kind: "web",
    tagline: "Upload a spreadsheet. Get a web app you can share.",
    summary:
      "Converts any XLSX or CSV file into a shareable web app with tables, charts, pivots and role-based sharing.",
    problem:
      "Teams run their business out of spreadsheets that are hard to share safely and impossible to turn into real tools.",
    solution:
      "An LLM proposes a JSON Application Definition (entities, metrics, charts). It is schema-validated, then rendered by a fixed, deterministic runtime backed by PostgreSQL, so the model never generates code that runs.",
    how: [
      "You upload an XLSX or CSV file.",
      "The LLM proposes a JSON Application Definition.",
      "The definition is validated against a schema.",
      "A fixed runtime renders the app on top of PostgreSQL.",
    ],
    features: [
      "AI summaries and chat over your data",
      "Full create, read, update and delete",
      "Pivot tables",
      "Viewer and editor sharing roles",
      "CSV and XLSX export",
      "Auth.js sign-in",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js"],
    stats: [
      { value: "2", label: "import formats: XLSX, CSV" },
      { value: "2", label: "sharing roles" },
    ],
    video: "/videos/sheetforge.mp4",
    poster: "/posters/sheetforge.jpg",
    live: undefined, // TODO
    github: undefined, // TODO
  },
  {
    slug: "rewrite",
    name: "Rewrite",
    kind: "web",
    tagline: "AI editing that never changes your numbers, links or quotes.",
    summary:
      "A writing workspace with voice profiles and sentence-level review, built so facts survive the rewrite.",
    problem:
      "AI rewriting tools quietly change URLs, figures and quotations, which makes them risky for serious writing.",
    solution:
      "Rewrite protects URLs, numbers and quotes by tokenising them before the model sees the text, then verifies and restores them afterwards. If validation fails, it retries automatically.",
    how: [
      "Protect: URLs, numbers and quotes are swapped for tokens.",
      "Interpret: the LLM rewrites the text in your voice.",
      "Validate: output must pass a Zod-checked JSON schema and contain every token.",
      "Restore: the original values go back in. Groq falls back to OpenRouter if needed.",
    ],
    features: [
      "Voice profiles",
      "Sentence-level diff review",
      "Claim flagging",
      "Readability heatmap",
      "Project glossaries",
      "Review links",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "Groq", "OpenRouter", "Upstash Redis", "Vitest"],
    stats: [
      { value: "4", label: "step protect–interpret–validate–restore pipeline" },
      { value: "2", label: "model providers with automatic fallback" },
    ],
    video: "/videos/rewrite.mp4",
    poster: "/posters/rewrite.jpg",
    live: undefined, // TODO
    github: undefined, // TODO
  },
  {
    slug: "dental-app",
    name: "Dental app", // TODO: real app name
    kind: "mobile",
    tagline: "TODO: one line about what it does for patients or clinics.",
    summary: "TODO: two sentences about the dental app.",
    problem: "TODO: the problem it solves.",
    solution: "TODO: how it solves it.",
    how: ["TODO: step one", "TODO: step two", "TODO: step three"],
    features: ["TODO: feature"],
    stack: ["TODO"],
    stats: [],
    video: "/videos/dental-app.mp4",
    poster: "/posters/dental-app.jpg",
    store: undefined,
    github: undefined,
  },
  {
    slug: "invoice-app",
    name: "Invoice generator", // TODO: real app name
    kind: "mobile",
    tagline: "TODO: one line about what it does.",
    summary: "TODO: two sentences about the invoice app.",
    problem: "TODO: the problem it solves.",
    solution: "TODO: how it solves it.",
    how: ["TODO: step one", "TODO: step two", "TODO: step three"],
    features: ["TODO: feature"],
    stack: ["TODO"],
    stats: [],
    video: "/videos/invoice-app.mp4",
    poster: "/posters/invoice-app.jpg",
    store: undefined,
    github: undefined,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
