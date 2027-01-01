import { z } from "zod";

const choices = z.array(z.string().trim().min(1).max(1000)).min(2).max(5);
const extractedQuestion = z.object({
  track: z.string().optional(),
  topic: z.string().max(200).optional(),
  question_en: z.string().trim().min(1).max(4000),
  question_ar: z.string().max(4000).optional(),
  choices_en: choices,
  choices_ar: choices.optional(),
  answerIndex: z.number().int().min(0),
  question_type: z.string().optional(),
  difficulty: z.string().optional(),
  exam_domain: z.string().max(200).optional(),
  explanation_en: z.string().max(4000).optional(),
  explanation_ar: z.string().max(4000).optional(),
  reference: z.string().max(300).optional(),
}).refine((q) => q.answerIndex < q.choices_en.length);

export function validateExtractedQuestions(value: unknown) {
  const items = Array.isArray(value) ? value : [];
  const questions = items.slice(0, 40).flatMap((item) => {
    const result = extractedQuestion.safeParse(item);
    return result.success ? [result.data] : [];
  });
  return { questions, rejected: items.length - questions.length };
}
