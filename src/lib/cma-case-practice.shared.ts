import type { CaseTask } from "@/data/cma-interactive-cases";

export function parseCaseNumber(input: string): number | null {
  const normalized = input.trim().replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) - (digit >= "۰" ? 1776 : 1632))).replace(/−/g, "-").replace(/٬/g, ",").replace(/٫/g, ".");
  // Comma is a thousands separator; decimal point is a dot or Arabic decimal mark.
  if (!/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(normalized)) return null;
  const value = Number(normalized.replaceAll(",", ""));
  return Number.isFinite(value) ? value : null;
}
export function gradeCaseTask(task: CaseTask, input: string | undefined): "correct" | "incorrect" | "unanswered" {
  if (input === undefined || input.trim() === "") return "unanswered";
  if (task.kind === "choice") {
    if (!/^\d+$/.test(input) || Number(input) >= task.choices.length) return "unanswered";
    return Number(input) === task.correct ? "correct" : "incorrect";
  }
  const value = parseCaseNumber(input);
  if (value === null) return "unanswered";
  return Math.abs(value - task.correct) <= task.tolerance + Number.EPSILON * Math.max(1, Math.abs(task.correct)) ? "correct" : "incorrect";
}
export function gradeCase(tasks: readonly CaseTask[], answers: Readonly<Record<string, string>>) {
  const states = tasks.map(task => ({ id: task.id, status: gradeCaseTask(task, answers[task.id]) }));
  return { total: tasks.length, correct: states.filter(row => row.status === "correct").length, answered: states.filter(row => row.status !== "unanswered").length, states };
}
