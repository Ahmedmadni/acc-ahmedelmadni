import { useEffect, useState } from "react";
import { CMA_LOCAL_QUESTIONS, type CmaLocalQuestion } from "@/data/cma-question-bank";
import { CMA_PRACTICE_KEY, readPracticeProgress, recordPracticeAnswer, type PracticeProgress } from "@/lib/cma-practice-progress.shared";

export function useCmaPracticeProgress() {
  const [progress, setProgress] = useState<PracticeProgress>({});
  const [ready, setReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  useEffect(() => {
    const refresh = () => {
      try {
        setProgress(readPracticeProgress(window.localStorage.getItem(CMA_PRACTICE_KEY), CMA_LOCAL_QUESTIONS));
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
      if (storageAvailable) base = readPracticeProgress(window.localStorage.getItem(CMA_PRACTICE_KEY), CMA_LOCAL_QUESTIONS);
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
