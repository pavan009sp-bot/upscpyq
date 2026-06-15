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

/* ── palette ── */
const navy   = "#0a1628";
const orange = "#e8720c";
const gray50 = "#f8fafc";
const gray100= "#f1f5f9";
const gray200= "#e2e8f0";
const gray400= "#94a3b8";
const gray500= "#64748b";
const gray700= "#334155";
const white  = "#ffffff";
const sans   = "'Inter', -apple-system, sans-serif";
const head   = "'Outfit', 'Inter', sans-serif";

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
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "0 16px", height: 62,
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        flexShrink: 0,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8, flexShrink: 0,
          background: `linear-gradient(135deg, #f97316, ${orange})`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Brain size={16} color="#fff" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <div style={{ lineHeight: 1.1 }}>
            <span style={{ fontFamily: head, fontWeight: 700, fontSize: "0.95rem", color: white }}>
              UPSC <span style={{ color: orange }}>DNA</span>
            </span>
            <div style={{ fontFamily: sans, fontSize: "0.55rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Train for Uncertainty
            </div>
          </div>
        )}
      </div>

      {/* Section label */}
      {!collapsed && (
        <div style={{ padding: "16px 16px 6px", fontFamily: sans, fontSize: "0.6rem", fontWeight: 700, color: "rgba(255,255,255,0.28)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          Navigation
        </div>
      )}

      {/* Nav Items */}
      <nav style={{ flex: 1, padding: "6px 10px", display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <a key={item.label} href={item.href}
              title={collapsed ? item.label : undefined}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "9px 12px", borderRadius: 8,
                fontFamily: sans, fontSize: "0.82rem", fontWeight: 500,
                background: isActive ? "rgba(232,114,12,0.14)" : "transparent",
                color: isActive ? orange : "rgba(255,255,255,0.6)",
                borderLeft: `3px solid ${isActive ? orange : "transparent"}`,
                textDecoration: "none",
                transition: "all 0.18s ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = white; } }}
              onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.6)"; } }}
            >
              <Icon size={17} style={{ flexShrink: 0 }} />
              {!collapsed && <span>{item.label}</span>}
            </a>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div style={{ padding: "10px", borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", flexDirection: "column", gap: 6 }}>
        {/* User card */}
        {!collapsed && (
          <div style={{
            display: "flex", alignItems: "center", gap: 9,
            padding: "8px 10px", borderRadius: 8,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
              background: `linear-gradient(135deg, rgba(232,114,12,0.5), rgba(249,115,22,0.4))`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: sans, fontSize: "0.7rem", fontWeight: 700, color: white,
            }}>
              {getInitials(user)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontFamily: sans, fontSize: "0.78rem", fontWeight: 600, color: white, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {getDisplayName(user)}
              </p>
              <p style={{ fontFamily: sans, fontSize: "0.65rem", color: "rgba(255,255,255,0.35)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {user?.email ?? ""}
              </p>
            </div>
          </div>
        )}

        {/* Upgrade CTA */}
        {!collapsed && (
          <a href="/upgrade" style={{
            display: "flex", alignItems: "center", gap: 7,
            padding: "8px 10px", borderRadius: 8,
            fontFamily: sans, fontSize: "0.75rem", fontWeight: 600,
            background: "rgba(232,114,12,0.12)",
            border: "1px solid rgba(232,114,12,0.25)",
            color: orange, textDecoration: "none",
            transition: "all 0.18s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(232,114,12,0.2)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(232,114,12,0.12)"; }}>
            <Zap size={13} /> Upgrade to Pro
          </a>
        )}

        {/* Logout */}
        <button onClick={handleLogout}
          title={collapsed ? "Sign Out" : undefined}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "8px 10px", borderRadius: 8, width: "100%", textAlign: "left",
            fontFamily: sans, fontSize: "0.78rem", fontWeight: 500,
            background: "transparent", border: "none", cursor: "pointer",
            color: "#fca5a5", transition: "background 0.18s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.08)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
          <LogOut size={15} style={{ flexShrink: 0 }} />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.07)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: "10px",
      }}>
        <button onClick={() => setCollapsed(!collapsed)} style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: 30, height: 30, borderRadius: 7,
          background: "transparent", border: "none", cursor: "pointer",
          color: "rgba(255,255,255,0.3)", transition: "all 0.18s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = white; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}>
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </div>
    </>
  );

  return (
    <div style={{ display: "flex", height: "100svh", overflow: "hidden", background: gray50 }}>

      {/* Desktop Sidebar */}
      <aside style={{
        width: collapsed ? 68 : 236,
        background: navy,
        display: "flex", flexDirection: "column",
        flexShrink: 0,
        transition: "width 0.25s ease",
        borderRight: "1px solid rgba(255,255,255,0.06)",
      }}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 50 }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
            onClick={() => setMobileOpen(false)} />
          <aside style={{
            position: "absolute", top: 0, left: 0, width: 240, height: "100%",
            background: navy, display: "flex", flexDirection: "column",
            borderRight: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", height: 62, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <span style={{ fontFamily: head, fontWeight: 700, fontSize: "0.95rem", color: white }}>
                UPSC <span style={{ color: orange }}>DNA</span>
              </span>
              <button onClick={() => setMobileOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.5)" }}>
                <X size={18} />
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

        {/* Top Bar */}
        <header style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 62, padding: "0 20px 0 24px",
          background: white, flexShrink: 0,
          borderBottom: `1px solid ${gray200}`,
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setMobileOpen(true)} style={{
              display: "none", background: "none", border: "none", cursor: "pointer",
              color: gray700, padding: 4,
            }}>
              <Menu size={20} />
            </button>
            <div>
              <h2 style={{ fontFamily: head, fontWeight: 700, fontSize: "0.9rem", color: navy, margin: 0 }}>
                Welcome back, {getDisplayName(user)}
              </h2>
              <p style={{ fontFamily: sans, fontSize: "0.72rem", color: gray500, margin: 0 }}>
                Keep pushing through the uncertainty
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Streak badge */}
            <div style={{
              display: "flex", alignItems: "center", gap: 5,
              padding: "5px 12px", borderRadius: 20,
              background: "#fff7ed", border: "1px solid #fed7aa",
            }}>
              <Flame size={13} style={{ color: orange }} />
              <span style={{ fontFamily: sans, fontSize: "0.75rem", fontWeight: 700, color: orange }}>0</span>
              <span style={{ fontFamily: sans, fontSize: "0.72rem", color: "#c2410c" }}>day streak</span>
            </div>

            {/* Notifications */}
            <button style={{
              width: 36, height: 36, borderRadius: 9,
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "transparent", border: `1px solid ${gray200}`, cursor: "pointer",
              color: gray500, transition: "all 0.18s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = gray100; e.currentTarget.style.color = navy; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = gray500; }}>
              <Bell size={16} />
            </button>

            {/* Avatar dropdown */}
            <div ref={avatarRef} style={{ position: "relative" }}>
              <button onClick={() => setAvatarOpen(!avatarOpen)} style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "5px 10px 5px 6px", borderRadius: 9,
                background: avatarOpen ? gray100 : "transparent",
                border: `1px solid ${avatarOpen ? gray200 : gray200}`,
                cursor: "pointer", transition: "all 0.18s",
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${orange}, #f97316)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: sans, fontSize: "0.72rem", fontWeight: 700, color: white,
                }}>
                  {getInitials(user)}
                </div>
                <span style={{ fontFamily: sans, fontSize: "0.78rem", fontWeight: 600, color: gray700, maxWidth: 100, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {getDisplayName(user)}
                </span>
                <ChevronDown size={12} style={{ color: gray400 }} />
              </button>

              {avatarOpen && (
                <div style={{
                  position: "absolute", right: 0, top: "calc(100% + 8px)",
                  width: 210, borderRadius: 12, overflow: "hidden",
                  background: white, border: `1px solid ${gray200}`,
                  boxShadow: "0 8px 30px rgba(0,0,0,0.12)", zIndex: 50,
                }}>
                  <div style={{ padding: "12px 16px", borderBottom: `1px solid ${gray100}` }}>
                    <p style={{ fontFamily: sans, fontSize: "0.8rem", fontWeight: 600, color: navy }}>{getDisplayName(user)}</p>
                    <p style={{ fontFamily: sans, fontSize: "0.68rem", color: gray500 }}>{user?.email}</p>
                  </div>
                  <div style={{ padding: 6 }}>
                    <a href="/dashboard/settings" style={{
                      display: "flex", alignItems: "center", gap: 9,
                      padding: "8px 10px", borderRadius: 7,
                      fontFamily: sans, fontSize: "0.82rem", color: gray700,
                      textDecoration: "none", transition: "background 0.15s",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = gray50; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                      <UserIcon size={14} /> Profile &amp; Settings
                    </a>
                    <button onClick={handleLogout} style={{
                      display: "flex", alignItems: "center", gap: 9,
                      padding: "8px 10px", borderRadius: 7, width: "100%", textAlign: "left",
                      fontFamily: sans, fontSize: "0.82rem", color: "#dc2626",
                      background: "transparent", border: "none", cursor: "pointer",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#fef2f2"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, overflowY: "auto", padding: "24px 28px", background: gray50 }}>
          {children}
        </main>
      </div>
    </div>
  );
}
