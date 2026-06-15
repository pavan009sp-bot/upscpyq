"use client";
export const dynamic = "force-dynamic";

import React, { useState, useEffect, useCallback } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import {
  saveDailyQuiz, getDailyQuiz, getAdminDailyQuizzes, todayDateString,
  type DailyQuiz,
} from "@/lib/tests";
import { getQuestions, type Question } from "@/lib/questions";
import {
  CalendarCheck, Search, PlusCircle, Trash2, Save, CheckCircle,
  Loader2, AlertCircle, Eye, ChevronDown, ChevronUp, X, Clock,
} from "lucide-react";

// ─── Question picker ──────────────────────────────────────────────────────────
function QuestionPicker({
  selected,
  onAdd,
  onRemove,
}: {
  selected: Question[];
  onAdd: (q: Question) => void;
  onRemove: (id: string) => void;
}) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Question[]>([]);
  const [searching, setSearching] = useState(false);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) { setResults([]); return; }
    setSearching(true);
    try {
      const { questions } = await getQuestions({ search: query }, 20);
      setResults(questions.filter(q => !selected.find(s => s.id === q.id)));
    } finally { setSearching(false); }
  }, [selected]);

  useEffect(() => {
    const t = setTimeout(() => search(q), 350);
    return () => clearTimeout(t);
  }, [q, search]);

  const selectedIds = new Set(selected.map(s => s.id));

  return (
    <div className="flex flex-col gap-3">
      {/* Selected questions */}
      {selected.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--gray-400)" }}>
            Selected ({selected.length})
          </p>
          {selected.map((sq, i) => (
            <div key={sq.id} className="flex items-start gap-2 px-3 py-2.5 rounded-xl text-xs"
              style={{ background: "var(--success-bg)", border: "1px solid var(--success-border)" }}>
              <span className="flex-shrink-0 font-bold w-4" style={{ color: "var(--success)" }}>{i + 1}.</span>
              <span className="flex-1 line-clamp-2" style={{ color: "var(--gray-700)" }}>{sq.question}</span>
              <span className="flex-shrink-0 text-[10px] px-1.5 py-0.5 rounded" style={{ background: "#fff7ed", color: "var(--saffron-600)", border: "1px solid var(--saffron-200)" }}>{sq.exam}</span>
              <button onClick={() => onRemove(sq.id)} className="flex-shrink-0" style={{ color: "var(--danger)" }}><X size={13} /></button>
            </div>
          ))}
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--gray-500)" }} />
        <input
          type="text"
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search questions to add… (type subject, topic, or question text)"
          className="input-field w-full py-2.5 pl-9 pr-4 text-sm"
        />
        {searching && <Loader2 size={14} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin" style={{ color: "var(--gray-500)" }} />}
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="flex flex-col gap-1.5 max-h-60 overflow-y-auto">
          {results.map(res => {
            const alreadyAdded = selectedIds.has(res.id);
            return (
              <button key={res.id} onClick={() => !alreadyAdded && onAdd(res)} disabled={alreadyAdded}
                className="flex items-start gap-2 px-3 py-2.5 rounded-xl text-xs text-left w-full transition-all"
                style={{
                  background: alreadyAdded ? "var(--success-bg)" : "var(--info-bg)",
                  border: `1px solid ${alreadyAdded ? "var(--success-border)" : "var(--info-border)"}`,
                  opacity: alreadyAdded ? 0.7 : 1,
                }}>
                <span className="flex-1 line-clamp-2" style={{ color: "var(--gray-700)" }}>{res.question}</span>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "#fff7ed", color: "var(--saffron-600)", border: "1px solid var(--saffron-200)" }}>{res.exam}</span>
                  <span className="text-[10px]" style={{ color: "var(--gray-400)" }}>{res.subject}</span>
                </div>
                {!alreadyAdded && (
                  <PlusCircle size={14} className="flex-shrink-0 mt-0.5" style={{ color: "var(--navy-500)" }} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Past quizzes list ────────────────────────────────────────────────────────
function PastQuizRow({ quiz, onEdit }: { quiz: DailyQuiz; onEdit: (q: DailyQuiz) => void }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
      style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)" }}>
      <div className="flex-1">
        <p className="text-sm font-semibold" style={{ color: "var(--navy-900)" }}>{quiz.title}</p>
        <div className="flex items-center gap-3 mt-0.5">
          <span className="text-[11px]" style={{ color: "var(--gray-400)" }}>{quiz.date}</span>
          <span className="text-[11px]" style={{ color: "var(--gray-400)" }}>{quiz.questionIds.length} questions</span>
          <span className="text-[11px]" style={{ color: "var(--gray-400)" }}><Clock size={10} className="inline mr-0.5" />{quiz.duration} min</span>
        </div>
      </div>
      <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
        style={{
          background: quiz.isPublished ? "var(--success-bg)" : "var(--gray-100)",
          color: quiz.isPublished ? "var(--success)" : "var(--gray-500)",
          border: `1px solid ${quiz.isPublished ? "var(--success-border)" : "var(--gray-200)"}`,
        }}>
        {quiz.isPublished ? "Published" : "Draft"}
      </span>
      <button onClick={() => onEdit(quiz)} className="text-xs px-3 py-1.5 rounded-lg font-semibold"
        style={{ background: "var(--info-bg)", color: "var(--navy-600)", border: "1px solid var(--info-border)" }}>
        Edit
      </button>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminDailyQuizPage() {
  const [date, setDate] = useState(todayDateString());
  const [title, setTitle] = useState(`Daily Quiz — ${new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long" })}`);
  const [duration, setDuration] = useState(15);
  const [publish, setPublish] = useState(true);
  const [selectedQs, setSelectedQs] = useState<Question[]>([]);
  const [allQDetails, setAllQDetails] = useState<Map<string, Question>>(new Map());

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [pastQuizzes, setPastQuizzes] = useState<DailyQuiz[]>([]);
  const [showPast, setShowPast] = useState(false);

  // Load past quizzes
  useEffect(() => {
    getAdminDailyQuizzes().then(setPastQuizzes).catch(console.error);
  }, [saved]);

  // Load existing quiz for selected date
  useEffect(() => {
    if (!date) return;
    setLoading(true);
    getDailyQuiz(date).then(async (existing) => {
      if (existing) {
        setTitle(existing.title);
        setDuration(existing.duration);
        setPublish(existing.isPublished);
        // Fetch question details for existing IDs
        if (existing.questionIds.length > 0) {
          // Use stored details map + fetch missing
          const missing = existing.questionIds.filter(id => !allQDetails.has(id));
          if (missing.length > 0) {
            const { questions } = await getQuestions({}, 500);
            const map = new Map(allQDetails);
            questions.forEach(q => map.set(q.id, q));
            setAllQDetails(map);
            setSelectedQs(existing.questionIds.map(id => map.get(id)).filter(Boolean) as Question[]);
          } else {
            setSelectedQs(existing.questionIds.map(id => allQDetails.get(id)).filter(Boolean) as Question[]);
          }
        } else {
          setSelectedQs([]);
        }
      } else {
        setTitle(`Daily Quiz — ${new Date(date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long" })}`);
        setDuration(15);
        setPublish(true);
        setSelectedQs([]);
      }
    }).catch(console.error).finally(() => setLoading(false));
  }, [date]); // eslint-disable-line

  const addQ = (q: Question) => {
    setSelectedQs(p => [...p, q]);
    setAllQDetails(m => new Map(m).set(q.id, q));
  };

  const removeQ = (id: string) => setSelectedQs(p => p.filter(q => q.id !== id));

  const handleSave = async () => {
    if (!title.trim() || selectedQs.length === 0) {
      setError("Title and at least one question are required");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await saveDailyQuiz({
        date,
        title,
        questionIds: selectedQs.map(q => q.id),
        duration,
        isPublished: publish,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to save");
    } finally { setSaving(false); }
  };

  const handleEditPast = (quiz: DailyQuiz) => {
    setDate(quiz.date);
    setShowPast(false);
  };

  return (
    <div className="flex min-h-screen" style={{ background: "var(--page-bg)" }}>
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div>
              <h1 className="text-xl font-bold" style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}>Daily Quiz</h1>
              <p className="text-xs" style={{ color: "var(--gray-500)" }}>Hand-pick questions from the question bank for each day</p>
            </div>
            <button onClick={() => setShowPast(!showPast)}
              className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg font-semibold"
              style={{ background: "var(--info-bg)", color: "var(--navy-600)", border: "1px solid var(--info-border)" }}>
              {showPast ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              {showPast ? "Hide" : "Show"} Past Quizzes ({pastQuizzes.length})
            </button>
          </div>

          {/* Past Quizzes */}
          {showPast && (
            <div className="glass-card p-4 mb-6 flex flex-col gap-2">
              <p className="text-xs font-semibold mb-1" style={{ color: "var(--gray-600)" }}>Recent Quizzes — click Edit to load</p>
              {pastQuizzes.length === 0 ? (
                <p className="text-xs" style={{ color: "var(--gray-400)" }}>No quizzes yet</p>
              ) : (
                pastQuizzes.map(pq => <PastQuizRow key={pq.date} quiz={pq} onEdit={handleEditPast} />)
              )}
            </div>
          )}

          {/* Form */}
          <div className="glass-card p-6 flex flex-col gap-5">
            {/* Status messages */}
            {saved && (
              <div className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl"
                style={{ background: "var(--success-bg)", color: "var(--success)", border: "1px solid var(--success-border)" }}>
                <CheckCircle size={13} /> Quiz saved successfully!
              </div>
            )}
            {error && (
              <div className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl"
                style={{ background: "var(--danger-bg)", color: "var(--danger)", border: "1px solid var(--danger-border)" }}>
                <AlertCircle size={13} /> {error}
              </div>
            )}

            {/* Date + Title */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label-xs">Quiz Date</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)}
                  className="input-field w-full py-2.5 px-3 text-sm mt-1.5" />
              </div>
              <div>
                <label className="label-xs">Duration (minutes)</label>
                <input type="number" min={5} max={60} value={duration}
                  onChange={e => setDuration(Number(e.target.value))}
                  className="input-field w-full py-2.5 px-3 text-sm mt-1.5" />
              </div>
            </div>

            <div>
              <label className="label-xs">Quiz Title</label>
              <input type="text" value={title} onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Daily Quiz — 4 June 2026"
                className="input-field w-full py-2.5 px-3 text-sm mt-1.5" />
            </div>

            {/* Question picker */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="label-xs">Questions ({selectedQs.length} selected)</label>
                {loading && <Loader2 size={13} className="animate-spin" style={{ color: "var(--gray-500)" }} />}
              </div>
              <QuestionPicker
                selected={selectedQs}
                onAdd={addQ}
                onRemove={removeQ}
              />
            </div>

            {/* Publish + Save */}
            <div className="flex items-center gap-4 pt-3 border-t" style={{ borderColor: "var(--gray-100)" }}>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={publish} onChange={e => setPublish(e.target.checked)} className="w-4 h-4 rounded" />
                <span className="text-xs" style={{ color: "var(--gray-600)" }}>Publish immediately</span>
              </label>
              <button onClick={handleSave} disabled={saving} className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2 ml-auto">
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                {saving ? "Saving…" : "Save Quiz"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
