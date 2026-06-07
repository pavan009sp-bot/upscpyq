"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { signOut, onAuthStateChanged, type User } from "firebase/auth";
import {
  Brain, LayoutDashboard, BookOpen, ClipboardList,
  CalendarCheck, BarChart3, Image, Settings, ChevronLeft, ChevronRight,
  Bell, Flame, LogOut, Menu, X, Trophy, Zap, User as UserIcon,
  ChevronDown,
} from "lucide-react";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard",        href: "/dashboard" },
  { icon: BookOpen,        label: "PYQ Engine",       href: "/dashboard/pyq" },
  { icon: ClipboardList,   label: "Test Series",      href: "/dashboard/tests" },
  { icon: CalendarCheck,   label: "Daily Quiz",       href: "/dashboard/quiz" },
  { icon: BarChart3,       label: "Analytics",        href: "/dashboard/analytics" },
  { icon: Image,           label: "Revision Posters", href: "/dashboard/posters" },
  { icon: Trophy,          label: "Leaderboard",      href: "/dashboard/leaderboard" },
  { icon: Settings,        label: "Settings",         href: "/dashboard/settings" },
];

function getInitials(user: User | null): string {
  if (!user) return "U";
  if (user.displayName) return user.displayName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  return (user.email?.[0] ?? "U").toUpperCase();
}

function getDisplayName(user: User | null): string {
  if (!user) return "Aspirant";
  return user.displayName ?? user.email?.split("@")[0] ?? "Aspirant";
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const avatarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return unsub;
  }, []);

  // Close avatar dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) {
        setAvatarOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-16 border-b flex-shrink-0"
        style={{ borderColor: "rgba(99, 102, 241, 0.1)" }}>
        <div className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #FF9933, #ff6b00)" }}>
          <Brain size={18} color="#fff" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <span className="text-base font-bold tracking-tight whitespace-nowrap"
            style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}>
            UPSC <span style={{ color: "var(--saffron-500)" }}>DNA</span>
          </span>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-3 flex flex-col gap-1 overflow-y-auto no-scrollbar">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <a key={item.label} href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                background: isActive ? "rgba(255, 153, 51, 0.12)" : "transparent",
                color: isActive ? "var(--saffron-400)" : "var(--gray-300)",
                borderLeft: isActive ? "3px solid var(--saffron-500)" : "3px solid transparent",
              }}
              onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.background = "rgba(99, 102, 241, 0.08)"; e.currentTarget.style.color = "var(--white)"; } }}
              onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--gray-300)"; } }}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </a>
          );
        })}
      </nav>

      {/* User Info + Logout */}
      <div className="px-3 pb-3 flex flex-col gap-2">
        {!collapsed && (
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl"
            style={{ background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.1)" }}>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{ background: "linear-gradient(135deg,rgba(255,153,51,0.4),rgba(99,102,241,0.4))", color: "#fff" }}>
              {getInitials(user)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate" style={{ color: "var(--white)" }}>{getDisplayName(user)}</p>
              <p className="text-[10px] truncate" style={{ color: "var(--gray-500)" }}>{user?.email ?? ""}</p>
            </div>
          </div>
        )}

        {/* Upgrade CTA */}
        {!collapsed && (
          <a href="/upgrade"
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold w-full"
            style={{ background: "linear-gradient(135deg,rgba(255,153,51,0.15),rgba(99,102,241,0.1))", border: "1px solid rgba(255,153,51,0.25)", color: "var(--saffron-400)" }}>
            <Zap size={13} /> Upgrade to Pro
          </a>
        )}

        {/* Logout button */}
        <button onClick={handleLogout}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium w-full transition-all"
          style={{ color: "#fca5a5" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(239,68,68,0.08)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          title={collapsed ? "Sign Out" : undefined}
        >
          <LogOut size={16} className="flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>

      {/* Collapse Toggle (desktop only) */}
      <div className="hidden lg:flex items-center justify-center py-3 border-t"
        style={{ borderColor: "rgba(99, 102, 241, 0.1)" }}>
        <button onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-8 h-8 rounded-lg transition-colors"
          style={{ color: "var(--gray-500)" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(99, 102, 241, 0.1)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--navy-900)" }}>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col flex-shrink-0 transition-all duration-300"
        style={{ width: collapsed ? 72 : 240, background: "var(--navy-950)", borderRight: "1px solid rgba(99, 102, 241, 0.1)" }}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute top-0 left-0 w-64 h-full flex flex-col"
            style={{ background: "var(--navy-950)", borderRight: "1px solid rgba(99, 102, 241, 0.1)" }}>
            <div className="flex items-center justify-between px-4 h-16 border-b flex-shrink-0"
              style={{ borderColor: "rgba(99, 102, 241, 0.1)" }}>
              <span className="text-base font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                UPSC <span style={{ color: "var(--saffron-500)" }}>DNA</span>
              </span>
              <button onClick={() => setMobileOpen(false)} style={{ color: "var(--gray-400)" }}><X size={20} /></button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="flex items-center justify-between h-16 px-4 md:px-6 border-b flex-shrink-0"
          style={{ background: "rgba(10, 15, 30, 0.6)", backdropFilter: "blur(12px)", borderColor: "rgba(99, 102, 241, 0.1)" }}>
          <div className="flex items-center gap-3">
            <button className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg"
              style={{ color: "var(--gray-300)" }} onClick={() => setMobileOpen(true)}>
              <Menu size={20} />
            </button>
            <div className="hidden sm:block">
              <h2 className="text-sm font-semibold" style={{ color: "var(--white)", fontFamily: "Outfit, sans-serif" }}>
                Welcome back, {getDisplayName(user)}
              </h2>
              <p className="text-xs" style={{ color: "var(--gray-500)" }}>Keep pushing through the uncertainty</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Streak */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
              style={{ background: "rgba(255, 153, 51, 0.1)", border: "1px solid rgba(255, 153, 51, 0.2)" }}>
              <Flame size={14} style={{ color: "var(--saffron-500)" }} />
              <span className="text-xs font-bold" style={{ color: "var(--saffron-400)" }}>0</span>
              <span className="text-xs hidden sm:inline" style={{ color: "var(--saffron-400)" }}>day streak</span>
            </div>

            {/* Notifications */}
            <button className="relative flex items-center justify-center w-9 h-9 rounded-lg transition-colors"
              style={{ color: "var(--gray-300)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(99, 102, 241, 0.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}>
              <Bell size={18} />
            </button>

            {/* Avatar + Dropdown */}
            <div ref={avatarRef} className="relative">
              <button
                onClick={() => setAvatarOpen(!avatarOpen)}
                className="flex items-center gap-2 px-2 py-1.5 rounded-xl transition-all"
                style={{ background: avatarOpen ? "rgba(99,102,241,0.12)" : "transparent", border: "1px solid rgba(99,102,241,0.15)" }}
              >
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: "linear-gradient(135deg,rgba(255,153,51,0.4),rgba(99,102,241,0.4))", color: "#fff" }}>
                  {getInitials(user)}
                </div>
                <span className="text-xs font-medium hidden sm:block max-w-[100px] truncate" style={{ color: "var(--gray-200)" }}>
                  {getDisplayName(user)}
                </span>
                <ChevronDown size={12} style={{ color: "var(--gray-500)" }} />
              </button>

              {avatarOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 rounded-xl overflow-hidden shadow-2xl z-50"
                  style={{ background: "#0d1b3e", border: "1px solid rgba(99,102,241,0.2)" }}>
                  <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(99,102,241,0.1)" }}>
                    <p className="text-xs font-semibold" style={{ color: "var(--white)" }}>{getDisplayName(user)}</p>
                    <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>{user?.email}</p>
                  </div>
                  <div className="p-2">
                    <a href="/dashboard/settings"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors w-full text-left"
                      style={{ color: "var(--gray-300)" }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(99,102,241,0.08)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}>
                      <UserIcon size={14} /> Profile & Settings
                    </a>
                    <button onClick={handleLogout}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors w-full text-left"
                      style={{ color: "#fca5a5" }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(239,68,68,0.08)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}>
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
