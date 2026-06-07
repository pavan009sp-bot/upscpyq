"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Clock,
  CheckCircle2,
  X,
  ArrowRight,
  ArrowLeft,
  Target,
  Lightbulb,
  Info,
  Brain,
  Flame,
  CalendarCheck,
} from "lucide-react";
import { MOCK_PYQS } from "@/lib/mockData";

// Daily quiz: 8 questions for the demo
const QUIZ_QUESTIONS = MOCK_PYQS.slice(5, 13);
const QUIZ_DURATION = 10 * 60; // 10 minutes

interface QuizHistoryItem {
  date: string;
  score: number;
  total: number;
  accuracy: number;
}

const QUIZ_HISTORY: QuizHistoryItem[] = [
  { date: "Jun 3, 2026", score: 15, total: 18, accuracy: 83 },
  { date: "Jun 2, 2026", score: 12, total: 18, accuracy: 67 },
  { date: "Jun 1, 2026", score: 16, total: 18, accuracy: 89 },
  { date: "May 31, 2026", score: 14, total: 18, accuracy: 78 },
  { date: "May 30, 2026", score: 10, total: 18, accuracy: 56 },
  { date: "May 29, 2026", score: 17, total: 18, accuracy: 94 },
  { date: "May 28, 2026", score: 13, total: 18, accuracy: 72 },
];

// ─── Timer display ────────────────────────────────────────────────────────────
function QuizTimer({ onExpire }: { onExpire: () => void }) {
  const [secs, setSecs] = useState(QUIZ_DURATION);

  useEffect(() => {
    if (secs <= 0) { onExpire(); return; }
    const id = setInterval(() => setSecs((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [secs, onExpire]);

  const m = Math.floor(secs / 60);
  const s = secs % 60;
  const warn = secs < 120;

  return (
    <span
      className="font-mono text-sm font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5"
      style={{
        background: warn ? "rgba(239,68,68,0.12)" : "rgba(99,102,241,0.1)",
        color: warn ? "#fca5a5" : "var(--white)",
      }}
    >
      <Clock size={13} />
      {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
    </span>
  );
}

// ─── Progress dots ────────────────────────────────────────────────────────────
function ProgressDots({
  total,
  current,
  answers,
  correct,
}: {
  total: number;
  current: number;
  answers: Record<number, string>;
  correct: Record<number, string>;
}) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {Array.from({ length: total }).map((_, i) => {
        const isDone = i < current;
        const isCur = i === current;
        const isRight = isDone && answers[i] === correct[i];
        return (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full transition-all duration-300"
            style={{
              background: isCur
                ? "var(--saffron-500)"
                : isDone
                  ? isRight
                    ? "#6ee7b7"
                    : "#fca5a5"
                  : "rgba(99,102,241,0.15)",
              transform: isCur ? "scale(1.3)" : "scale(1)",
            }}
          />
        );
      })}
    </div>
  );
}

// ─── Explanation panel ────────────────────────────────────────────────────────
function ExplanationPanel({ q }: { q: (typeof QUIZ_QUESTIONS)[0] }) {
  return (
    <div className="flex flex-col gap-3 mt-4">
      <div
        className="p-4 rounded-xl text-sm"
        style={{ background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.15)" }}
      >
        <div className="flex items-center gap-1.5 mb-2">
          <Info size={13} style={{ color: "#a5b4fc" }} />
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#a5b4fc" }}>Explanation</span>
        </div>
        <p className="leading-relaxed" style={{ color: "var(--gray-300)" }}>{q.explanation}</p>
      </div>
      <div
        className="p-4 rounded-xl text-sm"
        style={{ background: "rgba(255,153,51,0.05)", border: "1px solid rgba(255,153,51,0.15)" }}
      >
        <div className="flex items-center gap-1.5 mb-2">
          <Target size={13} style={{ color: "var(--saffron-400)" }} />
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--saffron-400)" }}>Elimination Logic</span>
        </div>
        <p className="leading-relaxed" style={{ color: "var(--gray-300)" }}>{q.eliminationLogic}</p>
      </div>
      <div
        className="p-4 rounded-xl text-sm"
        style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.15)" }}
      >
        <div className="flex items-center gap-1.5 mb-2">
          <Lightbulb size={13} style={{ color: "#fca5a5" }} />
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#fca5a5" }}>Common Mistake</span>
        </div>
        <p className="leading-relaxed" style={{ color: "var(--gray-300)" }}>{q.commonMistake}</p>
      </div>
    </div>
  );
}

// ─── Quiz landing (not started) ───────────────────────────────────────────────
function QuizLanding({ onStart }: { onStart: () => void }) {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6 flex items-center gap-2">
        <Brain size={20} style={{ color: "var(--saffron-400)" }} />
        <h1 className="text-2xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
          Daily Quiz
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's quiz card */}
        <div className="lg:col-span-2">
          <div
            className="glass-card p-8 mb-5 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, rgba(255,153,51,0.08), rgba(99,102,241,0.06))" }}
          >
            <div className="absolute top-0 right-0 w-48 h-48 opacity-5">
              <Brain size={192} />
            </div>
            <span className="badge badge-saffron mb-4 inline-flex">
              <Flame size={11} />
              Today — June 4, 2026
            </span>
            <h2
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: "Outfit", color: "var(--white)" }}
            >
              Daily Intelligence Quiz
            </h2>
            <p className="text-sm mb-6" style={{ color: "var(--gray-300)" }}>
              8 questions covering current affairs, static-current linkages, and uncertainty-based MCQs. Each question comes with elimination logic and common mistake analysis.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              {[
                { icon: <Target size={14} />, label: "8 Questions" },
                { icon: <Clock size={14} />, label: "10 Minutes" },
                { icon: <Brain size={14} />, label: "Mixed Difficulty" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "var(--gray-300)" }}
                >
                  <span style={{ color: "var(--saffron-400)" }}>{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>
            <button onClick={onStart} className="btn-primary">
              Start Today&apos;s Quiz
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* History */}
        <div>
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <CalendarCheck size={15} style={{ color: "var(--saffron-400)" }} />
              <h3 className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                Recent History
              </h3>
            </div>
            <div className="flex flex-col gap-2">
              {QUIZ_HISTORY.map((item) => (
                <div
                  key={item.date}
                  className="flex items-center justify-between py-2.5 px-3 rounded-lg"
                  style={{ background: "rgba(99,102,241,0.05)" }}
                >
                  <div>
                    <p className="text-xs font-medium" style={{ color: "var(--white)" }}>{item.date}</p>
                    <p className="text-[11px]" style={{ color: "var(--gray-500)" }}>
                      {item.score}/{item.total} correct
                    </p>
                  </div>
                  <span
                    className="text-sm font-bold"
                    style={{
                      color: item.accuracy >= 70 ? "#6ee7b7" : item.accuracy >= 50 ? "#fcd34d" : "#fca5a5",
                    }}
                  >
                    {item.accuracy}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
//  DAILY QUIZ PAGE
// ═══════════════════════════════════════════════
export default function DailyQuizPage() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [finished, setFinished] = useState(false);

  const correctMap = Object.fromEntries(
    QUIZ_QUESTIONS.map((q, i) => [i, q.correctAnswer])
  );

  const handleExpire = useCallback(() => setFinished(true), []);

  const selectAnswer = (key: string) => {
    if (answers[current]) return; // already answered
    setAnswers((prev) => ({ ...prev, [current]: key }));
    setShowExplanation(false);
  };

  const goNext = () => {
    if (current === QUIZ_QUESTIONS.length - 1) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setShowExplanation(false);
    }
  };

  if (!started) return <QuizLanding onStart={() => setStarted(true)} />;

  // ─── Finished screen ───────────────────────────────────────────────────────
  if (finished) {
    const correct = QUIZ_QUESTIONS.filter((q, i) => answers[i] === q.correctAnswer).length;
    const attempted = Object.keys(answers).length;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return (
      <div className="max-w-3xl mx-auto">
        <div className="glass-card p-8 text-center mb-6">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{
              background: accuracy >= 60 ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.12)",
              border: `2px solid ${accuracy >= 60 ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.3)"}`,
            }}
          >
            <span className="text-2xl font-black" style={{ fontFamily: "Outfit", color: accuracy >= 60 ? "#6ee7b7" : "#fca5a5" }}>
              {accuracy}%
            </span>
          </div>
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Quiz Complete!
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--gray-300)" }}>
            {correct} correct out of {QUIZ_QUESTIONS.length} questions
          </p>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { label: "Correct", val: correct, color: "#6ee7b7" },
              { label: "Incorrect", val: attempted - correct, color: "#fca5a5" },
              { label: "Skipped", val: QUIZ_QUESTIONS.length - attempted, color: "#94a3b8" },
            ].map((s) => (
              <div key={s.label} className="p-4 rounded-xl" style={{ background: "rgba(13,27,62,0.4)", border: "1px solid rgba(99,102,241,0.1)" }}>
                <div className="text-2xl font-bold mb-1" style={{ fontFamily: "Outfit", color: s.color }}>{s.val}</div>
                <div className="text-xs" style={{ color: "var(--gray-500)" }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { setAnswers({}); setCurrent(0); setFinished(false); setShowExplanation(false); }} className="btn-primary">
              Retry Quiz
            </button>
            <a href="/dashboard" className="btn-secondary">
              Back to Dashboard
            </a>
          </div>
        </div>
      </div>
    );
  }

  // ─── Active quiz ───────────────────────────────────────────────────────────
  const q = QUIZ_QUESTIONS[current];
  const userAnswer = answers[current];
  const isAnswered = !!userAnswer;
  const isCorrect = userAnswer === q.correctAnswer;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Daily Quiz — June 4, 2026
          </h1>
          <p className="text-xs mt-0.5" style={{ color: "var(--gray-500)" }}>
            Question {current + 1} of {QUIZ_QUESTIONS.length}
          </p>
        </div>
        <QuizTimer onExpire={handleExpire} />
      </div>

      {/* Progress dots */}
      <div className="mb-5">
        <ProgressDots
          total={QUIZ_QUESTIONS.length}
          current={current}
          answers={answers}
          correct={correctMap}
        />
      </div>

      {/* Question card */}
      <div className="glass-card p-6 mb-4">
        {/* Meta */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs px-2.5 py-1 rounded-lg font-semibold" style={{ background: "rgba(255,153,51,0.1)", color: "var(--saffron-400)" }}>
            {q.exam} {q.year}
          </span>
          <span className="text-xs" style={{ color: "var(--gray-500)" }}>
            {q.subject}
          </span>
          {q.tags.map((t) => (
            <span key={t} className="text-[10px] px-2 py-0.5 rounded" style={{ background: "rgba(99,102,241,0.08)", color: "#a5b4fc" }}>
              {t}
            </span>
          ))}
        </div>

        {/* Question */}
        <p className="text-sm leading-relaxed whitespace-pre-line mb-6" style={{ color: "var(--white)" }}>
          {q.question}
        </p>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {q.options.map((opt) => {
            let bg = "rgba(13,27,62,0.4)";
            let border = "rgba(99,102,241,0.12)";
            let color = "var(--gray-300)";

            if (isAnswered) {
              if (opt.key === q.correctAnswer) {
                bg = "rgba(16,185,129,0.08)";
                border = "rgba(16,185,129,0.4)";
                color = "#6ee7b7";
              } else if (opt.key === userAnswer) {
                bg = "rgba(239,68,68,0.08)";
                border = "rgba(239,68,68,0.4)";
                color = "#fca5a5";
              }
            } else if (opt.key === userAnswer) {
              bg = "rgba(255,153,51,0.1)";
              border = "var(--saffron-500)";
              color = "var(--white)";
            }

            return (
              <button
                key={opt.key}
                onClick={() => selectAnswer(opt.key)}
                disabled={isAnswered}
                className="flex items-start gap-3 text-left p-4 rounded-xl transition-all duration-200"
                style={{ background: bg, border: `1px solid ${border}`, cursor: isAnswered ? "default" : "pointer" }}
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    background: opt.key === userAnswer && isAnswered
                      ? (isCorrect ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)")
                      : opt.key === q.correctAnswer && isAnswered
                        ? "rgba(16,185,129,0.2)"
                        : "rgba(99,102,241,0.12)",
                    color,
                  }}
                >
                  {opt.key}
                </span>
                <span className="text-sm leading-relaxed pt-0.5" style={{ color }}>
                  {opt.text}
                </span>
                {isAnswered && opt.key === q.correctAnswer && (
                  <CheckCircle2 size={15} className="ml-auto flex-shrink-0 mt-0.5" style={{ color: "#6ee7b7" }} />
                )}
                {isAnswered && opt.key === userAnswer && !isCorrect && (
                  <X size={15} className="ml-auto flex-shrink-0 mt-0.5" style={{ color: "#fca5a5" }} />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation toggle */}
        {isAnswered && (
          <div className="mt-4">
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="text-sm font-medium flex items-center gap-1.5 transition-colors"
              style={{ color: "var(--indigo-500)" }}
            >
              <Info size={14} />
              {showExplanation ? "Hide" : "Show"} Explanation & Elimination Logic
            </button>
            {showExplanation && <ExplanationPanel q={q} />}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => { setCurrent((c) => Math.max(0, c - 1)); setShowExplanation(false); }}
          disabled={current === 0}
          className="btn-secondary text-xs px-4 py-2 inline-flex disabled:opacity-40"
        >
          <ArrowLeft size={14} />
          Previous
        </button>
        <button
          onClick={goNext}
          disabled={!isAnswered}
          className="btn-primary text-xs px-5 py-2 disabled:opacity-40"
        >
          {current === QUIZ_QUESTIONS.length - 1 ? "Finish Quiz" : "Next Question"}
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
