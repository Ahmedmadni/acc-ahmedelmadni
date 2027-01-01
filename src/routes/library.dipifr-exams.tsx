import { createFileRoute } from "@tanstack/react-router";
import { DipIfrMockExam } from "@/components/library/DipIfrMockExam";

export const Route = createFileRoute("/library/dipifr-exams")({
  head: () => ({
    meta: [
      { title: "محاكاة امتحان DipIFR | أحمد المدني" },
      { name: "description", content: "تدرّب على امتحان DipIFR في بيئة موقوتة، بنماذج أصلية ومساحة إجابة وحسابات وتصحيح ذاتي." },
    ],
    links: [{ rel: "canonical", href: "https://ahmedelmadni.com/library/dipifr-exams" }],
  }),
  component: DipIfrMockExam,
});
