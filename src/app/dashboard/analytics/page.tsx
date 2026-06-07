"use client";

import React, { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Target,
  Brain,
  Flame,
  Award,
  Clock,
  Activity,
} from "lucide-react";

// ─── Reusable bar chart using CSS ────────────────────────────────────────────
function BarChart({
  data,
  maxVal,
  color,
}: {
  data: { label: string; value: number }[];
  maxVal: number;
  color: string;
}) {
  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((d) => (
        <div key={d.label} className="flex flex-col items-center gap-1 flex-1">
          <span className="text-[10px] font-bold" style={{ color: "var(--white)" }}>
            {d.value}%
          </span>
          <div className="w-full rounded-t-md transition-all duration-700" style={{ height: `${(d.value / maxVal) * 100}%`, background: color }} />
          <span className="text-[10px]" style={{ color: "var(--gray-500)" }}>
            {d.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Heatmap ──────────────────────────────────────────────────────────────────
function ActivityHeatmap() {
  // Generate 10 weeks × 7 days of mock activity
  const weeks = 10;
  const days = 7;
  const data = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      // some days with no activity
      if (Math.random() < 0.15) return 0;
      return Math.floor(Math.random() * 30) + 5;
    })
  );

  const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];

  const getColor = (v: number) => {
    if (v === 0) return "rgba(99,102,241,0.08)";
    if (v < 10) return "rgba(255,153,51,0.2)";
    if (v < 20) return "rgba(255,153,51,0.4)";
    if (v < 30) return "rgba(255,153,51,0.7)";
    return "var(--saffron-500)";
  };

  return (
    <div>
      <div className="flex gap-1.5">
        <div className="flex flex-col gap-1 mr-1">
          {dayLabels.map((d) => (
            <span key={d} className="text-[10px] w-3 text-center" style={{ color: "var(--gray-500)" }}>
              {d}
            </span>
          ))}
        </div>
        {data.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((val, di) => (
              <div
                key={di}
                className="w-4 h-4 rounded-sm"
                style={{ background: getColor(val) }}
                title={`${val} questions`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-[10px]" style={{ color: "var(--gray-500)" }}>Less</span>
        {[0, 10, 20, 30, 35].map((v) => (
          <div key={v} className="w-3 h-3 rounded-sm" style={{ background: getColor(v) }} />
        ))}
        <span className="text-[10px]" style={{ color: "var(--gray-500)" }}>More</span>
      </div>
    </div>
  );
}

// ─── Radial accuracy circle ───────────────────────────────────────────────────
function AccuracyRing({ value, label, color }: { value: number; label: string; color: string }) {
  const r = 36;
  const c = 2 * Math.PI * r;
  const dash = (value / 100) * c;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-20 h-20">
        <svg width="80" height="80" viewBox="0 0 80 80" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="6" />
          <circle
            cx="40" cy="40" r={r}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={`${dash} ${c}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-base font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            {value}%
          </span>
        </div>
      </div>
      <span className="text-[11px] text-center" style={{ color: "var(--gray-500)" }}>{label}</span>
    </div>
  );
}

// ─── Subject performance data ──────────────────────────────────────────────────
const SUBJECT_STATS = [
  { subject: "Indian Polity", accuracy: 72, attempted: 187, trend: "up" },
  { subject: "Indian History", accuracy: 68, attempted: 156, trend: "up" },
  { subject: "Geography", accuracy: 61, attempted: 143, trend: "down" },
  { subject: "Economy", accuracy: 34, attempted: 98, trend: "down" },
  { subject: "Environment", accuracy: 55, attempted: 112, trend: "stable" },
  { subject: "Science & Tech", accuracy: 42, attempted: 89, trend: "down" },
  { subject: "Art & Culture", accuracy: 48, attempted: 76, trend: "up" },
  { subject: "International", accuracy: 58, attempted: 64, trend: "stable" },
];

const WEEKLY_ACCURACY = [
  { label: "W1", value: 58 },
  { label: "W2", value: 62 },
  { label: "W3", value: 55 },
  { label: "W4", value: 67 },
  { label: "W5", value: 71 },
  { label: "W6", value: 64 },
  { label: "W7", value: 68 },
  { label: "W8", value: 72 },
];

const PANIC_ZONES = [
  { topic: "Indian Economy — Banking", accuracy: 34, questions: 45 },
  { topic: "Environmental Ecology — Conventions", accuracy: 38, questions: 32 },
  { topic: "Science — Nuclear Physics", accuracy: 40, questions: 18 },
  { topic: "Medieval History — Mughal Administration", accuracy: 42, questions: 28 },
  { topic: "Polity — Constitutional Bodies", accuracy: 45, questions: 56 },
];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d" | "All">("30d");

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 size={20} style={{ color: "var(--saffron-400)" }} />
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              Performance Analytics
            </h1>
          </div>
          <p className="text-sm" style={{ color: "var(--gray-500)" }}>
            Behavioral intelligence. Not just scores.
          </p>
        </div>
        <div className="flex gap-1.5">
          {(["7d", "30d", "90d", "All"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: period === p ? "rgba(255,153,51,0.12)" : "rgba(13,27,62,0.4)",
                color: period === p ? "var(--saffron-400)" : "var(--gray-300)",
                border: `1px solid ${period === p ? "rgba(255,153,51,0.3)" : "rgba(99,102,241,0.1)"}`,
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { icon: <Target size={18} />, val: "1,247", label: "Questions Attempted", color: "var(--saffron-400)", sub: "+87 this week" },
          { icon: <Activity size={18} />, val: "64.8%", label: "Overall Accuracy", color: "#a5b4fc", sub: "+2.3% vs last month" },
          { icon: <Flame size={18} />, val: "12 days", label: "Current Streak", color: "#6ee7b7", sub: "Best: 21 days" },
          { icon: <Award size={18} />, val: "23", label: "Tests Completed", color: "#fcd34d", sub: "Avg score: 61%" },
        ].map((s) => (
          <div
            key={s.label}
            className="glass-card p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${s.color}18`, color: s.color }}
              >
                {s.icon}
              </div>
            </div>
            <div className="text-2xl font-bold mb-1" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              {s.val}
            </div>
            <div className="text-xs mb-1" style={{ color: "var(--gray-300)" }}>{s.label}</div>
            <div className="text-[11px]" style={{ color: "var(--gray-500)" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Row 2: Weekly chart + Accuracy rings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        {/* Weekly accuracy trend */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Weekly Accuracy Trend
          </h3>
          <BarChart data={WEEKLY_ACCURACY} maxVal={100} color="rgba(99,102,241,0.6)" />
        </div>

        {/* Accuracy by type */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold mb-5" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Accuracy by Type
          </h3>
          <div className="flex flex-wrap justify-around gap-4">
            <AccuracyRing value={72} label="Factual" color="#6ee7b7" />
            <AccuracyRing value={58} label="Statement" color="#a5b4fc" />
            <AccuracyRing value={44} label="Elimination" color="var(--saffron-400)" />
            <AccuracyRing value={38} label="Uncertainty" color="#fca5a5" />
          </div>
        </div>
      </div>

      {/* Row 3: Activity heatmap + Panic zones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        {/* Activity heatmap */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={14} style={{ color: "var(--saffron-400)" }} />
            <h3 className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              10-Week Activity Map
            </h3>
          </div>
          <ActivityHeatmap />
        </div>

        {/* Panic zones */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={14} style={{ color: "#fca5a5" }} />
            <h3 className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              Panic Zones <span className="text-xs font-normal" style={{ color: "var(--gray-500)" }}>(Below 50% accuracy)</span>
            </h3>
          </div>
          <div className="flex flex-col gap-3">
            {PANIC_ZONES.map((pz) => (
              <div key={pz.topic}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs" style={{ color: "var(--gray-300)" }}>{pz.topic}</span>
                  <span className="text-xs font-bold" style={{ color: "#fca5a5" }}>{pz.accuracy}%</span>
                </div>
                <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(239,68,68,0.1)" }}>
                  <div
                    className="absolute left-0 top-0 h-full rounded-full"
                    style={{ width: `${pz.accuracy}%`, background: "linear-gradient(90deg, #ef4444, #fca5a5)" }}
                  />
                </div>
                <div className="text-[10px] mt-0.5" style={{ color: "var(--gray-500)" }}>
                  {pz.questions} questions attempted
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subject-wise breakdown */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Brain size={14} style={{ color: "var(--saffron-400)" }} />
          <h3 className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Subject-Wise Performance
          </h3>
        </div>
        <div className="flex flex-col gap-4">
          {SUBJECT_STATS.sort((a, b) => a.accuracy - b.accuracy).map((s) => {
            const color =
              s.accuracy >= 70 ? "#6ee7b7" : s.accuracy >= 50 ? "#fcd34d" : "#fca5a5";
            return (
              <div key={s.subject}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm" style={{ color: "var(--white)" }}>
                      {s.subject}
                    </span>
                    {s.trend === "up" && <TrendingUp size={12} style={{ color: "#6ee7b7" }} />}
                    {s.trend === "down" && <TrendingDown size={12} style={{ color: "#fca5a5" }} />}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: "var(--gray-500)" }}>
                      {s.attempted} attempted
                    </span>
                    <span className="text-sm font-bold w-10 text-right" style={{ color }}>
                      {s.accuracy}%
                    </span>
                  </div>
                </div>
                <div className="relative h-2 rounded-full overflow-hidden" style={{ background: "rgba(99,102,241,0.08)" }}>
                  <div
                    className="absolute left-0 top-0 h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${s.accuracy}%`,
                      background:
                        s.accuracy >= 70
                          ? "linear-gradient(90deg, rgba(16,185,129,0.5), #6ee7b7)"
                          : s.accuracy >= 50
                            ? "linear-gradient(90deg, rgba(245,158,11,0.5), #fcd34d)"
                            : "linear-gradient(90deg, rgba(239,68,68,0.5), #fca5a5)",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
