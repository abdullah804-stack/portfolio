# Muhammad Abdullah, portfolio

Next.js 15 (App Router), TypeScript, Tailwind 3, Framer Motion. Chatbot on Groq.

## Run it

```bash
npm install
cp .env.example .env.local      # add your GROQ_API_KEY
npm run dev                     # http://localhost:3000
```

Deploy: push to GitHub, import in Vercel, add `GROQ_API_KEY` (and optionally `GITHUB_TOKEN`) as environment variables.

## What to fill in

1. **Photo**: save as `public/me.png` (portrait, plain background or cut-out, about 900x1100). Until then a "MA" monogram shows.
2. **Projects**: everything lives in `src/data/projects.ts`. Search for `TODO`:
   - `live` and `github` links for DealFlow, Fluxo, SheetForge, Rewrite (setting `live` turns on the green Live badge).
   - Real name, tagline, summary, problem, solution, steps, features, stack for the dental app and invoice generator.
3. **Videos**: put clips in `public/videos/` named after the slug (`dealflow.mp4`, `fluxo.mp4`, `sheetforge.mp4`, `rewrite.mp4`, `dental-app.mp4`, `invoice-app.mp4`). Optional posters go in `public/posters/` as `.jpg`. Keep card clips to 5 to 8 seconds, muted, under 3 MB (H.264, 720p). If a video is missing, a gold placeholder shows.
4. **Profile**: `src/data/profile.ts` (bio, skills, certifications, contact).
5. **CV**: replace `public/Muhammad_Abdullah_Resume.pdf` when you update it.

## Add a seventh project

Copy one object in `src/data/projects.ts`, change the fields. The card, detail page, Quick view and chatbot knowledge all update from that one entry.

## Features

- Landing page with gold sunburst portrait, iris reveal and pointer tilt
- Floating pill nav on desktop, app-style bottom tab bar on mobile, curtain page transitions
- Projects split into end-to-end products and mobile apps, with hover or in-view video
- Live status badge (`/api/status`, checks each `live` URL, cached 5 minutes)
- Real numbers per project (the `stats` field)
- GitHub activity strip on About (`/api/github`, last 14 days of pushes, cached 10 minutes)
- Quick view (`/quick`): CV-style one-page summary, print-friendly
- AI chatbot widget on every page plus a full `/chat` page, answering only from your CV and project data (`src/lib/knowledge.ts`), with suggested questions, per-IP rate limiting and prompt-injection guardrails
