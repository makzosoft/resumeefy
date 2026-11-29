"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, CurrentUser } from "@/lib/client";
import ThemeToggle from "@/components/ThemeToggle";
import "@/app/admin/admin.css";

export type Alerts = { messages: number; partners: number; payouts: number; hiring: number };
export const AdminContext = createContext<{ refresh: () => void; user: CurrentUser }>({ refresh: () => {}, user: null });
export const useAdmin = () => useContext(AdminContext);

const ICONS: Record<string, string[]> = {
  home: ["M3 11l9-8 9 8", "M5 10v10h14V10"],
  mail: ["M4 6h16v12H4z", "M4 7l8 6 8-6"],
  users: ["M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M3.5 19c.5-3 2.7-5 5.5-5s5 2 5.5 5", "M16 6a3 3 0 0 1 0 6", "M17 14c2 .5 3.5 2.3 4 5"],
  partner: ["M4 7h16v12H4z", "M9 7V5h6v2", "M4 12h16"],
  hire: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M4 20c1-4 4-6 8-6s7 2 8 6", "M18 8v6M15 11h6"],
  blog: ["M5 4h14v16H5z", "M8 8h8", "M8 12h8", "M8 16h5"],
  growth: ["M3 17l6-6 4 4 8-9", "M15 6h6v6"],
  bell: ["M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8", "M13.7 20a2 2 0 0 1-3.4 0"],
  out: ["M9 4H5v16h4", "M16 8l4 4-4 4", "M20 12H9"],
};
export function AdIcon({ name, size = 18 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{(ICONS[name] || []).map((d) => <path key={d} d={d} />)}</svg>;
}

const NAV = [
  { id: "overview", label: "Overview", href: "/admin", icon: "home" },
  { id: "messages", label: "Messages", href: "/admin?tab=messages", icon: "mail" },
  { id: "users", label: "Users", href: "/admin?tab=users", icon: "users" },
  { id: "partners", label: "Partners", href: "/admin?tab=partners", icon: "partner" },
  { id: "hiring", label: "Hiring and approvals", href: "/admin/partners", icon: "hire" },
  { id: "blog", label: "Blog", href: "/admin?tab=blog", icon: "blog" },
  { id: "growth", label: "Growth", href: "/admin?tab=growth", icon: "growth" },
];

export default function AdminShell({ active, title, subtitle, children }: { active: string; title: string; subtitle?: string; children: React.ReactNode }) {
  const [user, setUser] = useState<CurrentUser>(null);
  const [loaded, setLoaded] = useState(false);
  const [alerts, setAlerts] = useState<Alerts>({ messages: 0, partners: 0, payouts: 0, hiring: 0 });
  const [bell, setBell] = useState(false);

  const refresh = useCallback(() => { api<{ alerts: Alerts }>("/api/admin/dashboard?light=1").then((r) => setAlerts(r.alerts)).catch(() => {}); }, []);

  useEffect(() => {
    document.body.classList.add("ad-body");
    api<{ user: CurrentUser }>("/api/auth").then((r) => setUser(r.user)).finally(() => setLoaded(true));
    return () => document.body.classList.remove("ad-body");
  }, []);
  useEffect(() => {
    if (user?.role !== "admin") return;
    refresh();
    const t = setInterval(refresh, 60000);
    return () => clearInterval(t);
  }, [user, refresh]);

  async function logout() {
    await api("/api/auth", { method: "POST", body: JSON.stringify({ action: "logout" }) });
    window.location.href = "/login";
  }

  if (!loaded) return <div className="ad"><main className="ad-main" style={{ gridColumn: "1/-1" }}>Checking your session…</main></div>;
  if (!user || user.role !== "admin") return (
    <div className="ad"><main className="ad-main" style={{ gridColumn: "1/-1", textAlign: "center", paddingTop: 80 }}>
      <p>{user ? "This page is for admins only." : "Sign in with an admin account to view this page."}</p>
      {!user && <a href="/login?next=/admin" className="btn btn-primary" style={{ display: "inline-flex", marginTop: 16, padding: "12px 22px" }}>Log in</a>}
    </main></div>
  );

  const badge = (id: string) => (id === "messages" ? alerts.messages : id === "partners" ? alerts.partners + alerts.payouts : id === "hiring" ? alerts.hiring : 0);
  const items: { text: string; href: string }[] = [];
  if (alerts.messages) items.push({ text: `${alerts.messages} new contact message${alerts.messages === 1 ? "" : "s"}`, href: "/admin?tab=messages" });
  if (alerts.partners) items.push({ text: `${alerts.partners} partner${alerts.partners === 1 ? "" : "s"} waiting for approval`, href: "/admin/partners" });
  if (alerts.payouts) items.push({ text: `${alerts.payouts} payout request${alerts.payouts === 1 ? "" : "s"}`, href: "/admin?tab=partners" });
  if (alerts.hiring) items.push({ text: `${alerts.hiring} hiring application${alerts.hiring === 1 ? "" : "s"} to review`, href: "/admin/partners" });
  const total = alerts.messages + alerts.partners + alerts.payouts + alerts.hiring;
  const initials = (user.name || "A").split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();

  return (
    <AdminContext.Provider value={{ refresh, user }}>
      <div className="ad">
        <aside className="ad-side">
          <div className="ad-brand">Resumeefy <i>Admin</i></div>
          <nav className="ad-nav" aria-label="Admin">
            {NAV.map((n) => { const b = badge(n.id); return (
              <a key={n.id} href={n.href} className={`ad-link${active === n.id ? " on" : ""}`}><AdIcon name={n.icon} />{n.label}{b > 0 && <b>{b > 9 ? "9+" : b}</b>}</a>
            ); })}
          </nav>
          <div className="ad-foot">
            <span className="ad-av">{initials}</span>
            <div><b>{user.name}</b><span>Administrator</span></div>
            <button className="ad-icon-btn" onClick={logout} aria-label="Log out" title="Log out"><AdIcon name="out" /></button>
          </div>
        </aside>

        <div style={{ minWidth: 0 }}>
          <div className="ad-m-top">
            <div className="ad-m-bar"><b style={{ fontFamily: "Bricolage Grotesque,DM Sans,sans-serif", fontSize: "1.15rem" }}>Resumeefy Admin</b>
              <div style={{ display: "flex", gap: 8 }}><ThemeToggle inline /><button className="ad-icon-btn" onClick={logout} aria-label="Log out"><AdIcon name="out" /></button></div></div>
            <div className="ad-m-tabs">{NAV.map((n) => { const b = badge(n.id); return <a key={n.id} href={n.href} className={active === n.id ? "on" : ""}>{n.label}{b > 0 && <b>{b > 9 ? "9+" : b}</b>}</a>; })}</div>
          </div>
          <main className="ad-main">
            <div className="ad-top">
              <div><h1>{title}</h1><p>{subtitle || new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</p></div>
              <div className="ad-top-actions" style={{ position: "relative" }}>
                <span className="ad-desktop-only"><ThemeToggle inline /></span>
                <button className="ad-icon-btn" onClick={() => setBell((b) => !b)} aria-label="Things needing attention"><AdIcon name="bell" />{total > 0 && <span className="ad-bell-dot">{total > 9 ? "9+" : total}</span>}</button>
                {bell && (<>
                  <div style={{ position: "fixed", inset: 0, zIndex: 55 }} onClick={() => setBell(false)} aria-hidden="true" />
                  <div className="ad-pop"><b>Needs your attention</b>{items.length ? items.map((i, k) => <button key={k} onClick={() => { window.location.href = i.href; }}>{i.text}</button>) : <p style={{ marginTop: 8, fontSize: 13.5, color: "var(--ad-mute)" }}>All clear.</p>}</div>
                </>)}
              </div>
            </div>
            {children}
          </main>
        </div>
      </div>
    </AdminContext.Provider>
  );
}
