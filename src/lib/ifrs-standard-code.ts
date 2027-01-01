import type { ExamQuestion } from "@/lib/exam-bank";

export function detectIfrsStandardCode(question: Pick<ExamQuestion, "topic" | "reference">): string | null {
  const match = `${question.topic} ${question.reference}`.match(/\b(IFRS|IAS)\s*([0-9]{1,2})\b/i);
  return match ? `${match[1].toUpperCase()} ${match[2]}` : null;
}
