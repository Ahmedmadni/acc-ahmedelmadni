// Lightweight counts only. Never import the full question bank from this module.
import metadata from "./ifrs-question-metadata.json";
export const IFRS_LOCAL_QUESTION_COUNTS: Readonly<Record<string, number>> = metadata.counts;
export const IFRS_LOCAL_QUESTION_TOTAL = metadata.total;
