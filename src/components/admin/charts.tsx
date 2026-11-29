"use client";
import { useState } from "react";

export const fmtN = (n: number) => Number(n || 0).toLocaleString();
export const money = (m: Record<string, number> | undefined) => {
  const e = Object.entries(m || {});
  return e.length ? e.map(([c, v]) => `${c} ${Math.round(v).toLocaleString()}`).join(" · ") : "0";
};
export const ago = (d: string | null | undefined) => {
  if (!d) return "never";
  const m = Math.max(0, Math.floor((Date.now() - new Date(d).getTime()) / 60000));
  return m < 1 ? "just now" : m < 60 ? `${m}m ago` : m < 1440 ? `${Math.floor(m / 60)}h ago` : `${Math.floor(m / 1440)}d ago`;
};

export function Delta({ v, p }: { v: number; p?: number }) {
  if (p === undefined) return null;
  const d = p ? Math.round(((v - p) / p) * 100) : v ? 100 : 0;
  const up = d >= 0;
  return <span className={`ad-delta ${up ? "up" : "down"}`}>{up ? "▲" : "▼"} {Math.abs(d)}%</span>;
}

export function Spark({ values }: { values: number[] }) {
  const W = 120, H = 34, max = Math.max(1, ...values);
  const pts = values.map((v, i) => `${values.length > 1 ? (i / (values.length - 1)) * W : W / 2},${H - 3 - (v / max) * (H - 8)}`).join(" ");
  return (
    <svg className="ad-spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--ad-brand-2)" stopOpacity=".35" /><stop offset="1" stopColor="var(--ad-brand-2)" stopOpacity="0" /></linearGradient></defs>
      <polygon points={`0,${H} ${pts} ${W},${H}`} fill="url(#sg)" />
      <polyline points={pts} fill="none" stroke="var(--ad-brand-2)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function AreaChart({ labels, values }: { labels: string[]; values: number[] }) {
  const [hi, setHi] = useState<number | null>(null);
  const W = 600, H = 210, padT = 12, padB = 10, max = Math.max(1, ...values);
  const xy = values.map((v, i) => [values.length > 1 ? (i / (values.length - 1)) * W : W / 2, H - padB - (v / max) * (H - padT - padB)] as const);
  const line = xy.map((p) => p.join(",")).join(" ");
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - r.left) / r.width) * (values.length - 1));
    setHi(Math.max(0, Math.min(values.length - 1, i)));
  };
  const left = hi === null ? 0 : values.length > 1 ? (hi / (values.length - 1)) * 100 : 50;
  return (
    <div>
      <div className="ad-chart" onMouseMove={onMove} onMouseLeave={() => setHi(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Trend chart">
          <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--ad-brand-2)" stopOpacity=".4" /><stop offset="1" stopColor="var(--ad-brand-2)" stopOpacity="0" /></linearGradient></defs>
          {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="var(--ad-line)" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />)}
          <polygon points={`0,${H} ${line} ${W},${H}`} fill="url(#ag)" />
          <polyline points={line} fill="none" stroke="var(--ad-brand-2)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          {hi !== null && <line x1={xy[hi][0]} x2={xy[hi][0]} y1="0" y2={H} stroke="var(--ad-brand-2)" strokeOpacity=".5" vectorEffect="non-scaling-stroke" />}
        </svg>
        {hi !== null && <div className="ad-tip" style={{ left: `${left}%` }}>{labels[hi]}: {fmtN(values[hi])}</div>}
      </div>
      <div className="ad-axis"><span>{labels[0]}</span><span>peak {fmtN(max)}</span><span>{labels[labels.length - 1]}</span></div>
    </div>
  );
}

export function Columns({ values, labels }: { values: number[]; labels: string[] }) {
  const max = Math.max(1, ...values);
  return (
    <div>
      <div className="ad-cols">{values.map((v, i) => <i key={i} title={`${labels[i]}: ${v}`} className={v === max && v > 0 ? "peak" : ""} style={{ height: `${Math.max(3, (v / max) * 100)}%` }} />)}</div>
      <div className="ad-cols-l">{labels.map((l, i) => <span key={i}>{values.length > 12 && i % 3 ? "" : l}</span>)}</div>
    </div>
  );
}

export function Bars({ data, empty = "Nothing yet." }: { data: { name: string; count: number }[]; empty?: string }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  if (!data.length) return <p style={{ marginTop: 12, color: "var(--ad-mute)", fontSize: 13.5 }}>{empty}</p>;
  return <div>{data.map((d) => <div key={d.name} className="ad-bar"><div><span>{d.name.replace(/_/g, " ")}</span><b>{fmtN(d.count)}</b></div><div className="t"><i style={{ width: `${(d.count / max) * 100}%` }} /></div></div>)}</div>;
}

export function Funnel({ steps }: { steps: { name: string; count: number }[] }) {
  const top = Math.max(1, steps[0]?.count || 1);
  return <div className="ad-funnel">{steps.map((s, i) => <div key={s.name} className="ad-bar"><div><span>{s.name}</span><b>{fmtN(s.count)}{i > 0 && steps[0].count ? ` · ${Math.round((s.count / top) * 100)}%` : ""}</b></div><div className="t"><i className={i === 1 ? "s2" : i === 2 ? "s3" : ""} style={{ width: `${Math.max(2, (s.count / top) * 100)}%` }} /></div></div>)}</div>;
}
