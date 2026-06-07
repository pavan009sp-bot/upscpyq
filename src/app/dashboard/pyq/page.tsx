"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Link from "next/link";
import { getQuestions, SUBJECTS, EXAMS, type Question } from "@/lib/questions";
import {
  BookOpen, ChevronRight, ChevronLeft, CheckCircle, XCircle,
  MinusCircle, Loader2, Target, Clock, Flag, Send, RotateCcw,
  Eye, EyeOff, Zap, Globe, BookMarked, BarChart3, AlertTriangle,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type SessionView = "subjects" | "topics" | "config" | "exam" | "results";
type Answer = "A" | "B" | "C" | "D" | null;

const OPTION_LABELS = { A: "(a)", B: "(b)", C: "(c)", D: "(d)" };

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

// ─── Subject Card ─────────────────────────────────────────────────────────────
function SubjectCard({ subject, count, onClick }: { subject: string; count: number; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className="glass-card p-5 text-left flex flex-col gap-3 group transition-all"
      style={{ borderColor: "rgba(99,102,241,0.15)" }}>
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(255,153,51,0.1)" }}>
          <BookOpen size={18} style={{ color: "var(--saffron-400)" }} />
        </div>
        <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: "var(--gray-500)" }} />
      </div>
      <div>
        <h3 className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>{subject}</h3>
        <p className="text-xs mt-0.5" style={{ color: "var(--gray-500)" }}>{count} questions available</p>
      </div>
    </button>
  );
}

// ─── Session Config Screen ─────────────────────────────────────────────────────
function SessionConfig({
  subject,
  available,
  selectedExam,
  onExamChange,
  onStart,
  onBack,
}: {
  subject: string;
  available: Question[];
  selectedExam: string;
  onExamChange: (e: string) => void;
  onStart: (qs: Question[], duration: number) => void;
  onBack: () => void;
}) {
  const [qCount, setQCount] = useState(25);
  const [minPerQ, setMinPerQ] = useState(1.5); // minutes per question

  const examsAvailable = useMemo(() => {
    const set = new Set(available.map(q => q.exam ?? "Unknown"));
    return ["All", ...Array.from(set)];
  }, [available]);

  const filteredByExam = selectedExam === "All"
    ? available
    : available.filter(q => q.exam === selectedExam);

  const actualCount = Math.min(qCount, filteredByExam.length);
  const duration = Math.round(actualCount * minPerQ);

  const handleStart = () => {
    // Shuffle and pick
    const shuffled = [...filteredByExam];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    onStart(shuffled.slice(0, actualCount), duration);
  };

  return (
    <div className="max-w-xl mx-auto mt-4">
      <div className="flex items-center gap-3 mb-5">
        <button onClick={onBack} className="text-xs flex items-center gap-1" style={{ color: "var(--gray-500)" }}>
          <ChevronLeft size={14} /> All Subjects
        </button>
        <span style={{ color: "var(--gray-600)" }}>›</span>
        <h1 className="text-lg font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>{subject}</h1>
      </div>

      <div className="glass-card p-7 flex flex-col gap-6">
        <div className="flex items-center gap-3 pb-4 border-b" style={{ borderColor: "rgba(99,102,241,0.08)" }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,rgba(255,153,51,0.2),rgba(99,102,241,0.15))" }}>
            <BookMarked size={22} style={{ color: "var(--saffron-400)" }} />
          </div>
          <div>
            <h2 className="text-base font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              Configure Practice Session
            </h2>
            <p className="text-xs" style={{ color: "var(--gray-500)" }}>{available.length} questions available in {subject}</p>
          </div>
        </div>

        {/* Exam Filter */}
        <div>
          <label className="label-xs mb-2">Filter by Exam</label>
          <div className="flex flex-wrap gap-2">
            {examsAvailable.map(ex => (
              <button key={ex} onClick={() => onExamChange(ex)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{
                  background: selectedExam === ex ? "rgba(255,153,51,0.15)" : "rgba(99,102,241,0.05)",
                  color: selectedExam === ex ? "var(--saffron-400)" : "var(--gray-400)",
                  border: `1px solid ${selectedExam === ex ? "rgba(255,153,51,0.4)" : "rgba(99,102,241,0.1)"}`,
                }}>
                {ex === "All" && <Globe size={11} />} {ex === "All" ? "All Exams" : ex}
              </button>
            ))}
          </div>
          <p className="text-[10px] mt-1.5" style={{ color: "var(--gray-500)" }}>
            {filteredByExam.length} questions match this filter
          </p>
        </div>

        {/* Number of Questions */}
        <div>
          <label className="label-xs mb-2">Number of Questions</label>
          <div className="grid grid-cols-4 gap-2">
            {[10, 25, 50, filteredByExam.length].map(n => {
              const label = n === filteredByExam.length ? "All" : String(n);
              const disabled = n > filteredByExam.length;
              return (
                <button key={n} onClick={() => !disabled && setQCount(n)} disabled={disabled}
                  className="py-2.5 rounded-xl text-xs font-semibold transition-all disabled:opacity-30"
                  style={{
                    background: qCount === n ? "rgba(255,153,51,0.15)" : "rgba(99,102,241,0.06)",
                    color: qCount === n ? "var(--saffron-400)" : "var(--gray-400)",
                    border: `1.5px solid ${qCount === n ? "rgba(255,153,51,0.4)" : "rgba(99,102,241,0.1)"}`,
                  }}>
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time per question */}
        <div>
          <label className="label-xs mb-2">Time per Question</label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 1.5, 2, 3].map(t => (
              <button key={t} onClick={() => setMinPerQ(t)}
                className="py-2.5 rounded-xl text-xs font-semibold transition-all"
                style={{
                  background: minPerQ === t ? "rgba(99,102,241,0.15)" : "rgba(99,102,241,0.06)",
                  color: minPerQ === t ? "#a5b4fc" : "var(--gray-400)",
                  border: `1.5px solid ${minPerQ === t ? "rgba(99,102,241,0.4)" : "rgba(99,102,241,0.1)"}`,
                }}>
                {t} min
              </button>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="p-4 rounded-xl flex items-center justify-between"
          style={{ background: "rgba(255,153,51,0.06)", border: "1px solid rgba(255,153,51,0.12)" }}>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5" style={{ color: "var(--gray-300)" }}>
              <Target size={13} style={{ color: "var(--saffron-400)" }} /> {actualCount} Questions
            </div>
            <div className="flex items-center gap-1.5" style={{ color: "var(--gray-300)" }}>
              <Clock size={13} style={{ color: "#a5b4fc" }} /> {duration} Minutes
            </div>
          </div>
          <div className="text-[11px] text-right" style={{ color: "var(--gray-500)" }}>
            +2 / −0.67
          </div>
        </div>

        {/* Marking scheme reminder */}
        <div className="text-xs p-3 rounded-xl" style={{ background: "rgba(99,102,241,0.05)", color: "var(--gray-400)" }}>
          <strong style={{ color: "var(--gray-300)" }}>UPSC Marking Scheme:</strong> +2 for correct · −0.67 for wrong · 0 for unattempted
        </div>

        <button onClick={handleStart} disabled={filteredByExam.length === 0}
          className="btn-primary text-sm py-3 flex items-center justify-center gap-2 disabled:opacity-40">
          <Zap size={15} /> Start Practice Session
        </button>
      </div>
    </div>
  );
}

// ─── Exam Screen ───────────────────────────────────────────────────────────────
function ExamScreen({
  questions,
  subject,
  totalSeconds,
  onComplete,
}: {
  questions: Question[];
  subject: string;
  totalSeconds: number;
  onComplete: (answers: Record<string, Answer>, timeTaken: number) => void;
}) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [showConfirm, setShowConfirm] = useState(false);
  const startRef = useRef(Date.now());

  // Timer
  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft(p => {
        if (p <= 1) {
          clearInterval(t);
          const taken = Math.round((Date.now() - startRef.current) / 1000);
          onComplete(answers, taken);
          return 0;
        }
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []); // eslint-disable-line

  const q = questions[currentQ];
  const userAns = answers[q.id] ?? null;
  const isMarked = marked.has(q.id);
  const answered = Object.values(answers).filter(Boolean).length;
  const timerDanger = timeLeft < 120;

  const selectAnswer = (opt: "A" | "B" | "C" | "D") => {
    setAnswers(p => ({ ...p, [q.id]: p[q.id] === opt ? null : opt }));
  };

  const toggleMark = () => {
    setMarked(p => { const n = new Set(p); n.has(q.id) ? n.delete(q.id) : n.add(q.id); return n; });
  };

  const handleSubmit = () => {
    const taken = Math.round((Date.now() - startRef.current) / 1000);
    onComplete(answers, taken);
  };

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 64px)" }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b flex-shrink-0"
        style={{ background: "rgba(10,15,30,0.8)", borderColor: "rgba(99,102,241,0.1)" }}>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold" style={{ color: "var(--white)" }}>
            {subject}
          </span>
          <span className="text-xs hidden sm:block" style={{ color: "var(--gray-500)" }}>
            Q {currentQ + 1} / {questions.length}
          </span>
          <div className="hidden sm:flex items-center gap-1.5 text-xs" style={{ color: "var(--gray-500)" }}>
            <CheckCircle size={11} style={{ color: "#6ee7b7" }} /> {answered} answered
            {marked.size > 0 && <>
              <span className="mx-1" style={{ color: "var(--gray-600)" }}>·</span>
              <Flag size={11} style={{ color: "#fcd34d" }} /> {marked.size} flagged
            </>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Timer */}
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-sm font-bold ${timerDanger ? "animate-pulse" : ""}`}
            style={{
              background: timerDanger ? "rgba(239,68,68,0.12)" : "rgba(99,102,241,0.08)",
              color: timerDanger ? "#fca5a5" : "#a5b4fc",
              border: `1px solid ${timerDanger ? "rgba(239,68,68,0.25)" : "rgba(99,102,241,0.15)"}`,
            }}>
            <Clock size={13} /> {formatTime(timeLeft)}
          </div>
          <button onClick={() => setShowConfirm(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
            style={{ background: "rgba(16,185,129,0.1)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.2)" }}>
            <Send size={12} /> Submit
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main question panel */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-5 py-6">
            {/* Question meta */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                style={{ background: "rgba(255,153,51,0.1)", color: "#ff9933" }}>
                {q.exam ?? "General"}
              </span>
              {q.year && q.year !== 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(99,102,241,0.08)", color: "#a5b4fc" }}>
                  {q.year}
                </span>
              )}
              <span className="text-[10px] px-2 py-0.5 rounded-full"
                style={{ background: "rgba(139,92,246,0.08)", color: "#c4b5fd" }}>
                {q.questionType}
              </span>
              {q.topic && (
                <span className="text-[10px] px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(16,185,129,0.07)", color: "#6ee7b7" }}>
                  {q.topic}
                </span>
              )}
            </div>

            {/* Question number + text — UPSC booklet style */}
            <div className="mb-6">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 text-sm font-bold mt-0.5" style={{ color: "var(--saffron-400)" }}>
                  {currentQ + 1}.
                </span>
                <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "var(--white)", lineHeight: "1.8" }}>
                  {q.question}
                </p>
              </div>
            </div>

            {/* Options — UPSC style (a), (b), (c), (d) */}
            <div className="flex flex-col gap-2 ml-6">
              {(["A", "B", "C", "D"] as const).map(opt => {
                const selected = userAns === opt;
                return (
                  <button key={opt} onClick={() => selectAnswer(opt)}
                    className="flex items-start gap-3 px-4 py-3 rounded-xl text-sm text-left transition-all"
                    style={{
                      background: selected ? "rgba(99,102,241,0.12)" : "rgba(13,27,62,0.5)",
                      border: `1.5px solid ${selected ? "rgba(99,102,241,0.4)" : "rgba(99,102,241,0.08)"}`,
                      color: selected ? "#a5b4fc" : "var(--gray-200)",
                    }}>
                    <span className="flex-shrink-0 text-xs font-bold mt-0.5 w-8"
                      style={{ color: selected ? "#a5b4fc" : "var(--gray-500)" }}>
                      {OPTION_LABELS[opt]}
                    </span>
                    <span className="flex-1 leading-relaxed">{q.options[opt]}</span>
                    {selected && (
                      <div className="flex-shrink-0 w-4 h-4 rounded-full border-2 mt-0.5"
                        style={{ borderColor: "#a5b4fc", background: "rgba(99,102,241,0.3)" }} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom navigation */}
            <div className="flex items-center gap-3 mt-6 ml-6">
              <button onClick={toggleMark}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium"
                style={{
                  background: isMarked ? "rgba(252,211,77,0.1)" : "rgba(99,102,241,0.05)",
                  color: isMarked ? "#fcd34d" : "var(--gray-500)",
                  border: `1px solid ${isMarked ? "rgba(252,211,77,0.3)" : "rgba(99,102,241,0.08)"}`,
                }}>
                <Flag size={12} /> {isMarked ? "Review Flagged" : "Flag for Review"}
              </button>

              <div className="flex items-center gap-2 ml-auto">
                {userAns && (
                  <button onClick={() => setAnswers(p => ({ ...p, [q.id]: null }))}
                    className="text-xs px-2 py-1.5 rounded-lg"
                    style={{ color: "var(--gray-600)", background: "rgba(99,102,241,0.04)" }}>
                    Clear
                  </button>
                )}
                <button onClick={() => setCurrentQ(p => Math.max(0, p - 1))} disabled={currentQ === 0}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium disabled:opacity-30"
                  style={{ background: "rgba(99,102,241,0.08)", color: "#a5b4fc" }}>
                  <ChevronLeft size={13} /> Prev
                </button>
                {currentQ < questions.length - 1 ? (
                  <button onClick={() => setCurrentQ(p => p + 1)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold"
                    style={{ background: "rgba(255,153,51,0.1)", color: "var(--saffron-400)", border: "1px solid rgba(255,153,51,0.2)" }}>
                    Next <ChevronRight size={13} />
                  </button>
                ) : (
                  <button onClick={() => setShowConfirm(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold"
                    style={{ background: "rgba(16,185,129,0.1)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.25)" }}>
                    <Send size={13} /> Submit
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Question navigator */}
        <div className="hidden lg:flex flex-col w-52 border-l p-4 flex-shrink-0 overflow-y-auto"
          style={{ borderColor: "rgba(99,102,241,0.08)", background: "rgba(5,10,25,0.6)" }}>
          <p className="text-[10px] font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--gray-400)" }}>
            Question Navigator
          </p>
          <div className="grid grid-cols-5 gap-1.5 mb-4">
            {questions.map((qq, i) => {
              const a = answers[qq.id];
              const m = marked.has(qq.id);
              const isCur = i === currentQ;
              let bg = "rgba(99,102,241,0.05)";
              let color = "var(--gray-600)";
              let border = "rgba(99,102,241,0.08)";
              if (isCur) { bg = "rgba(255,153,51,0.18)"; color = "var(--saffron-400)"; border = "rgba(255,153,51,0.5)"; }
              else if (a) { bg = "rgba(16,185,129,0.1)"; color = "#6ee7b7"; border = "rgba(16,185,129,0.25)"; }
              if (m && !isCur) { border = "rgba(252,211,77,0.5)"; }
              return (
                <button key={qq.id} onClick={() => setCurrentQ(i)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold"
                  style={{ background: bg, color, border: `1.5px solid ${border}` }}>
                  {i + 1}
                </button>
              );
            })}
          </div>
          {/* Legend */}
          <div className="flex flex-col gap-1 text-[10px]" style={{ color: "var(--gray-600)" }}>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded" style={{ background: "rgba(255,153,51,0.18)", border: "1px solid rgba(255,153,51,0.5)" }} /> Current</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)" }} /> Answered</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded" style={{ background: "rgba(99,102,241,0.05)", border: "1.5px solid rgba(252,211,77,0.5)" }} /> Flagged</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded" style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.08)" }} /> Unanswered</div>
          </div>
        </div>
      </div>

      {/* Submit confirmation */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowConfirm(false)} />
          <div className="relative glass-card p-6 max-w-sm w-full">
            <h3 className="font-bold mb-1" style={{ fontFamily: "Outfit", color: "var(--white)" }}>Submit Session?</h3>
            <p className="text-xs mb-4" style={{ color: "var(--gray-500)" }}>This will end your practice session</p>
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
            <div className="flex gap-3">
              <button onClick={() => setShowConfirm(false)} className="flex-1 py-2.5 rounded-xl text-sm"
                style={{ background: "rgba(99,102,241,0.08)", color: "var(--gray-300)" }}>Back</button>
              <button onClick={handleSubmit} className="flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                style={{ background: "rgba(16,185,129,0.12)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.3)" }}>
                <Send size={13} /> Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Results Screen ────────────────────────────────────────────────────────────
function ResultsScreen({
  questions,
  answers,
  timeTaken,
  subject,
  onReattemptMistakes,
  onRetakeAll,
  onBack,
}: {
  questions: Question[];
  answers: Record<string, Answer>;
  timeTaken: number;
  subject: string;
  onReattemptMistakes: (qs: Question[]) => void;
  onRetakeAll: () => void;
  onBack: () => void;
}) {
  const [expandedQ, setExpandedQ] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "correct" | "wrong" | "skipped">("all");

  const stats = useMemo(() => {
    let correct = 0, wrong = 0, skipped = 0;
    let score = 0;
    const mistakes: Question[] = [];
    questions.forEach(q => {
      const a = answers[q.id] ?? null;
      if (!a) { skipped++; }
      else if (a === q.correctAnswer) { correct++; score += 2; }
      else { wrong++; score -= 0.67; mistakes.push(q); }
    });
    return {
      correct, wrong, skipped,
      score: Math.round(score * 100) / 100,
      maxScore: questions.length * 2,
      accuracy: questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0,
      mistakes,
    };
  }, [questions, answers]);

  const filtered = useMemo(() => {
    return questions.filter(q => {
      const a = answers[q.id] ?? null;
      if (filter === "correct") return a === q.correctAnswer;
      if (filter === "wrong") return a && a !== q.correctAnswer;
      if (filter === "skipped") return !a;
      return true;
    });
  }, [questions, answers, filter]);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <button onClick={onBack} className="text-xs flex items-center gap-1" style={{ color: "var(--gray-500)" }}>
          <ChevronLeft size={14} /> {subject}
        </button>
        <span style={{ color: "var(--gray-600)" }}>›</span>
        <h1 className="text-lg font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>Session Results</h1>
      </div>

      {/* Score card */}
      <div className="glass-card p-6 mb-5">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-5 items-center">
          <div className="text-center sm:border-r col-span-1" style={{ borderColor: "rgba(99,102,241,0.1)" }}>
            <p className="text-3xl font-bold" style={{ fontFamily: "Outfit", color: stats.score >= 0 ? "var(--saffron-400)" : "#fca5a5" }}>
              {stats.score}
            </p>
            <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>out of {stats.maxScore}</p>
          </div>
          {[
            { val: `${stats.accuracy}%`, label: "Accuracy", color: stats.accuracy >= 70 ? "#6ee7b7" : stats.accuracy >= 40 ? "#fcd34d" : "#fca5a5" },
            { val: String(stats.correct), label: "Correct", color: "#6ee7b7" },
            { val: String(stats.wrong), label: "Wrong", color: "#fca5a5" },
            { val: formatTime(timeTaken), label: "Time", color: "#a5b4fc" },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className="text-lg font-bold" style={{ color: s.color }}>{s.val}</p>
              <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button onClick={onRetakeAll}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold"
          style={{ background: "rgba(255,153,51,0.1)", color: "var(--saffron-400)", border: "1px solid rgba(255,153,51,0.2)" }}>
          <Zap size={13} /> Practice Again (New Shuffle)
        </button>
        {stats.mistakes.length > 0 && (
          <button onClick={() => onReattemptMistakes(stats.mistakes)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold"
            style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.15)" }}>
            <RotateCcw size={13} /> Reattempt Mistakes ({stats.mistakes.length})
          </button>
        )}
      </div>

      {/* Question Analysis */}
      <div className="glass-card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: "rgba(99,102,241,0.08)" }}>
          <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--white)" }}>
            <BarChart3 size={14} style={{ color: "#a5b4fc" }} /> Question Analysis
          </h3>
          <div className="flex gap-1.5">
            {(["all", "correct", "wrong", "skipped"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium"
                style={{
                  background: filter === f ? "rgba(255,153,51,0.12)" : "rgba(99,102,241,0.05)",
                  color: filter === f ? "var(--saffron-400)" : "var(--gray-500)",
                }}>
                {f === "all" ? `All (${questions.length})` : f === "correct" ? `✓ ${stats.correct}` : f === "wrong" ? `✗ ${stats.wrong}` : `○ ${stats.skipped}`}
              </button>
            ))}
          </div>
        </div>
        <div className="divide-y" style={{ borderColor: "rgba(99,102,241,0.06)" }}>
          {filtered.map((q, i) => {
            const a = answers[q.id] ?? null;
            const isCorrect = a === q.correctAnswer;
            const isSkipped = !a;
            const isExpanded = expandedQ === q.id;

            return (
              <div key={q.id} className="px-5 py-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {isSkipped ? <MinusCircle size={15} style={{ color: "var(--gray-600)" }} /> :
                     isCorrect ? <CheckCircle size={15} style={{ color: "#6ee7b7" }} /> :
                     <XCircle size={15} style={{ color: "#fca5a5" }} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--gray-200)", lineHeight: "1.7" }}>
                      <span className="font-bold mr-1.5" style={{ color: "var(--saffron-400)" }}>
                        {questions.indexOf(q) + 1}.
                      </span>
                      {q.question.length > 200 ? q.question.slice(0, 200) + "…" : q.question}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-1.5">
                      {!isSkipped && (
                        <span className="text-[11px]" style={{ color: isCorrect ? "#6ee7b7" : "#fca5a5" }}>
                          Your: {OPTION_LABELS[a as "A"]} {q.options[a as "A"]}
                        </span>
                      )}
                      {!isCorrect && (
                        <span className="text-[11px]" style={{ color: "#6ee7b7" }}>
                          Correct: {OPTION_LABELS[q.correctAnswer]} {q.options[q.correctAnswer]}
                        </span>
                      )}
                    </div>
                    <button onClick={() => setExpandedQ(isExpanded ? null : q.id)}
                      className="flex items-center gap-1 text-[11px]" style={{ color: "#a5b4fc" }}>
                      {isExpanded ? <EyeOff size={11} /> : <Eye size={11} />}
                      {isExpanded ? "Hide" : "Show"} Explanation
                    </button>
                    {isExpanded && (
                      <div className="mt-2.5 p-3.5 rounded-xl text-xs leading-relaxed flex flex-col gap-2"
                        style={{ background: "rgba(99,102,241,0.05)", color: "var(--gray-300)" }}>
                        {q.explanation ? <p>{q.explanation}</p> : <p style={{ color: "var(--gray-500)" }}>No explanation added yet</p>}
                        {q.eliminationLogic && <p><strong style={{ color: "#a5b4fc" }}>Elimination Logic:</strong> {q.eliminationLogic}</p>}
                        {q.commonMistake && <p><strong style={{ color: "#fca5a5" }}>Common Mistake:</strong> {q.commonMistake}</p>}
                      </div>
                    )}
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

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function PYQPage() {
  const [view, setView] = useState<SessionView>("subjects");
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(""); // empty = all topics
  const [selectedExam, setSelectedExam] = useState("All");
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, Answer>>({});
  const [sessionTime, setSessionTime] = useState(0);
  const [sessionDuration, setSessionDuration] = useState(0);

  useEffect(() => {
    getQuestions({}, 500).then(({ questions }) => setAllQuestions(questions))
      .catch(console.error).finally(() => setLoading(false));
  }, []);

  const subjectStats = useMemo(() => {
    const map = new Map<string, number>();
    SUBJECTS.forEach(s => map.set(s, 0));
    allQuestions.forEach(q => map.set(q.subject, (map.get(q.subject) ?? 0) + 1));
    return Array.from(map.entries()).filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1]);
  }, [allQuestions]);

  const subjectQuestions = useMemo(() => {
    let qs = allQuestions.filter(q => q.subject === selectedSubject);
    if (selectedTopic) qs = qs.filter(q => q.topic === selectedTopic);
    return qs;
  }, [allQuestions, selectedSubject, selectedTopic]);

  // Topics with counts for selected subject
  const topicStats = useMemo(() => {
    const map = new Map<string, number>();
    allQuestions.filter(q => q.subject === selectedSubject).forEach(q => {
      const t = q.topic || "Uncategorized";
      map.set(t, (map.get(t) ?? 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [allQuestions, selectedSubject]);

  const handleStartSession = (qs: Question[], duration: number) => {
    setSessionQuestions(qs);
    setSessionDuration(duration * 60);
    setSessionAnswers({});
    setView("exam");
  };

  const handleComplete = (answers: Record<string, Answer>, timeTaken: number) => {
    setSessionAnswers(answers);
    setSessionTime(timeTaken);
    setView("results");
  };

  const handleReattemptMistakes = (mistakes: Question[]) => {
    const shuffled = [...mistakes];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const dur = Math.round(shuffled.length * 1.5 * 60);
    setSessionQuestions(shuffled);
    setSessionDuration(dur);
    setSessionAnswers({});
    setView("exam");
  };

  const handleRetakeAll = () => {
    const shuffled = [...sessionQuestions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setSessionQuestions(shuffled);
    setSessionAnswers({});
    setView("exam");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex items-center gap-2" style={{ color: "var(--gray-400)" }}>
          <Loader2 size={20} className="animate-spin" /> Loading PYQ database…
        </div>
      </div>
    );
  }

  if (view === "exam" && sessionQuestions.length > 0) {
    return (
      <ExamScreen
        questions={sessionQuestions}
        subject={selectedSubject}
        totalSeconds={sessionDuration}
        onComplete={handleComplete}
      />
    );
  }

  if (view === "results") {
    return (
      <ResultsScreen
        questions={sessionQuestions}
        answers={sessionAnswers}
        timeTaken={sessionTime}
        subject={selectedSubject}
        onReattemptMistakes={handleReattemptMistakes}
        onRetakeAll={handleRetakeAll}
        onBack={() => setView("config")}
      />
    );
  }

  if (view === "config" && selectedSubject) {
    return (
      <SessionConfig
        subject={selectedSubject + (selectedTopic ? ` → ${selectedTopic}` : "")}
        available={subjectQuestions}
        selectedExam={selectedExam}
        onExamChange={setSelectedExam}
        onStart={handleStartSession}
        onBack={() => setView(selectedTopic ? "topics" : "subjects")}
      />
    );
  }

  // ─── Topics view ──────────────────────────────────────────────────────────
  if (view === "topics" && selectedSubject) {
    const totalForSubject = allQuestions.filter(q => q.subject === selectedSubject).length;
    return (
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-5">
          <button onClick={() => setView("subjects")} className="text-xs flex items-center gap-1" style={{ color: "var(--gray-500)" }}>
            <ChevronLeft size={14} /> All Subjects
          </button>
          <span style={{ color: "var(--gray-600)" }}>›</span>
          <h1 className="text-lg font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>{selectedSubject}</h1>
        </div>

        {/* All topics button */}
        <button onClick={() => { setSelectedTopic(""); setView("config"); }}
          className="glass-card p-5 w-full text-left flex items-center gap-4 mb-4 group transition-all"
          style={{ borderColor: "rgba(255,153,51,0.2)", background: "linear-gradient(135deg,rgba(255,153,51,0.06),rgba(99,102,241,0.06))" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255,153,51,0.15)" }}>
            <Zap size={18} style={{ color: "var(--saffron-400)" }} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--saffron-400)" }}>All Topics — {selectedSubject}</h3>
            <p className="text-xs mt-0.5" style={{ color: "var(--gray-500)" }}>{totalForSubject} questions from all topics combined</p>
          </div>
          <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--gray-500)" }} />
        </button>

        {/* Topic cards */}
        <p className="text-[10px] font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--gray-400)" }}>
          Or pick a specific topic ({topicStats.length})
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {topicStats.map(([topic, count]) => (
            <button key={topic}
              onClick={() => { setSelectedTopic(topic === "Uncategorized" ? "" : topic); setView("config"); }}
              className="glass-card p-4 text-left flex items-center gap-3 group transition-all"
              style={{ borderColor: "rgba(99,102,241,0.12)" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(99,102,241,0.08)" }}>
                <BookOpen size={14} style={{ color: "#a5b4fc" }} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-semibold truncate" style={{ color: "var(--white)" }}>{topic}</h4>
                <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>{count} questions</p>
              </div>
              <ChevronRight size={14} className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--gray-600)" }} />
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ─── Subject Grid ─────────────────────────────────────────────────────────
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <BookOpen size={20} style={{ color: "var(--saffron-400)" }} />
          <h1 className="text-2xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>PYQ Engine</h1>
        </div>
        <p className="text-sm" style={{ color: "var(--gray-500)" }}>
          Practice Previous Year Questions in real exam conditions — subject-wise with timer, marking scheme, and full analysis.
        </p>
      </div>

      {subjectStats.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <BookOpen size={32} className="mx-auto mb-3" style={{ color: "var(--gray-600)" }} />
          <p className="font-semibold mb-1" style={{ color: "var(--white)" }}>No questions in the database yet</p>
          <p className="text-xs mb-2" style={{ color: "var(--gray-500)" }}>Questions will appear once the admin adds them via the Admin panel</p>
          <Link href="/admin/questions/new" className="text-xs" style={{ color: "var(--saffron-400)" }}>Go to Admin → Add Question →</Link>
        </div>
      ) : (
        <>
          <div className="glass-card p-4 mb-6 flex items-center gap-6">
            <div className="text-center">
              <p className="text-xl font-bold" style={{ color: "var(--white)" }}>{allQuestions.length}</p>
              <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>Total PYQs</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold" style={{ color: "#a5b4fc" }}>{subjectStats.length}</p>
              <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>Subjects</p>
            </div>
            <div className="ml-auto text-xs" style={{ color: "var(--gray-500)" }}>
              Select a subject to start practicing
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {subjectStats.map(([sub, count]) => (
              <SubjectCard key={sub} subject={sub} count={count}
                onClick={() => { setSelectedSubject(sub); setSelectedTopic(""); setSelectedExam("All"); setView("topics"); }} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
