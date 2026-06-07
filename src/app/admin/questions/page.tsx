"use client";
export const dynamic = "force-dynamic";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import AdminSidebar from "@/components/admin/AdminSidebar";
import {
  getQuestions, deleteQuestion, deleteAllQuestions,
  EXAMS, SUBJECTS, YEARS, DIFFICULTIES,
  type Question, type QuestionFilters, type Exam, type Difficulty,
} from "@/lib/questions";
import type { QueryDocumentSnapshot } from "firebase/firestore";
import {
  Search, Filter, Edit3, Trash2, Eye, ChevronLeft,
  ChevronRight, PlusCircle, Loader2, AlertTriangle,
  CheckCircle, X, BookOpen, RotateCcw,
} from "lucide-react";

const DIFF_COLORS: Record<string, string> = {
  Easy: "#6ee7b7", Medium: "#fcd34d", Hard: "#fb923c", "Very Hard": "#fca5a5",
};

// ─── Delete confirm modal ─────────────────────────────────────────────────────
function DeleteModal({ question, onConfirm, onCancel, deleting }: {
  question: Question; onConfirm: () => void; onCancel: () => void; deleting: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative glass-card p-6 max-w-md w-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(239,68,68,0.1)" }}>
            <AlertTriangle size={20} style={{ color: "#fca5a5" }} />
          </div>
          <div>
            <h3 className="font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>Delete Question?</h3>
            <p className="text-xs" style={{ color: "var(--gray-500)" }}>This will soft-delete the question from user view.</p>
          </div>
        </div>
        <div className="p-3 rounded-xl mb-4 text-xs" style={{ background: "rgba(13,27,62,0.6)", color: "var(--gray-300)" }}>
          <p className="line-clamp-3">{question.question}</p>
        </div>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="px-4 py-2 rounded-xl text-sm"
            style={{ background: "rgba(99,102,241,0.1)", color: "var(--gray-300)" }}>
            Cancel
          </button>
          <button onClick={onConfirm} disabled={deleting} className="px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
            style={{ background: "rgba(239,68,68,0.15)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.25)" }}>
            {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Question row ─────────────────────────────────────────────────────────────
function QuestionRow({ q, onDelete }: { q: Question; onDelete: (q: Question) => void }) {
  return (
    <tr className="border-b" style={{ borderColor: "rgba(99,102,241,0.06)" }}>
      <td className="py-3.5 px-4">
        <div className="flex flex-wrap gap-1.5 mb-1.5">
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: "rgba(255,153,51,0.12)", color: "var(--saffron-400)" }}>{q.exam}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "rgba(99,102,241,0.08)", color: "#a5b4fc" }}>{q.year}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold" style={{ color: DIFF_COLORS[q.difficulty] }}>{q.difficulty}</span>
        </div>
        <p className="text-xs leading-relaxed line-clamp-2" style={{ color: "var(--gray-200)" }}>{q.question}</p>
        <p className="text-[11px] mt-1" style={{ color: "var(--gray-500)" }}>{q.subject} › {q.topic}</p>
      </td>
      <td className="py-3.5 px-4 text-[11px] hidden md:table-cell" style={{ color: "var(--gray-400)" }}>
        <div className="flex flex-col gap-0.5">
          <span className="px-1.5 py-0.5 rounded" style={{ background: "rgba(99,102,241,0.06)", color: "#a5b4fc" }}>{q.questionType}</span>
        </div>
      </td>
      <td className="py-3.5 px-4">
        <div className="flex items-center gap-1.5">
          <Link href={`/admin/questions/${q.id}/edit`}
            className="flex items-center justify-center w-7 h-7 rounded-lg transition-colors"
            style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc" }}
            title="Edit">
            <Edit3 size={13} />
          </Link>
          <button onClick={() => onDelete(q)}
            className="flex items-center justify-center w-7 h-7 rounded-lg"
            style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5" }}
            title="Delete">
            <Trash2 size={13} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function QuestionsListPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastDoc, setLastDoc] = useState<QueryDocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<Question | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleted, setDeleted] = useState<string | null>(null);

  const [filters, setFilters] = useState<QuestionFilters>({});
  const [showFilters, setShowFilters] = useState(false);
  const [showDeleteAll, setShowDeleteAll] = useState(false);
  const [deletingAll, setDeletingAll] = useState(false);
  const [deleteAllCount, setDeleteAllCount] = useState<number | null>(null);

  const PAGE_SIZE = 20;

  const loadQuestions = useCallback(async (f: QuestionFilters, afterDoc?: QueryDocumentSnapshot) => {
    setLoading(true);
    setError("");
    try {
      const { questions: qs, lastDoc: ld } = await getQuestions(f, PAGE_SIZE, afterDoc);
      setQuestions(afterDoc ? (prev) => [...prev, ...qs] : qs);
      setLastDoc(ld);
      setHasMore(qs.length === PAGE_SIZE);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load questions");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setPage(1);
    setLastDoc(null);
    loadQuestions(filters);
  }, [filters, loadQuestions]);

  const handleNextPage = () => {
    if (!lastDoc) return;
    setPage((p) => p + 1);
    loadQuestions(filters, lastDoc);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteQuestion(deleteTarget.id);
      setQuestions((prev) => prev.filter((q) => q.id !== deleteTarget.id));
      setDeleted(deleteTarget.id);
      setTimeout(() => setDeleted(null), 3000);
    } catch (e) {
      setError("Failed to delete question");
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const setFilter = <K extends keyof QuestionFilters>(k: K, v: QuestionFilters[K]) =>
    setFilters((prev) => ({ ...prev, [k]: v || undefined }));

  const clearFilters = () => setFilters({});
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const handleDeleteAll = async () => {
    setDeletingAll(true);
    try {
      const count = await deleteAllQuestions();
      setDeleteAllCount(count);
      setQuestions([]);
      setTimeout(() => setDeleteAllCount(null), 4000);
    } catch (e) {
      setError("Failed to delete all questions");
    } finally {
      setDeletingAll(false);
      setShowDeleteAll(false);
    }
  };

  return (
    <div className="flex min-h-screen" style={{ background: "var(--navy-900)" }}>
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h1 className="text-xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>All Questions</h1>
            <p className="text-xs" style={{ color: "var(--gray-500)" }}>{questions.length} loaded · Page {page}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium"
              style={{
                background: showFilters ? "rgba(255,153,51,0.12)" : "rgba(99,102,241,0.08)",
                color: showFilters ? "var(--saffron-400)" : "var(--gray-300)",
                border: `1px solid ${activeFilterCount > 0 ? "rgba(255,153,51,0.3)" : "rgba(99,102,241,0.12)"}`,
              }}
            >
              <Filter size={14} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center"
                  style={{ background: "var(--saffron-500)", color: "#fff" }}>
                  {activeFilterCount}
                </span>
              )}
            </button>
            {questions.length > 0 && (
              <button onClick={() => setShowDeleteAll(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium"
                style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.12)" }}>
                <Trash2 size={13} /> Delete All
              </button>
            )}
            <Link href="/admin/questions/new" className="btn-primary text-xs px-4 py-2.5">
              <PlusCircle size={14} /> Add Question
            </Link>
          </div>
        </div>

        {/* Success toast */}
        {deleted && (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl mb-4 text-sm"
            style={{ background: "rgba(16,185,129,0.1)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.2)" }}>
            <CheckCircle size={14} /> Question deleted successfully
          </div>
        )}

        {/* Filters panel */}
        {showFilters && (
          <div className="glass-card p-5 mb-5">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1" style={{ color: "var(--gray-400)" }}>Exam</label>
                <select value={filters.exam ?? ""} onChange={(e) => setFilter("exam", e.target.value as Exam || undefined)}
                  className="input-field w-full py-2 px-3 text-xs">
                  <option value="">All Exams</option>
                  {EXAMS.map((ex) => <option key={ex}>{ex}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1" style={{ color: "var(--gray-400)" }}>Year</label>
                <select value={filters.year ?? ""} onChange={(e) => setFilter("year", e.target.value ? Number(e.target.value) : undefined)}
                  className="input-field w-full py-2 px-3 text-xs">
                  <option value="">All Years</option>
                  {YEARS.map((y) => <option key={y}>{y}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1" style={{ color: "var(--gray-400)" }}>Subject</label>
                <select value={filters.subject ?? ""} onChange={(e) => setFilter("subject", e.target.value || undefined)}
                  className="input-field w-full py-2 px-3 text-xs">
                  <option value="">All Subjects</option>
                  {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1" style={{ color: "var(--gray-400)" }}>Difficulty</label>
                <select value={filters.difficulty ?? ""} onChange={(e) => setFilter("difficulty", e.target.value as Difficulty || undefined)}
                  className="input-field w-full py-2 px-3 text-xs">
                  <option value="">All Difficulties</option>
                  {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="flex items-end">
                <button onClick={clearFilters} className="flex items-center gap-1.5 px-3 py-2 rounded-lg w-full text-xs"
                  style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5" }}>
                  <RotateCcw size={12} /> Clear
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="glass-card overflow-hidden">
          {loading && questions.length === 0 ? (
            <div className="flex items-center justify-center h-40">
              <div className="flex items-center gap-2" style={{ color: "var(--gray-400)" }}>
                <Loader2 size={18} className="animate-spin" />
                Loading questions...
              </div>
            </div>
          ) : error ? (
            <div className="p-8 text-center">
              <BookOpen size={28} className="mx-auto mb-2" style={{ color: "var(--gray-500)" }} />
              <p className="text-sm font-semibold mb-1" style={{ color: "var(--white)" }}>
                {error.includes("index") || error.includes("precondition")
                  ? "Firestore Index Required"
                  : error.includes("permission") || error.includes("insufficient")
                  ? "Firestore Permission Denied"
                  : "Failed to load questions"}
              </p>
              <p className="text-xs mb-3 max-w-sm mx-auto" style={{ color: "var(--gray-400)" }}>{error}</p>
              <div className="flex gap-2 justify-center flex-wrap">
                <button onClick={() => loadQuestions(filters)} className="btn-primary text-xs px-4 py-2">
                  Retry
                </button>
                <a
                  href="https://console.firebase.google.com/project/upscpyqs-a7381/firestore/databases/-default-/indexes"
                  target="_blank" rel="noopener noreferrer"
                  className="text-xs px-4 py-2 rounded-xl"
                  style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)" }}
                >
                  Create Firestore Index ↗
                </a>
              </div>
            </div>
          ) : questions.length === 0 ? (
            <div className="p-8 text-center">
              <BookOpen size={28} className="mx-auto mb-2" style={{ color: "var(--gray-500)" }} />
              <p className="text-sm font-semibold mb-1" style={{ color: "var(--white)" }}>No questions yet</p>
              <p className="text-xs mb-3" style={{ color: "var(--gray-500)" }}>Start by adding your first question or importing a CSV.</p>
              <Link href="/admin/questions/new" className="btn-primary text-xs inline-flex px-4 py-2">
                <PlusCircle size={13} /> Add First Question
              </Link>
            </div>
          ) : (
            <>
              <table className="w-full">
                <thead>
                  <tr style={{ background: "rgba(99,102,241,0.05)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
                    <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--gray-400)" }}>Question</th>
                    <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider hidden md:table-cell" style={{ color: "var(--gray-400)" }}>Type</th>
                    <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--gray-400)" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {questions.map((q) => (
                    <QuestionRow key={q.id} q={q} onDelete={setDeleteTarget} />
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3" style={{ borderTop: "1px solid rgba(99,102,241,0.08)" }}>
                <span className="text-xs" style={{ color: "var(--gray-500)" }}>{questions.length} questions loaded</span>
                {hasMore && (
                  <button
                    onClick={handleNextPage}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium"
                    style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc" }}
                  >
                    {loading ? <Loader2 size={13} className="animate-spin" /> : <ChevronRight size={13} />}
                    Load More (next 20)
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Delete modal */}
      {deleteTarget && (
        <DeleteModal
          question={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          deleting={deleting}
        />
      )}

      {/* Delete All confirm */}
      {showDeleteAll && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteAll(false)} />
          <div className="relative glass-card p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle size={22} style={{ color: "#fca5a5" }} />
              <div>
                <h3 className="font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>Delete ALL Questions?</h3>
                <p className="text-xs" style={{ color: "var(--gray-500)" }}>This permanently deletes every question from Firestore. Cannot be undone.</p>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowDeleteAll(false)} className="px-4 py-2 rounded-xl text-sm"
                style={{ background: "rgba(99,102,241,0.1)", color: "var(--gray-300)" }}>Cancel</button>
              <button onClick={handleDeleteAll} disabled={deletingAll}
                className="px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
                style={{ background: "rgba(239,68,68,0.15)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.3)" }}>
                {deletingAll ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                Delete All Forever
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete All success */}
      {deleteAllCount !== null && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-xl shadow-xl"
          style={{ background: "rgba(16,185,129,0.15)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.3)", backdropFilter: "blur(12px)" }}>
          <CheckCircle size={16} /> {deleteAllCount} questions permanently deleted
        </div>
      )}
    </div>
  );
}
