"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client";
import { useAdmin } from "@/components/admin/AdminShell";
import { ago } from "./charts";

type Msg = { id: string; topic: string; name: string; reply: string; message: string; status: string; created_at: string };
const STATUSES = ["new", "read", "replied", "archived"];

export default function Messages() {
  const { refresh } = useAdmin();
  const [status, setStatus] = useState("new");
  const [rows, setRows] = useState<Msg[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [note, setNote] = useState("");
  const [reply, setReply] = useState<{ id: string; text: string } | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => api<{ messages: Msg[]; counts: Record<string, number> }>(`/api/admin/messages?status=${status}`).then((r) => { setRows(r.messages); setCounts(r.counts); }).catch((e) => setNote(e.message)).finally(() => setLoading(false)), [status]);
  useEffect(() => { setLoading(true); load(); }, [load]);

  async function act(body: Record<string, unknown>, done?: () => void) {
    setNote("");
    try { const r = await api<{ message?: string }>("/api/admin/messages", { method: "POST", body: JSON.stringify(body) }); if (r.message) setNote(r.message); done?.(); await load(); refresh(); }
    catch (e) { setNote((e as Error).message); }
  }
  const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const phone = (v: string) => (v.replace(/\D/g, "").length >= 10 ? v.replace(/\D/g, "") : "");

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{STATUSES.map((s) => <button key={s} onClick={() => setStatus(s)} className={`ad-pill${status === s ? " on" : ""}`} style={{ textTransform: "capitalize" }}>{s} · {counts[s] || 0}</button>)}</div>
      {note && <div className="ad-note">{note}</div>}
      <div className="ad-grid" style={{ marginTop: 16 }}>
        {loading ? <div className="card ad-panel">Loading…</div> : !rows.length ? <div className="card ad-panel" style={{ color: "var(--ad-mute)" }}>No {status} messages.</div> : rows.map((m) => (
          <article key={m.id} className="card ad-msg">
            <div className="ad-msg-head">
              <span className="ad-msg-av">{(m.name || "?")[0].toUpperCase()}</span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}><b>{m.name || "No name"}</b><span className="ad-chip">{m.topic}</span><span style={{ fontSize: 12, color: "var(--ad-mute)" }}>{ago(m.created_at)}</span></div>
                <div style={{ fontSize: 12.5, marginTop: 3 }}>{m.reply ? (isEmail(m.reply) ? <a style={{ color: "var(--ad-brand)", fontWeight: 700 }} href={`mailto:${m.reply}`}>{m.reply}</a> : phone(m.reply) ? <a style={{ color: "var(--ad-brand)", fontWeight: 700 }} href={`https://wa.me/${phone(m.reply)}`} target="_blank" rel="noreferrer">{m.reply} (WhatsApp)</a> : m.reply) : <span style={{ color: "var(--ad-mute)" }}>No contact left</span>}</div>
              </div>
            </div>
            <p style={{ marginTop: 12, fontSize: 14.5, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>{m.message}</p>
            {reply?.id === m.id && (
              <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
                <textarea className="input" rows={4} placeholder="Write your reply. It is emailed from resumeefy@gmail.com." value={reply.text} onChange={(e) => setReply({ id: m.id, text: e.target.value })} />
                <div className="ad-acts" style={{ marginTop: 0 }}><button onClick={() => act({ action: "reply", id: m.id, text: reply.text }, () => setReply(null))}>Send reply</button><button onClick={() => setReply(null)}>Cancel</button></div>
              </div>
            )}
            <div className="ad-acts">
              {isEmail(m.reply) && <button onClick={() => setReply({ id: m.id, text: "" })}>Reply by email</button>}
              {m.status !== "read" && m.status !== "replied" && <button onClick={() => act({ action: "status", id: m.id, status: "read" })}>Mark read</button>}
              {m.status !== "replied" && <button onClick={() => act({ action: "status", id: m.id, status: "replied" })}>Mark replied</button>}
              {m.status !== "archived" ? <button onClick={() => act({ action: "status", id: m.id, status: "archived" })}>Archive</button> : <button onClick={() => act({ action: "status", id: m.id, status: "new" })}>Move to new</button>}
              <button className="bad" onClick={() => confirm("Delete this message for good?") && act({ action: "delete", id: m.id })}>Delete</button>
            </div>
          </article>))}
      </div>
    </div>
  );
}
