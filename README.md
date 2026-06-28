# CareerOS Intelligence

A personal career dashboard for a Hyderabad-based trainer moving into AI / full-stack
engineering. Six tabs: **Situation** (honest scores + "will companies interview me?"),
**Live Jobs** (opening counts + live portal links), **Roadmap** (90-day → 18-month plan +
realistic salary curve), **Skills** (2026 syllabus, context-engineering-first), **Roles**
(grounded salary bands per role), **Résumé** (repositioning + portfolio projects).

Built with Next.js (App Router). Deploys to Vercel in a couple of minutes.

---

## What the numbers actually are (read this — no fake data)

**Salary bands** are 2026 CTC ranges synthesised from Glassdoor India, AmbitionBox, Naukri
and 6figr. They are tuned to *this* profile (career-switcher, no production experience yet) —
deliberately not the "fresher at a top product company" figures.

**Job-opening counts** come from two honest sources:

1. **Live portal links (always on, no setup).** Every role has one-click buttons that open a
   pre-filtered, *live* search on LinkedIn, Naukri and Indeed for India and Hyderabad. These
   show each site's own real, current count. This is the source of truth.
2. **Adzuna live counts (optional, trackable in-app).** If you add a free Adzuna API key, the
   `/api/jobs` route fetches a live total per role for India and Hyderabad and shows it as the
   bold number. Adzuna is *one aggregator* — its India index is smaller than LinkedIn/Naukri,
   so treat its number as a real, trackable **subset** you watch day to day, not the grand total.

Without a key, the dashboard shows clearly-labelled **≈ benchmark estimates** plus the live
portal links. No tool can legally real-time-scrape LinkedIn or Naukri totals from a web app,
so those genuinely come from the one-click links rather than invented in-app numbers.

---

## Deploy to Vercel

### Option A — GitHub → Vercel (recommended)

1. Create a new GitHub repo and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "CareerOS"
   git branch -M main
   git remote add origin https://github.com/<you>/careeros.git
   git push -u origin main
   ```
2. Go to https://vercel.com → **Add New… → Project** → import the repo.
3. Framework preset auto-detects **Next.js**. Click **Deploy**. Done — you get a live URL.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel        # follow prompts
vercel --prod # deploy to production
```

The app works immediately after deploy (benchmarks + live portal links).

---

## Turn on live in-app counts (optional, free)

1. Sign up at https://developer.adzuna.com/ → create an application → copy your **App ID** and **App Key**.
2. In Vercel: **Project → Settings → Environment Variables**, add:
   - `ADZUNA_APP_ID` = your app id
   - `ADZUNA_APP_KEY` = your app key
3. **Redeploy** (Deployments → ⋯ → Redeploy). The Live Jobs tab now shows live Adzuna numbers
   with a timestamp and a ↻ Refresh button.

> Free tier is rate-limited. The dashboard makes ~12 calls per refresh (6 roles × 2 locations),
> so refresh on demand rather than auto-polling. Check it once a day — that's the intended use.

---

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: paste your Adzuna keys
npm run dev                  # http://localhost:3000
```

---

## Edit your data

Everything you'd want to change lives in **`lib/data.js`**: roles, salary bands, the skills
syllabus, the roadmap phases, the résumé text, and the benchmark opening counts. The job-search
keywords per role (`query`, `naukriSlug`) drive both the Adzuna calls and the portal links —
edit those to refine what each role searches for.

## File map

```
app/
  page.js            the whole dashboard (client component)
  layout.js          html shell + metadata
  globals.css        reset + base styles
  api/jobs/route.js  server route → Adzuna (key stays server-side)
lib/
  data.js            all content + numbers (edit here)
```
