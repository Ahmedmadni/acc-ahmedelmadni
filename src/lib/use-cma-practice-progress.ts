import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { CmaLocalQuestion } from "@/data/cma-question-bank";
import { CMA_PRACTICE_KEY, readPracticeProgressFromIndex, recordPracticeAnswer, type PracticeProgress, type PracticeValidationRow } from "@/lib/cma-practice-progress.shared";

// Keep the 3,346-row validation index out of the cold curriculum route.
// The existing CI check guarantees exact parity with the scored source bank.
async function loadPracticeIndex(): Promise<PracticeValidationRow[]> {
  const { default: validationIndex } = await import("@/data/cma-practice-validation-index.json");
  return validationIndex.map(row => {
    if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== "string" ||
      typeof row[1] !== "number" || !Number.isSafeInteger(row[1]) || row[1] < 2) {
      throw new Error("Invalid CMA practice validation index");
    }
    return [row[0], row[1]] as const;
  });
}

export function useCmaPracticeProgress(enabled: boolean) {
  const indexQuery = useQuery({
    queryKey: ["cma-practice-validation-index-v1"],
    queryFn: loadPracticeIndex,
    enabled,
    staleTime: Infinity,
    retry: false,
  });
  const practiceIndex = indexQuery.data;
  const [progress, setProgress] = useState<PracticeProgress>({});
  const [restoredIndex, setRestoredIndex] = useState<PracticeValidationRow[] | undefined>();
  const [storageAvailable, setStorageAvailable] = useState(true);
  const ready = practiceIndex !== undefined && restoredIndex === practiceIndex;
  useEffect(() => {
    if (!practiceIndex) return;
    const refresh = () => {
      try {
        setProgress(readPracticeProgressFromIndex(window.localStorage.getItem(CMA_PRACTICE_KEY), practiceIndex));
        setStorageAvailable(true);
      } catch {
        setStorageAvailable(false);
      }
      setRestoredIndex(practiceIndex);
    };
    refresh();
    const onStorage = (event: StorageEvent) => {
      if (event.key === CMA_PRACTICE_KEY || event.key === null) refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [practiceIndex]);
  const record = (question: CmaLocalQuestion, choice: number) => {
    if (!ready || !practiceIndex) return;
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
  return { progress, ready, storageAvailable, record, indexError: indexQuery.isError, retryIndex: () => void indexQuery.refetch() };
}
