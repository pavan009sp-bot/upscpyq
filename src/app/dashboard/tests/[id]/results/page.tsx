"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getTest, getAttempt, type TestSeries, type TestAttempt } from "@/lib/tests";
import { getQuestions, type Question } from "@/lib/questions";
import {
  CheckCircle, XCircle, MinusCircle, Download, RotateCcw,
  ChevronLeft, Eye, EyeOff, Loader2, BarChart3, Target,
  Clock, BookOpen, AlertTriangle, ChevronDown, Zap,
} from "lucide-react";

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}m ${sec}s`;
}

export default function TestResultsPage() {
  const { id } = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const attemptParam = searchParams.get("attempt");
  const router = useRouter();

  const [test, setTest] = useState<TestSeries | null>(null);
  const [attempt, setAttempt] = useState<TestAttempt | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [showExplanation, setShowExplanation] = useState<string | null>(null);
  const [filterView, setFilterView] = useState<"all" | "correct" | "wrong" | "skipped">("all");

  useEffect(() => {
    if (!id || !attemptParam) return;
    (async () => {
      setLoading(true);
      try {
        const [t, a] = await Promise.all([getTest(id), getAttempt(attemptParam)]);
        setTest(t);
        setAttempt(a);
        if (a) {
          // Fetch all questions that were in the attempt
          const qIds = Object.keys(a.answers);
          if (qIds.length > 0) {
            const { questions: allQ } = await getQuestions({}, 500);
            const qMap = new Map(allQ.map(q => [q.id, q]));
            setQuestions(qIds.map(id => qMap.get(id)).filter(Boolean) as Question[]);
          }
        }
      } catch (e) {
        console.error(e);
      } finally { setLoading(false); }
    })();
  }, [id, attemptParam]);

  const stats = useMemo(() => {
    if (!attempt || !questions.length) return null;
    const correct = attempt.correctCount;
    const wrong = attempt.mistakes.length;
    const skipped = attempt.skipped.length;
    const accuracy = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
    const maxScore = questions.length * 2;

    // Subject breakdown
    const subjectMap = new Map<string, { correct: number; wrong: number; skipped: number; total: number }>();
    questions.forEach(q => {
      const sub = q.subject;
      if (!subjectMap.has(sub)) subjectMap.set(sub, { correct: 0, wrong: 0, skipped: 0, total: 0 });
      const s = subjectMap.get(sub)!;
      s.total++;
      const userAns = attempt.answers[q.id];
      if (!userAns) s.skipped++;
      else if (userAns === q.correctAnswer) s.correct++;
      else s.wrong++;
    });

    return { correct, wrong, skipped, accuracy, maxScore, subjects: Array.from(subjectMap.entries()) };
  }, [attempt, questions]);

  const filteredQuestions = useMemo(() => {
    if (!attempt) return questions;
    return questions.filter(q => {
      const userAns = attempt.answers[q.id];
      if (filterView === "correct") return userAns === q.correctAnswer;
      if (filterView === "wrong") return userAns && userAns !== q.correctAnswer;
      if (filterView === "skipped") return !userAns;
      return true;
    });
  }, [questions, attempt, filterView]);

  const handleDownloadPDF = async () => {
    // Dynamic import jsPDF for client-side PDF generation
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();
    let y = 20;

    const addPage = () => { doc.addPage(); y = 20; };
    const checkPage = (needed: number) => { if (y + needed > 270) addPage(); };

    // Title page
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text(test?.title ?? "Test Results", pageW / 2, y, { align: "center" });
    y += 10;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(`Score: ${attempt?.score ?? 0} / ${stats?.maxScore ?? 0}  |  Accuracy: ${stats?.accuracy ?? 0}%  |  Time: ${formatTime(attempt?.timeTaken ?? 0)}`, pageW / 2, y, { align: "center" });
    y += 8;
    doc.text(`Date: ${new Date().toLocaleDateString("en-IN")}`, pageW / 2, y, { align: "center" });
    y += 15;
    doc.line(20, y, pageW - 20, y);
    y += 10;

    // Questions
    questions.forEach((q, i) => {
      checkPage(60);
      const userAns = attempt?.answers[q.id] ?? null;
      const isCorrect = userAns === q.correctAnswer;
      const status = !userAns ? "SKIPPED" : isCorrect ? "CORRECT" : "WRONG";

      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text(`Q${i + 1}. [${status}] (${q.subject} - ${q.topic})`, 20, y);
      y += 6;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      const qLines = doc.splitTextToSize(q.question, pageW - 40);
      doc.text(qLines, 20, y);
      y += qLines.length * 4 + 2;

      (["A", "B", "C", "D"] as const).forEach(opt => {
        checkPage(6);
        const prefix = opt === q.correctAnswer ? "✓ " : opt === userAns ? "✗ " : "  ";
        doc.text(`${prefix}${opt}. ${q.options[opt]}`, 24, y);
        y += 4.5;
      });

      if (q.explanation) {
        checkPage(15);
        y += 2;
        doc.setFont("helvetica", "italic");
        const expLines = doc.splitTextToSize(`Explanation: ${q.explanation}`, pageW - 44);
        doc.text(expLines, 24, y);
        y += expLines.length * 4;
      }

      if (q.eliminationLogic) {
        checkPage(12);
        const elLines = doc.splitTextToSize(`Elimination: ${q.eliminationLogic}`, pageW - 44);
        doc.text(elLines, 24, y);
        y += elLines.length * 4;
      }

      y += 6;
    });

    doc.save(`${test?.title ?? "test"}_results.pdf`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 size={24} className="animate-spin" style={{ color: "var(--saffron-400)" }} />
      </div>
    );
  }

  if (!attempt || !test) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="glass-card p-8 text-center">
          <AlertTriangle size={24} className="mx-auto mb-2" style={{ color: "#fca5a5" }} />
          <p className="text-sm" style={{ color: "var(--white)" }}>Results not found</p>
          <Link href="/dashboard/tests" className="btn-primary text-xs px-4 py-2 mt-3 inline-flex">
            ← Back to Tests
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <Link href="/dashboard/tests" className="text-xs flex items-center gap-1" style={{ color: "var(--gray-500)" }}>
          <ChevronLeft size={14} /> Tests
        </Link>
        <span style={{ color: "var(--gray-600)" }}>›</span>
        <h1 className="text-lg font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>{test.title} — Results</h1>
      </div>

      {/* Score card */}
      <div className="glass-card p-6 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
          <div className="text-center md:col-span-1 md:border-r" style={{ borderColor: "rgba(99,102,241,0.1)" }}>
            <p className="text-3xl font-bold" style={{ fontFamily: "Outfit", color: "var(--saffron-400)" }}>
              {attempt.score}
            </p>
            <p className="text-xs" style={{ color: "var(--gray-500)" }}>out of {stats?.maxScore}</p>
            <p className="text-[10px] mt-1" style={{ color: "var(--gray-600)" }}>Score</p>
          </div>
          {[
            { val: `${stats?.accuracy}%`, label: "Accuracy", icon: <Target size={16} />, color: "#6ee7b7" },
            { val: String(stats?.correct ?? 0), label: "Correct", icon: <CheckCircle size={16} />, color: "#6ee7b7" },
            { val: String(stats?.wrong ?? 0), label: "Wrong", icon: <XCircle size={16} />, color: "#fca5a5" },
            { val: formatTime(attempt.timeTaken), label: "Time Taken", icon: <Clock size={16} />, color: "#a5b4fc" },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1" style={{ color: s.color }}>{s.icon}</div>
              <p className="text-lg font-bold" style={{ color: "var(--white)" }}>{s.val}</p>
              <p className="text-[10px]" style={{ color: "var(--gray-500)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 flex-wrap mb-6">
        <button onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold"
          style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)" }}>
          <Download size={14} /> Download PDF (Paper + Solutions)
        </button>
        <Link href={`/dashboard/tests/${id}?retake=mistakes`}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold"
          style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.15)" }}>
          <RotateCcw size={14} /> Retake Mistakes ({attempt.mistakes.length})
        </Link>
        <Link href={`/dashboard/tests/${id}`}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold"
          style={{ background: "rgba(16,185,129,0.08)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.15)" }}>
          <Zap size={14} /> Retake Full Test
        </Link>
      </div>

      {/* Subject breakdown */}
      {stats && stats.subjects.length > 1 && (
        <div className="glass-card p-5 mb-6">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--white)" }}>
            <BarChart3 size={14} style={{ color: "#a5b4fc" }} /> Subject Breakdown
          </h3>
          <div className="flex flex-col gap-2">
            {stats.subjects.map(([sub, data]) => {
              const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
              return (
                <div key={sub} className="flex items-center gap-3">
                  <span className="text-xs w-36 truncate" style={{ color: "var(--gray-300)" }}>{sub}</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(99,102,241,0.08)" }}>
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct >= 70 ? "#6ee7b7" : pct >= 40 ? "#fcd34d" : "#fca5a5" }} />
                  </div>
                  <span className="text-xs w-20 text-right" style={{ color: "var(--gray-400)" }}>{data.correct}/{data.total} ({pct}%)</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Question-by-question analysis */}
      <div className="glass-card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: "rgba(99,102,241,0.08)" }}>
          <h3 className="text-sm font-semibold" style={{ color: "var(--white)" }}>Question Analysis</h3>
          <div className="flex gap-1.5">
            {(["all", "correct", "wrong", "skipped"] as const).map(f => (
              <button key={f} onClick={() => setFilterView(f)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium"
                style={{
                  background: filterView === f ? "rgba(255,153,51,0.12)" : "rgba(99,102,241,0.05)",
                  color: filterView === f ? "var(--saffron-400)" : "var(--gray-500)",
                }}>
                {f === "all" ? `All (${questions.length})` : f === "correct" ? `✓ ${stats?.correct ?? 0}` : f === "wrong" ? `✗ ${stats?.wrong ?? 0}` : `— ${stats?.skipped ?? 0}`}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y" style={{ borderColor: "rgba(99,102,241,0.06)" }}>
          {filteredQuestions.map((q, i) => {
            const userAns = attempt.answers[q.id] ?? null;
            const isCorrect = userAns === q.correctAnswer;
            const isSkipped = !userAns;
            const showExp = showExplanation === q.id;

            return (
              <div key={q.id} className="px-5 py-4">
                <div className="flex items-start gap-3">
                  {/* Status icon */}
                  <div className="flex-shrink-0 mt-0.5">
                    {isSkipped ? <MinusCircle size={16} style={{ color: "var(--gray-500)" }} /> :
                      isCorrect ? <CheckCircle size={16} style={{ color: "#6ee7b7" }} /> :
                      <XCircle size={16} style={{ color: "#fca5a5" }} />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs leading-relaxed mb-2 line-clamp-3" style={{ color: "var(--gray-200)" }}>{q.question}</p>
                    <div className="flex flex-wrap gap-2 text-[11px]">
                      {!isSkipped && (
                        <span style={{ color: isCorrect ? "#6ee7b7" : "#fca5a5" }}>
                          Your: {userAns}. {q.options[userAns as "A"]}
                        </span>
                      )}
                      {!isCorrect && (
                        <span style={{ color: "#6ee7b7" }}>
                          Correct: {q.correctAnswer}. {q.options[q.correctAnswer]}
                        </span>
                      )}
                    </div>
                    {/* Expand explanation */}
                    <button onClick={() => setShowExplanation(showExp ? null : q.id)}
                      className="flex items-center gap-1 text-[11px] mt-2"
                      style={{ color: "#a5b4fc" }}>
                      {showExp ? <EyeOff size={11} /> : <Eye size={11} />}
                      {showExp ? "Hide" : "Show"} Explanation
                    </button>
                    {showExp && (
                      <div className="mt-2 p-3 rounded-xl text-xs leading-relaxed"
                        style={{ background: "rgba(99,102,241,0.05)", color: "var(--gray-300)" }}>
                        {q.explanation && <p className="mb-2">{q.explanation}</p>}
                        {q.eliminationLogic && <p className="mb-2"><strong style={{ color: "#a5b4fc" }}>Elimination:</strong> {q.eliminationLogic}</p>}
                        {q.commonMistake && <p><strong style={{ color: "#fca5a5" }}>Common Mistake:</strong> {q.commonMistake}</p>}
                        {!q.explanation && !q.eliminationLogic && !q.commonMistake && (
                          <p style={{ color: "var(--gray-500)" }}>No explanation available yet</p>
                        )}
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
