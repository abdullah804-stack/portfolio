/**
 * ADD A PROJECT: copy any object below, change the fields, save. It appears on the
 * Projects page, gets its own detail page, shows up in Quick view and the chatbot
 * learns about it. Nothing else to edit.
 *
 * Media: videos in /public/videos, posters and app screens in /public/posters.
 * Web projects show the video on the card and detail page. Apps without a video use
 * their screens (`carousel`) instead, so the detail page shows them as a gallery.
 */

export type Project = {
  slug: string;
  name: string;
  kind: "web" | "mobile";
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  challenges: { title: string; body: string }[];
  how: string[];
  features: string[];
  stack: string[];
  stats: { value: string; label: string }[];
  video?: string; // short clip for the card and the full video on the detail page
  videoAspect?: "landscape" | "portrait"; // portrait clips get a phone frame
  poster?: string;
  phonePoster?: string; // portrait crop that fills the phone frame on mobile projects
  carousel?: string[]; // app screens for projects without a video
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
      "DealFlow ingests those sources every day, classifies and deduplicates what it finds, ranks the candidates and routes the top ones to five specialist agents. A locked, versioned rubric turns their votes into a verdict, so the same scores always produce the same decision.",
    challenges: [
      {
        title: "A committee that cannot drift",
        body: "LLM agents are persuasive but inconsistent. I locked the rubric, made the weighted vote deterministic, and added parity tests that fail whenever identical scores produce different verdicts.",
      },
      {
        title: "Noisy, duplicated discovery",
        body: "Four sources surface the same startup in different words. Entries are classified and deduplicated before ranking, so the committee only ever reads clean candidates.",
      },
      {
        title: "Decisions you can audit",
        body: "Each verdict stores the agents' disagreement history and exports as a PDF memo, so an investment decision can still be defended months later.",
      },
    ],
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
    poster: "/posters/dealflow.png",
    live: "https://deal-flow-pearl.vercel.app",
    github: "https://github.com/abdullah804-stack/DealFlow",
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
    challenges: [
      {
        title: "One inbox, three languages",
        body: "Orders arrive as English, Urdu or Hindi text, voice notes and payment screenshots. Voice runs through Whisper and images through a vision model, and every field comes back with its own confidence score instead of one guessed answer.",
      },
      {
        title: "An AI that cannot corrupt the books",
        body: "The model only interprets. It never writes SQL or executes code, so a bad completion can at worst produce a rejected order rather than a broken database.",
      },
      {
        title: "A dashboard that feels live",
        body: "Instead of polling, validated orders stream to the board over Server-Sent Events, so a new order appears the moment the webhook finishes extracting it.",
      },
    ],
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
    poster: "/posters/fluxo.png",
    live: "https://fluxo-abd-7.vercel.app",
    github: "https://github.com/abdullah804-stack/fluxo",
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
    challenges: [
      {
        title: "Spreadsheets with no schema",
        body: "Every upload looks different. The LLM proposes an Application Definition of entities, metrics and charts, which is then validated before anything is stored.",
      },
      {
        title: "Generated apps without generated code",
        body: "The model never writes the app. A fixed runtime renders the validated definition on PostgreSQL, so an odd prompt can change the layout but never the execution path.",
      },
      {
        title: "Sharing without leaking the sheet",
        body: "Auth.js sessions plus viewer and editor roles decide what a link can do, so a client can read a dashboard without editing the underlying records.",
      },
    ],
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
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "OpenRouter"],
    stats: [
      { value: "2", label: "import formats: XLSX, CSV" },
      { value: "2", label: "sharing roles" },
    ],
    video: "/videos/sheetforge.mp4",
    poster: "/posters/sheetforge.png",
    live: "https://sheetforge-one.vercel.app",
    github: "https://github.com/abdullah804-stack/sheetforge",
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
    challenges: [
      {
        title: "Facts that must survive the rewrite",
        body: "URLs, numbers and quotations are tokenised before the model sees the text and restored afterwards, so a rewrite can change the voice without changing a figure or a link.",
      },
      {
        title: "Output that fails validation",
        body: "Every reply must pass a Zod-checked JSON schema and still contain each protected token. When it does not, the request retries, and Groq takes over if the first provider keeps failing.",
      },
      {
        title: "Reviewing by sentence, not by vibe",
        body: "Because the editor shows a sentence-level diff with claims flagged, the writer accepts or rejects each change instead of trusting a whole-document rewrite.",
      },
    ],
    how: [
      "Protect: URLs, numbers and quotes are swapped for tokens.",
      "Interpret: the LLM rewrites the text in your voice.",
      "Validate: output must pass a Zod-checked JSON schema and contain every token.",
      "Restore: the original values go back in. Groq falls back if needed.",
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
    poster: "/posters/rewrite.png",
    live: "https://rewrite-green.vercel.app",
    github: "https://github.com/abdullah804-stack/Rewrite",
  },
  {
    slug: "cleared",
    name: "Cleared",
    kind: "mobile",
    tagline: "Describe the pain. Approve a plan. Never miss the visit.",
    summary:
      "An AI dental companion for Android and iOS. One sentence, in English or Urdu, becomes a dentist visit plan you approve before anything runs, then appointments and care are tracked.",
    problem:
      "Most people put off the dentist until the pain is unbearable: finding a clinic, guessing the cost and remembering aftercare is a hassle.",
    solution:
      "Cleared runs a short triage, builds a step-by-step plan (find nearby dentists, check slots, book, prepare a checklist, schedule reminders) and waits for your approval before executing. LLM output is schema-validated and limited to seven known tools, and emergency keywords bypass the AI entirely.",
    challenges: [
      {
        title: "Nothing runs before approval",
        body: "Health is not a place for autonomous surprises. The plan is validated, limited to seven known tools and ten steps, and shown for editing before a single step executes.",
      },
      {
        title: "When the pain is urgent today",
        body: "Emergency keywords skip the model and return same-day guidance immediately, so the safest path is also the fastest one.",
      },
      {
        title: "Two languages, one triage flow",
        body: "English and Urdu input run through the same triage questions and the same plan schema, so the rest of the app never has to special-case a language.",
      },
    ],
    how: [
      "You describe the symptom in English or Urdu; Cleared asks a few triage questions.",
      "The AI turns the answers into a plan of at most 10 steps.",
      "Every step is validated against a Zod schema and limited to seven known tools before you see it.",
      "You edit, delete or reorder steps, then approve; the agent executes one step at a time.",
      "A failed step can be retried or skipped, and every visit is saved with notes and a countdown.",
    ],
    features: [
      "Plan review and approval before anything runs",
      "Emergency keywords bypass the AI with same-day guidance",
      "Pain journal, photo timeline and cost estimator",
      "Family profiles and a kids' brushing timer",
      "Appointments with countdowns and reminders",
      "Biometric lock and offline first aid",
    ],
    stack: ["Expo SDK 58", "Expo Router", "TypeScript", "Supabase Edge", "OpenRouter", "Zod"],
    stats: [
      { value: "7", label: "tools the agent can call" },
      { value: "2", label: "languages: English and Urdu" },
      { value: "10", label: "steps maximum per plan" },
    ],
    video: "/videos/cleared-promo.mp4",
    videoAspect: "portrait",
    poster: "/posters/cleared.png",
    phonePoster: "/posters/cleared-phone.png",
    carousel: ["/posters/cleared.png"],
    github: "https://github.com/abdullah804-stack/Cleared",
  },
  {
    slug: "invoxa",
    name: "Invoxa",
    kind: "mobile",
    tagline: "Say it. Send it. Get paid. Invoicing from your phone in under a minute.",
    summary:
      "A mobile-first invoicing app: type or speak a sentence, get a branded PDF invoice, share it, and track who paid and who still owes you.",
    problem:
      "Freelancers and small businesses invoice from their phones, but end up juggling notes, spreadsheets and payment reminders across several apps.",
    solution:
      "Invoxa turns a typed or spoken sentence into an editable branded PDF invoice, and keeps clients, projects, tracked time, expenses, estimates, credit notes, recurring invoices and a small team in one per-business workspace.",
    challenges: [
      {
        title: "An invoice in under a minute",
        body: "The draft is built from one typed or spoken sentence: client, lines, tax and due date arrive filled in, and the live preview shows exactly what the client will receive.",
      },
      {
        title: "Working without a connection",
        body: "Drafts queue offline and sync later, with a conflict review step, because freelancers invoice from places where the network drops.",
      },
      {
        title: "Money needs exact, shared state",
        body: "A Fastify API and MongoDB keep one workspace per business, while Zod-validated payloads protect totals, the branded PDF and the QR payment link from malformed mobile input.",
      },
    ],
    how: [
      "Type or say a sentence: \"2 suits for Sara, 3,500, cash on delivery, Gulberg\".",
      "Invoxa drafts an invoice with the client, lines, tax and due date already filled in.",
      "You edit in a live preview of exactly what the client receives and export the branded PDF.",
      "Share it by WhatsApp, email or the share sheet; a QR code carries the payment link.",
      "Payments, reminders and reports keep the books current, online or offline.",
    ],
    features: [
      "Voice or text to a draft invoice",
      "Branded PDF invoices, estimates and credit notes",
      "Time tracking that bills unbilled hours in one tap",
      "Cash flow, aging buckets and tax reports with CSV export",
      "Recurring invoices and due-date reminders",
      "Owner, staff and viewer roles per business",
      "Offline draft queue with conflict review",
    ],
    stack: ["Expo", "Expo Router", "TypeScript", "Fastify", "MongoDB", "Zod"],
    stats: [
      { value: "3", label: "platforms: Android, iOS and web" },
      { value: "3", label: "team roles" },
      { value: "2", label: "ways to draft: type or speak" },
    ],
    video: "/videos/invoxa-promo.mp4",
    videoAspect: "portrait",
    poster: "/posters/invoxa.png",
    phonePoster: "/posters/invoxa-phone.png",
    carousel: ["/posters/invoxa.png"],
    github: "https://github.com/abdullah804-stack/invoxa-plan",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
