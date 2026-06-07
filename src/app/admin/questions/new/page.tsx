"use client";
export const dynamic = "force-dynamic";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import {
  addQuestion,
  EXAMS, SUBJECTS, TOPICS_BY_SUBJECT, YEARS, DIFFICULTIES, QUESTION_TYPES,
  type QuestionInput, type Exam, type Difficulty, type QuestionType,
} from "@/lib/questions";
import AdminSidebar from "@/components/admin/AdminSidebar";
import {
  Save, ChevronLeft, CheckCircle, AlertCircle, Eye, EyeOff,
  PlusCircle, X, ChevronDown,
} from "lucide-react";

// ─── Combobox: type freely OR pick from suggestions ──────────────────────────
function Combobox({
  value,
  onChange,
  suggestions,
  placeholder,
  inputType = "text",
}: {
  value: string | number;
  onChange: (v: string) => void;
  suggestions: (string | number)[];
  placeholder?: string;
  inputType?: "text" | "number";
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState(String(value));
  const ref = useRef<HTMLDivElement>(null);

  // Sync external value
  useEffect(() => { setQ(String(value)); }, [value]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = suggestions.filter((s) =>
    String(s).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div ref={ref} className="relative">
      <div className="relative">
        <input
          type={inputType}
          value={q}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQ(e.target.value);
            onChange(e.target.value);
            setOpen(true);
          }}
          placeholder={placeholder}
          className="input-field w-full py-2.5 px-3 pr-8 text-sm"
        />
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="absolute right-2 top-1/2 -translate-y-1/2"
          style={{ color: "var(--gray-500)" }}
        >
          <ChevronDown size={13} />
        </button>
      </div>
      {open && filtered.length > 0 && (
        <div
          className="absolute z-50 mt-1 w-full rounded-xl overflow-hidden shadow-xl"
          style={{ background: "#0d1b3e", border: "1px solid rgba(99,102,241,0.2)", maxHeight: "220px", overflowY: "auto" }}
        >
          {filtered.map((s) => (
            <button
              key={String(s)}
              type="button"
              onMouseDown={() => {
                onChange(String(s));
                setQ(String(s));
                setOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-sm transition-colors hover:bg-white/5"
              style={{ color: "var(--gray-200)" }}
            >
              {String(s)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Question type picker (visual card grid) ──────────────────────────────────
const GROUP_COLORS: Record<string, { bg: string; text: string }> = {
  "Factual & Knowledge":  { bg: "rgba(110,231,183,0.12)", text: "#6ee7b7" },
  "Statement-Based":      { bg: "rgba(165,180,252,0.12)", text: "#a5b4fc" },
  "Matching & Ordering":  { bg: "rgba(252,211,77,0.12)",  text: "#fcd34d" },
  "Analytical":           { bg: "rgba(251,146,60,0.12)",  text: "#fb923c" },
};

function QuestionTypePicker({ value, onChange }: { value: string; onChange: (v: QuestionType) => void }) {
  const groups = Array.from(new Set(QUESTION_TYPES.map((t) => t.group)));
  return (
    <div className="flex flex-col gap-4">
      {groups.map((group) => {
        const { bg, text } = GROUP_COLORS[group] ?? { bg: "rgba(99,102,241,0.1)", text: "#a5b4fc" };
        return (
          <div key={group}>
            <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: text }}>{group}</p>
            <div className="flex flex-wrap gap-2">
              {QUESTION_TYPES.filter((t) => t.group === group).map((t) => (
                <button
                  key={t.type}
                  type="button"
                  onClick={() => onChange(t.type)}
                  title={t.description}
                  className="px-3 py-1.5 rounded-xl text-xs transition-all text-left"
                  style={{
                    background: value === t.type ? bg : "rgba(99,102,241,0.05)",
                    border: `1px solid ${value === t.type ? text + "55" : "rgba(99,102,241,0.1)"}`,
                    color: value === t.type ? text : "var(--gray-500)",
                    fontWeight: value === t.type ? 600 : 400,
                  }}
                >
                  {t.label}
                </button>
              ))}
              {/* Also allow free-form type by showing current if custom */}
            </div>
          </div>
        );
      })}
      {/* Manual override */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "var(--gray-500)" }}>
          Or type a custom type
        </p>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value as QuestionType)}
          placeholder="e.g. Fill in the Blank, True/False, Numerical…"
          className="input-field w-full py-2 px-3 text-sm"
        />
      </div>
    </div>
  );
}

// ─── Live Preview ─────────────────────────────────────────────────────────────
function LivePreview({ form, tagsRaw }: { form: Partial<QuestionInput>; tagsRaw: string }) {
  const [showExp, setShowExp] = useState(false);
  if (!form.question) return (
    <div className="flex flex-col items-center justify-center h-40 text-center">
      <Eye size={22} className="mb-2" style={{ color: "var(--gray-600)" }} />
      <p className="text-xs" style={{ color: "var(--gray-500)" }}>Fill in the question to see a live preview</p>
    </div>
  );
  return (
    <div className="flex flex-col gap-3 text-sm">
      <div className="flex flex-wrap gap-1.5">
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(255,153,51,0.12)", color: "#ff9933" }}>{form.exam || "—"}</span>
        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc" }}>
          {form.year === 0 ? "All Years" : form.year || "—"}
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(16,185,129,0.08)", color: "#6ee7b7" }}>{form.subject || "—"}</span>
        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(245,158,11,0.1)", color: "#fcd34d" }}>{form.difficulty || "—"}</span>
        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(139,92,246,0.1)", color: "#c4b5fd" }}>{form.questionType || "—"}</span>
      </div>
      <p className="leading-relaxed whitespace-pre-line text-sm" style={{ color: "var(--white)" }}>{form.question}</p>
      {form.options && (
        <div className="flex flex-col gap-1.5">
          {(["A", "B", "C", "D"] as const).map((k) => (
            <div key={k} className="flex items-start gap-2 px-3 py-2 rounded-xl text-xs"
              style={{
                background: form.correctAnswer === k ? "rgba(16,185,129,0.1)" : "rgba(13,27,62,0.5)",
                border: `1px solid ${form.correctAnswer === k ? "rgba(16,185,129,0.3)" : "rgba(99,102,241,0.08)"}`,
                color: form.correctAnswer === k ? "#6ee7b7" : "var(--gray-300)",
              }}>
              <span className="font-bold flex-shrink-0">{k}.</span>
              <span>{form.options?.[k] || "—"}</span>
              {form.correctAnswer === k && <CheckCircle size={11} className="ml-auto flex-shrink-0 mt-0.5" />}
            </div>
          ))}
        </div>
      )}
      {form.explanation && (
        <button type="button" onClick={() => setShowExp(!showExp)} className="flex items-center gap-1.5 text-xs" style={{ color: "#a5b4fc" }}>
          {showExp ? <EyeOff size={11} /> : <Eye size={11} />} {showExp ? "Hide" : "Show"} Explanation
        </button>
      )}
      {showExp && form.explanation && (
        <div className="p-3 rounded-xl text-xs leading-relaxed" style={{ background: "rgba(99,102,241,0.06)", color: "var(--gray-300)" }}>
          {form.explanation}
        </div>
      )}
      {tagsRaw && (
        <div className="flex flex-wrap gap-1">
          {tagsRaw.split(",").map((t) => t.trim()).filter(Boolean).map((t) => (
            <span key={t} className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(99,102,241,0.08)", color: "#c4b5fd" }}>#{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const DEFAULT: Partial<QuestionInput> = {
  exam: "UPSC CSE" as Exam,
  year: 2024,
  subject: "Indian Polity",
  topic: "",
  difficulty: "Medium" as Difficulty,
  questionType: "Factual" as QuestionType,
  question: "",
  options: { A: "", B: "", C: "", D: "" },
  correctAnswer: "A",
  explanation: "",
  eliminationLogic: "",
  commonMistake: "",
  tags: [],
};

export default function AddQuestionPage() {
  const router = useRouter();
  const [form, setForm] = useState<Partial<QuestionInput>>(DEFAULT);
  const [tagsRaw, setTagsRaw] = useState("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const set = <K extends keyof QuestionInput>(k: K, v: unknown) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const setOption = (k: "A" | "B" | "C" | "D", v: string) =>
    setForm((prev) => ({
      ...prev,
      options: { ...(prev.options ?? { A: "", B: "", C: "", D: "" }), [k]: v },
    }));

  const handleSave = async (e: React.FormEvent, addAnother = false) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    const user = auth?.currentUser;
    if (!user) { setError("Not authenticated."); setSaving(false); return; }
    if (!form.question?.trim()) { setError("Question text is required."); setSaving(false); return; }
    if (!form.options?.A || !form.options?.B || !form.options?.C || !form.options?.D) {
      setError("All four options (A–D) are required."); setSaving(false); return;
    }
    try {
      await addQuestion({
        exam: (form.exam || "UPSC CSE") as Exam,
        year: Number(form.year) || 2024,
        subject: form.subject || "",
        topic: form.topic || "",
        difficulty: (form.difficulty || "Medium") as Difficulty,
        questionType: (form.questionType || "Factual") as QuestionType,
        question: form.question.trim(),
        options: form.options as { A: string; B: string; C: string; D: string },
        correctAnswer: (form.correctAnswer || "A") as "A" | "B" | "C" | "D",
        explanation: form.explanation || "",
        eliminationLogic: form.eliminationLogic || "",
        commonMistake: form.commonMistake || "",
        tags: tagsRaw.split(",").map((t) => t.trim()).filter(Boolean),
        createdBy: user.uid,
      });
      setSuccess(true);
      if (addAnother) {
        setTimeout(() => {
          setSuccess(false);
          setForm({ ...DEFAULT, exam: form.exam, year: form.year, subject: form.subject });
          setTagsRaw("");
        }, 800);
      } else {
        setTimeout(() => router.push("/admin/questions"), 1200);
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  const allTopics = form.subject ? (TOPICS_BY_SUBJECT[form.subject] ?? []) : [];
  const allYearSuggestions = [0, ...YEARS.map(Number)];
  const yearLabels = allYearSuggestions.map((y) => y === 0 ? "0 (All Years / General)" : String(y));

  return (
    <div className="flex min-h-screen" style={{ background: "var(--navy-900)" }}>
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">

        {/* Sticky header */}
        <div className="sticky top-0 z-20 px-6 lg:px-8 py-4 flex items-center justify-between gap-3 flex-wrap"
          style={{ background: "rgba(5,10,25,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
          <div className="flex items-center gap-3">
            <Link href="/admin/questions" className="text-xs flex items-center gap-1" style={{ color: "var(--gray-500)" }}>
              <ChevronLeft size={14} /> Back
            </Link>
            <span style={{ color: "var(--gray-600)" }}>›</span>
            <h1 className="text-base font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>Add Question</h1>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {success && (
              <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg" style={{ background: "rgba(16,185,129,0.12)", color: "#6ee7b7" }}>
                <CheckCircle size={12} /> Saved!
              </span>
            )}
            {error && (
              <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg max-w-xs" style={{ background: "rgba(239,68,68,0.1)", color: "#fca5a5" }}>
                <AlertCircle size={12} /> {error}
              </span>
            )}
          </div>
        </div>

        <div className="p-6 lg:p-8">
          <form onSubmit={(e) => handleSave(e, false)}>
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

              {/* ── LEFT: form ─────────────────────────────────── */}
              <div className="xl:col-span-3 flex flex-col gap-5">

                {/* 1. Categorization */}
                <div className="glass-card p-5">
                  <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                    <span className="w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-bold" style={{ background: "rgba(255,153,51,0.15)", color: "#ff9933" }}>1</span>
                    Categorization
                    <span className="text-[10px] font-normal ml-1" style={{ color: "var(--gray-500)" }}>— type freely or pick from suggestions ↓</span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    {/* Exam */}
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-400)" }}>Exam</label>
                      <Combobox
                        value={form.exam ?? ""}
                        onChange={(v) => set("exam", v)}
                        suggestions={EXAMS}
                        placeholder="e.g. UPSC CSE, CAPF, All Exams…"
                      />
                      <p className="text-[10px] mt-1" style={{ color: "var(--gray-600)" }}>
                        Type "All Exams" for general questions not tied to one exam
                      </p>
                    </div>

                    {/* Year */}
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-400)" }}>Year</label>
                      <Combobox
                        value={form.year ?? 2024}
                        onChange={(v) => set("year", Number(v))}
                        suggestions={yearLabels}
                        placeholder="e.g. 2024, 2023, 0 for All Years…"
                        inputType="number"
                      />
                      <p className="text-[10px] mt-1" style={{ color: "var(--gray-600)" }}>
                        Use 0 for general / all-years questions
                      </p>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-400)" }}>Subject</label>
                      <Combobox
                        value={form.subject ?? ""}
                        onChange={(v) => { set("subject", v); set("topic", ""); }}
                        suggestions={SUBJECTS}
                        placeholder="e.g. Indian Polity, Economy…"
                      />
                    </div>

                    {/* Topic */}
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-400)" }}>Topic</label>
                      <Combobox
                        value={form.topic ?? ""}
                        onChange={(v) => set("topic", v)}
                        suggestions={allTopics}
                        placeholder="e.g. Fundamental Rights, RBI…"
                      />
                    </div>

                    {/* Difficulty */}
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-400)" }}>Difficulty</label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {DIFFICULTIES.map((d) => {
                          const c: Record<string, string> = { Easy: "#6ee7b7", Medium: "#fcd34d", Hard: "#fb923c", "Very Hard": "#fca5a5" };
                          const col = c[d];
                          return (
                            <button key={d} type="button" onClick={() => set("difficulty", d)}
                              className="py-2 rounded-xl text-[11px] font-semibold text-center"
                              style={{
                                background: form.difficulty === d ? `${col}18` : "rgba(99,102,241,0.05)",
                                border: `1px solid ${form.difficulty === d ? col + "44" : "rgba(99,102,241,0.1)"}`,
                                color: form.difficulty === d ? col : "var(--gray-500)",
                              }}>
                              {d}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Tags */}
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-400)" }}>
                        Tags <span style={{ color: "var(--gray-600)" }}>(comma-separated)</span>
                      </label>
                      <input type="text" value={tagsRaw} onChange={(e) => setTagsRaw(e.target.value)}
                        placeholder="Article 21, SC Judgment, Art 324…"
                        className="input-field w-full py-2.5 px-3 text-sm" />
                    </div>
                  </div>
                </div>

                {/* 2. Question Type */}
                <div className="glass-card p-5">
                  <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                    <span className="w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-bold" style={{ background: "rgba(165,180,252,0.15)", color: "#a5b4fc" }}>2</span>
                    Question Type
                  </h2>
                  <QuestionTypePicker
                    value={form.questionType as string ?? "Factual"}
                    onChange={(v) => set("questionType", v)}
                  />
                </div>

                {/* 3. Question + Options */}
                <div className="glass-card p-5">
                  <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                    <span className="w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-bold" style={{ background: "rgba(252,211,77,0.15)", color: "#fcd34d" }}>3</span>
                    Question & Options
                  </h2>

                  {/* Question text */}
                  <div className="mb-4">
                    <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-400)" }}>Question Text *</label>
                    <textarea
                      value={form.question ?? ""}
                      onChange={(e) => set("question", e.target.value)}
                      rows={6}
                      placeholder={`Write the full question here. You can use any format:\n\n• For Match the Following: include List I and List II in the question\n• For Statement-Based: number the statements 1, 2, 3…\n• For Assertion-Reason: write A: [assertion] and R: [reason]\n• For Tabular: paste the table as text`}
                      className="input-field w-full py-3 px-4 text-sm resize-y"
                      required
                    />
                  </div>

                  {/* Options A-D */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--gray-400)" }}>
                        Options (click the letter to mark correct answer)
                      </label>
                    </div>
                    <div className="flex flex-col gap-2">
                      {(["A", "B", "C", "D"] as const).map((k) => (
                        <div key={k} className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => set("correctAnswer", k)}
                            className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold transition-all"
                            style={{
                              background: form.correctAnswer === k ? "rgba(16,185,129,0.15)" : "rgba(99,102,241,0.08)",
                              border: `1.5px solid ${form.correctAnswer === k ? "rgba(16,185,129,0.4)" : "rgba(99,102,241,0.15)"}`,
                              color: form.correctAnswer === k ? "#6ee7b7" : "var(--gray-400)",
                            }}
                          >
                            {form.correctAnswer === k ? <CheckCircle size={14} /> : k}
                          </button>
                          <input
                            type="text"
                            value={form.options?.[k] ?? ""}
                            onChange={(e) => setOption(k, e.target.value)}
                            placeholder={`Option ${k} — type freely`}
                            className="input-field flex-1 py-2.5 px-3 text-sm"
                            required
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs px-3 py-2 rounded-xl"
                      style={{ background: "rgba(16,185,129,0.06)", color: "#6ee7b7" }}>
                      <CheckCircle size={11} />
                      Correct Answer: <strong>{form.correctAnswer}</strong> — {form.options?.[form.correctAnswer as "A"] || "(empty)"}
                    </div>
                  </div>
                </div>

                {/* 4. Explanations */}
                <div className="glass-card p-5">
                  <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                    <span className="w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-bold" style={{ background: "rgba(251,146,60,0.15)", color: "#fb923c" }}>4</span>
                    Explanations
                    <span className="text-[10px] font-normal ml-1" style={{ color: "var(--gray-500)" }}>— optional but helps users learn</span>
                  </h2>
                  <div className="flex flex-col gap-4">
                    {[
                      { key: "explanation",     label: "Explanation",       placeholder: "Why is this the correct answer?" },
                      { key: "eliminationLogic", label: "Elimination Logic", placeholder: "How to eliminate wrong options step by step?" },
                      { key: "commonMistake",   label: "Common Mistake",    placeholder: "What do most candidates get wrong?" },
                    ].map(({ key, label, placeholder }) => (
                      <div key={key}>
                        <label className="text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-400)" }}>{label}</label>
                        <textarea
                          value={(form as Record<string, unknown>)[key] as string ?? ""}
                          onChange={(e) => set(key as keyof QuestionInput, e.target.value)}
                          rows={2}
                          placeholder={placeholder}
                          className="input-field w-full py-2.5 px-3 text-sm resize-y"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 flex-wrap pb-10">
                  <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 px-6 py-3">
                    <Save size={15} />
                    {saving ? "Saving…" : "Save & View List"}
                  </button>
                  <button type="button" disabled={saving}
                    onClick={(e) => handleSave(e, true)}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
                    style={{ background: "rgba(16,185,129,0.1)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.2)" }}>
                    <PlusCircle size={15} /> Save & Add Another
                  </button>
                  <Link href="/admin/questions"
                    className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm"
                    style={{ background: "rgba(99,102,241,0.06)", color: "var(--gray-400)" }}>
                    <X size={15} /> Cancel
                  </Link>
                </div>
              </div>

              {/* ── RIGHT: live preview ─────────────────────────── */}
              <div className="xl:col-span-2">
                <div className="glass-card p-5 sticky top-20">
                  <div className="flex items-center gap-2 mb-4">
                    <Eye size={14} style={{ color: "var(--saffron-400)" }} />
                    <h2 className="text-sm font-semibold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>Live Preview</h2>
                    <span className="text-[10px] px-2 py-0.5 rounded-full ml-auto" style={{ background: "rgba(16,185,129,0.1)", color: "#6ee7b7" }}>
                      As user sees it
                    </span>
                  </div>
                  <LivePreview form={form} tagsRaw={tagsRaw} />
                </div>
              </div>

            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
