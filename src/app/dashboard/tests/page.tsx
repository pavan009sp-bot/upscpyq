"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getPublishedTests, type TestSeries } from "@/lib/tests";
import {
  Clock, Target, BookOpen, Brain, ChevronRight,
  Loader2, Tag, Globe, Shield,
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

const TYPE_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  "subject-topic": { bg: "#eff6ff", color: "#2563eb", label: "Topic Test" },
  "full-length":   { bg: "#fff7ed", color: orange,    label: "Full-Length" },
};

const DIFF_STYLES: Record<string, { bg: string; color: string }> = {
  Easy:   { bg: "#f0fdf4", color: "#15803d" },
  Medium: { bg: "#fffbeb", color: "#b45309" },
  Hard:   { bg: "#fff1f2", color: "#be123c" },
  Mixed:  { bg: "#f5f3ff", color: "#7c3aed" },
};

function TestCard({ test }: { test: TestSeries }) {
  const ts = TYPE_STYLES[test.type] ?? TYPE_STYLES["subject-topic"];
  const diff = DIFF_STYLES[test.difficulty ?? "Mixed"] ?? DIFF_STYLES["Mixed"];

  return (
    <article style={{
      background: white, border: `1px solid ${gray200}`,
      borderRadius: 14, padding: "22px 22px",
      display: "flex", flexDirection: "column", gap: 14,
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      transition: "all 0.2s ease",
    }}
    onMouseEnter={e => {
      (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.09)";
      (e.currentTarget as HTMLElement).style.borderColor = "#fed7aa";
      (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
    }}
    onMouseLeave={e => {
      (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)";
      (e.currentTarget as HTMLElement).style.borderColor = gray200;
      (e.currentTarget as HTMLElement).style.transform = "none";
    }}>
      {/* Badges */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <span style={{
          fontFamily: sans, fontSize: "0.68rem", fontWeight: 700,
          padding: "3px 10px", borderRadius: 6,
          background: ts.bg, color: ts.color,
        }}>
          {ts.label}
        </span>
        <span style={{
          fontFamily: sans, fontSize: "0.68rem", fontWeight: 600,
          padding: "3px 10px", borderRadius: 6,
          background: diff.bg, color: diff.color,
        }}>
          {test.difficulty ?? "Mixed"}
        </span>
      </div>

      {/* Title + desc */}
      <div>
        <h3 style={{ fontFamily: head, fontWeight: 700, fontSize: "1rem", color: navy, margin: "0 0 5px" }}>
          {test.title}
        </h3>
        {test.description && (
          <p style={{ fontFamily: sans, fontSize: "0.8rem", color: gray700, lineHeight: 1.6, margin: 0,
            overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
            {test.description}
          </p>
        )}
      </div>

      {/* Meta chips */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        {test.subject && (
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: sans, fontSize: "0.72rem", color: gray500 }}>
            <BookOpen size={12} /> {test.subject}
          </div>
        )}
        {test.topic && (
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: sans, fontSize: "0.72rem", color: gray500 }}>
            <Tag size={12} /> {test.topic}
          </div>
        )}
        {test.exam && (
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: sans, fontSize: "0.72rem", color: gray500 }}>
            <Globe size={12} /> {test.exam}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: sans, fontSize: "0.72rem", color: gray500 }}>
          <Target size={12} /> {test.questionCount} Questions
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: sans, fontSize: "0.72rem", color: gray500 }}>
          <Clock size={12} /> {test.duration} Minutes
        </div>
      </div>

      {/* CTA */}
      <div>
        <Link href={`/dashboard/tests/${test.id}`}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "8px 18px", background: orange,
            color: white, fontFamily: sans, fontWeight: 700, fontSize: "0.8rem",
            borderRadius: 8, textDecoration: "none",
            boxShadow: "0 3px 12px rgba(232,114,12,0.3)",
            transition: "all 0.18s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = navy; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = orange; }}>
          Start Test <ChevronRight size={14} />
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
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>

      {/* Header */}
      <div style={{ marginBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 9,
            background: "#fff7ed", border: "1px solid #fed7aa",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Brain size={18} style={{ color: orange }} />
          </div>
          <h1 style={{ fontFamily: head, fontWeight: 800, fontSize: "1.5rem", color: navy, margin: 0, letterSpacing: "-0.02em" }}>
            Test Series
          </h1>
        </div>
        <p style={{ fontFamily: sans, fontSize: "0.82rem", color: gray500, margin: 0 }}>
          Practice with topic-focused and full-length tests from the question bank
        </p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {([
          { key: "all",           label: "All Tests",    icon: <BookOpen size={13} /> },
          { key: "subject-topic", label: "Topic Tests",  icon: <Tag size={13} /> },
          { key: "full-length",   label: "Full-Length",  icon: <Shield size={13} /> },
        ] as const).map(tab => (
          <button key={tab.key} onClick={() => setFilter(tab.key)}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "7px 14px", borderRadius: 8,
              fontFamily: sans, fontSize: "0.78rem", fontWeight: 600,
              background: filter === tab.key ? orange : white,
              color: filter === tab.key ? white : gray700,
              border: `1.5px solid ${filter === tab.key ? orange : gray200}`,
              cursor: "pointer", transition: "all 0.18s",
            }}>
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tests grid */}
      {loading ? (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 160 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: sans, fontSize: "0.85rem", color: gray500 }}>
            <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} />
            Loading tests…
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div style={{
          background: white, border: `1px solid ${gray200}`,
          borderRadius: 16, padding: "48px 24px", textAlign: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14, margin: "0 auto 16px",
            background: gray50, border: `1px solid ${gray200}`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <BookOpen size={24} style={{ color: gray500 }} />
          </div>
          <p style={{ fontFamily: head, fontWeight: 700, fontSize: "1rem", color: navy, margin: "0 0 6px" }}>
            No tests available yet
          </p>
          <p style={{ fontFamily: sans, fontSize: "0.82rem", color: gray500, margin: 0 }}>
            Tests will appear here once they are published by the admin
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {filtered.map(test => (
            <TestCard key={test.id} test={test} />
          ))}
        </div>
      )}
    </div>
  );
}
