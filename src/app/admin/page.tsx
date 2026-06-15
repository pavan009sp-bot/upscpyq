"use client";
export const dynamic = "force-dynamic";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { getQuestionStats, EXAMS, type QuestionStats } from "@/lib/questions";
import {
  Database, PlusCircle, Upload, BookOpen,
  TrendingUp, Zap, BarChart3, Loader2,
  ArrowRight, Clock, List,
} from "lucide-react";

// ─── Stat card ────────────────────────────────────────────────────────────────
function StatCard({ icon, value, label, color, sub }: {
  icon: React.ReactNode; value: string | number; label: string; color: string; sub?: string;
}) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}18`, color }}>
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold mb-0.5" style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}>{value}</p>
      <p className="text-xs font-medium" style={{ color: "var(--gray-600)" }}>{label}</p>
      {sub && <p className="text-[11px] mt-1" style={{ color: "var(--gray-400)" }}>{sub}</p>}
    </div>
  );
}

// ─── Exam bar ─────────────────────────────────────────────────────────────────
function ExamBar({ exam, count, total }: { exam: string; count: number; total: number }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs font-medium" style={{ color: "var(--gray-700)" }}>{exam}</span>
        <span className="text-xs font-semibold" style={{ color: "var(--navy-900)" }}>{count}</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--gray-100)" }}>
        <div
          className="h-full rounded-full"
          style={{ width: `${pct}%`, background: "linear-gradient(90deg, var(--saffron-300), var(--saffron-500))" }}
        />
      </div>
    </div>
  );
}

// ─── Difficulty pill ──────────────────────────────────────────────────────────
const DIFF_COLORS: Record<string, string> = {
  Easy: "#6ee7b7", Medium: "#fcd34d", Hard: "#fb923c", "Very Hard": "#fca5a5",
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<QuestionStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getQuestionStats()
      .then(setStats)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen" style={{ background: "var(--page-bg)" }}>
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}>
              Question Bank Dashboard
            </h1>
            <p className="text-sm" style={{ color: "var(--gray-500)" }}>
              Manage your 15,000+ UPSC question database
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/admin/import" className="btn-secondary text-xs px-4 py-2.5">
              <Upload size={14} />
              Bulk Import
            </Link>
            <Link href="/admin/questions/new" className="btn-primary text-xs px-4 py-2.5">
              <PlusCircle size={14} />
              Add Question
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="flex items-center gap-2" style={{ color: "var(--gray-400)" }}>
              <Loader2 size={20} className="animate-spin" />
              <span>Loading stats from Firestore...</span>
            </div>
          </div>
        ) : error ? (
          <div className="glass-card p-6 text-center" style={{ border: "1px solid var(--saffron-200)" }}>
            <Database size={32} className="mx-auto mb-3" style={{ color: "var(--saffron-400)" }} />
            {error.includes("permission") || error.includes("Missing") || error.includes("insufficient") ? (
              <>
                <p className="text-base font-semibold mb-2" style={{ color: "var(--navy-900)" }}>
                  Firestore Rules Not Set Up Yet
                </p>
                <p className="text-sm mb-4" style={{ color: "var(--gray-500)" }}>
                  Firebase is connected ✅ but Firestore security rules are blocking reads.
                  Set your rules in the Firebase Console:
                </p>
                <div
                  className="text-left text-xs p-4 rounded-xl mb-4 font-mono"
                  style={{ background: "var(--navy-950)", color: "#6ee7b7", border: "1px solid var(--gray-700)" }}
                >
                  <p style={{ color: "#a5b4fc" }}>{"// Paste this in Firebase Console → Firestore → Rules"}</p>
                  <p>{"rules_version = '2';"}</p>
                  <p>{"service cloud.firestore {"}</p>
                  <p>&nbsp;&nbsp;{"match /databases/{database}/documents {"}</p>
                  <p>&nbsp;&nbsp;&nbsp;&nbsp;{"match /questions/{q} {"}</p>
                  <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"allow read: if true;"}</p>
                  <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"allow write: if request.auth != null;"}</p>
                  <p>&nbsp;&nbsp;&nbsp;&nbsp;{"}"}</p>
                  <p>&nbsp;&nbsp;&nbsp;&nbsp;{"match /{document=**} {"}</p>
                  <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"allow read, write: if request.auth != null;"}</p>
                  <p>&nbsp;&nbsp;&nbsp;&nbsp;{"}"}</p>
                  <p>&nbsp;&nbsp;{"}"}</p>
                  <p>{"}"}</p>
                </div>
                <a
                  href={`https://console.firebase.google.com/project/${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}/firestore/databases/-default-/rules`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex text-xs px-5 py-2.5"
                >
                  Open Firebase Rules Console ↗
                </a>
              </>
            ) : (
              <>
                <p className="text-base font-semibold mb-2" style={{ color: "var(--navy-900)" }}>
                  Firebase not configured yet
                </p>
                <p className="text-sm mb-4" style={{ color: "var(--gray-500)" }}>
                  Copy <code className="text-xs px-1.5 py-0.5 rounded" style={{ background: "var(--info-bg)", color: "var(--navy-600)" }}>.env.local.example</code> to <code className="text-xs px-1.5 py-0.5 rounded" style={{ background: "var(--info-bg)", color: "var(--navy-600)" }}>.env.local</code> and add your Firebase credentials.
                </p>
              </>
            )}
          </div>
        ) : (
          <>
            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard
                icon={<Database size={18} />}
                value={(stats?.total ?? 0).toLocaleString()}
                label="Total Questions"
                color="var(--saffron-400)"
                sub="Active in database"
              />
              <StatCard
                icon={<Clock size={18} />}
                value={stats?.today ?? 0}
                label="Added Today"
                color="#6ee7b7"
                sub="Since midnight"
              />
              <StatCard
                icon={<BookOpen size={18} />}
                value={Object.keys(stats?.byExam ?? {}).length}
                label="Exams Covered"
                color="#a5b4fc"
                sub={`of ${EXAMS.length} total`}
              />
              <StatCard
                icon={<BarChart3 size={18} />}
                value={Object.keys(stats?.bySubject ?? {}).length}
                label="Subjects Covered"
                color="#fcd34d"
                sub="Across all exams"
              />
            </div>

            {/* Two columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* By exam */}
              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}>
                  Questions by Exam
                </h3>
                <div className="flex flex-col gap-3">
                  {EXAMS.map((exam) => (
                    <ExamBar
                      key={exam}
                      exam={exam}
                      count={stats?.byExam?.[exam] ?? 0}
                      total={stats?.total ?? 1}
                    />
                  ))}
                </div>
              </div>

              {/* By difficulty + quick actions */}
              <div className="flex flex-col gap-4">
                <div className="glass-card p-6">
                  <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}>
                    Difficulty Distribution
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {["Easy", "Medium", "Hard", "Very Hard"].map((d) => (
                      <div key={d} className="flex-1 min-w-24 text-center p-3 rounded-xl" style={{ background: "var(--gray-50)", border: "1px solid var(--gray-100)" }}>
                        <p className="text-xl font-bold mb-0.5" style={{ fontFamily: "Outfit", color: DIFF_COLORS[d] }}>
                          {stats?.byDifficulty?.[d] ?? 0}
                        </p>
                        <p className="text-[11px]" style={{ color: "var(--gray-500)" }}>{d}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick actions */}
                <div className="glass-card p-5">
                  <h3 className="text-sm font-semibold mb-3" style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}>
                    Quick Actions
                  </h3>
                  <div className="flex flex-col gap-2">
                    {[
                      { href: "/admin/questions/new", label: "Add Single Question", icon: <PlusCircle size={15} />, color: "var(--saffron-400)" },
                      { href: "/admin/import", label: "Bulk CSV Upload", icon: <Upload size={15} />, color: "var(--success)" },
                      { href: "/admin/questions", label: "Browse & Edit Questions", icon: <List size={15} />, color: "var(--navy-500)" },
                    ].map((action) => (
                      <Link
                        key={action.href}
                        href={action.href}
                        className="flex items-center justify-between px-4 py-2.5 rounded-xl transition-all group"
                        style={{ background: "var(--gray-50)", border: "1px solid var(--gray-100)" }}
                      >
                        <div className="flex items-center gap-2.5" style={{ color: action.color }}>
                          {action.icon}
                          <span className="text-sm font-medium" style={{ color: "var(--gray-700)" }}>{action.label}</span>
                        </div>
                        <ArrowRight size={14} style={{ color: "var(--gray-400)" }} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Target tracker */}
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}>
                    Question Bank Progress
                  </h3>
                  <span className="text-xs" style={{ color: "var(--gray-500)" }}>Target: 15,000 questions</span>
                </div>
                <div className="relative h-4 rounded-full overflow-hidden mb-2" style={{ background: "var(--gray-100)" }}>
                <div
                  className="absolute left-0 top-0 h-full rounded-full"
                  style={{
                    width: `${Math.min(100, ((stats?.total ?? 0) / 15000) * 100)}%`,
                    background: "linear-gradient(90deg, rgba(255,153,51,0.5), var(--saffron-500))",
                  }}
                />
              </div>
              <div className="flex justify-between text-xs" style={{ color: "var(--gray-500)" }}>
                <span>{(stats?.total ?? 0).toLocaleString()} uploaded</span>
                <span>{Math.round(((stats?.total ?? 0) / 15000) * 100)}% complete</span>
                <span>{(15000 - (stats?.total ?? 0)).toLocaleString()} remaining</span>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
