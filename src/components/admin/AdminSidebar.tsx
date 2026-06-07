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
  { href: "/admin",                label: "Dashboard",      icon: LayoutDashboard, exact: true },
  { href: "/admin/questions",      label: "All Questions",  icon: List,            exact: false },
  { href: "/admin/questions/new",  label: "Add Question",   icon: PlusCircle,      exact: false },
  { href: "/admin/import",         label: "Bulk CSV Import",icon: Upload,          exact: false },
  { href: "/admin/tests",          label: "Test Series",    icon: ClipboardList,   exact: false },
  { href: "/admin/daily-quiz",     label: "Daily Quiz",     icon: CalendarCheck,   exact: false },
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
      style={{ background: "var(--navy-950)", borderRight: "1px solid rgba(99,102,241,0.1)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 h-16 border-b flex-shrink-0" style={{ borderColor: "rgba(99,102,241,0.1)" }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg,#FF9933,#ff6b00)" }}>
          <Brain size={17} color="#fff" strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            UPSC <span style={{ color: "var(--saffron-500)" }}>DNA</span>
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <ShieldCheck size={9} style={{ color: "#a5b4fc" }} />
            <span className="text-[10px] font-semibold" style={{ color: "#a5b4fc" }}>Admin Panel</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 flex flex-col gap-1 overflow-y-auto">
        {NAV.map((item) => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href) && (item.href !== "/admin/questions" || !pathname.includes("/new"));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group"
              style={{
                background: active ? "rgba(255,153,51,0.12)" : "transparent",
                color: active ? "var(--saffron-400)" : "var(--gray-300)",
                borderLeft: `3px solid ${active ? "var(--saffron-500)" : "transparent"}`,
              }}
            >
              <Icon size={17} className="flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {active && <ChevronRight size={14} />}
            </Link>
          );
        })}
      </nav>

      {/* View User Site */}
      <div className="px-3 pb-3">
        <Link
          href="/dashboard"
          target="_blank"
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold mb-2"
          style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)" }}
        >
          <Brain size={13} />
          View User Dashboard ↗
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold w-full text-left"
          style={{ background: "rgba(239,68,68,0.06)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.15)" }}
        >
          <LogOut size={13} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
