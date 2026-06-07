"use client";
export const dynamic = "force-dynamic";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import {
  getQuestion, updateQuestion, deleteQuestion,
  EXAMS, SUBJECTS, TOPICS_BY_SUBJECT, YEARS, DIFFICULTIES,
  type Question, type QuestionInput, type Exam, type Difficulty, type QuestionType,
} from "@/lib/questions";
import AdminSidebar from "@/components/admin/AdminSidebar";
import {
  Save, ChevronLeft, CheckCircle, AlertCircle,
  Loader2, Trash2, AlertTriangle,
} from "lucide-react";

const QUESTION_TYPES: QuestionType[] = [
  "Factual", "Statement-Based", "Elimination-Heavy", "Trap Question", "Map-Based", "Data-Based",
];
const DIFF_COLORS: Record<string, string> = {
  Easy: "#6ee7b7", Medium: "#fcd34d", Hard: "#fb923c", "Very Hard": "#fca5a5",
};

export default function EditQuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const router = useRouter();
  const [question, setQuestion] = useState<Question | null>(null);
  const [form, setForm] = useState<Partial<QuestionInput>>({});
  const [tagsRaw, setTagsRaw] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getQuestion(id)
      .then((q) => {
        if (!q) { setError("Question not found"); return; }
        setQuestion(q);
        setForm(q);
        setTagsRaw(q.tags?.join(", ") ?? "");
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const set = <K extends keyof QuestionInput>(key: K, val: QuestionInput[K]) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const setOption = (opt: "A" | "B" | "C" | "D", val: string) =>
    setForm((prev) => ({ ...prev, options: { ...(prev.options ?? {}), [opt]: val } as QuestionInput["options"] }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await updateQuestion(id, {
        ...form,
        tags: tagsRaw.split(",").map((t) => t.trim()).filter(Boolean),
        createdBy: auth.currentUser?.uid ?? question?.createdBy ?? "",
      } as QuestionInput);
      setSuccess(true);
      setTimeout(() => { setSuccess(false); router.push("/admin/questions"); }, 1500);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to update");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteQuestion(id);
      router.replace("/admin/questions");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to delete");
      setDeleting(false);
    }
  };

  const topics = TOPICS_BY_SUBJECT[form.subject ?? "Indian Polity"] ?? [];

  if (loading) return (
    <div className="flex min-h-screen" style={{ background: "var(--navy-900)" }}>
      <AdminSidebar />
      <main className="flex-1 flex items-center justify-center">
        <div className="flex items-center gap-2" style={{ color: "var(--gray-400)" }}>
          <Loader2 size={18} className="animate-spin" /> Loading question...
        </div>
      </main>
    </div>
  );

  return (
    <div className="flex min-h-screen" style={{ background: "var(--navy-900)" }}>
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Link href="/admin/questions" className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
              style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc" }}>
              <ChevronLeft size={14} /> All Questions
            </Link>
            <div>
              <h1 className="text-xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>Edit Question</h1>
              <p className="text-[11px]" style={{ color: "var(--gray-500)" }}>ID: {id}</p>
            </div>
          </div>
          <button
            onClick={() => setConfirmDelete(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold"
            style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.15)" }}
          >
            <Trash2 size={13} /> Delete Question
          </button>
        </div>

        {success && (
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4 text-sm"
            style={{ background: "rgba(16,185,129,0.1)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.2)" }}>
            <CheckCircle size={16} /> Saved! Redirecting...
          </div>
        )}
        {error && (
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4 text-sm"
            style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.2)" }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSave} className="flex flex-col gap-5">
          {/* Classification */}
          <div className="glass-card p-6 flex flex-col gap-4">
            <h3 className="text-sm font-bold pb-3" style={{ fontFamily: "Outfit", color: "var(--white)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>Classification</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Exam</label>
                <select value={form.exam ?? ""} onChange={(e) => set("exam", e.target.value as Exam)} className="input-field w-full py-2.5 px-3 text-sm">
                  {EXAMS.map((ex) => <option key={ex}>{ex}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Year</label>
                <select value={form.year ?? 2024} onChange={(e) => set("year", Number(e.target.value))} className="input-field w-full py-2.5 px-3 text-sm">
                  {YEARS.map((y) => <option key={y}>{y}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Difficulty</label>
                <select value={form.difficulty ?? "Medium"} onChange={(e) => set("difficulty", e.target.value as Difficulty)} className="input-field w-full py-2.5 px-3 text-sm" style={{ color: DIFF_COLORS[form.difficulty ?? "Medium"] }}>
                  {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Subject</label>
                <select value={form.subject ?? ""} onChange={(e) => { set("subject", e.target.value); set("topic", TOPICS_BY_SUBJECT[e.target.value]?.[0] ?? ""); }} className="input-field w-full py-2.5 px-3 text-sm">
                  {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Topic</label>
                <select value={form.topic ?? ""} onChange={(e) => set("topic", e.target.value)} className="input-field w-full py-2.5 px-3 text-sm">
                  {topics.map((t) => <option key={t}>{t}</option>)}
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Type</label>
                <select value={form.questionType ?? "Factual"} onChange={(e) => set("questionType", e.target.value as QuestionType)} className="input-field w-full py-2.5 px-3 text-sm">
                  {QUESTION_TYPES.map((qt) => <option key={qt}>{qt}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Tags (comma-separated)</label>
              <input type="text" value={tagsRaw} onChange={(e) => setTagsRaw(e.target.value)} className="input-field w-full py-2.5 px-4 text-sm" />
            </div>
          </div>

          {/* Question */}
          <div className="glass-card p-6 flex flex-col gap-4">
            <h3 className="text-sm font-bold pb-3" style={{ fontFamily: "Outfit", color: "var(--white)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>Question Text</h3>
            <textarea rows={5} value={form.question ?? ""} onChange={(e) => set("question", e.target.value)} className="input-field w-full px-4 py-3 text-sm resize-y" style={{ color: "var(--gray-200)" }} required />
          </div>

          {/* Options */}
          <div className="glass-card p-6 flex flex-col gap-4">
            <h3 className="text-sm font-bold pb-3" style={{ fontFamily: "Outfit", color: "var(--white)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>Options & Correct Answer</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(["A", "B", "C", "D"] as const).map((opt) => (
                <div key={opt}>
                  <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: opt === form.correctAnswer ? "#6ee7b7" : "var(--gray-300)" }}>
                    Option {opt} {opt === form.correctAnswer && "✓ Correct"}
                  </label>
                  <input type="text" value={form.options?.[opt] ?? ""} onChange={(e) => setOption(opt, e.target.value)} className="input-field w-full py-2.5 px-4 text-sm" required />
                </div>
              ))}
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider block mb-2" style={{ color: "var(--gray-300)" }}>Correct Answer</label>
              <div className="flex gap-3">
                {(["A", "B", "C", "D"] as const).map((opt) => (
                  <label key={opt} className="flex items-center gap-2 px-5 py-2.5 rounded-xl cursor-pointer text-sm font-semibold"
                    style={{ background: form.correctAnswer === opt ? "rgba(16,185,129,0.12)" : "rgba(13,27,62,0.4)", color: form.correctAnswer === opt ? "#6ee7b7" : "var(--gray-300)", border: `1px solid ${form.correctAnswer === opt ? "rgba(16,185,129,0.3)" : "rgba(99,102,241,0.1)"}` }}>
                    <input type="radio" name="correctAnswer" value={opt} checked={form.correctAnswer === opt} onChange={() => set("correctAnswer", opt)} className="sr-only" />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Explanation */}
          <div className="glass-card p-6 flex flex-col gap-4">
            <h3 className="text-sm font-bold pb-3" style={{ fontFamily: "Outfit", color: "var(--white)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>Explanation</h3>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Explanation *</label>
              <textarea rows={4} value={form.explanation ?? ""} onChange={(e) => set("explanation", e.target.value)} className="input-field w-full px-4 py-3 text-sm resize-y" style={{ color: "var(--gray-200)" }} required />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Elimination Logic</label>
              <textarea rows={3} value={form.eliminationLogic ?? ""} onChange={(e) => set("eliminationLogic", e.target.value)} className="input-field w-full px-4 py-3 text-sm resize-y" style={{ color: "var(--gray-200)" }} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Common Mistake</label>
              <textarea rows={2} value={form.commonMistake ?? ""} onChange={(e) => set("commonMistake", e.target.value)} className="input-field w-full px-4 py-3 text-sm resize-y" style={{ color: "var(--gray-200)" }} />
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-3 sticky bottom-4 p-4 rounded-2xl"
            style={{ background: "rgba(10,15,30,0.95)", border: "1px solid rgba(99,102,241,0.15)", backdropFilter: "blur(12px)" }}>
            <Link href="/admin/questions" className="px-4 py-2.5 rounded-xl text-sm" style={{ background: "rgba(99,102,241,0.1)", color: "var(--gray-300)" }}>
              Cancel
            </Link>
            <button type="submit" disabled={saving} className="btn-primary px-6 py-2.5">
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              Update Question
            </button>
          </div>
        </form>

        {/* Delete confirm */}
        {confirmDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setConfirmDelete(false)} />
            <div className="relative glass-card p-6 max-w-sm w-full">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle size={20} style={{ color: "#fca5a5" }} />
                <h3 className="font-bold" style={{ color: "var(--white)" }}>Delete this question?</h3>
              </div>
              <p className="text-sm mb-5" style={{ color: "var(--gray-300)" }}>This will remove it from all user-facing PYQ and test views.</p>
              <div className="flex gap-3 justify-end">
                <button onClick={() => setConfirmDelete(false)} className="px-4 py-2 rounded-xl text-sm" style={{ background: "rgba(99,102,241,0.1)", color: "var(--gray-300)" }}>Cancel</button>
                <button onClick={handleDelete} disabled={deleting} className="px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
                  style={{ background: "rgba(239,68,68,0.12)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.2)" }}>
                  {deleting ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
