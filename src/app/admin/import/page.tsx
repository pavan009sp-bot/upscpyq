"use client";
export const dynamic = "force-dynamic";

import React, { useState, useCallback } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { auth } from "@/lib/firebase";
import { bulkAddQuestions, parseCSV, CSV_TEMPLATE_EXAMPLE, type QuestionInput } from "@/lib/questions";
import {
  Upload, Download, CheckCircle, AlertCircle,
  FileText, Loader2, X, Eye, Database,
} from "lucide-react";

export default function BulkImportPage() {
  const [csv, setCsv] = useState("");
  const [parsed, setParsed] = useState<QuestionInput[]>([]);
  const [parseError, setParseError] = useState("");
  const [importing, setImporting] = useState(false);
  const [importedCount, setImportedCount] = useState<number | null>(null);
  const [importError, setImportError] = useState("");
  const [step, setStep] = useState<"upload" | "preview" | "done">("upload");
  const [dragOver, setDragOver] = useState(false);

  // Download CSV template
  const downloadTemplate = () => {
    const blob = new Blob([CSV_TEMPLATE_EXAMPLE], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "upsc_dna_questions_template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Read CSV file
  const readFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setCsv(text);
      parseAndPreview(text);
    };
    reader.readAsText(file);
  };

  const parseAndPreview = (text: string) => {
    setParseError("");
    const uid = auth.currentUser?.uid ?? "admin";
    try {
      const rows = parseCSV(text, uid);
      if (rows.length === 0) { setParseError("No valid rows found in CSV."); return; }
      setParsed(rows);
      setStep("preview");
    } catch (e: unknown) {
      setParseError(e instanceof Error ? e.message : "Invalid CSV format");
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith(".csv")) readFile(file);
    else setParseError("Please drop a .csv file");
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) readFile(file);
  };

  const handleImport = async () => {
    if (!auth.currentUser) { setImportError("Not authenticated"); return; }
    setImporting(true);
    setImportError("");
    try {
      const count = await bulkAddQuestions(parsed);
      setImportedCount(count);
      setStep("done");
    } catch (e: unknown) {
      setImportError(e instanceof Error ? e.message : "Import failed");
    } finally {
      setImporting(false);
    }
  };

  const reset = () => {
    setCsv(""); setParsed([]); setParseError(""); setImportError("");
    setImportedCount(null); setStep("upload");
  };

  const DIFF_COLORS: Record<string, string> = {
    Easy: "#6ee7b7", Medium: "#fcd34d", Hard: "#fb923c", "Very Hard": "#fca5a5",
  };

  return (
    <div className="flex min-h-screen" style={{ background: "var(--navy-900)" }}>
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6 lg:p-8 max-w-5xl">
        <div className="mb-6">
          <h1 className="text-xl font-bold mb-1" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Bulk CSV Import
          </h1>
          <p className="text-xs" style={{ color: "var(--gray-500)" }}>
            Upload hundreds of questions at once — supports up to 15,000 in a single CSV (auto-batched into 499-write chunks).
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-6">
          {[
            { label: "Upload", num: 1, key: "upload" },
            { label: "Preview", num: 2, key: "preview" },
            { label: "Done", num: 3, key: "done" },
          ].map((s, i) => {
            const isCurrent = step === s.key;
            const isDone = (step === "preview" && s.num === 1) || (step === "done" && s.num < 3);
            return (
              <React.Fragment key={s.key}>
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background: isDone ? "rgba(16,185,129,0.2)" : isCurrent ? "rgba(255,153,51,0.2)" : "rgba(99,102,241,0.08)",
                      color: isDone ? "#6ee7b7" : isCurrent ? "var(--saffron-400)" : "var(--gray-500)",
                      border: `1px solid ${isDone ? "rgba(16,185,129,0.3)" : isCurrent ? "rgba(255,153,51,0.3)" : "rgba(99,102,241,0.1)"}`,
                    }}
                  >
                    {isDone ? "✓" : s.num}
                  </div>
                  <span className="text-xs font-medium" style={{ color: isCurrent ? "var(--white)" : "var(--gray-500)" }}>
                    {s.label}
                  </span>
                </div>
                {i < 2 && <div className="flex-1 h-px" style={{ background: "rgba(99,102,241,0.1)" }} />}
              </React.Fragment>
            );
          })}
        </div>

        {/* STEP 1: Upload */}
        {step === "upload" && (
          <div className="flex flex-col gap-5">
            {/* Template download */}
            <div
              className="flex items-center justify-between p-5 rounded-2xl"
              style={{ background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.12)" }}
            >
              <div>
                <p className="text-sm font-semibold mb-1" style={{ color: "var(--white)" }}>1. Download the CSV Template</p>
                <p className="text-xs" style={{ color: "var(--gray-500)" }}>
                  16 columns: exam, year, subject, topic, difficulty, questionType, question, optionA-D, correctAnswer, explanation, eliminationLogic, commonMistake, tags
                </p>
              </div>
              <button onClick={downloadTemplate} className="btn-secondary text-xs px-4 py-2.5 flex-shrink-0">
                <Download size={14} /> Download Template
              </button>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className="relative flex flex-col items-center justify-center p-12 rounded-2xl cursor-pointer transition-all"
              style={{
                border: `2px dashed ${dragOver ? "var(--saffron-500)" : "rgba(99,102,241,0.2)"}`,
                background: dragOver ? "rgba(255,153,51,0.05)" : "rgba(13,27,62,0.3)",
              }}
              onClick={() => document.getElementById("csv-upload")?.click()}
            >
              <input type="file" id="csv-upload" accept=".csv" className="sr-only" onChange={handleFileInput} />
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: "rgba(255,153,51,0.1)", border: "1px solid rgba(255,153,51,0.2)" }}
              >
                <Upload size={24} style={{ color: "var(--saffron-400)" }} />
              </div>
              <p className="text-base font-semibold mb-1" style={{ color: "var(--white)" }}>
                Drop your CSV file here
              </p>
              <p className="text-xs" style={{ color: "var(--gray-500)" }}>
                or click to browse — .csv only, any size
              </p>
            </div>

            {/* Manual paste */}
            <div>
              <p className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "var(--gray-400)" }}>Or paste CSV text</p>
              <textarea
                rows={6}
                value={csv}
                onChange={(e) => setCsv(e.target.value)}
                placeholder={"exam,year,subject,topic,difficulty,...\nUPSC CSE,2023,Indian Polity,..."}
                className="input-field w-full px-4 py-3 text-xs font-mono resize-y"
                style={{ color: "var(--gray-300)" }}
              />
              {csv && (
                <button onClick={() => parseAndPreview(csv)} className="btn-primary mt-3 text-xs px-5 py-2.5">
                  <Eye size={13} /> Preview {csv.split("\n").length - 1} rows
                </button>
              )}
            </div>

            {parseError && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm"
                style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.2)" }}>
                <AlertCircle size={15} /> {parseError}
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Preview */}
        {step === "preview" && (
          <div className="flex flex-col gap-5">
            {/* Summary */}
            <div
              className="flex items-center justify-between p-5 rounded-2xl"
              style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)" }}
            >
              <div className="flex items-center gap-3">
                <FileText size={20} style={{ color: "#6ee7b7" }} />
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--white)" }}>
                    {parsed.length} questions parsed
                  </p>
                  <p className="text-xs" style={{ color: "var(--gray-500)" }}>
                    Review a sample below before importing
                  </p>
                </div>
              </div>
              <button onClick={reset} className="text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5"
                style={{ background: "rgba(99,102,241,0.1)", color: "var(--gray-300)" }}>
                <X size={12} /> Start Over
              </button>
            </div>

            {/* Preview table (first 10 rows) */}
            <div className="glass-card overflow-hidden">
              <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(99,102,241,0.08)" }}>
                <span className="text-xs font-semibold" style={{ color: "var(--white)" }}>
                  Preview (showing first {Math.min(10, parsed.length)} of {parsed.length})
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr style={{ background: "rgba(99,102,241,0.04)" }}>
                      {["#", "Exam", "Year", "Subject", "Difficulty", "Question (truncated)", "Correct"].map((h) => (
                        <th key={h} className="text-left py-2.5 px-3 font-semibold uppercase tracking-wider" style={{ color: "var(--gray-400)", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {parsed.slice(0, 10).map((q, i) => (
                      <tr key={i} className="border-t" style={{ borderColor: "rgba(99,102,241,0.05)" }}>
                        <td className="py-2.5 px-3" style={{ color: "var(--gray-500)" }}>{i + 1}</td>
                        <td className="py-2.5 px-3" style={{ color: "var(--saffron-400)" }}>{q.exam}</td>
                        <td className="py-2.5 px-3" style={{ color: "var(--gray-300)" }}>{q.year}</td>
                        <td className="py-2.5 px-3" style={{ color: "var(--gray-300)", whiteSpace: "nowrap" }}>{q.subject}</td>
                        <td className="py-2.5 px-3 font-semibold" style={{ color: DIFF_COLORS[q.difficulty] }}>{q.difficulty}</td>
                        <td className="py-2.5 px-3 max-w-xs" style={{ color: "var(--gray-200)" }}>
                          <span className="block truncate" style={{ maxWidth: 300 }}>{q.question}</span>
                        </td>
                        <td className="py-2.5 px-3 font-bold" style={{ color: "#6ee7b7" }}>{q.correctAnswer}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {importError && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm"
                style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.2)" }}>
                <AlertCircle size={15} /> {importError}
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={reset} className="px-4 py-2.5 rounded-xl text-sm"
                style={{ background: "rgba(99,102,241,0.1)", color: "var(--gray-300)" }}>
                Cancel
              </button>
              <button onClick={handleImport} disabled={importing} className="btn-primary flex-1 justify-center py-2.5">
                {importing
                  ? <><Loader2 size={16} className="animate-spin" /> Importing {parsed.length} questions to Firestore...</>
                  : <><Database size={16} /> Import {parsed.length} Questions to Database</>
                }
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Done */}
        {step === "done" && (
          <div className="flex flex-col items-center gap-6 py-12">
            <div className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: "rgba(16,185,129,0.15)", border: "2px solid rgba(16,185,129,0.3)" }}>
              <CheckCircle size={36} style={{ color: "#6ee7b7" }} />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                {importedCount?.toLocaleString()} Questions Imported!
              </h2>
              <p className="text-sm" style={{ color: "var(--gray-400)" }}>
                They are now live in the user PYQ Engine, Test Series, and Daily Quiz.
              </p>
            </div>
            <div className="flex gap-3">
              <button onClick={reset} className="px-5 py-2.5 rounded-xl text-sm font-medium"
                style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc" }}>
                Import More
              </button>
              <a href="/admin/questions" className="btn-primary px-5 py-2.5">
                View All Questions
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
