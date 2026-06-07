"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, type User } from "firebase/auth";
import { getQuestions, type Question } from "@/lib/questions";
import { getPublishedTests, getDailyQuiz, todayDateString, type TestSeries, type DailyQuiz } from "@/lib/tests";
import {
  Target, TrendingUp, Flame, ClipboardList,
  ArrowRight, Zap, BookOpen,
} from "lucide-react";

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

/* ─── Quick Stat Widget ─── */
function QuickStat({ icon, value, label, color }: {
  icon: React.ReactNode; value: string; label: string; color: string;
}) {
  return (
    <div className="glass-card p-5 flex items-start gap-4">
      <div className="flex items-center justify-center w-11 h-11 rounded-xl flex-shrink-0"
        style={{ background: color }}>
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold" style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}>
          {value}
        </div>
        <div className="text-xs" style={{ color: "var(--gray-500)" }}>{label}</div>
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

  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold mb-1"
          style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}>
          {getGreeting()}, <span className="gradient-text">{getDisplayName(user)}</span>
        </h1>
        <p className="text-sm" style={{ color: "var(--gray-500)" }}>
          Here&apos;s your preparation overview. Keep the momentum going.
        </p>
      </div>

      {/* Quick Stats — all real zeros to start */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickStat
          icon={<Target size={20} color="#fff" />}
          value={totalQuestions.toLocaleString()}
          label="Questions in Bank"
          color="rgba(255, 153, 51, 0.2)"
        />
        <QuickStat
          icon={<TrendingUp size={20} color="#fff" />}
          value="0%"
          label="Overall Accuracy"
          color="rgba(99, 102, 241, 0.2)"
        />
        <QuickStat
          icon={<Flame size={20} color="#fff" />}
          value="0 Days"
          label="Current Streak"
          color="rgba(245, 158, 11, 0.2)"
        />
        <QuickStat
          icon={<ClipboardList size={20} color="#fff" />}
          value={String(tests.length)}
          label="Tests Available"
          color="rgba(16, 185, 129, 0.2)"
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Quiz Card */}
          {todayQuiz && todayQuiz.isPublished ? (
            <div className="glass-card p-6 relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, rgba(255,153,51,0.08), rgba(99,102,241,0.08))" }}>
              <div className="absolute top-0 right-0 w-40 h-40 opacity-10">
                <div className="absolute inset-0 rounded-full"
                  style={{ background: "radial-gradient(circle, var(--saffron-500), transparent)", filter: "blur(40px)" }} />
              </div>
              <div className="relative z-10">
                <span className="badge badge-saffron mb-3 inline-flex">
                  <Zap size={10} /> Today&apos;s Challenge
                </span>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}>
                  {todayQuiz.title}
                </h3>
                <p className="text-sm mb-4" style={{ color: "var(--gray-300)" }}>
                  {todayQuiz.questionIds.length} questions • {todayQuiz.duration} minutes
                </p>
                <Link href="/dashboard/quiz" className="btn-primary inline-flex">
                  Attempt Now <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="glass-card p-6 relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.06), rgba(13,27,62,0.4))" }}>
              <div className="relative z-10">
                <span className="badge badge-saffron mb-3 inline-flex"><Zap size={10} /> Daily Quiz</span>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                  No quiz for today yet
                </h3>
                <p className="text-sm" style={{ color: "var(--gray-500)" }}>
                  Today&apos;s quiz hasn&apos;t been published yet. Check back later or practice PYQs!
                </p>
              </div>
            </div>
          )}

          {/* Quick Links */}
          <div className="glass-card p-6">
            <h3 className="text-base font-semibold mb-4" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              Start Practicing
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/dashboard/pyq", label: "PYQ Engine", desc: "Practice subject-wise PYQs", icon: <BookOpen size={18} />, color: "rgba(255,153,51,0.1)", iconColor: "#ff9933" },
                { href: "/dashboard/tests", label: "Test Series", desc: `${tests.length} tests available`, icon: <ClipboardList size={18} />, color: "rgba(99,102,241,0.1)", iconColor: "#a5b4fc" },
              ].map(link => (
                <Link key={link.href} href={link.href}
                  className="flex items-center gap-4 p-4 rounded-xl transition-all group"
                  style={{ background: "rgba(13,27,62,0.4)", border: "1px solid rgba(99,102,241,0.1)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: link.color, color: link.iconColor }}>
                    {link.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold" style={{ color: "var(--white)" }}>{link.label}</p>
                    <p className="text-xs" style={{ color: "var(--gray-500)" }}>{link.desc}</p>
                  </div>
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--gray-500)" }} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (1/3) */}
        <div className="space-y-6">
          {/* Available Tests */}
          <div className="glass-card p-6">
            <h3 className="text-base font-semibold mb-4" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              Available Tests
            </h3>
            {tests.length === 0 ? (
              <p className="text-xs" style={{ color: "var(--gray-500)" }}>No tests published yet</p>
            ) : (
              <div className="space-y-3">
                {tests.slice(0, 4).map(test => (
                  <Link key={test.id} href={`/dashboard/tests/${test.id}`}
                    className="flex items-center justify-between py-2.5 px-3 rounded-lg transition-all"
                    style={{ background: "rgba(99,102,241,0.05)" }}>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: "var(--white)" }}>{test.title}</p>
                      <p className="text-xs" style={{ color: "var(--gray-500)" }}>
                        {test.questionCount} Qs · {test.duration} min
                      </p>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full flex-shrink-0 ml-2"
                      style={{
                        background: test.type === "full-length" ? "rgba(255,153,51,0.1)" : "rgba(99,102,241,0.1)",
                        color: test.type === "full-length" ? "#ff9933" : "#a5b4fc",
                      }}>
                      {test.type === "full-length" ? "Full" : "Topic"}
                    </span>
                  </Link>
                ))}
                {tests.length > 4 && (
                  <Link href="/dashboard/tests" className="text-xs flex items-center gap-1" style={{ color: "var(--saffron-400)" }}>
                    View all {tests.length} tests <ArrowRight size={12} />
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Getting Started */}
          <div className="glass-card p-6"
            style={{ background: "linear-gradient(180deg, rgba(255,153,51,0.06), rgba(13,27,62,0.4))" }}>
            <h3 className="text-base font-semibold mb-3" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              Getting Started
            </h3>
            <div className="flex flex-col gap-2 text-xs" style={{ color: "var(--gray-300)" }}>
              <p>1️⃣ Go to <Link href="/dashboard/pyq" style={{ color: "var(--saffron-400)" }}>PYQ Engine</Link> → pick a subject → practice</p>
              <p>2️⃣ Take <Link href="/dashboard/tests" style={{ color: "var(--saffron-400)" }}>Test Series</Link> to simulate real exam conditions</p>
              <p>3️⃣ Review your mistakes and reattempt wrong questions</p>
              <p>4️⃣ Track accuracy & weak areas in <Link href="/dashboard/analytics" style={{ color: "var(--saffron-400)" }}>Analytics</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
