"use client";

import React, { useState } from "react";
import {
  Trophy,
  Flame,
  Target,
  TrendingUp,
  TrendingDown,
  Minus,
  Medal,
  Crown,
  Users,
  BarChart3,
  Star,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

type LeaderboardPeriod = "weekly" | "monthly" | "alltime";
type LeaderboardFilter = "All" | "UPSC CSE" | "CDS" | "CAPF" | "NDA";

interface LeaderboardEntry {
  rank: number;
  prevRank: number;
  name: string;
  initials: string;
  exam: string;
  attempt: string;
  streak: number;
  accuracy: number;
  questionsAttempted: number;
  testsCompleted: number;
  score: number;
  badge?: "gold" | "silver" | "bronze";
  isCurrentUser?: boolean;
}

const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, prevRank: 2, name: "Aditya Sharma", initials: "AS", exam: "UPSC CSE", attempt: "3rd", streak: 87, accuracy: 78, questionsAttempted: 4821, testsCompleted: 34, score: 9842, badge: "gold" },
  { rank: 2, prevRank: 1, name: "Priya Nair", initials: "PN", exam: "UPSC CSE", attempt: "2nd", streak: 65, accuracy: 81, questionsAttempted: 3910, testsCompleted: 29, score: 9671, badge: "silver" },
  { rank: 3, prevRank: 4, name: "Rahul Meena", initials: "RM", exam: "CAPF", attempt: "1st", streak: 44, accuracy: 76, questionsAttempted: 3542, testsCompleted: 28, score: 9234, badge: "bronze" },
  { rank: 4, prevRank: 3, name: "Kavitha Reddy", initials: "KR", exam: "UPSC CSE", attempt: "4th", streak: 32, accuracy: 73, questionsAttempted: 3201, testsCompleted: 25, score: 8980 },
  { rank: 5, prevRank: 7, name: "Siddharth Kumar", initials: "SK", exam: "CDS", attempt: "2nd", streak: 28, accuracy: 69, questionsAttempted: 2987, testsCompleted: 22, score: 8542 },
  { rank: 6, prevRank: 5, name: "Ananya Joshi", initials: "AJ", exam: "UPSC CSE", attempt: "1st", streak: 21, accuracy: 72, questionsAttempted: 2754, testsCompleted: 20, score: 8104 },
  { rank: 7, prevRank: 8, name: "Vikram Singh", initials: "VS", exam: "NDA", attempt: "1st", streak: 19, accuracy: 67, questionsAttempted: 2543, testsCompleted: 18, score: 7832 },
  { rank: 8, prevRank: 6, name: "Deepika Patel", initials: "DP", exam: "UPSC CSE", attempt: "2nd", streak: 15, accuracy: 70, questionsAttempted: 2302, testsCompleted: 17, score: 7561 },
  { rank: 9, prevRank: 9, name: "Arjun Mishra", initials: "AM", exam: "CAPF", attempt: "3rd", streak: 14, accuracy: 65, questionsAttempted: 2198, testsCompleted: 16, score: 7204 },
  { rank: 10, prevRank: 12, name: "Neha Bhatt", initials: "NB", exam: "UPSC CSE", attempt: "1st", streak: 12, accuracy: 68, questionsAttempted: 1987, testsCompleted: 15, score: 6987 },
  { rank: 11, prevRank: 10, name: "Rohit Yadav", initials: "RY", exam: "CDS", attempt: "2nd", streak: 11, accuracy: 63, questionsAttempted: 1876, testsCompleted: 13, score: 6732 },
  { rank: 12, prevRank: 11, name: "Swati Gupta", initials: "SG", exam: "UPSC CSE", attempt: "3rd", streak: 10, accuracy: 66, questionsAttempted: 1754, testsCompleted: 12, score: 6512 },
  // Current user
  { rank: 1247, prevRank: 1289, name: "Pavan Aspirant", initials: "PA", exam: "UPSC CSE", attempt: "2nd", streak: 12, accuracy: 64, questionsAttempted: 1247, testsCompleted: 23, score: 4821, isCurrentUser: true },
];

function RankChange({ current, prev }: { current: number; prev: number }) {
  const diff = prev - current;
  if (diff > 0) return (
    <span className="flex items-center gap-0.5 text-[11px] font-semibold" style={{ color: "#6ee7b7" }}>
      <ChevronUp size={11} />{diff}
    </span>
  );
  if (diff < 0) return (
    <span className="flex items-center gap-0.5 text-[11px] font-semibold" style={{ color: "#fca5a5" }}>
      <ChevronDown size={11} />{Math.abs(diff)}
    </span>
  );
  return <Minus size={11} style={{ color: "var(--gray-500)" }} />;
}

function RankBadge({ badge, rank }: { badge?: "gold" | "silver" | "bronze"; rank: number }) {
  if (badge === "gold") return (
    <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #ffd700, #ff8c00)" }}>
      <Crown size={18} style={{ color: "#fff" }} />
    </div>
  );
  if (badge === "silver") return (
    <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #c0c0c0, #8a8a8a)" }}>
      <Medal size={18} style={{ color: "#fff" }} />
    </div>
  );
  if (badge === "bronze") return (
    <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #cd7f32, #8b4513)" }}>
      <Medal size={18} style={{ color: "#fff" }} />
    </div>
  );
  return (
    <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold" style={{ background: "rgba(99,102,241,0.1)", color: "var(--gray-300)" }}>
      {rank}
    </div>
  );
}

function LeaderboardRow({ entry, index }: { entry: LeaderboardEntry; index: number }) {
  const isCurrentUser = entry.isCurrentUser;
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all ${isCurrentUser ? "relative" : ""}`}
      style={{
        background: isCurrentUser
          ? "rgba(255,153,51,0.08)"
          : index % 2 === 0
          ? "rgba(13,27,62,0.3)"
          : "transparent",
        border: isCurrentUser ? "1px solid rgba(255,153,51,0.2)" : "1px solid transparent",
      }}
    >
      {isCurrentUser && (
        <div
          className="absolute -top-2 left-4 text-[10px] font-bold px-2 py-0.5 rounded"
          style={{ background: "var(--saffron-500)", color: "#fff" }}
        >
          You
        </div>
      )}

      {/* Rank */}
      <RankBadge badge={entry.badge} rank={entry.rank} />

      {/* Change */}
      <div className="w-8 text-center flex-shrink-0">
        <RankChange current={entry.rank} prev={entry.prevRank} />
      </div>

      {/* Avatar + name */}
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{
            background: isCurrentUser
              ? "linear-gradient(135deg, rgba(255,153,51,0.3), rgba(99,102,241,0.3))"
              : "rgba(99,102,241,0.15)",
            color: isCurrentUser ? "var(--saffron-400)" : "var(--gray-300)",
          }}
        >
          {entry.initials}
        </div>
        <div className="min-w-0">
          <p
            className="text-sm font-semibold truncate"
            style={{ color: isCurrentUser ? "var(--saffron-400)" : "var(--white)" }}
          >
            {entry.name}
          </p>
          <p className="text-[11px] truncate" style={{ color: "var(--gray-500)" }}>
            {entry.exam} · {entry.attempt} attempt
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
        <div className="text-center w-16">
          <p className="text-xs font-bold" style={{ color: "#6ee7b7" }}>{entry.accuracy}%</p>
          <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>Accuracy</p>
        </div>
        <div className="text-center w-16">
          <div className="flex items-center justify-center gap-0.5">
            <Flame size={11} style={{ color: "var(--saffron-400)" }} />
            <p className="text-xs font-bold" style={{ color: "var(--white)" }}>{entry.streak}</p>
          </div>
          <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>Streak</p>
        </div>
        <div className="text-center w-20">
          <p className="text-xs font-bold" style={{ color: "var(--white)" }}>{entry.questionsAttempted.toLocaleString()}</p>
          <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>Questions</p>
        </div>
      </div>

      {/* Score */}
      <div className="text-right flex-shrink-0 w-16">
        <p className="text-sm font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
          {entry.score.toLocaleString()}
        </p>
        <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>pts</p>
      </div>
    </div>
  );
}

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<LeaderboardPeriod>("weekly");
  const [filter, setFilter] = useState<LeaderboardFilter>("All");

  const topThree = LEADERBOARD.filter((e) => !e.isCurrentUser).slice(0, 3);
  const rest = LEADERBOARD.filter((e) => !e.isCurrentUser).slice(3, 12);
  const currentUser = LEADERBOARD.find((e) => e.isCurrentUser)!;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Trophy size={20} style={{ color: "var(--saffron-400)" }} />
          <h1 className="text-2xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Community Leaderboard
          </h1>
        </div>
        <p className="text-sm" style={{ color: "var(--gray-500)" }}>
          Compete with 25,000+ aspirants. Consistency wins.
        </p>
      </div>

      {/* Period + filter */}
      <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
        <div className="flex gap-1.5">
          {(["weekly", "monthly", "alltime"] as LeaderboardPeriod[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all"
              style={{
                background: period === p ? "rgba(255,153,51,0.12)" : "rgba(13,27,62,0.4)",
                color: period === p ? "var(--saffron-400)" : "var(--gray-300)",
                border: `1px solid ${period === p ? "rgba(255,153,51,0.3)" : "rgba(99,102,241,0.1)"}`,
              }}
            >
              {p === "alltime" ? "All Time" : p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {(["All", "UPSC CSE", "CDS", "CAPF", "NDA"] as LeaderboardFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: filter === f ? "rgba(99,102,241,0.15)" : "rgba(13,27,62,0.4)",
                color: filter === f ? "#a5b4fc" : "var(--gray-300)",
                border: `1px solid ${filter === f ? "rgba(99,102,241,0.3)" : "rgba(99,102,241,0.1)"}`,
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Podium - top 3 */}
      <div className="flex items-end justify-center gap-4 mb-8">
        {/* 2nd */}
        <div className="flex flex-col items-center gap-2">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-base font-bold"
            style={{ background: "linear-gradient(135deg, rgba(192,192,192,0.3), rgba(139,139,139,0.2))", border: "2px solid rgba(192,192,192,0.4)", color: "var(--white)", fontFamily: "Outfit" }}
          >
            {topThree[1].initials}
          </div>
          <p className="text-xs font-semibold text-center" style={{ color: "var(--white)", maxWidth: 80 }}>{topThree[1].name.split(" ")[0]}</p>
          <div className="flex flex-col items-center justify-end rounded-t-xl px-5 py-3" style={{ height: 80, background: "linear-gradient(180deg, rgba(192,192,192,0.15), rgba(192,192,192,0.05))", border: "1px solid rgba(192,192,192,0.2)", borderBottom: "none" }}>
            <Medal size={20} style={{ color: "#c0c0c0" }} />
            <p className="text-xs font-bold mt-1" style={{ color: "#c0c0c0" }}>#2</p>
          </div>
        </div>

        {/* 1st */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative">
            <Crown size={18} className="absolute -top-5 left-1/2 -translate-x-1/2" style={{ color: "#ffd700" }} />
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold"
              style={{ background: "linear-gradient(135deg, rgba(255,215,0,0.3), rgba(255,140,0,0.2))", border: "2px solid rgba(255,215,0,0.5)", color: "var(--white)", fontFamily: "Outfit" }}
            >
              {topThree[0].initials}
            </div>
          </div>
          <p className="text-xs font-semibold text-center" style={{ color: "var(--white)", maxWidth: 80 }}>{topThree[0].name.split(" ")[0]}</p>
          <div className="flex flex-col items-center justify-end rounded-t-xl px-5 py-3" style={{ height: 110, background: "linear-gradient(180deg, rgba(255,215,0,0.15), rgba(255,215,0,0.05))", border: "1px solid rgba(255,215,0,0.3)", borderBottom: "none" }}>
            <Star size={20} style={{ color: "#ffd700" }} />
            <p className="text-xs font-bold mt-1" style={{ color: "#ffd700" }}>#1</p>
          </div>
        </div>

        {/* 3rd */}
        <div className="flex flex-col items-center gap-2">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-base font-bold"
            style={{ background: "linear-gradient(135deg, rgba(205,127,50,0.3), rgba(139,69,19,0.2))", border: "2px solid rgba(205,127,50,0.4)", color: "var(--white)", fontFamily: "Outfit" }}
          >
            {topThree[2].initials}
          </div>
          <p className="text-xs font-semibold text-center" style={{ color: "var(--white)", maxWidth: 80 }}>{topThree[2].name.split(" ")[0]}</p>
          <div className="flex flex-col items-center justify-end rounded-t-xl px-5 py-3" style={{ height: 65, background: "linear-gradient(180deg, rgba(205,127,50,0.15), rgba(205,127,50,0.05))", border: "1px solid rgba(205,127,50,0.2)", borderBottom: "none" }}>
            <Medal size={20} style={{ color: "#cd7f32" }} />
            <p className="text-xs font-bold mt-1" style={{ color: "#cd7f32" }}>#3</p>
          </div>
        </div>
      </div>

      {/* Table header */}
      <div className="glass-card overflow-hidden">
        <div
          className="flex items-center gap-3 px-4 py-2.5"
          style={{ background: "rgba(99,102,241,0.06)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}
        >
          <div className="w-9" />
          <div className="w-8" />
          <div className="flex-1 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--gray-500)" }}>Aspirant</div>
          <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
            <div className="w-16 text-center text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--gray-500)" }}>Accuracy</div>
            <div className="w-16 text-center text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--gray-500)" }}>Streak</div>
            <div className="w-20 text-center text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--gray-500)" }}>Questions</div>
          </div>
          <div className="w-16 text-right text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--gray-500)" }}>Score</div>
        </div>

        <div className="p-3 flex flex-col gap-1">
          {topThree.map((entry, i) => (
            <LeaderboardRow key={entry.rank} entry={entry} index={i} />
          ))}
          {rest.map((entry, i) => (
            <LeaderboardRow key={entry.rank} entry={entry} index={i + 3} />
          ))}
        </div>

        {/* Separator + current user */}
        <div className="px-3 pb-3">
          <div
            className="flex items-center gap-3 my-2"
            style={{ color: "var(--gray-500)" }}
          >
            <div className="flex-1 h-px" style={{ background: "rgba(99,102,241,0.1)" }} />
            <span className="text-xs">···</span>
            <div className="flex-1 h-px" style={{ background: "rgba(99,102,241,0.1)" }} />
          </div>
          <LeaderboardRow entry={currentUser} index={0} />
        </div>
      </div>
    </div>
  );
}
