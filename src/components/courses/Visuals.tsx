"use client";
import type { Loc, Visual } from "@/lib/courses-content/types";
import "@/app/slides-extra.css";

export type Region = "ng" | "gl";
export const loc = (v: Loc | undefined, r: Region): string => (v === undefined ? "" : typeof v === "string" ? v : v[r]);

function Scan() {
  return (
    <div className="sv-scan" aria-label="A resume with the spots a recruiter reads first highlighted">
      <div className="sv-scan-page">
        <div className="hot"><b>Your name and title</b></div>
        <div className="line w60" /><div className="line w40" />
        <div className="hot"><b>Latest job title</b><span>and dates</span></div>
        <div className="line w90" /><div className="line w80" /><div className="line w70" />
        <div className="hot"><b>Where you worked before</b></div>
        <div className="line w85" /><div className="line w55" />
      </div>
      <div className="sv-scan-note"><span className="dot" /> The gold boxes are what gets read in six seconds.</div>
    </div>
  );
}

export default function VisualView({ v, region }: { v: Visual; region: Region }) {
  switch (v.type) {
    case "scan": return <Scan />;
    case "roadmap":
      return (
        <ol className="sv-roadmap">
          {v.stops.map((s, i) => <li key={s.label} style={{ ["--i" as string]: i }}><span className="n">{i + 1}</span><div><b>{s.label}</b>{s.sub && <small>{s.sub}</small>}</div></li>)}
        </ol>
      );
    case "flow":
      return (
        <div className="sv-flow">
          {v.steps.map((s, i) => (
            <div key={i} className="sv-flow-item" style={{ ["--i" as string]: i }}>
              <div className="sv-box">{loc(s, region)}</div>
              {i < v.steps.length - 1 && <span className="sv-arrow" aria-hidden="true">›</span>}
            </div>
          ))}
        </div>
      );
    case "beforeAfter":
      return (
        <div className="sv-ba">
          <div className="sv-card bad"><small>{v.labels?.[0] || "Before"}</small><p>{loc(v.before, region)}</p></div>
          <span className="sv-arrow big" aria-hidden="true">›</span>
          <div className="sv-card good"><small>{v.labels?.[1] || "After"}</small><p>{loc(v.after, region)}</p></div>
        </div>
      );
    case "compare":
      return (
        <div className="sv-compare">
          {v.items.map((it, i) => (
            <div key={i} className={`sv-card ${it.tone || ""}`} style={{ ["--i" as string]: i }}>
              {it.tag && <em>{it.tag}</em>}
              <b>{loc(it.title, region)}</b>
              <ul>{it.points.map((p, k) => <li key={k}>{loc(p, region)}</li>)}</ul>
            </div>
          ))}
        </div>
      );
    case "myths":
      return (
        <div className="sv-myths">
          {v.items.map((it, i) => (
            <div key={i} className="sv-myth" style={{ ["--i" as string]: i }}>
              <div className="m"><small>Myth</small>{loc(it.myth, region)}</div>
              <span className="sv-arrow" aria-hidden="true">›</span>
              <div className="t"><small>Truth</small>{loc(it.truth, region)}</div>
            </div>
          ))}
        </div>
      );
    case "stat":
      return <div className="sv-stat"><b>{v.value}</b><span>{loc(v.label, region)}</span></div>;
    case "chat":
      return (
        <div className="sv-chat">
          {v.messages.map((m, i) => (
            <div key={i} className={`sv-msg ${m.from} ${m.tone || ""}`} style={{ ["--i" as string]: i }}><small>{m.from === "you" ? "You" : "Them"}</small>{loc(m.text, region)}</div>
          ))}
        </div>
      );
    case "checklist":
      return (
        <div className="sv-check">
          {v.title && <b>{loc(v.title, region)}</b>}
          <ul>{v.items.map((it, i) => <li key={i} style={{ ["--i" as string]: i }}><span aria-hidden="true">✓</span>{loc(it, region)}</li>)}</ul>
        </div>
      );
    case "board":
      return (
        <div className="sv-board">
          {v.columns.map((col, i) => (
            <div key={col.title} className="sv-col" style={{ ["--i" as string]: i }}>
              <small>{col.title}</small>
              {col.cards.map((card) => <div key={card} className="sv-note">{card}</div>)}
            </div>
          ))}
        </div>
      );
    case "code":
      return (
        <pre className="sv-code" aria-label="Example code">{v.lines.map((l, i) => <div key={i}><span className="no">{i + 1}</span><code>{l || " "}</code></div>)}</pre>
      );
    case "sheet":
      return (
        <div className="sv-sheet">
          {v.formula && <div className="sv-formula"><i>fx</i>{v.formula}</div>}
          <div className="sv-grid" style={{ gridTemplateColumns: `34px repeat(${v.columns.length}, minmax(0,1fr))` }}>
            <span className="corner" />
            {v.columns.map((_, i) => <span key={i} className="letter">{String.fromCharCode(65 + i)}</span>)}
            <span className="rn">1</span>
            {v.columns.map((c, i) => <span key={i} className="cell head">{loc(c, region)}</span>)}
            {v.rows.map((r, ri) => (
              <div key={ri} className="sv-row">
                <span className="rn">{ri + 2}</span>
                {r.map((cellText, ci) => <span key={ci} className={`cell${v.highlight?.some(([hr, hc]) => hr === ri && hc === ci) ? " hot" : ""}`}>{loc(cellText, region)}</span>)}
              </div>
            ))}
          </div>
        </div>
      );
  }
}
