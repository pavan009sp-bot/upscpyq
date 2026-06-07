import {
  collection,
  addDoc,
  updateDoc,
  doc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  QueryDocumentSnapshot,
  serverTimestamp,
  Timestamp,
  getCountFromServer,
  writeBatch,
} from "firebase/firestore";
import { db } from "./firebase";

// ─── Types ────────────────────────────────────────────────────────────────────

export type Exam =
  | "UPSC CSE"
  | "CAPF"
  | "CDS"
  | "NDA"
  | "ESE"
  | "EPFO"
  | "IFoS"
  | "CMS"
  | "Geo Scientist"
  | "State PSC"
  | "All Exams";

export type Difficulty = "Easy" | "Medium" | "Hard" | "Very Hard";

export type QuestionType =
  | "Factual"
  | "Statement-Based (1 & 2)"
  | "Statement-Based (Multiple)"
  | "Match the Following"
  | "Assertion-Reason"
  | "Chronological Order"
  | "Correct Pair"
  | "Incorrect Pair"
  | "Map-Based"
  | "Data/Chart-Based"
  | "Elimination-Heavy"
  | "Trap Question"
  | "Two-Statement"
  | "Current Affairs Linked"
  // legacy aliases
  | "Statement-Based"
  | "Data-Based";

export interface Question {
  id: string;
  exam: Exam;
  year: number;           // 0 = "All Years / General"
  subject: string;
  topic: string;
  difficulty: Difficulty;
  questionType: QuestionType;
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
  eliminationLogic: string;
  commonMistake: string;
  tags: string[];
  isActive: boolean;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
  createdBy: string;
}

export type QuestionInput = Omit<Question, "id" | "createdAt" | "updatedAt" | "isActive">;

export interface QuestionFilters {
  exam?: Exam;
  year?: number;
  subject?: string;
  difficulty?: Difficulty;
  questionType?: QuestionType;
  search?: string;
}

export interface QuestionStats {
  total: number;
  byExam: Record<string, number>;
  bySubject: Record<string, number>;
  byDifficulty: Record<string, number>;
  today: number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

export const EXAMS: Exam[] = [
  "UPSC CSE", "CAPF", "CDS", "NDA", "ESE", "EPFO", "IFoS", "CMS", "Geo Scientist", "State PSC", "All Exams",
];

export const QUESTION_TYPES: { type: QuestionType; label: string; description: string; group: string }[] = [
  // Factual & Knowledge
  { type: "Factual",                    label: "Factual",                    description: "Direct knowledge recall",                          group: "Factual & Knowledge" },
  { type: "Current Affairs Linked",     label: "Current Affairs Linked",     description: "Static concept + current event",                   group: "Factual & Knowledge" },
  // Statement-Based
  { type: "Statement-Based (1 & 2)",    label: "Statement-Based (1 & 2)",    description: "Two statements — which is/are correct?",           group: "Statement-Based" },
  { type: "Statement-Based (Multiple)", label: "Statement-Based (Multiple)", description: "3–4+ statements — which is/are correct?",          group: "Statement-Based" },
  { type: "Two-Statement",              label: "Two-Statement",              description: "Two independent statements, pick the right one",   group: "Statement-Based" },
  { type: "Assertion-Reason",           label: "Assertion-Reason",           description: "Assertion (A) & Reason (R) type",                  group: "Statement-Based" },
  // Matching & Ordering
  { type: "Match the Following",        label: "Match the Following",        description: "List I vs List II tabular matching",               group: "Matching & Ordering" },
  { type: "Correct Pair",               label: "Correct Pair",               description: "Which pair is correctly matched?",                 group: "Matching & Ordering" },
  { type: "Incorrect Pair",             label: "Incorrect Pair (NOT)",       description: "Which pair is NOT correctly matched?",             group: "Matching & Ordering" },
  { type: "Chronological Order",        label: "Chronological Order",        description: "Arrange events in correct sequence",               group: "Matching & Ordering" },
  // Analytical
  { type: "Elimination-Heavy",          label: "Elimination-Heavy",          description: "Best solved by eliminating wrong options",         group: "Analytical" },
  { type: "Trap Question",              label: "Trap Question",              description: "Commonly confused; tests depth of knowledge",      group: "Analytical" },
  { type: "Map-Based",                  label: "Map-Based",                  description: "Relates to geography / map reading",              group: "Analytical" },
  { type: "Data/Chart-Based",           label: "Data / Chart-Based",         description: "Involves reading data, charts, or statistics",    group: "Analytical" },
];

export const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard", "Very Hard"];

export const SUBJECTS = [

  "Indian Polity",
  "Indian History",
  "Geography",
  "Economy",
  "Environment & Ecology",
  "Science & Technology",
  "Art & Culture",
  "International Relations",
  "Internal Security",
  "Social Issues",
  "Government Schemes",
  "Current Affairs",
];

export const TOPICS_BY_SUBJECT: Record<string, string[]> = {
  "Indian Polity": [
    "Constitutional Bodies", "Fundamental Rights", "DPSP", "Parliament",
    "President & Governor", "Judiciary", "Local Government", "Constitutional Amendments",
    "Emergency Provisions", "Center-State Relations",
  ],
  "Indian History": [
    "Ancient India", "Medieval India", "Modern India", "Freedom Struggle",
    "Post-Independence", "Social Reform Movements", "Cultural History",
  ],
  "Geography": [
    "Physical Geography", "Indian Geography", "Climate", "Soils & Vegetation",
    "Rivers & Lakes", "World Geography", "Economic Geography", "Oceanography",
  ],
  "Economy": [
    "Monetary Policy", "Fiscal Policy", "Banking", "International Trade",
    "Agriculture", "Industry", "Planning", "Budget & Taxation", "Inflation",
  ],
  "Environment & Ecology": [
    "Biodiversity", "Climate Change", "Protected Areas", "Environmental Laws",
    "International Conventions", "Pollution", "Ecosystem",
  ],
  "Science & Technology": [
    "Space Technology", "Defense Technology", "Biotechnology", "Nuclear Technology",
    "IT & Cyber", "Health & Disease", "Physics Concepts", "Chemistry Concepts",
  ],
  "Art & Culture": [
    "Architecture", "Dance Forms", "Music", "Painting", "Literature",
    "Festivals", "UNESCO Heritage", "Classical Languages",
  ],
  "International Relations": [
    "India & Neighbors", "India & Major Powers", "International Organizations",
    "Treaties & Agreements", "Border Issues",
  ],
  "Government Schemes": [
    "Social Welfare", "Agriculture Schemes", "Education Schemes",
    "Health Schemes", "Infrastructure", "Financial Inclusion",
  ],
  "Current Affairs": ["National", "International", "Economy", "Science", "Sports", "Awards"],
  "Internal Security": ["Terrorism", "Naxalism", "Cybersecurity", "Border Management"],
  "Social Issues": ["Poverty", "Unemployment", "Gender Issues", "Education", "Health"],
};

// 2026 down to 1990 — 37 years of exam history
export const YEARS: number[] = Array.from({ length: 37 }, (_, i) => 2026 - i);


const COLLECTION = "questions";

// ─── CRUD Operations ──────────────────────────────────────────────────────────

/** Add a single question to Firestore */
export async function addQuestion(input: QuestionInput): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTION), {
    ...input,
    isActive: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

/** Bulk add questions (batch write, max 500 per batch) */
export async function bulkAddQuestions(questions: QuestionInput[]): Promise<number> {
  const BATCH_SIZE = 499;
  let count = 0;
  for (let i = 0; i < questions.length; i += BATCH_SIZE) {
    const batch = writeBatch(db);
    const slice = questions.slice(i, i + BATCH_SIZE);
    slice.forEach((q) => {
      const ref = doc(collection(db, COLLECTION));
      batch.set(ref, {
        ...q,
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
    await batch.commit();
    count += slice.length;
  }
  return count;
}

/** Update a question */
export async function updateQuestion(id: string, data: Partial<QuestionInput>): Promise<void> {
  await updateDoc(doc(db, COLLECTION, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/** Soft delete a question */
export async function deleteQuestion(id: string): Promise<void> {
  await updateDoc(doc(db, COLLECTION, id), {
    isActive: false,
    updatedAt: serverTimestamp(),
  });
}

/** Hard-delete ALL questions from Firestore (batch delete) */
export async function deleteAllQuestions(): Promise<number> {
  const snap = await getDocs(collection(db, COLLECTION));
  let count = 0;
  const batchSize = 500;
  const docs = snap.docs;
  for (let i = 0; i < docs.length; i += batchSize) {
    const batch = writeBatch(db);
    const chunk = docs.slice(i, i + batchSize);
    chunk.forEach(d => { batch.delete(d.ref); count++; });
    await batch.commit();
  }
  return count;
}

/** Get a single question by ID */
export async function getQuestion(id: string): Promise<Question | null> {
  const snap = await getDoc(doc(db, COLLECTION, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Question;
}

/** Get questions with filters and pagination */
export async function getQuestions(
  filters: QuestionFilters = {},
  pageSize = 20,
  lastDoc?: QueryDocumentSnapshot
): Promise<{ questions: Question[]; lastDoc: QueryDocumentSnapshot | null }> {
  // Use only orderBy (single-field auto-index) to avoid requiring composite indexes.
  // Filtering is done client-side so admins can query immediately without index setup.
  let q = query(
    collection(db, COLLECTION),
    orderBy("createdAt", "desc"),
    limit(pageSize * 5) // over-fetch to account for client-side filtering
  );

  if (lastDoc) q = query(q, startAfter(lastDoc));

  const snap = await getDocs(q);

  let questions = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Question));

  // Client-side filtering
  questions = questions.filter((q) => q.isActive !== false);
  if (filters.exam) questions = questions.filter((q) => q.exam === filters.exam);
  if (filters.year) questions = questions.filter((q) => q.year === filters.year);
  if (filters.subject) questions = questions.filter((q) => q.subject === filters.subject);
  if (filters.difficulty) questions = questions.filter((q) => q.difficulty === filters.difficulty);
  if (filters.questionType) questions = questions.filter((q) => q.questionType === filters.questionType);
  if (filters.search) {
    const s = filters.search.toLowerCase();
    questions = questions.filter(
      (q) =>
        q.question.toLowerCase().includes(s) ||
        q.subject.toLowerCase().includes(s) ||
        q.topic.toLowerCase().includes(s)
    );
  }

  // Trim to pageSize after filtering
  questions = questions.slice(0, pageSize);
  const last = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
  return { questions, lastDoc: last };
}


/** Get question stats for admin dashboard */
export async function getQuestionStats(): Promise<QuestionStats> {
  // Fetch all active questions (limited to 500 for breakdown — safe for up to 15k with pagination)
  const allSnap = await getDocs(
    query(collection(db, COLLECTION), where("isActive", "==", true), limit(500))
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayMs = today.getTime();

  let todayCount = 0;
  const byExam: Record<string, number> = {};
  const bySubject: Record<string, number> = {};
  const byDifficulty: Record<string, number> = {};

  allSnap.docs.forEach((d) => {
    const data = d.data() as Question;
    byExam[data.exam] = (byExam[data.exam] || 0) + 1;
    bySubject[data.subject] = (bySubject[data.subject] || 0) + 1;
    byDifficulty[data.difficulty] = (byDifficulty[data.difficulty] || 0) + 1;
    // Count today's questions from the timestamp
    if (data.createdAt) {
      const createdMs = data.createdAt.toDate?.().getTime() ?? 0;
      if (createdMs >= todayMs) todayCount++;
    }
  });

  // Use getCountFromServer only for total (single-field query — no composite index needed)
  let total = allSnap.size;
  try {
    const totalSnap = await getCountFromServer(
      query(collection(db, COLLECTION), where("isActive", "==", true))
    );
    total = totalSnap.data().count;
  } catch {
    // If index not ready, fall back to snapshot size
  }

  return { total, byExam, bySubject, byDifficulty, today: todayCount };

}

/** Parse CSV string into QuestionInput array */
export function parseCSV(csv: string, adminUid: string): QuestionInput[] {
  const lines = csv.trim().split("\n");
  const headers = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""));
  return lines.slice(1).map((line) => {
    const values = line.match(/(".*?"|[^,]+)(?=\s*,|\s*$)/g) || [];
    const row: Record<string, string> = {};
    headers.forEach((h, i) => {
      row[h] = (values[i] || "").replace(/^"|"$/g, "").trim();
    });
    return {
      exam: (row.exam || "UPSC CSE") as Exam,
      year: parseInt(row.year) || 2024,
      subject: row.subject || "",
      topic: row.topic || "",
      difficulty: (row.difficulty || "Medium") as Difficulty,
      questionType: (row.questionType || "Factual") as QuestionType,
      question: row.question || "",
      options: {
        A: row.optionA || "",
        B: row.optionB || "",
        C: row.optionC || "",
        D: row.optionD || "",
      },
      correctAnswer: (row.correctAnswer || "A") as "A" | "B" | "C" | "D",
      explanation: row.explanation || "",
      eliminationLogic: row.eliminationLogic || "",
      commonMistake: row.commonMistake || "",
      tags: row.tags ? row.tags.split(";").map((t) => t.trim()) : [],
      createdBy: adminUid,
    };
  });
}

/** CSV template header row */
export const CSV_TEMPLATE_HEADER =
  "exam,year,subject,topic,difficulty,questionType,question,optionA,optionB,optionC,optionD,correctAnswer,explanation,eliminationLogic,commonMistake,tags";

export const CSV_TEMPLATE_EXAMPLE =
  `${CSV_TEMPLATE_HEADER}
UPSC CSE,2023,Indian Polity,Constitutional Bodies,Medium,Statement-Based,"With reference to the Election Commission of India, consider the following statements: 1. It is a constitutional body established under Article 324. 2. The Chief Election Commissioner can be removed only through impeachment.",1 only,1 and 2 only,2 only,Neither 1 nor 2,B,"Article 324 establishes the ECI. Statement 2 is incorrect — the CEC is removed by the same process as a Supreme Court judge.","Eliminate D: ECI exists (Article 324 is well-known). Eliminate A: Statement 2 is clearly correct. Eliminate C: Statement 1 is correct.","Most students confuse the removal process of CEC with that of the President.",Election Commission;Article 324;Constitutional Bodies`;
