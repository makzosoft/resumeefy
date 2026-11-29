"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";
import { AdIcon } from "@/components/admin/AdminShell";
import { AreaChart, Bars, Columns, Delta, Funnel, Spark, ago, fmtN, money } from "./charts";

type D = {
  range: { label: string; bucket: string; from: string | null; to: string };
  totals: { users: number };
  kpis: { signups: { v: number; p: number }; active: { v: number; p: number }; assessments: { v: number; p: number }; buyers: { v: number; p: number }; leads: { v: number }; avgScore: number; revenue: Record<string, number>; revenuePrev: Record<string, number> };
  series: { labels: string[]; signups: number[]; active: number[]; assessments: number[]; purchases: number[] };
  hours: number[]; weekdays: number[]; funnel: { name: string; count: number }[]; topEvents: { name: string; count: number }[]; topTools: { name: string; count: number }[];
  recent: { amount: number; currency: string; credits: number; at: string }[]; insights: { tone: string; text: string }[];
  alerts: { messages: number; partners: number; payouts: number; hiring: number };
};
const RANGES: [string, string][] = [["today", "Today"], ["7d", "7 days"], ["30d", "30 days"], ["90d", "90 days"], ["all", "All time"]];
type MKey = "signups" | "active" | "assessments" | "purchases";
const METRICS: [MKey, string][] = [["signups", "Signups"], ["active", "Activity"], ["assessments", "Assessments"], ["purchases", "Purchases"]];
const HOURS = Array.from({ length: 24 }, (_, h) => `${h % 12 || 12}${h < 12 ? "a" : "p"}`);
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Kpi({ icon, label, value, sub, v, p, spark }: { icon: string; label: string; value: string; sub?: string; v?: number; p?: number; spark?: number[] }) {
  return (
    <div className="card ad-kpi">
      <div className="ad-kpi-top"><span className="ad-kpi-ico"><AdIcon name={icon} /></span>{label}</div>
      <b>{value}{v !== undefined && <Delta v={v} p={p} />}</b>
      {sub && <small>{sub}</small>}
      {spark && <Spark values={spark} />}
    </div>
  );
}

export default function Overview() {
  const [range, setRange] = useState("7d");
  const [metric, setMetric] = useState<MKey>("signups");
  const [d, setD] = useState<D | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    setBusy(true);
    api<D>(`/api/admin/dashboard?range=${range}`).then((x) => { if (live) { setD(x); setError(""); } }).catch((e) => live && setError(e.message)).finally(() => live && setBusy(false));
    return () => { live = false; };
  }, [range]);

  if (error) return <div className="card ad-panel" style={{ color: "var(--ad-bad)" }}>{error}</div>;
  if (!d) return <div className="card ad-panel">Loading the numbers…</div>;
  const total = d.series[metric].reduce((a, b) => a + b, 0);
  const cmp = range === "all";
  const attn: { n: number; t: string; href: string }[] = [
    { n: d.alerts.messages, t: "New contact messages", href: "/admin?tab=messages" },
    { n: d.alerts.partners, t: "Partners waiting for approval", href: "/admin/partners" },
    { n: d.alerts.payouts, t: "Payout requests", href: "/admin?tab=partners" },
    { n: d.alerts.hiring, t: "Hiring applications to review", href: "/admin/partners" },
  ].filter((x) => x.n > 0);

  return (
    <div style={{ opacity: busy ? 0.6 : 1, transition: "opacity .2s" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        {RANGES.map(([k, l]) => <button key={k} className={`ad-pill${range === k ? " on" : ""}`} onClick={() => setRange(k)}>{l}</button>)}
        <span style={{ marginLeft: "auto", fontSize: 12.5, color: "var(--ad-mute)" }}>{d.range.from || "start"} to {d.range.to}{cmp ? "" : ", compared with the period before"}</span>
      </div>

      <div className="ad-kpis">
        <Kpi icon="users" label="New signups" value={fmtN(d.kpis.signups.v)} v={d.kpis.signups.v} p={cmp ? undefined : d.kpis.signups.p} sub={`${fmtN(d.totals.users)} users overall`} spark={d.series.signups} />
        <Kpi icon="growth" label="Active users" value={fmtN(d.kpis.active.v)} v={d.kpis.active.v} p={cmp ? undefined : d.kpis.active.p} spark={d.series.active} />
        <Kpi icon="blog" label="Assessments" value={fmtN(d.kpis.assessments.v)} v={d.kpis.assessments.v} p={cmp ? undefined : d.kpis.assessments.p} sub={d.kpis.avgScore ? `Average score ${d.kpis.avgScore}` : undefined} spark={d.series.assessments} />
        <Kpi icon="partner" label="Credit revenue" value={money(d.kpis.revenue)} sub={cmp ? undefined : `Before: ${money(d.kpis.revenuePrev)}`} spark={d.series.purchases} />
        <Kpi icon="hire" label="Paying users" value={fmtN(d.kpis.buyers.v)} v={d.kpis.buyers.v} p={cmp ? undefined : d.kpis.buyers.p} />
        <Kpi icon="mail" label="Leads captured" value={fmtN(d.kpis.leads.v)} />
      </div>

      <div className="ad-two">
        <section className="card ad-panel">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "space-between", alignItems: "center" }}>
            <div><h2>Trend</h2><p className="sub">{fmtN(total)} in this period, by {d.range.bucket}</p></div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{METRICS.map(([k, l]) => <button key={k} className={`ad-pill${metric === k ? " on" : ""}`} onClick={() => setMetric(k)}>{l}</button>)}</div>
          </div>
          <AreaChart labels={d.series.labels} values={d.series[metric]} />
        </section>
        <div className="ad-grid">
          <section className="card ad-panel">
            <h2>Needs your attention</h2>
            <div className="ad-attn">
              {attn.length ? attn.map((a) => <a key={a.t} href={a.href}><i>{a.n}</i>{a.t}</a>) : <div className="ok">✓ All clear. Nothing is waiting on you.</div>}
            </div>
          </section>
          <section className="card ad-panel">
            <h2>What the numbers suggest</h2>
            <ul className="ad-ins" style={{ padding: 0, margin: "12px 0 0" }}>{d.insights.map((i, k) => <li key={k} className={i.tone}>{i.text}</li>)}</ul>
          </section>
        </div>
      </div>

      <div className="ad-two even">
        <section className="card ad-panel"><h2>When users are active</h2><p className="sub">By hour, Lagos time</p><Columns values={d.hours} labels={HOURS} /></section>
        <section className="card ad-panel"><h2>Busiest days</h2><p className="sub">Activity by weekday</p><Columns values={d.weekdays} labels={DAYS} /></section>
        <section className="card ad-panel"><h2>Funnel</h2><p className="sub">Signup to purchase</p><Funnel steps={d.funnel} /></section>
        <section className="card ad-panel"><h2>Most used paid features</h2><p className="sub">Credits spent in this period</p><Bars data={d.topTools} empty="No credits spent in this period." /></section>
        <section className="card ad-panel"><h2>All activity</h2><p className="sub">Events by type</p><Bars data={d.topEvents} /></section>
        <section className="card ad-panel"><h2>Recent credit purchases</h2>
          <div className="ad-list">{d.recent.length ? d.recent.map((r, i) => <div key={i}><b>{r.currency} {r.amount.toLocaleString()}</b><span>{r.credits} credits · {ago(r.at)}</span></div>) : <p style={{ color: "var(--ad-mute)", fontSize: 13.5 }}>No purchases yet.</p>}</div>
        </section>
      </div>
    </div>
  );
}
