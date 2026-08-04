# Bluebook-Style SAT Practice Platform

A Next.js 14 (App Router, TypeScript) practice platform modeled on College Board's
Bluebook testing interface. It includes a realistic split-panel testing UI, an
instant score report with domain-level weakness analysis, a "Smart Drill" that
targets your weakest domains, and a custom practice configurator.

Built to deploy on **Vercel** from **GitHub** with zero configuration.

---

## Features

- **Bluebook-style test interface** — top bar with hide/show countdown timer,
  Mark for Review flag, calculator + reference toggles (Math only), split-panel
  passage/question layout, per-choice strikethrough, and a bottom navy bar with a
  question-navigator grid popover and Back/Next.
- **Instant diagnostic** — estimated Reading & Writing and Math subscores (200–800)
  and total (400–1600), a per-domain accuracy breakdown, a highlighted
  **Weakest Subjects** callout, and a full question review with explanations.
- **Smart Drill** — one click generates a short quiz drawn from the domains you
  missed most on your last test.
- **Custom Practice** — choose difficulty (Easy / Medium / Hard / Adaptive),
  subject focus (Math / Reading-Writing / Mixed), timed vs. untimed, time limit,
  and number of questions.
- **Question bank** — `data/questions.json`, 20 tagged SAT-style items across both
  sections, each with domain, subtopic, difficulty, and an answer explanation.

---

## Tech stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS with a Bluebook color token set (`tailwind.config.ts`)
- **UI primitives:** hand-built Button / Card / Popover in the shadcn style
- **Icons:** lucide-react
- **State:** React Context + hooks (`context/TestContext.tsx`) for timer, active
  question, flags, strikethroughs
- **Storage:** browser `localStorage` (test history + diagnostics)

### Two deliberate stack choices

1. **localStorage instead of Supabase.** This keeps the project deployable with
   **no environment variables** — push and deploy, nothing to configure. To move
   to Supabase later, replace the four functions in `lib/storage.ts`
   (`loadHistory`, `saveResult`, `getResult`, `clearHistory`) with Supabase
   queries; no component changes are required because everything goes through
   that module.
2. **Hand-built UI primitives instead of the shadcn CLI.** The shadcn generator
   adds files and config that can drift or break a fresh clone. The primitives in
   `components/ui/` are written in the same API style, so you can later run
   `npx shadcn@latest add button card popover` and swap them in if you prefer.

> The score estimates use a simple percent-correct → 200–800 mapping, **not** the
> official College Board equating tables. Treat scores as directional practice
> feedback.

---

## Folder structure

```
bluebook-sat-platform/
├── app/
│   ├── globals.css              # Tailwind layers + a few utilities
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home dashboard (start test, custom, recent result)
│   ├── test/page.tsx            # Runs a full test OR a custom quiz (query params)
│   ├── practice/page.tsx        # Custom Practice configurator screen
│   ├── drill/page.tsx           # Smart Drill built from a prior result
│   └── results/page.tsx         # Score report (reads ?id=)
├── components/
│   ├── ui/                      # Button, Card, Popover (shadcn-style primitives)
│   ├── test/                    # TopBar, QuestionView, ChoiceList, BottomBar,
│   │                            # QuestionNavigator, ToolPanels, TestRunner
│   ├── results/ResultsDashboard.tsx
│   └── practice/PracticeConfigurator.tsx
├── context/
│   └── TestContext.tsx          # Session state: timer, index, flags, strikes
├── data/
│   ├── questions.json           # Question bank (source of truth)
│   └── questions.ts             # Typed loader for questions.json
├── lib/
│   ├── types.ts                 # Shared types (Question, TestResult, etc.)
│   ├── questions helpers…
│   ├── scoring.ts               # Scoring + domain breakdown + weakness analysis
│   ├── generator.ts             # Full test / custom quiz / Smart Drill builders
│   ├── storage.ts               # localStorage persistence
│   └── utils.ts                 # cn() + formatTime()
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── postcss.config.mjs
```

---

## Run locally

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build a production bundle:

```bash
npm run build
npm start
```

---

## Push to GitHub

```bash
# from the project root
git init
git add .
git commit -m "Initial commit: Bluebook-style SAT practice platform"

# create an empty repo on github.com first (no README/license), then:
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Deploy to Vercel

1. Go to **vercel.com** and sign in with GitHub.
2. Click **Add New… → Project** and **Import** the repo you just pushed.
3. Vercel auto-detects Next.js. Leave the defaults:
   - Framework Preset: **Next.js**
   - Build Command: `next build`
   - Output: handled automatically
   - **No environment variables are needed** (storage is client-side).
4. Click **Deploy**. You'll get a live URL in about a minute.

Every future `git push` to `main` triggers an automatic redeploy.

### If your build ever fails on memory or timeout

For a larger question bank or heavier future features, add a Vercel build
environment variable:

```
NODE_OPTIONS = --max-old-space-size=4096
```

(Project → Settings → Environment Variables → add for the Production/Preview
build environment.)

---

## Extending the platform

- **Add questions:** edit `data/questions.json`. Each item must match the
  `Question` type in `lib/types.ts` (`section`, `domain`, `subtopic`,
  `difficulty`, optional `passage`, `prompt`, `choices` [4], `correctIndex`,
  `explanation`). The typed loader validates the shape at import.
- **Real database:** swap `lib/storage.ts` for Supabase (see note above).
- **True adaptivity:** `lib/generator.ts` currently treats "Adaptive" as a mixed
  pool. Replace `buildCustomQuiz`'s adaptive branch with logic keyed to prior
  results for a real adaptive module.
