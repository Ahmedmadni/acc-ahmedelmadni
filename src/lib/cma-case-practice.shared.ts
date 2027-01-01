import type { CaseTask } from "@/data/cma-interactive-cases";

export function parseCaseNumber(input: string): number | null {
  const normalized = input.trim().replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) - (digit >= "۰" ? 1776 : 1632))).replace(/−/g, "-").replace(/٬/g, ",").replace(/٫/g, ".");
  // Comma is a thousands separator; decimal point is a dot or Arabic decimal mark.
  if (!/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(normalized)) return null;
  const value = Number(normalized.replaceAll(",", ""));
  return Number.isFinite(value) ? value : null;
}
/** Structured answers use JSON arrays; malformed or partial arrays never count as answered. */
export function readCaseArray(input: string): unknown[] {
  try { const value: unknown = JSON.parse(input); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function within(value: number, correct: number, tolerance: number) {
  return Math.abs(value - correct) <= tolerance + Number.EPSILON * Math.max(1, Math.abs(correct));
}
export function gradeCaseTask(task: CaseTask, input: string | undefined): "correct" | "incorrect" | "unanswered" {
  if (input === undefined || input.trim() === "") return "unanswered";
  if (task.kind === "choice") {
    if (!/^\d+$/.test(input) || Number(input) >= task.choices.length) return "unanswered";
    return Number(input) === task.correct ? "correct" : "incorrect";
  }
  if (task.kind === "multiple" || task.kind === "match") {
    const values = readCaseArray(input);
    if (!values.length || values.some(v => typeof v !== "number" || !Number.isInteger(v) || v < 0 || v >= task.choices.length)) return "unanswered";
    if (new Set(values).size !== values.length || (task.kind === "match" && values.length !== task.rows.length)) return "unanswered";
    const selected = values as number[];
    const expected = task.correct;
    return selected.length === expected.length && (task.kind === "match" ? selected.every((v, i) => v === expected[i]) : selected.every(v => expected.includes(v))) ? "correct" : "incorrect";
  }
  if (task.kind === "table") {
    const values = readCaseArray(input);
    if (values.length !== task.rows.length || values.some(v => typeof v !== "string" || parseCaseNumber(v) === null)) return "unanswered";
    return task.rows.every((row, i) => within(parseCaseNumber(values[i] as string)!, row.correct, row.tolerance)) ? "correct" : "incorrect";
  }
  const value = parseCaseNumber(input);
  if (value === null) return "unanswered";
  return within(value, task.correct, task.tolerance) ? "correct" : "incorrect";
}
export function gradeCase(tasks: readonly CaseTask[], answers: Readonly<Record<string, string>>) {
  const states = tasks.map(task => ({ id: task.id, status: gradeCaseTask(task, answers[task.id]) }));
  return { total: tasks.length, correct: states.filter(row => row.status === "correct").length, answered: states.filter(row => row.status !== "unanswered").length, states };
}
