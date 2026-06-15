"use client";
export const dynamic = "force-dynamic";

import React, { useState, useEffect, useCallback } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { auth } from "@/lib/firebase";
import {
  createTest, updateTest, deleteTest, togglePublishTest, getAdminTests,
  fetchTestQuestions,
  type TestSeries, type TestSeriesInput, type TestType,
} from "@/lib/tests";
import { SUBJECTS, TOPICS_BY_SUBJECT, EXAMS } from "@/lib/questions";
import {
  PlusCircle, ClipboardList, Eye, EyeOff, Trash2, Edit3,
  CheckCircle, AlertCircle, Loader2, BookOpen, Target, Clock,
  X, Save, ChevronDown, ChevronUp, Globe, Tag,
} from "lucide-react";

const TYPE_OPTIONS: { value: TestType; label: string; desc: string }[] = [
  { value: "subject-topic", label: "Subject / Topic Test", desc: "Focused test on a specific subject and topic — e.g. Indian Polity → Fundamental Rights (20 Qs)" },
  { value: "full-length", label: "Full-Length / Subject Test", desc: "All PYQs from a subject (or all subjects) shuffled randomly — e.g. Full Polity test or Full Mock 100 Qs" },
];

const DIFF_OPTIONS = ["Mixed", "Easy", "Medium", "Hard"];

const EMPTY_FORM: Omit<TestSeriesInput, "createdBy"> = {
  title: "",
  type: "subject-topic",
  subject: "",
  topic: "",
  exam: "",
  questionCount: 20,
  duration: 25,
  difficulty: "Mixed",
  description: "",
  isPublished: false,
};

// ─── Create / Edit Modal ──────────────────────────────────────────────────────
function TestFormModal({
  initial,
  onSave,
  onClose,
}: {
  initial?: TestSeries;
  onSave: (data: Omit<TestSeriesInput, "createdBy">) => Promise<void>;
  onClose: () => void;
}) {
  const [form, setForm] = useState(initial ? {
    title: initial.title,
    type: initial.type,
    subject: initial.subject,
    topic: initial.topic ?? "",
    exam: initial.exam ?? "",
    questionCount: initial.questionCount,
    duration: initial.duration,
    difficulty: initial.difficulty ?? "Mixed",
    description: initial.description,
    isPublished: initial.isPublished,
  } : { ...EMPTY_FORM });

  const [saving, setSaving] = useState(false);
  const [previewCount, setPreviewCount] = useState<number | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const [error, setError] = useState("");

  const set = (k: string, v: unknown) => setForm(p => ({ ...p, [k]: v }));

  const topics = form.subject ? (TOPICS_BY_SUBJECT[form.subject] ?? []) : [];

  const handlePreview = async () => {
    if (!form.subject) return;
    setPreviewing(true);
    try {
      const mockTest = { ...form, id: "_preview", createdAt: null, createdBy: "" } as TestSeries;
      const qs = await fetchTestQuestions(mockTest);
      setPreviewCount(qs.length);
    } catch { setPreviewCount(0); }
    finally { setPreviewing(false); }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) { setError("Title is required"); return; }
    if (!form.subject) { setError("Subject is required"); return; }
    if (form.type === "subject-topic" && !form.topic) { setError("Topic is required for Subject/Topic tests"); return; }
    setSaving(true);
    setError("");
    try {
      await onSave(form);
      onClose();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to save");
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: "var(--gray-100)" }}>
          <h2 className="text-base font-bold" style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}>
            {initial ? "Edit Test Series" : "Create New Test Series"}
          </h2>
          <button onClick={onClose} style={{ color: "var(--gray-400)" }}><X size={18} /></button>
        </div>

        <form onSubmit={handleSave} className="p-6 flex flex-col gap-5">
          {error && (
            <div className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl"
              style={{ background: "var(--danger-bg)", color: "var(--danger)", border: "1px solid var(--danger-border)" }}>
              <AlertCircle size={13} /> {error}
            </div>
          )}

          {/* Test Type */}
          <div>
            <label className="label-xs">Test Type</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1.5">
              {TYPE_OPTIONS.map(opt => (
                <button key={opt.value} type="button"
                  onClick={() => { set("type", opt.value); set("topic", ""); }}
                  className="text-left px-4 py-3 rounded-xl text-sm transition-all"
                  style={{
                    background: form.type === opt.value ? "#fff7ed" : "var(--gray-50)",
                    border: `1.5px solid ${form.type === opt.value ? "var(--saffron-300)" : "var(--gray-200)"}`,
                    color: form.type === opt.value ? "var(--saffron-600)" : "var(--gray-600)",
                  }}>
                  <p className="font-semibold text-xs mb-0.5">{opt.label}</p>
                  <p className="text-[11px] opacity-70">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="label-xs">Test Title *</label>
            <input type="text" value={form.title} onChange={e => set("title", e.target.value)}
              placeholder="e.g. Indian Polity — Fundamental Rights (20 Qs)" required
              className="input-field w-full py-2.5 px-3 text-sm mt-1.5" />
          </div>

          {/* Subject + Topic/Exam */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="label-xs">Subject *</label>
              <select value={form.subject} onChange={e => { set("subject", e.target.value); set("topic", ""); }}
                required className="input-field w-full py-2.5 px-3 text-sm mt-1.5">
                <option value="">Select subject…</option>
                {SUBJECTS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            {form.type === "subject-topic" ? (
              <div>
                <label className="label-xs">Topic *</label>
                {topics.length > 0 ? (
                  <select value={form.topic} onChange={e => set("topic", e.target.value)}
                    className="input-field w-full py-2.5 px-3 text-sm mt-1.5">
                    <option value="">Select topic…</option>
                    {topics.map(t => <option key={t}>{t}</option>)}
                  </select>
                ) : (
                  <input type="text" value={form.topic} onChange={e => set("topic", e.target.value)}
                    placeholder="Enter topic…" className="input-field w-full py-2.5 px-3 text-sm mt-1.5" />
                )}
              </div>
            ) : (
              <div>
                <label className="label-xs">Exam Filter <span style={{ color: "var(--gray-600)" }}>(optional)</span></label>
                <select value={form.exam} onChange={e => set("exam", e.target.value)}
                  className="input-field w-full py-2.5 px-3 text-sm mt-1.5">
                  <option value="">All Exams</option>
                  {EXAMS.filter(e => e !== "All Exams").map(ex => <option key={ex}>{ex}</option>)}
                </select>
              </div>
            )}
          </div>

          {/* Question count + Duration + Difficulty */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="label-xs">No. of Questions</label>
              <input type="number" min={5} max={200} value={form.questionCount}
                onChange={e => set("questionCount", Number(e.target.value))}
                className="input-field w-full py-2.5 px-3 text-sm mt-1.5" />
            </div>
            <div>
              <label className="label-xs">Duration (min)</label>
              <input type="number" min={5} max={300} value={form.duration}
                onChange={e => set("duration", Number(e.target.value))}
                className="input-field w-full py-2.5 px-3 text-sm mt-1.5" />
            </div>
            <div>
              <label className="label-xs">Difficulty</label>
              <select value={form.difficulty} onChange={e => set("difficulty", e.target.value)}
                className="input-field w-full py-2.5 px-3 text-sm mt-1.5">
                {DIFF_OPTIONS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="label-xs">Description</label>
            <textarea value={form.description} onChange={e => set("description", e.target.value)}
              rows={2} placeholder="Brief description shown to users…"
              className="input-field w-full py-2.5 px-3 text-sm mt-1.5 resize-none" />
          </div>

          {/* Preview question count */}
          <div className="flex items-center gap-3">
            <button type="button" onClick={handlePreview} disabled={!form.subject || previewing}
              className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg font-semibold"
              style={{ background: "var(--info-bg)", color: "var(--navy-600)", border: "1px solid var(--info-border)" }}>
              {previewing ? <Loader2 size={12} className="animate-spin" /> : <Eye size={12} />}
              Preview Available Questions
            </button>
            {previewCount !== null && (
              <span className="text-xs" style={{ color: "#6ee7b7" }}>
                {previewCount} questions match your filters
                {form.questionCount > previewCount && previewCount > 0 && (
                  <span style={{ color: "#fcd34d" }}> (only {previewCount} available, will use all)</span>
                )}
              </span>
            )}
          </div>

          {/* Publish + Save */}
          <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "rgba(99,102,241,0.08)" }}>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isPublished} onChange={e => set("isPublished", e.target.checked)}
                className="w-4 h-4 rounded" />
              <span className="text-xs" style={{ color: "var(--gray-300)" }}>Publish immediately</span>
            </label>
            <div className="flex gap-2 ml-auto">
            <button type="button" onClick={onClose} className="text-sm px-4 py-2 rounded-xl font-semibold"
                style={{ background: "var(--gray-100)", color: "var(--gray-600)" }}>Cancel</button>
              <button type="submit" disabled={saving} className="btn-primary text-sm px-5 py-2 flex items-center gap-2">
                {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
                {saving ? "Saving…" : (initial ? "Update Test" : "Create Test")}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminTestsPage() {
  const [tests, setTests] = useState<TestSeries[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState<TestSeries | undefined>();
  const [deleting, setDeleting] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setTests(await getAdminTests());
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleCreate = async (data: Omit<TestSeriesInput, "createdBy">) => {
    const user = auth?.currentUser;
    await createTest({ ...data, createdBy: user?.uid ?? "admin" });
    await load();
  };

  const handleUpdate = async (data: Omit<TestSeriesInput, "createdBy">) => {
    if (!editTarget) return;
    await updateTest(editTarget.id, data);
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this test? This cannot be undone.")) return;
    setDeleting(id);
    try { await deleteTest(id); setTests(p => p.filter(t => t.id !== id)); }
    catch { alert("Failed to delete"); }
    finally { setDeleting(null); }
  };

  const handleToggle = async (test: TestSeries) => {
    await togglePublishTest(test.id, !test.isPublished);
    setTests(p => p.map(t => t.id === test.id ? { ...t, isPublished: !t.isPublished } : t));
  };

  return (
    <div className="flex min-h-screen" style={{ background: "var(--page-bg)" }}>
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h1 className="text-xl font-bold" style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}>Test Series</h1>
            <p className="text-xs" style={{ color: "var(--gray-500)" }}>{tests.length} tests · Questions auto-fetched from the question bank</p>
          </div>
          <button onClick={() => { setEditTarget(undefined); setShowModal(true); }} className="btn-primary text-xs px-4 py-2.5 flex items-center gap-2">
            <PlusCircle size={14} /> Create Test
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-xs px-4 py-3 rounded-xl mb-4"
            style={{ background: "var(--danger-bg)", color: "var(--danger)", border: "1px solid var(--danger-border)" }}>
            <AlertCircle size={13} /> {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center h-40">
            <Loader2 size={20} className="animate-spin" style={{ color: "var(--gray-500)" }} />
          </div>
        ) : tests.length === 0 ? (
          <div className="glass-card p-10 text-center">
            <ClipboardList size={32} className="mx-auto mb-3" style={{ color: "var(--gray-300)" }} />
            <p className="font-semibold mb-1" style={{ color: "var(--navy-900)" }}>No tests yet</p>
            <p className="text-xs mb-4" style={{ color: "var(--gray-500)" }}>Create your first test series from the question bank</p>
            <button onClick={() => setShowModal(true)} className="btn-primary text-xs px-4 py-2">
              <PlusCircle size={13} /> Create First Test
            </button>
          </div>
        ) : (
          <div className="glass-card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr style={{ background: "var(--gray-50)", borderBottom: "1.5px solid var(--gray-100)" }}>
                  {["Test", "Type", "Subject / Topic", "Qs · Duration", "Status", "Actions"].map(h => (
                    <th key={h} className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: "var(--gray-500)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tests.map(test => (
                  <tr key={test.id} className="border-b" style={{ borderColor: "var(--gray-100)" }}>
                    <td className="py-3.5 px-4">
                      <p className="text-sm font-semibold" style={{ color: "var(--navy-900)" }}>{test.title}</p>
                      <p className="text-[11px] mt-0.5 line-clamp-1" style={{ color: "var(--gray-500)" }}>{test.description}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-[11px] px-2 py-0.5 rounded-full font-semibold"
                        style={{
                          background: test.type === "full-length" ? "#fff7ed" : "var(--info-bg)",
                          color: test.type === "full-length" ? "var(--saffron-600)" : "var(--navy-600)",
                          border: `1px solid ${test.type === "full-length" ? "var(--saffron-200)" : "var(--info-border)"}`,
                        }}>
                        {test.type === "full-length" ? "Full-Length" : "Topic Test"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs" style={{ color: "var(--gray-700)" }}>
                      <div className="flex items-center gap-1"><BookOpen size={11} /> {test.subject}</div>
                      {test.topic && <div className="flex items-center gap-1 mt-0.5"><Tag size={11} style={{ color: "var(--gray-400)" }} /><span style={{ color: "var(--gray-500)" }}>{test.topic}</span></div>}
                      {test.exam && <div className="flex items-center gap-1 mt-0.5"><Globe size={11} style={{ color: "var(--gray-400)" }} /><span style={{ color: "var(--gray-500)" }}>{test.exam}</span></div>}
                    </td>
                    <td className="py-3.5 px-4 text-xs" style={{ color: "var(--gray-600)" }}>
                      <div className="flex items-center gap-1"><Target size={11} /> {test.questionCount} Qs</div>
                      <div className="flex items-center gap-1 mt-0.5"><Clock size={11} /> {test.duration} min</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <button onClick={() => handleToggle(test)}
                        className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full font-semibold"
                        style={{
                          background: test.isPublished ? "var(--success-bg)" : "var(--gray-100)",
                          color: test.isPublished ? "var(--success)" : "var(--gray-500)",
                          border: `1px solid ${test.isPublished ? "var(--success-border)" : "var(--gray-200)"}`,
                        }}>
                        {test.isPublished ? <Eye size={11} /> : <EyeOff size={11} />}
                        {test.isPublished ? "Published" : "Draft"}
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => { setEditTarget(test); setShowModal(true); }}
                          className="w-7 h-7 rounded-lg flex items-center justify-center"
                          style={{ background: "var(--info-bg)", color: "var(--navy-600)", border: "1px solid var(--info-border)" }}>
                          <Edit3 size={13} />
                        </button>
                        <button onClick={() => handleDelete(test.id)} disabled={deleting === test.id}
                          className="w-7 h-7 rounded-lg flex items-center justify-center"
                          style={{ background: "var(--danger-bg)", color: "var(--danger)", border: "1px solid var(--danger-border)" }}>
                          {deleting === test.id ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {showModal && (
        <TestFormModal
          initial={editTarget}
          onSave={editTarget ? handleUpdate : handleCreate}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
