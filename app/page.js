"use client";

import { useState, useEffect } from "react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";
import {
  COLORS, profile, scores, readiness, radarData, salaryData, salaryNote,
  interviewReality, roles, skills, phases, projects, resume,
} from "@/lib/data";

const { BG, CARD, CARD2, BORD, CYA, GOLD, GRN, RED, AMB, TXT, MUT } = COLORS;

// ── helpers ───────────────────────────────────────────────────────────────────
const enc = encodeURIComponent;
const fmt = (n) => (n == null ? "—" : Number(n).toLocaleString("en-IN"));
const linkedin = (q, loc) => `https://www.linkedin.com/jobs/search/?keywords=${enc(q)}&location=${enc(loc)}`;
const naukri = (slug, city) => (city ? `https://www.naukri.com/${slug}-jobs-in-${city}` : `https://www.naukri.com/${slug}-jobs`);
const indeed = (q, loc) => `https://in.indeed.com/jobs?q=${enc(q)}&l=${enc(loc)}`;

// ── primitives ──────────────────────────────────────────────────────────────
function Card({ children, style = {} }) {
  return (
    <div style={{ background: CARD, border: `1px solid ${BORD}`, borderRadius: 12, padding: 18, marginBottom: 14, ...style }}>
      {children}
    </div>
  );
}
function H2({ children }) {
  return <h2 style={{ color: TXT, fontSize: 15, fontWeight: 700, margin: "0 0 14px", letterSpacing: "-0.01em" }}>{children}</h2>;
}
function TagBadge({ label, color }) {
  return (
    <span style={{
      background: color + "20", color, border: `1px solid ${color}40`,
      padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 800,
      letterSpacing: "0.05em", textTransform: "uppercase", display: "inline-block",
    }}>{label}</span>
  );
}
function Chip({ label, color = MUT }) {
  return (
    <span style={{
      background: color + "14", color: color === MUT ? TXT : color, border: `1px solid ${color}30`,
      padding: "3px 9px", borderRadius: 7, fontSize: 11, fontWeight: 500, display: "inline-block",
    }}>{label}</span>
  );
}
function ScoreBar({ value, label, sublabel, color }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <div>
          <span style={{ color: TXT, fontSize: 13 }}>{label}</span>
          {sublabel && <span style={{ color: MUT, fontSize: 11, marginLeft: 8 }}>{sublabel}</span>}
        </div>
        <span style={{ color, fontSize: 12, fontWeight: 700 }}>{value}%</span>
      </div>
      <div style={{ background: BORD, borderRadius: 4, height: 7, overflow: "hidden" }}>
        <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 4 }} />
      </div>
    </div>
  );
}
function InfoBox({ color, label, children }) {
  return (
    <div style={{ padding: 12, background: color + "10", border: `1px solid ${color}30`, borderRadius: 8, marginTop: 10 }}>
      {label && <p style={{ color, fontSize: 12, fontWeight: 700, margin: "0 0 4px" }}>{label}</p>}
      <p style={{ color: TXT, fontSize: 12, margin: 0, lineHeight: 1.6 }}>{children}</p>
    </div>
  );
}
function LinkBtn({ href, label, color = CYA }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{
      display: "inline-flex", alignItems: "center", gap: 5, textDecoration: "none",
      background: color + "12", color, border: `1px solid ${color}33`, borderRadius: 7,
      padding: "5px 9px", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap",
    }}>{label} ↗</a>
  );
}

// ── Situation tab ─────────────────────────────────────────────────────────────
function SituationTab() {
  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
        {[
          { v: readiness.now, c: RED, l: "CURRENT SCORE" },
          { v: readiness.target, c: CYA, l: "12-MONTH TARGET" },
          { v: readiness.salaryTarget, c: GOLD, l: "SALARY TARGET" },
        ].map((x, i) => (
          <div key={i} style={{
            flex: 1, background: CARD, border: `1px solid ${i === 1 ? CYA + "30" : BORD}`,
            borderRadius: 12, padding: 18, textAlign: "center",
          }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: x.c, letterSpacing: "-0.03em" }}>{x.v}</div>
            <div style={{ fontSize: 11, color: MUT, fontWeight: 600 }}>{x.l}</div>
          </div>
        ))}
      </div>

      <Card>
        <H2>Your honest scores</H2>
        {scores.map((s, i) => <ScoreBar key={i} {...s} sublabel={s.sub} />)}
        <InfoBox color={CYA} label="Bottom line">
          Communication is a genuine competitive moat — not a consolation prize. The engineering gaps are real but
          fixable in 4–6 months of focused building. Your biggest enemy isn't your résumé or your degree. It's not
          shipping anything yet.
        </InfoBox>
      </Card>

      {/* Will companies interview me */}
      <Card style={{ borderColor: GRN + "40" }}>
        <H2>🎯 Will companies even interview me?</H2>
        <p style={{ color: GRN, fontSize: 14, fontWeight: 800, margin: "0 0 6px" }}>{interviewReality.headline}</p>
        <p style={{ color: TXT, fontSize: 13, margin: "0 0 14px", lineHeight: 1.7 }}>{interviewReality.summary}</p>

        <p style={{ color: GRN, fontSize: 12, fontWeight: 700, margin: "0 0 8px" }}>✅ These will talk to you</p>
        {interviewReality.willTalk.map((x, i) => (
          <div key={i} style={{ marginBottom: 9 }}>
            <p style={{ color: TXT, fontSize: 13, fontWeight: 600, margin: "0 0 2px" }}>{x.who}</p>
            <p style={{ color: MUT, fontSize: 12, margin: 0, lineHeight: 1.5 }}>{x.why}</p>
          </div>
        ))}

        <p style={{ color: AMB, fontSize: 12, fontWeight: 700, margin: "14px 0 8px" }}>⚠️ Harder — they filter you out</p>
        {interviewReality.harder.map((x, i) => (
          <div key={i} style={{ marginBottom: 9 }}>
            <p style={{ color: TXT, fontSize: 13, fontWeight: 600, margin: "0 0 2px" }}>{x.who}</p>
            <p style={{ color: MUT, fontSize: 12, margin: 0, lineHeight: 1.5 }}>{x.why}</p>
          </div>
        ))}

        <p style={{ color: CYA, fontSize: 12, fontWeight: 700, margin: "14px 0 8px" }}>🔑 What actually gets you in the room</p>
        {interviewReality.unlocks.map((x, i) => (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 9 }}>
            <span style={{ color: CYA, fontWeight: 800, fontSize: 13, flexShrink: 0 }}>{i + 1}.</span>
            <div>
              <p style={{ color: TXT, fontSize: 13, fontWeight: 600, margin: "0 0 2px" }}>{x.k}</p>
              <p style={{ color: MUT, fontSize: 12, margin: 0, lineHeight: 1.5 }}>{x.v}</p>
            </div>
          </div>
        ))}

        <div style={{ background: AMB + "10", border: `1px solid ${AMB}30`, borderRadius: 8, padding: 12, marginTop: 12 }}>
          <p style={{ color: AMB, fontSize: 12, fontWeight: 700, margin: "0 0 6px" }}>{interviewReality.pfReality.title}</p>
          {interviewReality.pfReality.points.map((p, i) => (
            <p key={i} style={{ color: TXT, fontSize: 12, margin: i ? "8px 0 0" : 0, lineHeight: 1.6 }}>• {p}</p>
          ))}
        </div>
      </Card>

      <Card>
        <H2>⚡ Challenged assumptions</H2>
        {[
          { claim: '"Communication alone will get me hired"', truth: "No. It gets you past the soft screen. You still need working code on GitHub or you won't clear technical rounds.", c: RED },
          { claim: '"AI boom = easy hiring"', truth: "Demand for senior AI engineers is high; junior AI is competitive — every CS grad is learning LangChain too. You need differentiation, not just presence.", c: AMB },
          { claim: '"Trainer experience doesn\'t count"', truth: "Wrong for the right roles. Neutral for pure product engineering, mildly negative at service companies, strongly positive for Solutions Engineer and DevRel.", c: GOLD },
          { claim: '"Non-CS degree is a dealbreaker"', truth: "At TCS/Infosys ATS? Often. At AI startups and GCCs? Portfolio beats pedigree — three strong GitHub projects speak louder than a B.Com.", c: GRN },
        ].map((x, i) => (
          <div key={i} style={{ marginBottom: i < 3 ? 13 : 0, paddingBottom: i < 3 ? 13 : 0, borderBottom: i < 3 ? `1px solid ${BORD}` : "none" }}>
            <p style={{ color: x.c, fontSize: 13, fontWeight: 700, margin: "0 0 4px" }}>{x.claim}</p>
            <p style={{ color: TXT, fontSize: 12, margin: 0, lineHeight: 1.6 }}>{x.truth}</p>
          </div>
        ))}
      </Card>

      <Card>
        <H2>Skill profile · now vs 12-month goal</H2>
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} outerRadius="72%">
              <PolarGrid stroke={BORD} />
              <PolarAngleAxis dataKey="s" tick={{ fill: MUT, fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Now" dataKey="now" stroke={RED} fill={RED} fillOpacity={0.25} />
              <Radar name="Goal" dataKey="goal" stroke={CYA} fill={CYA} fillOpacity={0.18} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          <span style={{ color: RED, fontSize: 12 }}>● Now</span>
          <span style={{ color: CYA, fontSize: 12 }}>● 12-month goal</span>
        </div>
      </Card>
    </div>
  );
}

// ── Live Jobs tab ─────────────────────────────────────────────────────────────
function JobsTab() {
  const [meta, setMeta] = useState(null);
  const [byId, setById] = useState({});
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch("/api/jobs", { cache: "no-store" });
      if (!res.ok) throw new Error(`API ${res.status}`);
      const json = await res.json();
      const map = {};
      (json.results || []).forEach((r) => { map[r.id] = r; });
      setById(map);
      setMeta({ updatedAt: json.updatedAt, source: json.source, hasKey: json.hasKey });
    } catch (e) {
      setErr(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { load(); }, []);

  const live = meta?.hasKey;
  const updated = meta?.updatedAt ? new Date(meta.updatedAt).toLocaleString("en-IN") : "—";

  return (
    <div>
      {/* data-source banner */}
      <div style={{ background: CARD2, border: `1px solid ${BORD}`, borderRadius: 12, padding: 14, marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div>
            <p style={{ color: TXT, fontSize: 13, fontWeight: 700, margin: "0 0 3px" }}>
              {live ? "● Live counts (Adzuna) + portal links" : "Benchmark estimates + live portal links"}
            </p>
            <p style={{ color: MUT, fontSize: 11, margin: 0 }}>Updated {updated}</p>
          </div>
          <button onClick={load} disabled={loading} style={{
            background: CYA + "18", color: CYA, border: `1px solid ${CYA}40`, borderRadius: 8,
            padding: "8px 14px", fontSize: 12, fontWeight: 700, cursor: loading ? "default" : "pointer", opacity: loading ? 0.6 : 1,
          }}>{loading ? "Refreshing…" : "↻ Refresh"}</button>
        </div>
        <p style={{ color: MUT, fontSize: 11, margin: "10px 0 0", lineHeight: 1.6 }}>
          {live
            ? "The bold number is Adzuna's live count — a real, trackable subset of the market (its India index is smaller than Naukri/LinkedIn). Use it to watch the daily trend; click the portal buttons for each site's own authoritative count."
            : "Showing ≈ benchmark estimates across major portals. The portal buttons below are LIVE — they open each site's real, current count for India and Hyderabad. To light up trackable in-app numbers, add a free Adzuna key (see the README)."}
          {" "}No tool can legally real-time-scrape LinkedIn or Naukri totals, so those come from one-click live links rather than fake in-app numbers.
        </p>
        {err && <p style={{ color: RED, fontSize: 11, margin: "8px 0 0" }}>Couldn’t reach the jobs API ({err}) — showing benchmarks. The portal links still work.</p>}
      </div>

      {roles.map((r) => {
        const d = byId[r.id];
        const liveIndia = live && d?.live ? d.india : null;
        const liveHyd = live && d?.live ? d.hyderabad : null;
        return (
          <Card key={r.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, gap: 10 }}>
              <p style={{ color: TXT, fontSize: 15, fontWeight: 700, margin: 0 }}>
                <span style={{ marginRight: 7 }}>{r.emoji}</span>{r.title}
              </p>
              <TagBadge label={`fit ${r.fit}`} color={r.fitColor} />
            </div>

            <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
              {[
                { label: "India", liveN: liveIndia, bench: r.benchIndia, sub: live ? "Hyderabad, India" : null },
                { label: "Hyderabad", liveN: liveHyd, bench: r.benchHyd },
              ].map((t, i) => (
                <div key={i} style={{ flex: 1, background: CARD2, border: `1px solid ${BORD}`, borderRadius: 10, padding: "12px 14px" }}>
                  <p style={{ color: MUT, fontSize: 11, margin: "0 0 4px", fontWeight: 600 }}>{t.label}</p>
                  {t.liveN != null ? (
                    <>
                      <p style={{ color: GRN, fontSize: 22, fontWeight: 800, margin: 0, letterSpacing: "-0.02em" }}>{fmt(t.liveN)}</p>
                      <p style={{ color: MUT, fontSize: 10, margin: "2px 0 0" }}>● live · Adzuna &nbsp;·&nbsp; ≈{fmt(t.bench)} est. all portals</p>
                    </>
                  ) : (
                    <>
                      <p style={{ color: TXT, fontSize: 22, fontWeight: 800, margin: 0, letterSpacing: "-0.02em" }}>≈{fmt(t.bench)}</p>
                      <p style={{ color: MUT, fontSize: 10, margin: "2px 0 0" }}>estimate · click links for live</p>
                    </>
                  )}
                </div>
              ))}
            </div>

            <p style={{ color: MUT, fontSize: 11, fontWeight: 600, margin: "0 0 7px" }}>See live openings →</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 14 }}>
              <LinkBtn href={linkedin(r.query, "India")} label="LinkedIn · India" color={CYA} />
              <LinkBtn href={linkedin(r.query, "Hyderabad, Telangana, India")} label="LinkedIn · Hyd" color={CYA} />
              <LinkBtn href={naukri(r.naukriSlug)} label="Naukri · India" color={GOLD} />
              <LinkBtn href={naukri(r.naukriSlug, "hyderabad")} label="Naukri · Hyd" color={GOLD} />
              <LinkBtn href={indeed(r.query, "India")} label="Indeed · India" color={GRN} />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", marginBottom: 10 }}>
              <Chip label={`Realistic entry: ${r.entry}`} color={GRN} />
              <Chip label={`DSA: ${r.dsa}`} color={r.dsa.startsWith("High") ? RED : r.dsa.startsWith("Low") ? GRN : AMB} />
              <Chip label={r.timeline} color={MUT} />
            </div>
            <p style={{ color: MUT, fontSize: 11, fontWeight: 600, margin: "0 0 7px" }}>Skills they expect</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {r.skills.map((s, i) => <Chip key={i} label={s} />)}
            </div>
          </Card>
        );
      })}
    </div>
  );
}

// ── Roadmap tab ───────────────────────────────────────────────────────────────
function RoadmapTab() {
  const [open, setOpen] = useState("p1");
  return (
    <div>
      <Card>
        <H2>Realistic salary trajectory (LPA)</H2>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salaryData} margin={{ top: 8, right: 12, bottom: 4, left: -18 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={BORD} />
              <XAxis dataKey="t" tick={{ fill: MUT, fontSize: 10 }} />
              <YAxis tick={{ fill: MUT, fontSize: 10 }} />
              <Tooltip contentStyle={{ background: CARD2, border: `1px solid ${BORD}`, borderRadius: 8, color: TXT, fontSize: 12 }} />
              <Line type="monotone" dataKey="v" stroke={CYA} strokeWidth={2.5} dot={{ fill: CYA, r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <InfoBox color={AMB} label="Read this before you trust the curve">{salaryNote}</InfoBox>
      </Card>

      {phases.map((p) => (
        <div key={p.id} style={{ marginBottom: 8 }}>
          <button onClick={() => setOpen(open === p.id ? null : p.id)} style={{
            width: "100%", textAlign: "left", cursor: "pointer",
            background: open === p.id ? p.color + "12" : CARD,
            border: `1px solid ${open === p.id ? p.color + "40" : BORD}`,
            borderRadius: open === p.id ? "12px 12px 0 0" : 12, padding: 16, color: TXT,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 5 }}>
                  <TagBadge label={p.label} color={p.color} />
                  <span style={{ color: MUT, fontSize: 11 }}>{p.range}</span>
                </div>
                <p style={{ fontSize: 15, fontWeight: 700, margin: "0 0 2px" }}>{p.title}</p>
                <p style={{ color: p.color, fontSize: 11, margin: 0 }}>{p.focus}</p>
              </div>
              <span style={{ color: MUT, fontSize: 13, flexShrink: 0, marginLeft: 10 }}>{open === p.id ? "▲" : "▼"}</span>
            </div>
          </button>
          {open === p.id && (
            <div style={{ background: CARD, border: `1px solid ${BORD}`, borderTop: "none", borderRadius: "0 0 12px 12px", padding: "14px 16px" }}>
              {p.outcomes.map((o, i) => (
                <div key={i} style={{ display: "flex", gap: 9, marginBottom: 8 }}>
                  <span style={{ color: p.color, flexShrink: 0 }}>▸</span>
                  <span style={{ color: TXT, fontSize: 13, lineHeight: 1.5 }}>{o}</span>
                </div>
              ))}
              <InfoBox color={p.color} label="Watch out">{p.warning}</InfoBox>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Skills tab ────────────────────────────────────────────────────────────────
function SkillsTab() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <InfoBox color={CYA} label="The 2026 shift you asked about">
        Prompt engineering is now table stakes. The skill that matters is <b>context engineering</b> — engineering
        everything the model sees (retrieval, memory, tools, the agent loop, evals). That’s what “loop engineering”
        points at. It leads the list below.
      </InfoBox>
      <div style={{ height: 8 }} />
      {skills.map((s, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <button onClick={() => setOpen(open === i ? null : i)} style={{
            width: "100%", textAlign: "left", cursor: "pointer",
            background: open === i ? s.tagColor + "12" : CARD,
            border: `1px solid ${open === i ? s.tagColor + "40" : BORD}`,
            borderRadius: open === i ? "12px 12px 0 0" : 12, padding: 16, color: TXT,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
              <div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 6 }}>
                  <TagBadge label={s.tag} color={s.tagColor} />
                  <span style={{ color: MUT, fontSize: 11 }}>{s.when}</span>
                </div>
                <p style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{s.name}</p>
                {s.aka && <p style={{ color: s.tagColor, fontSize: 11, margin: "3px 0 0", fontStyle: "italic" }}>{s.aka}</p>}
              </div>
              <span style={{ color: MUT, fontSize: 13, flexShrink: 0 }}>{open === i ? "▲" : "▼"}</span>
            </div>
          </button>
          {open === i && (
            <div style={{ background: CARD, border: `1px solid ${BORD}`, borderTop: "none", borderRadius: "0 0 12px 12px", padding: "14px 16px" }}>
              <p style={{ color: TXT, fontSize: 13, margin: "0 0 12px", lineHeight: 1.65 }}>{s.why}</p>
              <p style={{ color: MUT, fontSize: 11, fontWeight: 700, margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.04em" }}>Resources</p>
              {s.resources.map((r, j) => (
                <div key={j} style={{ display: "flex", gap: 8, marginBottom: 5 }}>
                  <span style={{ color: s.tagColor, flexShrink: 0 }}>→</span>
                  <span style={{ color: TXT, fontSize: 12, lineHeight: 1.45 }}>{r}</span>
                </div>
              ))}
              <InfoBox color={GRN} label="Build this">{s.project}</InfoBox>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Roles tab ─────────────────────────────────────────────────────────────────
function RolesTab() {
  return (
    <div>
      <InfoBox color={AMB} label="How to read these">
        Ordered by realistic fit for you. “Entry” = what THIS profile can land as a first or second role — not a
        fresher at a top product company. The earlier draft’s 12–25 LPA entry figures were inflated; these are
        grounded in 2026 Glassdoor/AmbitionBox/Naukri data.
      </InfoBox>
      <div style={{ height: 8 }} />
      {roles.map((r) => (
        <Card key={r.id}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 6 }}>
            <p style={{ color: TXT, fontSize: 16, fontWeight: 700, margin: 0 }}><span style={{ marginRight: 7 }}>{r.emoji}</span>{r.title}</p>
            <TagBadge label={`fit ${r.fit}`} color={r.fitColor} />
          </div>
          <p style={{ color: TXT, fontSize: 13, margin: "0 0 12px", lineHeight: 1.6 }}>{r.desc}</p>

          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {[
              { l: "Entry (you)", v: r.entry, c: GRN },
              { l: "Mid", v: r.mid, c: CYA },
              { l: "Senior", v: r.senior, c: GOLD },
            ].map((x, i) => (
              <div key={i} style={{ flex: "1 1 30%", minWidth: 90, background: CARD2, border: `1px solid ${BORD}`, borderRadius: 9, padding: "9px 11px" }}>
                <p style={{ color: MUT, fontSize: 10, margin: "0 0 2px", fontWeight: 600 }}>{x.l}</p>
                <p style={{ color: x.c, fontSize: 14, fontWeight: 800, margin: 0 }}>{x.v}</p>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 9, flexWrap: "wrap", marginBottom: 12 }}>
            <Chip label={`DSA: ${r.dsa}`} color={r.dsa.startsWith("High") ? RED : r.dsa.startsWith("Low") ? GRN : AMB} />
            <Chip label={r.timeline} color={MUT} />
            <Chip label={`12-mo realistic: ${r.twelveMo}`} color={CYA} />
          </div>

          <p style={{ color: MUT, fontSize: 11, fontWeight: 600, margin: "0 0 6px" }}>Skills they expect</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
            {r.skills.map((s, i) => <Chip key={i} label={s} />)}
          </div>

          <p style={{ color: MUT, fontSize: 11, fontWeight: 600, margin: "0 0 6px" }}>Where to look (Hyderabad-weighted)</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
            {r.cos.map((c, i) => <Chip key={i} label={c} color={CYA} />)}
          </div>

          <InfoBox color={GRN} label="Your edge here">{r.strength}</InfoBox>
          <InfoBox color={AMB} label="The gap to close">{r.gap}</InfoBox>
        </Card>
      ))}
    </div>
  );
}

// ── Resume tab ────────────────────────────────────────────────────────────────
function ResumeTab() {
  const [open, setOpen] = useState(null);
  return (
    <div>
      <Card>
        <H2>📌 Reposition who you are</H2>
        <p style={{ color: MUT, fontSize: 12, margin: "0 0 6px" }}>❌ How you describe yourself now</p>
        <div style={{ background: RED + "10", border: `1px solid ${RED}30`, borderRadius: 8, padding: 12, marginBottom: 12 }}>
          <p style={{ color: TXT, fontSize: 13, margin: "0 0 4px", fontWeight: 700 }}>{resume.currentLabel}</p>
          <p style={{ color: MUT, fontSize: 12, margin: 0 }}>{resume.currentSub}</p>
        </div>
        <p style={{ color: MUT, fontSize: 12, margin: "0 0 6px" }}>✅ How to position yourself now</p>
        <div style={{ background: GRN + "10", border: `1px solid ${GRN}30`, borderRadius: 8, padding: 12 }}>
          <p style={{ color: TXT, fontSize: 13, margin: "0 0 6px", fontWeight: 800 }}>{resume.newTitle}</p>
          <p style={{ color: TXT, fontSize: 12, margin: 0, lineHeight: 1.7, fontStyle: "italic" }}>{resume.newSummary}</p>
        </div>
      </Card>

      <Card>
        <H2>📋 Résumé structure</H2>
        {resume.structure.map((item, i) => (
          <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <span style={{
              background: CYA + "20", color: CYA, width: 24, height: 24, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, flexShrink: 0,
            }}>{item.pos}</span>
            <div>
              <p style={{ color: TXT, fontSize: 13, fontWeight: 600, margin: "0 0 3px" }}>{item.label}</p>
              <p style={{ color: MUT, fontSize: 12, margin: 0, lineHeight: 1.5 }}>{item.detail}</p>
            </div>
          </div>
        ))}
      </Card>

      <H2>🔨 Portfolio projects to build</H2>
      {projects.map((p, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <button onClick={() => setOpen(open === i ? null : i)} style={{
            width: "100%", textAlign: "left", cursor: "pointer",
            background: open === i ? p.color + "12" : CARD,
            border: `1px solid ${open === i ? p.color + "40" : BORD}`,
            borderRadius: open === i ? "12px 12px 0 0" : 12, padding: 16, color: TXT,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 6 }}>
                  <TagBadge label={p.priority} color={p.color} />
                  <TagBadge label={p.tag} color={MUT} />
                </div>
                <p style={{ fontSize: 15, fontWeight: 700, margin: "0 0 2px" }}>{p.name}</p>
                <p style={{ color: MUT, fontSize: 11, margin: 0 }}>{p.weeks}</p>
              </div>
              <span style={{ color: MUT, fontSize: 13, marginLeft: 10, flexShrink: 0 }}>{open === i ? "▲" : "▼"}</span>
            </div>
          </button>
          {open === i && (
            <div style={{ background: CARD, border: `1px solid ${BORD}`, borderTop: "none", borderRadius: "0 0 12px 12px", padding: "14px 16px" }}>
              <div style={{ background: CARD2, borderRadius: 8, padding: "8px 12px", marginBottom: 12, fontFamily: "monospace", fontSize: 11, color: CYA }}>Stack: {p.stack}</div>
              <p style={{ color: TXT, fontSize: 13, margin: "0 0 10px", lineHeight: 1.65 }}>{p.story}</p>
              <InfoBox color={GRN} label="Why this works in interviews">{p.why}</InfoBox>
            </div>
          )}
        </div>
      ))}

      <Card style={{ marginTop: 8 }}>
        <H2>📬 Cold outreach strategy</H2>
        {resume.outreach.map((item, i) => (
          <div key={i} style={{ marginBottom: i < resume.outreach.length - 1 ? 14 : 0, paddingBottom: i < resume.outreach.length - 1 ? 14 : 0, borderBottom: i < resume.outreach.length - 1 ? `1px solid ${BORD}` : "none" }}>
            <p style={{ color: item.color, fontSize: 12, fontWeight: 700, margin: "0 0 6px" }}>{item.platform}</p>
            <p style={{ color: TXT, fontSize: 13, margin: 0, lineHeight: 1.65 }}>{item.tactic}</p>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "situation", label: "📊 Situation" },
  { id: "jobs", label: "📡 Live Jobs" },
  { id: "roadmap", label: "🗺️ Roadmap" },
  { id: "skills", label: "🧠 Skills" },
  { id: "roles", label: "💼 Roles" },
  { id: "resume", label: "📄 Résumé" },
];

export default function CareerOS() {
  const [tab, setTab] = useState("situation");
  return (
    <div style={{ background: BG, minHeight: "100vh", color: TXT, fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif", maxWidth: 840, margin: "0 auto" }}>
      <div style={{ padding: "22px 18px 0", borderBottom: `1px solid ${BORD}`, position: "sticky", top: 0, background: BG, zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{
            width: 40, height: 40, background: `linear-gradient(135deg, ${CYA}28, ${CYA}08)`,
            border: `1px solid ${CYA}44`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
          }}>🎯</div>
          <div>
            <h1 style={{ margin: 0, fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>
              CareerOS <span style={{ color: CYA }}>Intelligence</span>
            </h1>
            <p style={{ margin: "2px 0 0", color: MUT, fontSize: 11 }}>{profile.tagline}</p>
          </div>
        </div>
        <div style={{ display: "flex", overflowX: "auto", gap: 0, scrollbarWidth: "none" }}>
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "9px 13px", background: "none", border: "none",
              borderBottom: `2px solid ${tab === t.id ? CYA : "transparent"}`,
              color: tab === t.id ? CYA : MUT, cursor: "pointer", fontSize: 12,
              fontWeight: tab === t.id ? 700 : 400, whiteSpace: "nowrap", flexShrink: 0,
            }}>{t.label}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: 18 }}>
        {tab === "situation" && <SituationTab />}
        {tab === "jobs" && <JobsTab />}
        {tab === "roadmap" && <RoadmapTab />}
        {tab === "skills" && <SkillsTab />}
        {tab === "roles" && <RolesTab />}
        {tab === "resume" && <ResumeTab />}
      </div>
    </div>
  );
}
