// ─────────────────────────────────────────────────────────────────────────────
// /api/jobs — live opening counts from Adzuna (server-side, key stays secret).
//
// Adzuna has India coverage (country code "in") and its search endpoint returns
// a `count` field = total matching live postings. We query each role for all of
// India and for Hyderabad.
//
// If ADZUNA_APP_ID / ADZUNA_APP_KEY are not set, we return live:false and the UI
// falls back to the benchmark estimates in lib/data.js. The portal deep-links in
// the UI work regardless — they need no key.
//
// Honest note: Adzuna is ONE aggregator. Its India index is smaller than Naukri
// or LinkedIn, so its counts are a real, trackable SUBSET, not the grand total.
// Use the live number to watch the TREND day to day; use the portal links for
// each portal's own authoritative count.
// ─────────────────────────────────────────────────────────────────────────────

import { roles } from "@/lib/data";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const APP_ID = process.env.ADZUNA_APP_ID;
const APP_KEY = process.env.ADZUNA_APP_KEY;

async function adzunaCount(what, where) {
  const params = new URLSearchParams({
    app_id: APP_ID,
    app_key: APP_KEY,
    what,
    results_per_page: "1",
    "content-type": "application/json",
  });
  if (where) params.set("where", where);

  const url = `https://api.adzuna.com/v1/api/jobs/in/search/1?${params.toString()}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Adzuna ${res.status}`);
  }
  const data = await res.json();
  return typeof data.count === "number" ? data.count : null;
}

export async function GET() {
  const hasKey = Boolean(APP_ID && APP_KEY);

  if (!hasKey) {
    return Response.json({
      hasKey: false,
      source: "benchmark",
      updatedAt: new Date().toISOString(),
      results: roles.map((r) => ({ id: r.id, live: false, india: null, hyderabad: null })),
    });
  }

  const results = [];
  // Sequential to stay gentle on the free-tier rate limit (12 calls per refresh).
  for (const role of roles) {
    try {
      const india = await adzunaCount(role.query, null);
      const hyderabad = await adzunaCount(role.query, "Hyderabad");
      results.push({ id: role.id, live: true, india, hyderabad });
    } catch (err) {
      results.push({
        id: role.id,
        live: false,
        india: null,
        hyderabad: null,
        error: String(err?.message || err),
      });
    }
  }

  return Response.json({
    hasKey: true,
    source: "adzuna",
    updatedAt: new Date().toISOString(),
    results,
  });
}
