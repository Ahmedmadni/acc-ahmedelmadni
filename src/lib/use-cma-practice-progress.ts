import { useEffect, useState } from "react";
import type { CmaLocalQuestion } from "@/data/cma-question-bank";
import validationIndex from "@/data/cma-practice-validation-index.json";
import { CMA_PRACTICE_KEY, readPracticeProgressFromIndex, recordPracticeAnswer, type PracticeProgress, type PracticeValidationRow } from "@/lib/cma-practice-progress.shared";

// Shape and exact order are verified against the canonical bank in CI.
const practiceIndex: PracticeValidationRow[] = validationIndex.map((row) => {
  if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== "string" ||
    typeof row[1] !== "number" || !Number.isSafeInteger(row[1]) || row[1] < 2) {
    throw new Error("Invalid CMA practice validation index");
  }
  return [row[0], row[1]] as const;
});

export function useCmaPracticeProgress() {
  const [progress, setProgress] = useState<PracticeProgress>({});
  const [ready, setReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  useEffect(() => {
    const refresh = () => {
      try {
        setProgress(readPracticeProgressFromIndex(window.localStorage.getItem(CMA_PRACTICE_KEY), practiceIndex));
        setStorageAvailable(true);
      } catch {
        setStorageAvailable(false);
      }
      setReady(true);
    };
    refresh();
    const onStorage = (event: StorageEvent) => {
      if (event.key === CMA_PRACTICE_KEY || event.key === null) refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const record = (question: CmaLocalQuestion, choice: number) => {
    let base = progress;
    try {
      if (storageAvailable) base = readPracticeProgressFromIndex(window.localStorage.getItem(CMA_PRACTICE_KEY), practiceIndex);
    } catch { /* retain the current session's progress */ }
    const next = recordPracticeAnswer(base, question, choice);
    if (next === base) return;
    setProgress(next);
    try {
      window.localStorage.setItem(CMA_PRACTICE_KEY, JSON.stringify(next));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  };
  return { progress, ready, storageAvailable, record };
}
