"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Lesson, LessonCheck, Slide } from "@/lib/courses-content/types";
import VisualView, { loc, Region } from "@/components/courses/Visuals";
import { onVoicesReady, pickNarratorVoice, speakText, stopSpeaking } from "@/lib/narrator";
import "@/app/slides.css";

type Item = { t: "slide"; s: Slide } | { t: "check"; q: LessonCheck; i: number };
const REGION_KEY = "resumeefy_region";

function detectRegion(): Region {
  try {
    const saved = window.localStorage.getItem(REGION_KEY);
    if (saved === "ng" || saved === "gl") return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Africa/Lagos" || /-NG\b/i.test(navigator.language || "")) return "ng";
  } catch { /* use default */ }
  return "gl";
}

function visualText(v: import("@/lib/courses-content/types").Visual, r: Region): string {
  switch (v.type) {
    case "flow": return v.steps.map((s) => loc(s, r)).join(", then ");
    case "roadmap": return v.stops.map((s) => s.label).join(", ");
    case "beforeAfter": return `${v.labels?.[0] || "Before"}: ${loc(v.before, r)}. ${v.labels?.[1] || "After"}: ${loc(v.after, r)}.`;
    case "compare": return v.items.map((i) => `${loc(i.title, r)}: ${i.points.map((p) => loc(p, r)).join(", ")}`).join(". ");
    case "myths": return v.items.map((i) => `Myth: ${loc(i.myth, r)}. Truth: ${loc(i.truth, r)}.`).join(" ");
    case "stat": return `${v.value}. ${loc(v.label, r)}`;
    default: return "";
  }
}

function narration(it: Item, r: Region): string {
  if (it.t === "check") return `Check ${it.i + 1}. ${loc(it.q.question, r)}`;
  const s = it.s;
  switch (s.kind) {
    case "hook": return `${loc(s.title, r)} ${loc(s.sub, r)}`;
    case "idea": case "example": return `${loc(s.title, r)}. ${visualText(s.visual, r)} ${loc(s.caption, r)}`;
    case "points": return `${loc(s.title, r)}. ${s.points.map((p) => loc(p, r)).join(". ")}`;
    case "try": return `Try this. ${loc(s.task, r)}`;
    case "takeaway": return `Remember: ${loc(s.line, r)}`;
  }
}

export default function SlidePlayer({ lesson, hasNext, onFinish, onNext }: { lesson: Lesson; hasNext: boolean; onFinish: () => void; onNext: () => void }) {
  const [region, setRegion] = useState<Region>("gl");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const touchX = useRef<number | null>(null);

  const deck = useMemo<Item[]>(() => {
    const slides = lesson.slides || [];
    const take = slides.filter((s) => s.kind === "takeaway");
    const rest = slides.filter((s) => s.kind !== "takeaway");
    return [
      ...rest.map((s) => ({ t: "slide", s }) as Item),
      ...(lesson.checks || []).map((q, i) => ({ t: "check", q, i }) as Item),
      ...take.map((s) => ({ t: "slide", s }) as Item),
    ];
  }, [lesson]);
  const checks = lesson.checks || [];
  const score = checks.filter((q, i) => answers[i] === q.correct).length;
  const need = Math.max(1, Math.ceil(checks.length * 0.67));
  const last = idx === deck.length - 1;
  const cur = deck[idx];

  useEffect(() => { setRegion(detectRegion()); }, []);
  useEffect(() => onVoicesReady(() => setCanSpeak(!!pickNarratorVoice())), []);
  useEffect(() => { setIdx(0); setAnswers({}); setDone(false); stopSpeaking(); setSpeaking(false); }, [lesson.id]);
  useEffect(() => { stopSpeaking(); setSpeaking(false); }, [idx]);
  useEffect(() => () => stopSpeaking(), []);

  const go = useCallback((d: number) => setIdx((i) => Math.max(0, Math.min(deck.length - 1, i + d))), [deck.length]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go]);

  function toggleRegion() {
    const n: Region = region === "ng" ? "gl" : "ng";
    setRegion(n);
    try { window.localStorage.setItem(REGION_KEY, n); } catch { /* ignore */ }
  }
  function speak() {
    if (speaking) { stopSpeaking(); setSpeaking(false); return; }
    setSpeaking(speakText(narration(cur, region), () => setSpeaking(false)));
  }
  function finish() { setDone(true); onFinish(); }

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 55) go(dx < 0 ? 1 : -1);
  };

  function body() {
    if (cur.t === "check") {
      const q = cur.q, picked = answers[cur.i];
      return (
        <div className="sp-check">
          <span className="sp-tag">Quick check {cur.i + 1} of {checks.length}</span>
          <h3>{loc(q.question, region)}</h3>
          <div className="sp-opts">
            {q.options.map((o, k) => {
              const state = picked === undefined ? "" : k === q.correct ? "right" : k === picked ? "wrong" : "dim";
              return <button key={k} className={`sp-opt ${state}`} disabled={picked !== undefined} onClick={() => setAnswers((a) => ({ ...a, [cur.i]: k }))}>{loc(o, region)}</button>;
            })}
          </div>
          {picked !== undefined && <p className={`sp-why ${picked === q.correct ? "ok" : "no"}`}>{picked === q.correct ? "Correct. " : "Not quite. "}{loc(q.explain, region)}</p>}
        </div>
      );
    }
    const s = cur.s;
    switch (s.kind) {
      case "hook": return <div className="sp-hook"><h2>{loc(s.title, region)}</h2>{s.sub && <p>{loc(s.sub, region)}</p>}</div>;
      case "idea": case "example":
        return <div className="sp-visual"><span className="sp-tag">{s.kind === "idea" ? "The big idea" : "Example"}</span><h3>{loc(s.title, region)}</h3><VisualView v={s.visual} region={region} />{s.caption && <p className="sp-cap">{loc(s.caption, region)}</p>}</div>;
      case "points":
        return <div className="sp-points"><span className="sp-tag">Key points</span><h3>{loc(s.title, region)}</h3><ol>{s.points.map((p, i) => <li key={i} style={{ ["--i" as string]: i }}><span>{i + 1}</span>{loc(p, region)}</li>)}</ol></div>;
      case "try":
        return <div className="sp-try"><span className="sp-tag gold">Try it, {s.minutes} min</span><h3>{loc(s.title, region)}</h3><p>{loc(s.task, region)}</p></div>;
      case "takeaway":
        return (
          <div className="sp-take">
            <span className="sp-tag gold">Remember</span>
            <h2>{loc(s.line, region)}</h2>
            {checks.length > 0 && <p className="sp-score">Checks: {score} of {checks.length} {score >= need ? "correct. Well done." : "correct. You need " + need + " to finish."}</p>}
          </div>
        );
    }
  }

  return (
    <div className="sp" onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }} onTouchEnd={onTouchEnd}>
      <div className="sp-top">
        <div className="sp-dots" role="progressbar" aria-valuemin={1} aria-valuemax={deck.length} aria-valuenow={idx + 1}>{deck.map((_, i) => <i key={i} className={i < idx ? "done" : i === idx ? "now" : ""} />)}</div>
        <div className="sp-tools">
          <button className="sp-chip" onClick={toggleRegion} aria-label="Switch examples between Nigeria and global">Examples: {region === "ng" ? "Nigeria" : "Global"}</button>
          {canSpeak && <button className={`sp-icon${speaking ? " on" : ""}`} onClick={speak} aria-label={speaking ? "Stop reading" : "Read this slide aloud"}>{speaking ? "■" : "🔊"}</button>}
        </div>
      </div>

      <div className={`sp-stage k-${cur.t === "check" ? "check" : cur.s.kind}`} key={idx}>{body()}</div>

      <div className="sp-nav">
        <button className="sp-btn ghost" onClick={() => go(-1)} disabled={idx === 0}>Back</button>
        <span className="sp-count">{idx + 1} / {deck.length}</span>
        {!last && <button className="sp-btn" onClick={() => go(1)} disabled={cur.t === "check" && answers[cur.i] === undefined}>Next</button>}
        {last && !done && (score >= need
          ? <button className="sp-btn gold" onClick={finish}>Finish lesson</button>
          : <button className="sp-btn" onClick={() => { setAnswers({}); setIdx(deck.findIndex((d) => d.t === "check")); }}>Retry the checks</button>)}
        {last && done && (hasNext ? <button className="sp-btn gold" onClick={onNext}>Next lesson</button> : <span className="sp-count">Lesson complete</span>)}
      </div>

      {(lesson.intro || lesson.sections?.length) && (
        <details className="sp-more">
          <summary>Read more about this lesson</summary>
          {lesson.intro && <p>{lesson.intro}</p>}
          {(lesson.sections || []).map((s) => <div key={s.heading}><h4>{s.heading}</h4>{s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>)}
        </details>
      )}
    </div>
  );
}
