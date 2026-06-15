"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, type User } from "firebase/auth";
import { getQuestions } from "@/lib/questions";
import { getPublishedTests, getDailyQuiz, todayDateString, type TestSeries, type DailyQuiz } from "@/lib/tests";
import {
  Target, TrendingUp, Flame, ClipboardList,
  ArrowRight, Zap, BookOpen, BarChart3,
} from "lucide-react";

const navy   = "#0a1628";
const orange = "#e8720c";
const gray50 = "#f8fafc";
const gray100= "#f1f5f9";
const gray200= "#e2e8f0";
const gray500= "#64748b";
const gray700= "#334155";
const white  = "#ffffff";
const sans   = "'Inter', -apple-system, sans-serif";
const head   = "'Outfit', 'Inter', sans-serif";

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function getDisplayName(user: User | null): string {
  if (!user) return "Aspirant";
  return user.displayName ?? user.email?.split("@")[0] ?? "Aspirant";
}

function QuickStat({ icon, value, label, iconBg }: {
  icon: React.ReactNode; value: string; label: string; iconBg: string;
}) {
  return (
    <div style={{
      background: white, border: `1px solid ${gray200}`,
      borderRadius: 12, padding: "18px 20px",
      display: "flex", alignItems: "center", gap: 14,
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      transition: "box-shadow 0.2s",
    }}
    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.09)"; }}
    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)"; }}>
      <div style={{
        width: 42, height: 42, borderRadius: 10, flexShrink: 0,
        background: iconBg, display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontFamily: head, fontWeight: 800, fontSize: "1.4rem", color: navy }}>{value}</div>
        <div style={{ fontFamily: sans, fontSize: "0.72rem", color: gray500, marginTop: 1 }}>{label}</div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [tests, setTests] = useState<TestSeries[]>([]);
  const [todayQuiz, setTodayQuiz] = useState<DailyQuiz | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u));
    return unsub;
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const [{ questions: allQ }, pubTests, quiz] = await Promise.all([
          getQuestions({}, 500),
          getPublishedTests(),
          getDailyQuiz(todayDateString()),
        ]);
        setTotalQuestions(allQ.length);
        setTests(pubTests);
        setTodayQuiz(quiz);
      } catch (e) {
        console.error(e);
      } finally { setLoading(false); }
    })();
  }, []);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>

      {/* Greeting */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: head, fontWeight: 800, fontSize: "1.6rem", color: navy, margin: 0, letterSpacing: "-0.02em" }}>
          {getGreeting()},{" "}
          <span style={{ color: orange }}>{getDisplayName(user)}</span> 👋
        </h1>
        <p style={{ fontFamily: sans, fontSize: "0.83rem", color: gray500, marginTop: 4 }}>
          Here&apos;s your preparation overview. Keep the momentum going.
        </p>
      </div>

      {/* Quick Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        <QuickStat
          icon={<Target size={20} color={orange} />}
          value={totalQuestions.toLocaleString()}
          label="Questions in Bank"
          iconBg="#fff7ed"
        />
        <QuickStat
          icon={<TrendingUp size={20} color="#2563eb" />}
          value="0%"
          label="Overall Accuracy"
          iconBg="#eff6ff"
        />
        <QuickStat
          icon={<Flame size={20} color="#d97706" />}
          value="0 Days"
          label="Current Streak"
          iconBg="#fffbeb"
        />
        <QuickStat
          icon={<ClipboardList size={20} color="#16a34a" />}
          value={String(tests.length)}
          label="Tests Available"
          iconBg="#f0fdf4"
        />
      </div>

      {/* Main Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }}>

        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Today's Quiz */}
          {todayQuiz && todayQuiz.isPublished ? (
            <div style={{
              background: `linear-gradient(135deg, ${navy}, #163058)`,
              borderRadius: 14, padding: "24px 24px",
              position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: -20, right: -20,
                width: 120, height: 120, borderRadius: "50%",
                background: `radial-gradient(circle, rgba(232,114,12,0.3), transparent)`,
                filter: "blur(30px)",
              }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <span style={{
                  fontFamily: sans, fontSize: "0.65rem", fontWeight: 700,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: orange, background: "rgba(232,114,12,0.15)",
                  border: "1px solid rgba(232,114,12,0.3)",
                  padding: "3px 10px", borderRadius: 100, marginBottom: 12, display: "inline-block",
                }}>
                  <Zap size={9} style={{ display: "inline", marginRight: 4 }} />Today&apos;s Challenge
                </span>
                <h3 style={{ fontFamily: head, fontWeight: 700, fontSize: "1.1rem", color: white, margin: "0 0 6px" }}>
                  {todayQuiz.title}
                </h3>
                <p style={{ fontFamily: sans, fontSize: "0.82rem", color: "rgba(255,255,255,0.6)", marginBottom: 16 }}>
                  {todayQuiz.questionIds.length} questions · {todayQuiz.duration} minutes
                </p>
                <Link href="/dashboard/quiz" style={{
                  display: "inline-flex", alignItems: "center", gap: 7,
                  padding: "9px 20px", background: orange,
                  color: white, fontFamily: sans, fontWeight: 700, fontSize: "0.82rem",
                  borderRadius: 8, textDecoration: "none",
                  boxShadow: "0 4px 14px rgba(232,114,12,0.4)",
                }}>
                  Attempt Now <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <div style={{
              background: white, border: `1px solid ${gray200}`,
              borderRadius: 14, padding: "22px 24px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            }}>
              <span style={{
                fontFamily: sans, fontSize: "0.65rem", fontWeight: 700,
                letterSpacing: "0.1em", textTransform: "uppercase",
                color: orange, background: "#fff7ed",
                border: "1px solid #fed7aa",
                padding: "3px 10px", borderRadius: 100, marginBottom: 12, display: "inline-block",
              }}>
                Daily Quiz
              </span>
              <h3 style={{ fontFamily: head, fontWeight: 700, fontSize: "1rem", color: navy, margin: "0 0 6px" }}>
                No quiz for today yet
              </h3>
              <p style={{ fontFamily: sans, fontSize: "0.82rem", color: gray500 }}>
                Today&apos;s quiz hasn&apos;t been published yet. Check back later or practice PYQs!
              </p>
            </div>
          )}

          {/* Quick Links */}
          <div style={{
            background: white, border: `1px solid ${gray200}`,
            borderRadius: 14, padding: "20px 22px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}>
            <h3 style={{ fontFamily: head, fontWeight: 700, fontSize: "0.95rem", color: navy, margin: "0 0 14px" }}>
              Start Practicing
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { href: "/dashboard/pyq", label: "PYQ Engine", desc: "Practice subject-wise PYQs", icon: <BookOpen size={18} />, iconBg: "#fff7ed", iconColor: orange },
                { href: "/dashboard/tests", label: "Test Series", desc: `${tests.length} tests available`, icon: <ClipboardList size={18} />, iconBg: "#eff6ff", iconColor: "#2563eb" },
                { href: "/dashboard/quiz", label: "Daily Quiz", desc: "Today's hand-picked questions", icon: <Zap size={18} />, iconBg: "#fffbeb", iconColor: "#d97706" },
                { href: "/dashboard/analytics", label: "Analytics", desc: "Track your performance", icon: <BarChart3 size={18} />, iconBg: "#f0fdf4", iconColor: "#16a34a" },
              ].map(link => (
                <Link key={link.href} href={link.href}
                  style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                    background: gray50, border: `1px solid ${gray100}`,
                    borderRadius: 10, textDecoration: "none",
                    transition: "all 0.18s",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#fed7aa"; (e.currentTarget as HTMLElement).style.background = "#fffdf9"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = gray100; (e.currentTarget as HTMLElement).style.background = gray50; }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 9, flexShrink: 0,
                    background: link.iconBg,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: link.iconColor,
                  }}>
                    {link.icon}
                  </div>
                  <div>
                    <p style={{ fontFamily: sans, fontSize: "0.82rem", fontWeight: 600, color: navy, margin: 0 }}>{link.label}</p>
                    <p style={{ fontFamily: sans, fontSize: "0.7rem", color: gray500, margin: 0 }}>{link.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Available Tests */}
          <div style={{
            background: white, border: `1px solid ${gray200}`,
            borderRadius: 14, padding: "20px 20px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}>
            <h3 style={{ fontFamily: head, fontWeight: 700, fontSize: "0.95rem", color: navy, margin: "0 0 14px" }}>
              Available Tests
            </h3>
            {tests.length === 0 ? (
              <p style={{ fontFamily: sans, fontSize: "0.78rem", color: gray500 }}>No tests published yet</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {tests.slice(0, 5).map(test => (
                  <Link key={test.id} href={`/dashboard/tests/${test.id}`}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "10px 12px", borderRadius: 9,
                      background: gray50, border: `1px solid ${gray100}`,
                      textDecoration: "none", transition: "all 0.15s",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#fed7aa"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = gray100; }}>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontFamily: sans, fontSize: "0.8rem", fontWeight: 600, color: navy, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", margin: 0 }}>
                        {test.title}
                      </p>
                      <p style={{ fontFamily: sans, fontSize: "0.68rem", color: gray500, margin: 0 }}>
                        {test.questionCount} Qs · {test.duration} min
                      </p>
                    </div>
                    <span style={{
                      fontFamily: sans, fontSize: "0.62rem", fontWeight: 700,
                      padding: "3px 8px", borderRadius: 6, flexShrink: 0, marginLeft: 8,
                      background: test.type === "full-length" ? "#fff7ed" : "#eff6ff",
                      color: test.type === "full-length" ? orange : "#2563eb",
                    }}>
                      {test.type === "full-length" ? "Full" : "Topic"}
                    </span>
                  </Link>
                ))}
                {tests.length > 5 && (
                  <Link href="/dashboard/tests"
                    style={{ fontFamily: sans, fontSize: "0.75rem", fontWeight: 600, color: orange, textDecoration: "none", display: "flex", alignItems: "center", gap: 4, padding: "4px 12px" }}>
                    View all {tests.length} tests <ArrowRight size={12} />
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Getting Started */}
          <div style={{
            background: `linear-gradient(135deg, ${navy} 0%, #163058 100%)`,
            borderRadius: 14, padding: "20px 20px",
          }}>
            <h3 style={{ fontFamily: head, fontWeight: 700, fontSize: "0.95rem", color: white, margin: "0 0 14px" }}>
              Getting Started
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { step: "1", text: "PYQ Engine → pick a subject → practice", href: "/dashboard/pyq" },
                { step: "2", text: "Test Series to simulate real exam conditions", href: "/dashboard/tests" },
                { step: "3", text: "Review mistakes and reattempt wrong questions", href: "#" },
                { step: "4", text: "Track accuracy & weak areas in Analytics", href: "/dashboard/analytics" },
              ].map(item => (
                <div key={item.step} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <span style={{
                    fontFamily: sans, fontSize: "0.62rem", fontWeight: 700,
                    width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
                    background: "rgba(232,114,12,0.2)", color: orange,
                    display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1,
                  }}>{item.step}</span>
                  <p style={{ fontFamily: sans, fontSize: "0.76rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.5, margin: 0 }}>
                    Go to <Link href={item.href} style={{ color: orange, fontWeight: 600, textDecoration: "none" }}>
                      {item.text.split(" ")[0] === "Go" ? item.text : item.text.split("→")[0] || item.text}
                    </Link>
                    {item.href !== "#" ? ` → ` : ""}
                    {item.text.includes("→") ? item.text.split("→").slice(1).join("→") : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
