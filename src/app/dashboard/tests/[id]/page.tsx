"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, type User } from "firebase/auth";
import {
  getTest, fetchTestQuestions, saveAttempt,
  type TestSeries, type TestAttemptInput,
} from "@/lib/tests";
import type { Question } from "@/lib/questions";
import {
  Clock, ChevronLeft, ChevronRight, CheckCircle, AlertTriangle,
  Loader2, Flag, Send, BookOpen, Target, X,
} from "lucide-react";

type Answer = "A" | "B" | "C" | "D" | null;

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

export default function TestTakingPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [test, setTest] = useState<TestSeries | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Exam state
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const startTimeRef = useRef(0);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u));
    return unsub;
  }, []);

  // Load test + questions
  useEffect(() => {
    if (!id) return;
    (async () => {
      setLoading(true);
      try {
        const t = await getTest(id);
        if (!t) { setError("Test not found"); setLoading(false); return; }
        setTest(t);
        const qs = await fetchTestQuestions(t);
        if (qs.length === 0) { setError("No questions available for this test yet"); setLoading(false); return; }
        setQuestions(qs);
        setTimeLeft(t.duration * 60);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load test");
      } finally { setLoading(false); }
    })();
  }, [id]);

  // Timer
  useEffect(() => {
    if (!started || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft(p => {
        if (p <= 1) {
          clearInterval(interval);
          handleSubmit(); // auto-submit
          return 0;
        }
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [started]); // eslint-disable-line

  const handleStart = () => {
    setStarted(true);
    startTimeRef.current = Date.now();
  };

  const selectAnswer = (qId: string, ans: "A" | "B" | "C" | "D") => {
    setAnswers(p => ({ ...p, [qId]: p[qId] === ans ? null : ans }));
  };

  const toggleMark = (qId: string) => {
    setMarked(p => {
      const next = new Set(p);
      next.has(qId) ? next.delete(qId) : next.add(qId);
      return next;
    });
  };

  const handleSubmit = useCallback(async () => {
    if (submitting || attemptId) return;
    setSubmitting(true);
    const timeTaken = Math.round((Date.now() - startTimeRef.current) / 1000);

    let score = 0;
    let correctCount = 0;
    const mistakes: string[] = [];
    const skipped: string[] = [];

    questions.forEach(q => {
      const userAns = answers[q.id] ?? null;
      if (!userAns) {
        skipped.push(q.id);
      } else if (userAns === q.correctAnswer) {
        score += 2; // +2 for correct
        correctCount++;
      } else {
        score -= 0.67; // negative marking
        mistakes.push(q.id);
      }
    });

    const attempt: TestAttemptInput = {
      userId: user?.uid ?? "anonymous",
      testId: id,
      testType: "test",
      answers,
      score: Math.round(score * 100) / 100,
      totalQuestions: questions.length,
      correctCount,
      timeTaken,
      mistakes,
      skipped,
    };

    try {
      const aId = await saveAttempt(attempt);
      setAttemptId(aId);
      router.push(`/dashboard/tests/${id}/results?attempt=${aId}`);
    } catch {
      setError("Failed to save attempt");
      setSubmitting(false);
    }
  }, [submitting, attemptId, questions, answers, user, id, router]);

  // ─── Loading / Error / Not Found ────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={28} className="animate-spin" style={{ color: "var(--saffron-400)" }} />
          <p className="text-sm" style={{ color: "var(--gray-400)" }}>Loading test…</p>
        </div>
      </div>
    );
  }

  if (error || !test) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="glass-card p-8 text-center max-w-sm">
          <AlertTriangle size={28} className="mx-auto mb-3" style={{ color: "#fca5a5" }} />
          <p className="text-sm font-semibold mb-1" style={{ color: "var(--white)" }}>
            {error || "Test not found"}
          </p>
          <button onClick={() => router.push("/dashboard/tests")} className="btn-primary text-xs px-4 py-2 mt-3">
            ← Back to Tests
          </button>
        </div>
      </div>
    );
  }

  // ─── Pre-start screen ──────────────────────────────────────────────────────
  if (!started) {
    return (
      <div className="max-w-xl mx-auto mt-8">
        <div className="glass-card p-8 flex flex-col items-center text-center gap-5">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,rgba(255,153,51,0.2),rgba(99,102,241,0.2))" }}>
            <BookOpen size={28} style={{ color: "var(--saffron-400)" }} />
          </div>
          <div>
            <h1 className="text-xl font-bold mb-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              {test.title}
            </h1>
            {test.description && (
              <p className="text-sm leading-relaxed" style={{ color: "var(--gray-300)" }}>{test.description}</p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4 w-full p-4 rounded-xl" style={{ background: "rgba(13,27,62,0.5)" }}>
            <div className="text-center">
              <Target size={18} className="mx-auto mb-1" style={{ color: "#a5b4fc" }} />
              <p className="text-lg font-bold" style={{ color: "var(--white)" }}>{questions.length}</p>
              <p className="text-[11px]" style={{ color: "var(--gray-500)" }}>Questions</p>
            </div>
            <div className="text-center">
              <Clock size={18} className="mx-auto mb-1" style={{ color: "#fcd34d" }} />
              <p className="text-lg font-bold" style={{ color: "var(--white)" }}>{test.duration}</p>
              <p className="text-[11px]" style={{ color: "var(--gray-500)" }}>Minutes</p>
            </div>
            <div className="text-center">
              <BookOpen size={18} className="mx-auto mb-1" style={{ color: "#6ee7b7" }} />
              <p className="text-lg font-bold" style={{ color: "var(--white)" }}>{test.subject}</p>
              <p className="text-[11px]" style={{ color: "var(--gray-500)" }}>Subject</p>
            </div>
          </div>

          <div className="text-xs leading-relaxed p-3 rounded-xl w-full" style={{ background: "rgba(255,153,51,0.06)", color: "var(--gray-400)" }}>
            <strong style={{ color: "var(--saffron-400)" }}>Instructions:</strong>
            <ul className="mt-1 flex flex-col gap-0.5 text-left">
              <li>• +2 marks for each correct answer</li>
              <li>• −0.67 marks for each wrong answer</li>
              <li>• No negative marking for unanswered questions</li>
              <li>• Timer will auto-submit when time runs out</li>
              <li>• You can mark questions for review and come back</li>
            </ul>
          </div>

          <button onClick={handleStart} className="btn-primary text-sm px-8 py-3 w-full flex items-center justify-center gap-2">
            Start Test <ChevronRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  // ─── Test-taking UI ─────────────────────────────────────────────────────────
  const q = questions[currentQ];
  const userAns = answers[q.id] ?? null;
  const isMarked = marked.has(q.id);
  const answered = Object.values(answers).filter(Boolean).length;
  const timerDanger = timeLeft < 120;

  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      {/* Top bar: timer + progress */}
      <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0"
        style={{ background: "rgba(13,27,62,0.6)", borderColor: "rgba(99,102,241,0.1)" }}>
        <div className="flex items-center gap-4">
          <p className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Q {currentQ + 1} / {questions.length}
          </p>
          <div className="hidden sm:flex items-center gap-1.5 text-xs" style={{ color: "var(--gray-400)" }}>
            <CheckCircle size={12} style={{ color: "#6ee7b7" }} /> {answered} answered
            <span className="mx-1" style={{ color: "var(--gray-600)" }}>·</span>
            <Flag size={12} style={{ color: "#fcd34d" }} /> {marked.size} flagged
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-bold ${timerDanger ? "animate-pulse" : ""}`}
            style={{
              background: timerDanger ? "rgba(239,68,68,0.15)" : "rgba(99,102,241,0.1)",
              color: timerDanger ? "#fca5a5" : "#a5b4fc",
              border: `1px solid ${timerDanger ? "rgba(239,68,68,0.3)" : "rgba(99,102,241,0.2)"}`,
            }}>
            <Clock size={14} /> {formatTime(timeLeft)}
          </div>
          <button onClick={() => setShowConfirm(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
            style={{ background: "rgba(16,185,129,0.1)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.25)" }}>
            <Send size={12} /> Submit
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Question panel */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          {/* Question text */}
          <div className="mb-6">
            <div className="flex items-start gap-3 mb-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: "rgba(255,153,51,0.12)", color: "var(--saffron-400)" }}>
                {currentQ + 1}
              </span>
              <div className="flex-1">
                <div className="flex gap-1.5 mb-2 flex-wrap">
                  <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "rgba(99,102,241,0.08)", color: "#a5b4fc" }}>{q.subject}</span>
                  {q.topic && <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "rgba(16,185,129,0.08)", color: "#6ee7b7" }}>{q.topic}</span>}
                  <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "rgba(139,92,246,0.08)", color: "#c4b5fd" }}>{q.questionType}</span>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "var(--white)" }}>{q.question}</p>
              </div>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-2.5 ml-11">
              {(["A", "B", "C", "D"] as const).map(opt => {
                const selected = userAns === opt;
                return (
                  <button key={opt} onClick={() => selectAnswer(q.id, opt)}
                    className="flex items-start gap-3 px-4 py-3.5 rounded-xl text-sm text-left transition-all"
                    style={{
                      background: selected ? "rgba(99,102,241,0.12)" : "rgba(13,27,62,0.4)",
                      border: `1.5px solid ${selected ? "rgba(99,102,241,0.4)" : "rgba(99,102,241,0.1)"}`,
                      color: selected ? "#a5b4fc" : "var(--gray-200)",
                    }}>
                    <span className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{
                        background: selected ? "rgba(99,102,241,0.3)" : "rgba(99,102,241,0.08)",
                        color: selected ? "#fff" : "var(--gray-400)",
                      }}>
                      {opt}
                    </span>
                    <span className="flex-1 leading-relaxed">{q.options[opt]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center gap-3 ml-11">
            <button onClick={() => toggleMark(q.id)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium"
              style={{
                background: isMarked ? "rgba(252,211,77,0.12)" : "rgba(99,102,241,0.06)",
                color: isMarked ? "#fcd34d" : "var(--gray-400)",
                border: `1px solid ${isMarked ? "rgba(252,211,77,0.3)" : "rgba(99,102,241,0.1)"}`,
              }}>
              <Flag size={12} /> {isMarked ? "Flagged" : "Flag for Review"}
            </button>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={() => setCurrentQ(p => Math.max(0, p - 1))} disabled={currentQ === 0}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium disabled:opacity-30"
                style={{ background: "rgba(99,102,241,0.08)", color: "#a5b4fc" }}>
                <ChevronLeft size={13} /> Previous
              </button>
              {currentQ < questions.length - 1 ? (
                <button onClick={() => setCurrentQ(p => p + 1)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium"
                  style={{ background: "rgba(99,102,241,0.12)", color: "#a5b4fc" }}>
                  Next <ChevronRight size={13} />
                </button>
              ) : (
                <button onClick={() => setShowConfirm(true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold"
                  style={{ background: "rgba(16,185,129,0.12)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.3)" }}>
                  <Send size={13} /> Submit Test
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right sidebar: question grid */}
        <div className="hidden lg:flex flex-col w-56 border-l p-4 flex-shrink-0 overflow-y-auto"
          style={{ borderColor: "rgba(99,102,241,0.1)", background: "rgba(5,10,25,0.5)" }}>
          <p className="text-[10px] font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--gray-400)" }}>
            Question Navigator
          </p>
          <div className="grid grid-cols-5 gap-1.5">
            {questions.map((qq, i) => {
              const a = answers[qq.id];
              const m = marked.has(qq.id);
              const isCurrent = i === currentQ;
              let bg = "rgba(99,102,241,0.06)";
              let color = "var(--gray-500)";
              let border = "rgba(99,102,241,0.1)";
              if (isCurrent) { bg = "rgba(255,153,51,0.2)"; color = "var(--saffron-400)"; border = "rgba(255,153,51,0.5)"; }
              else if (a) { bg = "rgba(16,185,129,0.12)"; color = "#6ee7b7"; border = "rgba(16,185,129,0.3)"; }
              if (m && !isCurrent) { border = "rgba(252,211,77,0.5)"; }
              return (
                <button key={qq.id} onClick={() => setCurrentQ(i)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold transition-all"
                  style={{ background: bg, color, border: `1.5px solid ${border}` }}>
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-1.5 text-[10px]" style={{ color: "var(--gray-500)" }}>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded" style={{ background: "rgba(255,153,51,0.2)", border: "1px solid rgba(255,153,51,0.5)" }} /> Current</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded" style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.3)" }} /> Answered</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded" style={{ background: "rgba(99,102,241,0.06)", border: "1.5px solid rgba(252,211,77,0.5)" }} /> Flagged</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded" style={{ background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.1)" }} /> Unanswered</div>
          </div>
        </div>
      </div>

      {/* Submit confirmation modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowConfirm(false)} />
          <div className="relative glass-card p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(16,185,129,0.1)" }}>
                <Send size={18} style={{ color: "#6ee7b7" }} />
              </div>
              <div>
                <h3 className="font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>Submit Test?</h3>
                <p className="text-xs" style={{ color: "var(--gray-500)" }}>This action cannot be undone</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 p-3 rounded-xl mb-4" style={{ background: "rgba(13,27,62,0.5)" }}>
              <div className="text-center">
                <p className="text-sm font-bold" style={{ color: "#6ee7b7" }}>{answered}</p>
                <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>Answered</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold" style={{ color: "#fcd34d" }}>{marked.size}</p>
                <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>Flagged</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold" style={{ color: "#fca5a5" }}>{questions.length - answered}</p>
                <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>Unanswered</p>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowConfirm(false)} className="px-4 py-2 rounded-xl text-sm"
                style={{ background: "rgba(99,102,241,0.08)", color: "var(--gray-300)" }}>
                Go Back
              </button>
              <button onClick={handleSubmit} disabled={submitting}
                className="px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
                style={{ background: "rgba(16,185,129,0.15)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.3)" }}>
                {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
