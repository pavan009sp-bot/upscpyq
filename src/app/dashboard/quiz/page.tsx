"use client";

import React, { useState, useEffect, useCallback } from "react";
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
  Loader2,
  AlertCircle,
} from "lucide-react";
import { getDailyQuiz, todayDateString } from "@/lib/tests";
import { getQuestions, type Question } from "@/lib/questions";

const OPTION_KEYS = ["A", "B", "C", "D"] as const;

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// ─── Timer ────────────────────────────────────────────────────────────────────
function QuizTimer({ totalSeconds, onExpire }: { totalSeconds: number; onExpire: () => void }) {
  const [secs, setSecs] = useState(totalSeconds);

  useEffect(() => {
    if (secs <= 0) { onExpire(); return; }
    const id = setInterval(() => setSecs((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [secs, onExpire]);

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
      {formatTime(secs)}
    </span>
  );
}

// ─── Progress dots ────────────────────────────────────────────────────────────
function ProgressDots({
  total,
  current,
  answers,
  questions,
}: {
  total: number;
  current: number;
  answers: Record<number, string>;
  questions: Question[];
}) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {Array.from({ length: total }).map((_, i) => {
        const isDone = i < current;
        const isCur = i === current;
        const isRight = isDone && answers[i] === questions[i]?.correctAnswer;
        return (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full transition-all duration-300"
            style={{
              background: isCur
                ? "var(--saffron-500)"
                : isDone
                  ? isRight ? "#6ee7b7" : "#fca5a5"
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
function ExplanationPanel({ q }: { q: Question }) {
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
        <p className="leading-relaxed" style={{ color: "var(--gray-300)" }}>{q.explanation || "No explanation provided."}</p>
      </div>
      {q.eliminationLogic && (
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
      )}
      {q.commonMistake && (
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
      )}
    </div>
  );
}

// ─── No Quiz State ────────────────────────────────────────────────────────────
function NoQuizState() {
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="max-w-xl mx-auto mt-12 text-center">
      <div
        className="glass-card p-10 flex flex-col items-center gap-5"
        style={{ border: "1px solid rgba(255,153,51,0.15)" }}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: "rgba(255,153,51,0.1)" }}
        >
          <CalendarCheck size={30} style={{ color: "var(--saffron-400)" }} />
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            No Quiz for Today
          </h2>
          <p className="text-sm" style={{ color: "var(--gray-400)" }}>
            Today&apos;s quiz hasn&apos;t been published yet ({today}). Check back later or practice PYQs!
          </p>
        </div>
        <a href="/dashboard/pyq" className="btn-primary">
          Practice PYQs <ArrowRight size={15} />
        </a>
      </div>
    </div>
  );
}

// ─── Quiz Landing ─────────────────────────────────────────────────────────────
function QuizLanding({ quiz, questions, onStart }: {
  quiz: { title: string; duration: number };
  questions: Question[];
  onStart: () => void;
}) {
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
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
              {today}
            </span>
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              {quiz.title}
            </h2>
            <p className="text-sm mb-6" style={{ color: "var(--gray-300)" }}>
              {questions.length} questions covering current affairs, static-current linkages, and uncertainty-based MCQs. Each question comes with elimination logic and common mistake analysis.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              {[
                { icon: <Target size={14} />, label: `${questions.length} Questions` },
                { icon: <Clock size={14} />, label: `${quiz.duration} Minutes` },
                { icon: <Brain size={14} />, label: "Mixed Difficulty" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm" style={{ color: "var(--gray-300)" }}>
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

        {/* Info panel */}
        <div>
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <CalendarCheck size={15} style={{ color: "var(--saffron-400)" }} />
              <h3 className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                About This Quiz
              </h3>
            </div>
            <div className="flex flex-col gap-3 text-xs" style={{ color: "var(--gray-400)" }}>
              <p>📋 Questions are hand-picked by UPSC DNA editors from the real question bank.</p>
              <p>⏱️ Timer starts when you begin — manage your time wisely.</p>
              <p>💡 Explanation + Elimination Logic shown after each answer.</p>
              <p>🎯 UPSC marking scheme applies: +2 correct, −0.67 wrong.</p>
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
  const [loadingState, setLoadingState] = useState<"loading" | "no-quiz" | "ready" | "error">("loading");
  const [quizMeta, setQuizMeta] = useState<{ title: string; duration: number } | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [errorMsg, setErrorMsg] = useState("");

  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [finished, setFinished] = useState(false);

  // Load today's quiz from Firebase
  useEffect(() => {
    const dateStr = todayDateString();
    getDailyQuiz(dateStr)
      .then(async (quiz) => {
        if (!quiz || !quiz.isPublished || quiz.questionIds.length === 0) {
          setLoadingState("no-quiz");
          return;
        }
        // Fetch all questions from the bank and filter by IDs
        const { questions: allQ } = await getQuestions({}, 500);
        const idSet = new Set(quiz.questionIds);
        const quizQs = quiz.questionIds
          .map(id => allQ.find(q => q.id === id))
          .filter(Boolean) as Question[];

        if (quizQs.length === 0) {
          setLoadingState("no-quiz");
          return;
        }

        setQuizMeta({ title: quiz.title, duration: quiz.duration });
        setQuestions(quizQs);
        setLoadingState("ready");
      })
      .catch((e) => {
        console.error(e);
        setErrorMsg(e?.message ?? "Failed to load quiz");
        setLoadingState("error");
      });
  }, []);

  const handleExpire = useCallback(() => setFinished(true), []);

  const selectAnswer = (key: string) => {
    if (answers[current]) return; // already answered
    setAnswers((prev) => ({ ...prev, [current]: key }));
    setShowExplanation(false);
  };

  const goNext = () => {
    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setShowExplanation(false);
    }
  };

  // ─── Loading ──────────────────────────────────────────────────────────────
  if (loadingState === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex items-center gap-2" style={{ color: "var(--gray-400)" }}>
          <Loader2 size={20} className="animate-spin" /> Loading today&apos;s quiz…
        </div>
      </div>
    );
  }

  if (loadingState === "error") {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="glass-card p-6 text-center max-w-sm">
          <AlertCircle size={28} className="mx-auto mb-3" style={{ color: "#fca5a5" }} />
          <p className="text-sm font-semibold mb-1" style={{ color: "var(--white)" }}>Failed to load quiz</p>
          <p className="text-xs" style={{ color: "var(--gray-500)" }}>{errorMsg}</p>
        </div>
      </div>
    );
  }

  if (loadingState === "no-quiz") return <NoQuizState />;

  // ─── Landing ──────────────────────────────────────────────────────────────
  if (!started) {
    return (
      <QuizLanding
        quiz={quizMeta!}
        questions={questions}
        onStart={() => setStarted(true)}
      />
    );
  }

  // ─── Finished screen ──────────────────────────────────────────────────────
  if (finished) {
    const correct = questions.filter((q, i) => answers[i] === q.correctAnswer).length;
    const attempted = Object.keys(answers).length;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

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
          <p className="text-sm mb-1" style={{ color: "var(--gray-400)" }}>{quizMeta?.title}</p>
          <p className="text-sm mb-6" style={{ color: "var(--gray-300)" }}>
            {correct} correct out of {questions.length} questions · {today}
          </p>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { label: "Correct", val: correct, color: "#6ee7b7" },
              { label: "Incorrect", val: attempted - correct, color: "#fca5a5" },
              { label: "Skipped", val: questions.length - attempted, color: "#94a3b8" },
            ].map((s) => (
              <div key={s.label} className="p-4 rounded-xl" style={{ background: "rgba(13,27,62,0.4)", border: "1px solid rgba(99,102,241,0.1)" }}>
                <div className="text-2xl font-bold mb-1" style={{ fontFamily: "Outfit", color: s.color }}>{s.val}</div>
                <div className="text-xs" style={{ color: "var(--gray-500)" }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => { setAnswers({}); setCurrent(0); setFinished(false); setShowExplanation(false); }}
              className="btn-primary"
            >
              Retry Quiz
            </button>
            <a href="/dashboard" className="btn-secondary">Back to Dashboard</a>
          </div>
        </div>

        {/* Question review */}
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-3 border-b" style={{ borderColor: "rgba(99,102,241,0.08)" }}>
            <h3 className="text-sm font-semibold" style={{ color: "var(--white)" }}>Question Review</h3>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(99,102,241,0.06)" }}>
            {questions.map((q, i) => {
              const a = answers[i];
              const isCorrect = a === q.correctAnswer;
              const isSkipped = !a;
              return (
                <div key={q.id} className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 text-sm font-bold" style={{ color: "var(--saffron-400)" }}>{i + 1}.</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--gray-200)" }}>
                        {q.question.length > 180 ? q.question.slice(0, 180) + "…" : q.question}
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs">
                        {isSkipped ? (
                          <span style={{ color: "var(--gray-500)" }}>Skipped</span>
                        ) : (
                          <span style={{ color: isCorrect ? "#6ee7b7" : "#fca5a5" }}>
                            Your answer: ({a}) {q.options[a as "A"]}
                          </span>
                        )}
                        {!isCorrect && (
                          <span style={{ color: "#6ee7b7" }}>
                            Correct: ({q.correctAnswer}) {q.options[q.correctAnswer]}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ─── Active quiz ──────────────────────────────────────────────────────────
  const q = questions[current];
  const userAnswer = answers[current];
  const isAnswered = !!userAnswer;
  const isCorrect = userAnswer === q.correctAnswer;
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            {quizMeta?.title ?? "Daily Quiz"}
          </h1>
          <p className="text-xs mt-0.5" style={{ color: "var(--gray-500)" }}>
            Question {current + 1} of {questions.length} · {today}
          </p>
        </div>
        <QuizTimer totalSeconds={(quizMeta?.duration ?? 10) * 60} onExpire={handleExpire} />
      </div>

      {/* Progress dots */}
      <div className="mb-5">
        <ProgressDots
          total={questions.length}
          current={current}
          answers={answers}
          questions={questions}
        />
      </div>

      {/* Question card */}
      <div className="glass-card p-6 mb-4">
        {/* Meta */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs px-2.5 py-1 rounded-lg font-semibold" style={{ background: "rgba(255,153,51,0.1)", color: "var(--saffron-400)" }}>
            {q.exam} {q.year !== 0 ? q.year : ""}
          </span>
          <span className="text-xs" style={{ color: "var(--gray-500)" }}>{q.subject}</span>
          {q.topic && (
            <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(99,102,241,0.08)", color: "#a5b4fc" }}>
              {q.topic}
            </span>
          )}
          <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(139,92,246,0.08)", color: "#c4b5fd" }}>
            {q.questionType}
          </span>
        </div>

        {/* Question text */}
        <p className="text-sm leading-relaxed whitespace-pre-line mb-6" style={{ color: "var(--white)", lineHeight: "1.85" }}>
          {q.question}
        </p>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {OPTION_KEYS.map((key) => {
            const optText = q.options[key];
            let bg = "rgba(13,27,62,0.4)";
            let border = "rgba(99,102,241,0.12)";
            let color = "var(--gray-300)";

            if (isAnswered) {
              if (key === q.correctAnswer) {
                bg = "rgba(16,185,129,0.08)"; border = "rgba(16,185,129,0.4)"; color = "#6ee7b7";
              } else if (key === userAnswer) {
                bg = "rgba(239,68,68,0.08)"; border = "rgba(239,68,68,0.4)"; color = "#fca5a5";
              }
            } else if (key === userAnswer) {
              bg = "rgba(255,153,51,0.1)"; border = "var(--saffron-500)"; color = "var(--white)";
            }

            return (
              <button
                key={key}
                onClick={() => selectAnswer(key)}
                disabled={isAnswered}
                className="flex items-start gap-3 text-left p-4 rounded-xl transition-all duration-200"
                style={{ background: bg, border: `1px solid ${border}`, cursor: isAnswered ? "default" : "pointer" }}
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    background: key === userAnswer && isAnswered
                      ? (isCorrect ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)")
                      : key === q.correctAnswer && isAnswered
                        ? "rgba(16,185,129,0.2)"
                        : "rgba(99,102,241,0.12)",
                    color,
                  }}
                >
                  {key}
                </span>
                <span className="text-sm leading-relaxed pt-0.5 flex-1" style={{ color }}>
                  {optText}
                </span>
                {isAnswered && key === q.correctAnswer && (
                  <CheckCircle2 size={15} className="ml-auto flex-shrink-0 mt-0.5" style={{ color: "#6ee7b7" }} />
                )}
                {isAnswered && key === userAnswer && !isCorrect && (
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
              {showExplanation ? "Hide" : "Show"} Explanation &amp; Elimination Logic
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
          {current === questions.length - 1 ? "Finish Quiz" : "Next Question"}
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
