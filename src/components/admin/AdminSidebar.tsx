"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {
  Brain, LayoutDashboard, PlusCircle, List,
  Upload, LogOut, ShieldCheck, ChevronRight,
  CalendarCheck, ClipboardList,
} from "lucide-react";

const NAV = [
  { href: "/admin",                label: "Dashboard",       icon: LayoutDashboard, exact: true },
  { href: "/admin/questions",      label: "All Questions",   icon: List,            exact: false },
  { href: "/admin/questions/new",  label: "Add Question",    icon: PlusCircle,      exact: false },
  { href: "/admin/import",         label: "Bulk CSV Import", icon: Upload,          exact: false },
  { href: "/admin/tests",          label: "Test Series",     icon: ClipboardList,   exact: false },
  { href: "/admin/daily-quiz",     label: "Daily Quiz",      icon: CalendarCheck,   exact: false },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/admin/login");
  };

  return (
    <aside
      className="w-60 flex-shrink-0 flex flex-col h-screen sticky top-0"
      style={{
        background: "var(--sidebar-bg)",
        borderRight: "1px solid var(--sidebar-border)",
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-5 h-16 flex-shrink-0"
        style={{ borderBottom: "1px solid var(--sidebar-border)" }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: "linear-gradient(135deg, var(--saffron-400), var(--saffron-600))" }}
        >
          <Brain size={16} color="#fff" strokeWidth={2.5} />
        </div>
        <div>
          <p
            className="text-sm font-bold leading-tight"
            style={{ fontFamily: "Outfit", color: "#ffffff" }}
          >
            UPSC <span style={{ color: "var(--saffron-400)" }}>DNA</span>
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <ShieldCheck size={9} style={{ color: "rgba(255,255,255,0.45)" }} />
            <span
              className="text-[10px] font-medium"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              Admin Panel
            </span>
          </div>
        </div>
      </div>

      {/* Section label */}
      <div className="px-5 pt-5 pb-2">
        <span
          className="text-[10px] font-semibold uppercase tracking-widest"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          Navigation
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 flex flex-col gap-0.5 overflow-y-auto pb-2">
        {NAV.map((item) => {
          const active =
            item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href) &&
                (item.href !== "/admin/questions" || !pathname.includes("/new"));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group"
              style={{
                background: active ? "var(--sidebar-active-bg)" : "transparent",
                color: active ? "var(--sidebar-active-text)" : "var(--sidebar-text)",
                borderLeft: `3px solid ${active ? "var(--sidebar-active-border)" : "transparent"}`,
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.background = "var(--sidebar-hover-bg)";
                  (e.currentTarget as HTMLElement).style.color = "#ffffff";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "var(--sidebar-text)";
                }
              }}
            >
              <Icon size={16} className="flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {active && <ChevronRight size={13} style={{ opacity: 0.7 }} />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 pb-4 flex flex-col gap-2" style={{ borderTop: "1px solid var(--sidebar-border)", paddingTop: "12px" }}>
        <Link
          href="/dashboard"
          target="_blank"
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold"
          style={{
            background: "rgba(37,99,235,0.15)",
            color: "#93c5fd",
            border: "1px solid rgba(37,99,235,0.25)",
          }}
        >
          <Brain size={12} />
          View User Dashboard ↗
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold w-full text-left"
          style={{
            background: "rgba(220,38,38,0.1)",
            color: "#fca5a5",
            border: "1px solid rgba(220,38,38,0.2)",
          }}
        >
          <LogOut size={12} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
