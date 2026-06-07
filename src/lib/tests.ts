import {
  collection, doc, addDoc, updateDoc, deleteDoc, getDocs,
  query, where, limit, serverTimestamp, Timestamp,
  getDoc, setDoc, orderBy,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Question } from "./questions";
import { getQuestions } from "./questions";

// ─── Types ────────────────────────────────────────────────────────────────────

export type TestType = "subject-topic" | "full-length";

export interface TestSeries {
  id: string;
  title: string;
  type: TestType;
  subject: string;
  topic?: string;             // subject-topic only
  exam?: string;              // optional exam filter
  questionCount: number;
  duration: number;           // minutes
  difficulty?: string;
  description: string;
  isPublished: boolean;
  createdAt: Timestamp | null;
  createdBy: string;
}

export type TestSeriesInput = Omit<TestSeries, "id" | "createdAt">;

export interface DailyQuiz {
  date: string;               // YYYY-MM-DD
  title: string;
  questionIds: string[];
  duration: number;           // minutes
  isPublished: boolean;
}

export interface TestAttempt {
  id?: string;
  userId: string;
  testId: string;
  testType: "test" | "daily_quiz";
  answers: Record<string, "A" | "B" | "C" | "D" | null>;
  score: number;
  totalQuestions: number;
  correctCount: number;
  timeTaken: number;          // seconds
  mistakes: string[];         // question IDs wrong
  skipped: string[];          // question IDs skipped
  completedAt: Timestamp | null;
}

export type TestAttemptInput = Omit<TestAttempt, "id" | "completedAt">;

// ─── Test Series CRUD ─────────────────────────────────────────────────────────

const TESTS_COL = "tests";
const ATTEMPTS_COL = "test_attempts";
const DAILY_QUIZ_COL = "daily_quiz";

export async function createTest(input: TestSeriesInput): Promise<string> {
  const ref = await addDoc(collection(db, TESTS_COL), {
    ...input,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateTest(id: string, data: Partial<TestSeriesInput>): Promise<void> {
  await updateDoc(doc(db, TESTS_COL, id), data);
}

export async function deleteTest(id: string): Promise<void> {
  await deleteDoc(doc(db, TESTS_COL, id));
}

export async function togglePublishTest(id: string, isPublished: boolean): Promise<void> {
  await updateDoc(doc(db, TESTS_COL, id), { isPublished });
}

export async function getAdminTests(): Promise<TestSeries[]> {
  const snap = await getDocs(query(collection(db, TESTS_COL), orderBy("createdAt", "desc")));
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as TestSeries));
}

export async function getPublishedTests(): Promise<TestSeries[]> {
  // No orderBy to avoid composite index requirement — sort client-side
  const snap = await getDocs(
    query(collection(db, TESTS_COL), where("isPublished", "==", true))
  );
  const tests = snap.docs.map(d => ({ id: d.id, ...d.data() } as TestSeries));
  // Sort by createdAt descending client-side
  return tests.sort((a, b) => {
    const aTime = a.createdAt?.toMillis?.() ?? 0;
    const bTime = b.createdAt?.toMillis?.() ?? 0;
    return bTime - aTime;
  });
}

export async function getTest(id: string): Promise<TestSeries | null> {
  const snap = await getDoc(doc(db, TESTS_COL, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as TestSeries;
}

// ─── Fetch Questions for a Test ───────────────────────────────────────────────

/** Fetch and shuffle questions for a test session */
export async function fetchTestQuestions(test: TestSeries): Promise<Question[]> {
  const filters: Record<string, string | number | undefined> = { subject: test.subject };
  if (test.topic) filters.topic = test.topic;
  if (test.exam) filters.exam = test.exam;

  // fetch all matching questions (client-side filter + shuffle)
  const { questions } = await getQuestions(filters, 500);

  // Shuffle (Fisher-Yates)
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, test.questionCount);
}

// ─── Daily Quiz CRUD ──────────────────────────────────────────────────────────

export async function saveDailyQuiz(quiz: DailyQuiz): Promise<void> {
  // Use date as document ID so there's always one per day
  await setDoc(doc(db, DAILY_QUIZ_COL, quiz.date), quiz);
}

export async function getDailyQuiz(date: string): Promise<DailyQuiz | null> {
  const snap = await getDoc(doc(db, DAILY_QUIZ_COL, date));
  if (!snap.exists()) return null;
  return snap.data() as DailyQuiz;
}

export async function getAdminDailyQuizzes(): Promise<DailyQuiz[]> {
  // Fetch last 30 without orderBy (daily_quiz uses date as doc ID, sort client-side)
  const snap = await getDocs(query(collection(db, DAILY_QUIZ_COL), limit(30)));
  const quizzes = snap.docs.map(d => d.data() as DailyQuiz);
  // Sort by date descending
  return quizzes.sort((a, b) => b.date.localeCompare(a.date));
}

// ─── Test Attempts ────────────────────────────────────────────────────────────

export async function saveAttempt(input: TestAttemptInput): Promise<string> {
  const ref = await addDoc(collection(db, ATTEMPTS_COL), {
    ...input,
    completedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getUserAttemptsForTest(userId: string, testId: string): Promise<TestAttempt[]> {
  // Use separate where clauses without orderBy to avoid composite index
  const snap = await getDocs(
    query(
      collection(db, ATTEMPTS_COL),
      where("userId", "==", userId),
      where("testId", "==", testId),
    )
  );
  const attempts = snap.docs.map(d => ({ id: d.id, ...d.data() } as TestAttempt));
  // Sort by completedAt descending client-side
  return attempts.sort((a, b) => {
    const aTime = a.completedAt?.toMillis?.() ?? 0;
    const bTime = b.completedAt?.toMillis?.() ?? 0;
    return bTime - aTime;
  });
}

export async function getAttempt(id: string): Promise<TestAttempt | null> {
  const snap = await getDoc(doc(db, ATTEMPTS_COL, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as TestAttempt;
}

export function todayDateString(): string {
  return new Date().toISOString().split("T")[0];
}
