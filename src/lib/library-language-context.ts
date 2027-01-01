import { createContext, useContext } from "react";
import type { Lang } from "@/lib/i18n";

// Keep the provider and consumers in one ordinary module, independent of route splitting.
export const LibLangCtx = createContext<Lang>("en");
export function useLibLang(): Lang {
  return useContext(LibLangCtx);
}
