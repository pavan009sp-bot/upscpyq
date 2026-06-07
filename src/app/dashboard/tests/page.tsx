"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  getPublishedTests, type TestSeries,
} from "@/lib/tests";
import {
  Clock, Target, BookOpen, Brain, ChevronRight,
  Loader2, Tag, Globe, Zap, Shield,
} from "lucide-react";

const TYPE_STYLES: Record<string, { bg: string; color: string; icon: React.ReactNode; label: string }> = {
  "subject-topic": { bg: "rgba(99,102,241,0.12)", color: "#a5b4fc", icon: <Tag size={14} />, label: "Topic Test" },
  "full-length":   { bg: "rgba(255,153,51,0.12)", color: "#FFB347", icon: <BookOpen size={14} />, label: "Full-Length" },
};

const DIFF_COLORS: Record<string, string> = {
  Easy: "#6ee7b7", Medium: "#fcd34d", Hard: "#fca5a5", Mixed: "#a5b4fc",
};

function TestCard({ test }: { test: TestSeries }) {
  const ts = TYPE_STYLES[test.type] ?? TYPE_STYLES["subject-topic"];
  return (
    <article className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group hover:border-opacity-30 transition-all"
      style={{ borderColor: "rgba(99,102,241,0.15)" }}>
      {/* Type + Difficulty badges */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold"
          style={{ background: ts.bg, color: ts.color }}>
          {ts.icon} {ts.label}
        </span>
        <span className="text-xs font-medium px-2 py-0.5 rounded"
          style={{ background: "rgba(255,255,255,0.04)", color: DIFF_COLORS[test.difficulty ?? "Mixed"] }}>
          {test.difficulty ?? "Mixed"}
        </span>
      </div>

      {/* Title + Description */}
      <div>
        <h3 className="text-base font-semibold mb-1"
          style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}>
          {test.title}
        </h3>
        {test.description && (
          <p className="text-sm leading-relaxed line-clamp-2" style={{ color: "var(--gray-300)" }}>
            {test.description}
          </p>
        )}
      </div>

      {/* Meta */}
      <div className="flex items-center gap-5 flex-wrap">
        <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--gray-500)" }}>
          <BookOpen size={12} /> {test.subject}
        </div>
        {test.topic && (
          <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--gray-500)" }}>
            <Tag size={12} /> {test.topic}
          </div>
        )}
        {test.exam && (
          <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--gray-500)" }}>
            <Globe size={12} /> {test.exam}
          </div>
        )}
        <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--gray-500)" }}>
          <Target size={12} /> {test.questionCount} Questions
        </div>
        <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--gray-500)" }}>
          <Clock size={12} /> {test.duration} Minutes
        </div>
      </div>

      {/* CTA */}
      <div className="flex items-center gap-3 mt-1">
        <Link href={`/dashboard/tests/${test.id}`}
          className="btn-primary text-xs px-5 py-2.5 inline-flex items-center gap-1.5">
          Start Test <ChevronRight size={13} />
        </Link>
      </div>
    </article>
  );
}

export default function TestsPage() {
  const [tests, setTests] = useState<TestSeries[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "subject-topic" | "full-length">("all");

  useEffect(() => {
    getPublishedTests()
      .then(setTests)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === "all" ? tests : tests.filter(t => t.type === filter);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Brain size={20} style={{ color: "var(--saffron-400)" }} />
          <h1 className="text-2xl font-bold" style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}>
            Test Series
          </h1>
        </div>
        <p className="text-sm" style={{ color: "var(--gray-500)" }}>
          Practice with topic-focused and full-length tests from the question bank
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {([
          { key: "all", label: "All Tests", icon: <BookOpen size={13} /> },
          { key: "subject-topic", label: "Topic Tests", icon: <Tag size={13} /> },
          { key: "full-length", label: "Full-Length", icon: <Shield size={13} /> },
        ] as const).map(tab => (
          <button key={tab.key} onClick={() => setFilter(tab.key)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{
              background: filter === tab.key ? "rgba(255,153,51,0.15)" : "rgba(13,27,62,0.4)",
              color: filter === tab.key ? "var(--saffron-400)" : "var(--gray-300)",
              border: `1px solid ${filter === tab.key ? "rgba(255,153,51,0.4)" : "rgba(99,102,241,0.1)"}`,
            }}>
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tests grid */}
      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="flex items-center gap-2" style={{ color: "var(--gray-400)" }}>
            <Loader2 size={18} className="animate-spin" /> Loading tests…
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <BookOpen size={32} className="mx-auto mb-3" style={{ color: "var(--gray-600)" }} />
          <p className="font-semibold mb-1" style={{ color: "var(--white)" }}>No tests available yet</p>
          <p className="text-xs" style={{ color: "var(--gray-500)" }}>Tests will appear here once they are published by the admin</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map(test => (
            <TestCard key={test.id} test={test} />
          ))}
        </div>
      )}
    </div>
  );
}
