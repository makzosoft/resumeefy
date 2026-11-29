"use client";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import Overview from "@/components/admin/Overview";
import Messages from "@/components/admin/Messages";
import Users from "@/components/admin/Users";
import Legacy from "@/components/admin/Legacy";

const TABS: Record<string, { title: string; sub?: string }> = {
  overview: { title: "Overview" },
  messages: { title: "Messages", sub: "Questions and requests from the Contact page" },
  users: { title: "Users", sub: "Everyone with an account" },
  partners: { title: "Partners", sub: "Affiliate performance and payouts" },
  blog: { title: "Blog", sub: "How each article is performing" },
  growth: { title: "Growth", sub: "Referrals, rewards and activity" },
};

export default function AdminPage() {
  const [tab, setTab] = useState("overview");
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tab");
    if (t && TABS[t]) setTab(t);
  }, []);
  const meta = TABS[tab];
  return (
    <AdminShell active={tab} title={meta.title} subtitle={meta.sub}>
      {tab === "overview" && <Overview />}
      {tab === "messages" && <Messages />}
      {tab === "users" && <Users />}
      {tab === "partners" && <Legacy part="partners" />}
      {tab === "blog" && <Legacy part="blog" />}
      {tab === "growth" && <Legacy part="growth" />}
    </AdminShell>
  );
}
