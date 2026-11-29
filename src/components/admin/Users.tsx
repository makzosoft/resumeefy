"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client";
import { ago } from "./charts";

type U = { id: string; name: string; email: string; role: string; created_at: string; balance: number; spent: number; assessments: number; purchases: number };

export default function Users() {
  const [q, setQ] = useState("");
  const [data, setData] = useState<{ total: number; users: U[] } | null>(null);
  const [note, setNote] = useState("");
  const load = useCallback((term: string) => api<{ total: number; users: U[] }>(`/api/admin/users?q=${encodeURIComponent(term)}`).then(setData).catch((e) => setNote(e.message)), []);
  useEffect(() => { const t = setTimeout(() => load(q), 250); return () => clearTimeout(t); }, [q, load]);

  async function grant(u: U) {
    const v = window.prompt(`How many credits to add for ${u.email}?`, "20");
    if (!v) return;
    try { const r = await api<{ message: string }>("/api/admin/users", { method: "POST", body: JSON.stringify({ action: "grant", userId: u.id, amount: Number(v) }) }); setNote(r.message); load(q); }
    catch (e) { setNote((e as Error).message); }
  }

  return (
    <div>
      <input className="input" placeholder="Search by name or email" value={q} onChange={(e) => setQ(e.target.value)} style={{ maxWidth: 460 }} />
      {note && <div className="ad-note">{note}</div>}
      <section className="card ad-panel" style={{ marginTop: 16 }}>
        <p className="sub" style={{ marginTop: 0 }}>{data ? `${data.users.length} shown of ${data.total} users` : "Loading…"}</p>
        <div style={{ overflowX: "auto", marginTop: 10 }}>
          <table style={{ width: "100%", fontSize: 14 }}>
            <thead><tr style={{ textAlign: "left", fontSize: 12, color: "var(--ad-mute)" }}><th style={{ padding: "8px 12px 8px 0" }}>User</th><th>Joined</th><th>Credits</th><th>Assessments</th><th>Purchases</th><th /></tr></thead>
            <tbody>{data?.users.map((u) => (
              <tr key={u.id} style={{ borderTop: "1px solid var(--ad-line)" }}>
                <td style={{ padding: "12px 12px 12px 0" }}><div className="ad-uname"><span className="ad-msg-av" style={{ width: 36, height: 36 }}>{(u.name || u.email || "?")[0].toUpperCase()}</span><div><b>{u.name || "No name"}</b>{u.role === "admin" && <span className="ad-chip" style={{ marginLeft: 8 }}>admin</span>}<div style={{ fontSize: 12, color: "var(--ad-mute)" }}>{u.email}</div></div></div></td>
                <td>{ago(u.created_at)}</td><td><b>{u.balance}</b></td><td>{u.assessments}</td><td>{u.purchases}</td>
                <td style={{ textAlign: "right" }}><button className="ad-pill" onClick={() => grant(u)}>Add credits</button></td>
              </tr>))}
              {data && !data.users.length && <tr><td colSpan={6} style={{ padding: 16, color: "var(--ad-mute)" }}>No users match.</td></tr>}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
