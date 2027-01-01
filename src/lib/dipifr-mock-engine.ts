/**
 * Local-only attempt state. No answer key or solution content is persisted here.
 * The wall-clock deadline is immutable across navigation, reload and closure.
 */
export const EXAM_DURATION_MS = 195 * 60 * 1000;
export const QUESTION_GUIDANCE_MINUTES = 45;
export const STORAGE_PREFIX = "dipifr-mock-attempt-v1:";
export const MAX_WRITING_LENGTH = 120_000;
export const MAX_NOTES_LENGTH = 20_000;
export const MAX_CELL_LENGTH = 256;
const MAX_RECORD_LENGTH = 1_500_000;
const MAX_REVIEW_ITEMS = 100;
const MAX_QUESTIONS = 4;

export type AttemptMode = "timed" | "practice" | "single";
export type AttemptState = "in-progress" | "submitted";
export type SubmitReason = "manual" | "expired";
export type QuestionProgress = "not-started" | "in-progress" | "flagged";
export type ExamCells = Record<string, string>;
export type Answer = {
  writing: string;
  notes: string;
  cells: ExamCells;
  flagged: boolean;
  reviewed: string[];
};
export type AnswerPatch = Pick<Partial<Answer>, "writing" | "notes" | "cells">;
export type Attempt = {
  version: 1;
  attemptId: string;
  revision: number;
  revisionToken: string;
  paperId: string;
  mode: AttemptMode;
  status: AttemptState;
  questionIds: string[];
  currentQuestionId: string;
  answers: Record<string, Answer>;
  startedAt: number;
  updatedAt: number;
  deadlineAt: number | null;
  submittedAt: number | null;
  submitReason: SubmitReason | null;
};
export interface AttemptStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function isId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(value) &&
    !["__proto__", "constructor", "prototype"].includes(value)
  );
}
function isMode(value: unknown): value is AttemptMode {
  return value === "timed" || value === "practice" || value === "single";
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
function isTime(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value >= 0 &&
    value <= 8.64e15 - EXAM_DURATION_MS
  );
}
function timestamp(now: number): number {
  if (!isTime(now)) throw new RangeError("Invalid exam timestamp");
  return now;
}
function validatedQuestionIds(ids: readonly string[]): string[] {
  if (
    !Array.isArray(ids) ||
    ids.length < 1 ||
    ids.length > MAX_QUESTIONS ||
    !ids.every(isId) ||
    new Set(ids).size !== ids.length
  ) {
    throw new RangeError("Invalid question IDs");
  }
  return [...ids];
}

export function storageKey(paperId: string): string {
  if (!isId(paperId)) throw new RangeError("Invalid paper ID");
  return STORAGE_PREFIX + paperId;
}

function emptyAnswer(): Answer {
  return { writing: "", notes: "", cells: {}, flagged: false, reviewed: [] };
}

function sanitizeText(value: unknown, max: number): string | null {
  if (typeof value !== "string" || value.length > max) return null;
  return value;
}
function validCellRef(key: string): boolean {
  return /^[A-L](?:[1-9]|[1-3][0-9]|40)$/.test(key);
}
function sanitizeCells(value: unknown): ExamCells | null {
  if (!isRecord(value)) return null;
  const result: ExamCells = {};
  const entries = Object.entries(value);
  if (entries.length > 480) return null;
  for (const [key, raw] of entries) {
    if (!validCellRef(key) || typeof raw !== "string" || raw.length > MAX_CELL_LENGTH) return null;
    if (raw !== "") result[key] = raw;
  }
  return result;
}
function sanitizeAnswer(value: unknown, submitted: boolean): Answer | null {
  if (!isRecord(value)) return null;
  const writing = sanitizeText(value.writing, MAX_WRITING_LENGTH);
  const notes = sanitizeText(value.notes, MAX_NOTES_LENGTH);
  const cells = sanitizeCells(value.cells);
  if (writing === null || notes === null || !cells || typeof value.flagged !== "boolean")
    return null;
  if (
    !Array.isArray(value.reviewed) ||
    value.reviewed.length > MAX_REVIEW_ITEMS ||
    !value.reviewed.every(isId) ||
    new Set(value.reviewed).size !== value.reviewed.length ||
    (!submitted && value.reviewed.length > 0)
  )
    return null;
  return {
    writing,
    notes,
    cells,
    flagged: value.flagged,
    reviewed: [...value.reviewed],
  };
}

// A revision number alone is insufficient: a stale tab with many unsaved
// keystrokes could otherwise outrun a newer save. Each local mutation holds a
// linked lineage back to its last read/write; no unbounded history is persisted.
type Lineage = { revision: number; token: string; parent?: Lineage };
const lineages = new WeakMap<Attempt, Lineage>();
function lineageFor(attempt: Attempt): Lineage {
  return (
    lineages.get(attempt) ?? {
      revision: attempt.revision,
      token: attempt.revisionToken,
    }
  );
}
function remembers(attempt: Attempt, prior: Attempt): boolean {
  let link: Lineage | undefined = lineageFor(attempt);
  while (link && link.revision > prior.revision) link = link.parent;
  return link?.revision === prior.revision && link.token === prior.revisionToken;
}
function checkpoint(attempt: Attempt): Attempt {
  lineages.set(attempt, {
    revision: attempt.revision,
    token: attempt.revisionToken,
  });
  return attempt;
}
let fallbackSequence = 0;
function newAttemptId(now: number): string {
  try {
    if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  } catch {
    // Random ids are an isolation aid, not credentials.
  }
  return (
    "attempt-" +
    now.toString(36) +
    "-" +
    (++fallbackSequence).toString(36) +
    "-" +
    Math.random().toString(36).slice(2)
  );
}

export function createAttempt(
  paperId: string,
  questionIds: readonly string[],
  mode: AttemptMode,
  now = Date.now(),
  singleQuestionId?: string,
): Attempt {
  storageKey(paperId);
  timestamp(now);
  if (!isMode(mode)) throw new RangeError("Invalid exam mode");
  let ids = validatedQuestionIds(questionIds);
  if (mode === "single") {
    if (singleQuestionId === undefined || !ids.includes(singleQuestionId)) {
      throw new RangeError("Select a valid single question");
    }
    ids = [singleQuestionId];
  }
  return checkpoint({
    version: 1,
    attemptId: newAttemptId(now),
    revision: 0,
    revisionToken: newAttemptId(now),
    paperId,
    mode,
    status: "in-progress",
    questionIds: ids,
    currentQuestionId: ids[0],
    answers: Object.fromEntries(ids.map((id) => [id, emptyAnswer()])),
    startedAt: now,
    updatedAt: now,
    deadlineAt: mode === "timed" ? now + EXAM_DURATION_MS : null,
    submittedAt: null,
    submitReason: null,
  });
}
function effectiveNow(attempt: Attempt, now: number): number {
  return Math.max(timestamp(now), attempt.updatedAt);
}
function revised(attempt: Attempt, now: number, change: Partial<Attempt>): Attempt {
  const time = effectiveNow(attempt, now);
  const next = {
    ...attempt,
    ...change,
    revision: attempt.revision + 1,
    revisionToken: newAttemptId(time),
    updatedAt: time,
  };
  lineages.set(next, {
    revision: next.revision,
    token: next.revisionToken,
    parent: lineageFor(attempt),
  });
  return next;
}

export function reconcileAttempt(attempt: Attempt, now = Date.now()): Attempt {
  const time = effectiveNow(attempt, now);
  if (
    attempt.status === "in-progress" &&
    attempt.deadlineAt !== null &&
    time >= attempt.deadlineAt
  ) {
    return revised(attempt, time, {
      status: "submitted",
      submittedAt: attempt.deadlineAt,
      submitReason: "expired",
    });
  }
  return attempt;
}

export function remainingMs(attempt: Attempt, now = Date.now()): number | null {
  if (attempt.deadlineAt === null) return null;
  if (attempt.status === "submitted")
    return Math.max(0, attempt.deadlineAt - (attempt.submittedAt ?? attempt.deadlineAt));
  return Math.max(0, attempt.deadlineAt - effectiveNow(attempt, now));
}
function isActiveQuestion(attempt: Attempt, id: string): boolean {
  return attempt.questionIds.includes(id) && Object.hasOwn(attempt.answers, id);
}

export function selectQuestion(attempt: Attempt, id: string, now = Date.now()): Attempt {
  const current = reconcileAttempt(attempt, now);
  if (!isActiveQuestion(current, id) || current.currentQuestionId === id) return current;
  return revised(current, now, { currentQuestionId: id });
}

export function updateAnswer(
  attempt: Attempt,
  id: string,
  patch: AnswerPatch,
  now = Date.now(),
): Attempt {
  const current = reconcileAttempt(attempt, now);
  if (current.status === "submitted" || !isActiveQuestion(current, id) || !isRecord(patch))
    return current;
  const previous = current.answers[id];
  const writing =
    patch.writing === undefined
      ? previous.writing
      : sanitizeText(patch.writing, MAX_WRITING_LENGTH);
  const notes =
    patch.notes === undefined ? previous.notes : sanitizeText(patch.notes, MAX_NOTES_LENGTH);
  const cells = patch.cells === undefined ? previous.cells : sanitizeCells(patch.cells);
  if (writing === null || notes === null || cells === null) return current;
  if (
    writing === previous.writing &&
    notes === previous.notes &&
    JSON.stringify(cells) === JSON.stringify(previous.cells)
  )
    return current;
  return revised(current, now, {
    answers: {
      ...current.answers,
      [id]: { ...previous, writing, notes, cells },
    },
  });
}

export function toggleFlag(attempt: Attempt, id: string, now = Date.now()): Attempt {
  const current = reconcileAttempt(attempt, now);
  if (current.status === "submitted" || !isActiveQuestion(current, id)) return current;
  const answer = current.answers[id];
  return revised(current, now, {
    answers: {
      ...current.answers,
      [id]: { ...answer, flagged: !answer.flagged },
    },
  });
}

export function submitAttempt(
  attempt: Attempt,
  now = Date.now(),
  _reason: SubmitReason = "manual",
): Attempt {
  const current = reconcileAttempt(attempt, now);
  if (current.status === "submitted") return current;
  // A caller cannot force an "expired" label before the actual deadline.
  return revised(current, now, {
    status: "submitted",
    submittedAt: effectiveNow(current, now),
    submitReason: "manual",
  });
}

export function toggleReviewItem(
  attempt: Attempt,
  id: string,
  markId: string,
  now = Date.now(),
): Attempt {
  const current = reconcileAttempt(attempt, now);
  if (current.status !== "submitted" || !isActiveQuestion(current, id) || !isId(markId))
    return current;
  const answer = current.answers[id];
  const present = answer.reviewed.includes(markId);
  if (!present && answer.reviewed.length >= MAX_REVIEW_ITEMS) return current;
  const reviewed = present
    ? answer.reviewed.filter((item) => item !== markId)
    : [...answer.reviewed, markId];
  return revised(current, now, {
    answers: { ...current.answers, [id]: { ...answer, reviewed } },
  });
}

export function hasAnswerContent(answer: Answer): boolean {
  return !!(
    answer.writing.trim() ||
    answer.notes.trim() ||
    Object.values(answer.cells).some((cell) => cell.trim())
  );
}

export function attemptStatus(attempt: Attempt, id: string): QuestionProgress {
  if (!isActiveQuestion(attempt, id)) return "not-started";
  const answer = attempt.answers[id];
  if (answer.flagged) return "flagged";
  return hasAnswerContent(answer) ? "in-progress" : "not-started";
}

function parseAttempt(
  raw: string,
  paperId: string,
  expectedQuestionIds?: readonly string[],
): Attempt | null {
  if (raw.length > MAX_RECORD_LENGTH) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (
    !isRecord(data) ||
    data.version !== 1 ||
    data.paperId !== paperId ||
    !isId(data.attemptId) ||
    !Number.isSafeInteger(data.revision) ||
    (data.revision as number) < 0 ||
    !isId(data.revisionToken) ||
    !isMode(data.mode) ||
    (data.status !== "in-progress" && data.status !== "submitted") ||
    !Array.isArray(data.questionIds) ||
    !data.questionIds.every(isId) ||
    !isTime(data.startedAt) ||
    !isTime(data.updatedAt) ||
    data.updatedAt < data.startedAt ||
    !isRecord(data.answers) ||
    !isId(data.currentQuestionId)
  )
    return null;
  let ids: string[];
  try {
    ids = validatedQuestionIds(data.questionIds);
  } catch {
    return null;
  }
  if (data.mode === "single" && ids.length !== 1) return null;
  if (expectedQuestionIds !== undefined) {
    let expected: string[];
    try {
      expected = validatedQuestionIds(expectedQuestionIds);
    } catch {
      return null;
    }
    if (data.mode === "single") {
      if (!expected.includes(ids[0])) return null;
    } else if (ids.length !== expected.length || ids.some((id, index) => id !== expected[index]))
      return null;
  }
  const rawAnswers = data.answers;
  if (
    !ids.includes(data.currentQuestionId) ||
    Object.keys(rawAnswers).length !== ids.length ||
    !ids.every((id) => Object.hasOwn(rawAnswers, id))
  )
    return null;
  const deadline = data.mode === "timed" ? data.startedAt + EXAM_DURATION_MS : null;
  if (data.deadlineAt !== deadline) return null;
  const submitted = data.status === "submitted";
  let submittedAt: number | null = null;
  let submitReason: SubmitReason | null = null;
  if (submitted) {
    if (
      !isTime(data.submittedAt) ||
      data.submittedAt < data.startedAt ||
      data.submittedAt > data.updatedAt ||
      (data.submitReason !== "manual" && data.submitReason !== "expired")
    )
      return null;
    if (data.submitReason === "expired" && (deadline === null || data.submittedAt !== deadline))
      return null;
    if (data.submitReason === "manual" && deadline !== null && data.submittedAt >= deadline)
      return null;
    submittedAt = data.submittedAt;
    submitReason = data.submitReason;
  } else if (data.submittedAt !== null || data.submitReason !== null) return null;
  const answers: Record<string, Answer> = {};
  for (const id of ids) {
    const answer = sanitizeAnswer(rawAnswers[id], submitted);
    if (!answer) return null;
    answers[id] = answer;
  }
  return {
    version: 1,
    paperId,
    attemptId: data.attemptId,
    revision: data.revision as number,
    revisionToken: data.revisionToken,
    status: data.status,
    mode: data.mode,
    questionIds: ids,
    currentQuestionId: data.currentQuestionId,
    startedAt: data.startedAt,
    updatedAt: data.updatedAt,
    deadlineAt: deadline,
    submittedAt,
    submitReason,
    answers,
  };
}

/** Malformed, unavailable or wrong-paper entries are ignored, never executed. */
export function loadAttempt(
  storage: AttemptStorage,
  paperId: string,
  questionIds: readonly string[],
  now = Date.now(),
): Attempt | null {
  try {
    const raw = storage.getItem(storageKey(paperId));
    if (raw === null) return null;
    const attempt = parseAttempt(raw, paperId, questionIds);
    return attempt ? reconcileAttempt(checkpoint(attempt), now) : null;
  } catch {
    return null;
  }
}

/**
 * Reject stale tabs and conflicting same-revision writes. Only an explicit
 * new-attempt action may replace a different saved attempt. Quota failure is
 * visible to the caller; the existing stored snapshot is not removed.
 */
export function saveAttempt(
  storage: AttemptStorage,
  attempt: Attempt,
  options: { replaceExisting?: boolean } = {},
): boolean {
  try {
    const key = storageKey(attempt.paperId);
    const raw = JSON.stringify(attempt);
    const current = parseAttempt(raw, attempt.paperId);
    if (!current) return false;
    const previousRaw = storage.getItem(key);
    const previous = previousRaw === null ? null : parseAttempt(previousRaw, attempt.paperId);
    if (previous) {
      if (previous.attemptId !== current.attemptId) {
        if (!options.replaceExisting || current.startedAt < previous.updatedAt) return false;
      } else {
        if (previous.revision > current.revision) return false;
        if (previous.revision === current.revision) {
          const equal = JSON.stringify(previous) === JSON.stringify(current);
          if (equal) checkpoint(attempt);
          return equal;
        }
        if (
          !remembers(attempt, previous) ||
          previous.startedAt !== current.startedAt ||
          previous.mode !== current.mode ||
          previous.deadlineAt !== current.deadlineAt ||
          JSON.stringify(previous.questionIds) !== JSON.stringify(current.questionIds)
        )
          return false;
        if (previous.status === "submitted") {
          if (
            current.status !== "submitted" ||
            previous.submittedAt !== current.submittedAt ||
            previous.submitReason !== current.submitReason ||
            previous.questionIds.some((id) => {
              const old = previous.answers[id],
                next = current.answers[id];
              return (
                old.writing !== next.writing ||
                old.notes !== next.notes ||
                old.flagged !== next.flagged ||
                JSON.stringify(old.cells) !== JSON.stringify(next.cells)
              );
            })
          )
            return false;
        }
      }
    }
    // Persist normalized known fields, not arbitrary injected keys.
    storage.setItem(key, JSON.stringify(current));
    checkpoint(attempt);
    return true;
  } catch {
    return false;
  }
}
