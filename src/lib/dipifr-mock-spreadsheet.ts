/**
 * Small, bounded spreadsheet for a locally saved exam answer.
 * Formula grammar: numbers, A1:L40 references, + - * /, unary signs,
 * parentheses, SUM with comma-separated expressions or rectangular ranges.
 * No eval, executable expressions, network functions or external workbooks.
 */
export const SHEET_COLUMNS = Array.from("ABCDEFGHIJKL");
export const SHEET_ROWS = Array.from({ length: 40 }, (_, i) => i + 1);
export const MAX_FORMULA_LENGTH = 256;
export type CellError = "#REF!" | "#VALUE!" | "#DIV/0!" | "#CYCLE!" | "#ERROR!" | "#NUM!";
export type CellResult =
  | { kind: "number"; value: number }
  | { kind: "text"; value: string }
  | { kind: "blank"; value: "" }
  | { kind: "error"; value: CellError };
export type SpreadsheetCells = Readonly<Record<string, string>>;
type FormulaValue = number | string;
type Token =
  | { kind: "number"; value: number }
  | { kind: "word"; value: string }
  | { kind: "+" | "-" | "*" | "/" | "(" | ")" | ":" | "," | "end" };

class FormulaError extends Error {
  readonly code: CellError;
  constructor(code: CellError) {
    super(code);
    this.code = code;
  }
}
function fail(code: CellError): never {
  throw new FormulaError(code);
}
function finite(value: number): number {
  if (!Number.isFinite(value)) fail("#NUM!");
  return Object.is(value, -0) ? 0 : value;
}
function numeric(value: FormulaValue): number {
  if (typeof value !== "number") fail("#VALUE!");
  return value;
}

export function validCellReference(reference: string): boolean {
  return /^[A-L](?:[1-9]|[1-3][0-9]|40)$/.test(reference);
}
function normalizeReference(ref: string): string {
  const canonical = ref.toUpperCase();
  if (!validCellReference(canonical)) fail("#REF!");
  return canonical;
}
function normalizeDigits(value: string): string {
  return value
    .replace(/[٠-٩۰-۹]/g, (char) => {
      const code = char.charCodeAt(0);
      return String(code >= 0x6f0 ? code - 0x6f0 : code - 0x660);
    })
    .replace(/٫/g, ".");
}
function readNumber(raw: string): number | undefined {
  const canonical = normalizeDigits(raw.trim());
  if (/^[+-]?(?:(?:\d+|\d{1,3}(?:[,٬]\d{3})+)(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?$/.test(canonical)) {
    return finite(Number(canonical.replace(/[,٬]/g, "")));
  }
  return undefined;
}

function tokens(source: string): Token[] {
  if (source.length > MAX_FORMULA_LENGTH) fail("#ERROR!");
  const input = normalizeDigits(source);
  const result: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const char = input[i];
    if (/\s/.test(char)) {
      i++;
      continue;
    }
    if ("+-*/():,".includes(char)) {
      result.push({
        kind: char as "+" | "-" | "*" | "/" | "(" | ")" | ":" | ",",
      });
      i++;
      continue;
    }
    const suffix = input.slice(i);
    const number = /^(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?/.exec(suffix);
    if (number) {
      result.push({ kind: "number", value: finite(Number(number[0])) });
      i += number[0].length;
      continue;
    }
    const word = /^[A-Za-z][A-Za-z0-9]*/.exec(suffix);
    if (word) {
      result.push({ kind: "word", value: word[0].toUpperCase() });
      i += word[0].length;
      continue;
    }
    fail("#ERROR!");
  }
  result.push({ kind: "end" });
  return result;
}

class Parser {
  private cursor = 0;
  private depth = 0;
  private readonly input: Token[];
  private readonly getCell: (ref: string) => CellResult;
  constructor(input: Token[], getCell: (ref: string) => CellResult) {
    this.input = input;
    this.getCell = getCell;
  }
  private peek(offset = 0): Token {
    return this.input[this.cursor + offset] ?? { kind: "end" };
  }
  private advance(): Token {
    const token = this.peek();
    this.cursor++;
    return token;
  }
  private match(kind: Token["kind"]): boolean {
    if (this.peek().kind !== kind) return false;
    this.cursor++;
    return true;
  }
  private expect(kind: Token["kind"]): Token {
    if (this.peek().kind !== kind) fail("#ERROR!");
    return this.advance();
  }
  private enter<T>(work: () => T): T {
    this.depth++;
    if (this.depth > 64) fail("#ERROR!");
    try {
      return work();
    } finally {
      this.depth--;
    }
  }
  private fromCell(cell: CellResult): FormulaValue {
    if (cell.kind === "error") fail(cell.value);
    return cell.kind === "blank" ? 0 : cell.value;
  }
  private range(first: string, last: string): number {
    const a = normalizeReference(first),
      b = normalizeReference(last);
    const left = Math.min(a.charCodeAt(0), b.charCodeAt(0));
    const right = Math.max(a.charCodeAt(0), b.charCodeAt(0));
    const top = Math.min(Number(a.slice(1)), Number(b.slice(1)));
    const bottom = Math.max(Number(a.slice(1)), Number(b.slice(1)));
    let sum = 0;
    for (let row = top; row <= bottom; row++) {
      for (let col = left; col <= right; col++) {
        const cell = this.getCell(String.fromCharCode(col) + row);
        if (cell.kind === "error") fail(cell.value);
        if (cell.kind === "number") sum = finite(sum + cell.value);
      }
    }
    return sum;
  }
  private sum(): number {
    this.expect("(");
    if (this.match(")")) return 0;
    let result = 0;
    for (;;) {
      const first = this.peek(),
        second = this.peek(1),
        last = this.peek(2);
      if (first.kind === "word" && second.kind === ":" && last.kind === "word") {
        this.advance();
        this.advance();
        this.advance();
        result = finite(result + this.range(first.value, last.value));
      } else {
        const value = this.expression();
        if (typeof value === "number") result = finite(result + value);
      }
      if (!this.match(",")) break;
    }
    this.expect(")");
    return result;
  }
  private primary(): FormulaValue {
    const token = this.advance();
    if (token.kind === "number") return token.value;
    if (token.kind === "(") {
      const value = this.enter(() => this.expression());
      this.expect(")");
      return value;
    }
    if (token.kind === "word") {
      if (token.value === "SUM" && this.peek().kind === "(") return this.enter(() => this.sum());
      if (!/^[A-Z]+\d+$/.test(token.value)) fail("#ERROR!");
      return this.fromCell(this.getCell(normalizeReference(token.value)));
    }
    return fail("#ERROR!");
  }
  private unary(): FormulaValue {
    if (this.match("+")) return numeric(this.enter(() => this.unary()));
    if (this.match("-")) return finite(-numeric(this.enter(() => this.unary())));
    return this.primary();
  }
  private product(): FormulaValue {
    let result = this.unary();
    for (;;) {
      if (this.match("*")) result = finite(numeric(result) * numeric(this.unary()));
      else if (this.match("/")) {
        const divisor = numeric(this.unary());
        if (divisor === 0) fail("#DIV/0!");
        result = finite(numeric(result) / divisor);
      } else return result;
    }
  }
  private expression(): FormulaValue {
    let result = this.product();
    for (;;) {
      if (this.match("+")) result = finite(numeric(result) + numeric(this.product()));
      else if (this.match("-")) result = finite(numeric(result) - numeric(this.product()));
      else return result;
    }
  }
  parse(): FormulaValue {
    const result = this.expression();
    this.expect("end");
    return result;
  }
}

function createEvaluator(cells: SpreadsheetCells): (ref: string) => CellResult {
  const memo = new Map<string, CellResult>();
  const active = new Set<string>();
  const error = (value: CellError): CellResult => ({ kind: "error", value });
  function evaluate(ref: string): CellResult {
    if (typeof ref !== "string") return error("#REF!");
    const canonical = ref.toUpperCase();
    if (!validCellReference(canonical)) return error("#REF!");
    const cached = memo.get(canonical);
    if (cached) return cached;
    if (active.has(canonical)) return error("#CYCLE!");
    // A chain cannot be longer than the bounded worksheet. Additional cap
    // avoids stack overflows from maliciously nested dependencies.
    if (active.size >= 128) return error("#ERROR!");
    active.add(canonical);
    let result: CellResult;
    try {
      const raw = Object.hasOwn(cells, canonical) ? cells[canonical] : "";
      if (typeof raw !== "string" || raw.length > MAX_FORMULA_LENGTH) fail("#VALUE!");
      if (!raw.trim()) result = { kind: "blank", value: "" };
      else if (raw.trimStart().startsWith("=")) {
        const formula = raw.trimStart().slice(1);
        const value = new Parser(tokens(formula), evaluate).parse();
        result = typeof value === "number" ? { kind: "number", value } : { kind: "text", value };
      } else if (raw.startsWith("'")) {
        result = { kind: "text", value: raw.slice(1) };
      } else {
        const number = readNumber(raw);
        result =
          number === undefined ? { kind: "text", value: raw } : { kind: "number", value: number };
      }
    } catch (cause) {
      result = error(cause instanceof FormulaError ? cause.code : "#ERROR!");
    } finally {
      active.delete(canonical);
    }
    memo.set(canonical, result);
    return result;
  }
  return evaluate;
}

/** Evaluate without mutating raw cells. Each call sees the current cell inputs. */
export function evaluateCell(cells: SpreadsheetCells, ref: string): CellResult {
  return createEvaluator(cells)(ref);
}
export function calculateSpreadsheet(cells: SpreadsheetCells): Record<string, CellResult> {
  const evaluate = createEvaluator(cells);
  return Object.fromEntries(
    SHEET_ROWS.flatMap((row) =>
      SHEET_COLUMNS.map((col) => {
        const ref = col + row;
        return [ref, evaluate(ref)];
      }),
    ),
  );
}
