import { useLayoutEffect, useMemo, useRef, useState, type ClipboardEvent } from "react";
import { Bold, Calculator, Heading2, Italic, List, ListOrdered, Redo2, Table2, Undo2 } from "lucide-react";
import { MAX_WRITING_LENGTH } from "@/lib/dipifr-mock-engine";
import { calculateSpreadsheet, evaluateCell, SHEET_COLUMNS, SHEET_ROWS } from "@/lib/dipifr-mock-spreadsheet";

const allowedTags = new Set(["p", "div", "h2", "h3", "strong", "b", "em", "i", "ul", "ol", "li", "br", "table", "tbody", "thead", "tr", "td", "th", "span"]);
const dropTags = new Set(["script", "style", "iframe", "object", "embed", "img", "svg", "math", "link", "meta", "form", "input", "textarea", "audio", "video"]);

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
}

/** Rebuild from an inert fragment. No URLs, script, styles, attributes or HTML event handlers survive. */
export function sanitizeWriting(value: string): string {
  if (typeof document === "undefined" || !value) return "";
  const template = document.createElement("template");
  template.innerHTML = value;
  function clean(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) return escapeHtml(node.textContent ?? "");
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const tag = (node as Element).localName.toLowerCase();
    if (dropTags.has(tag)) return "";
    const children = Array.from(node.childNodes, clean).join("");
    if (!allowedTags.has(tag)) return children;
    return tag === "br" ? "<br>" : `<${tag}>${children}</${tag}>`;
  }
  return Array.from(template.content.childNodes, clean).join("");
}

export function writingText(value: string): string {
  if (typeof document === "undefined") return "";
  const template = document.createElement("template");
  template.innerHTML = sanitizeWriting(value);
  const blockTags = new Set(["br", "div", "p", "h2", "h3", "li", "ul", "ol", "table", "tr", "td", "th", "thead", "tbody"]);
  function extract(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
    const children = Array.from(node.childNodes, extract).join("");
    return node.nodeType === Node.ELEMENT_NODE && blockTags.has((node as Element).localName) ? " " + children + " " : children;
  }
  return Array.from(template.content.childNodes, extract).join("").replace(/\s+/g, " ").trim();
}

export function decodeWriting(value: string): Record<string, string> {
  try {
    const decoded: unknown = JSON.parse(value);
    if (typeof decoded !== "object" || !decoded || Array.isArray(decoded)) return {};
    return Object.fromEntries(Object.entries(decoded).filter(([key, item]) =>
      /^[\w-]{1,80}$/.test(key) && typeof item === "string" && item.length <= MAX_WRITING_LENGTH
    ));
  } catch {
    return {};
  }
}

export function encodeWriting(value: Record<string, string>): string {
  const entries = Object.entries(value).filter(([, item]) => writingText(item).length > 0);
  return entries.length ? JSON.stringify(Object.fromEntries(entries)) : "";
}

type EditorProps = { value: string; onChange: (value: string) => boolean | void; label: string };

export function MockWritingEditor({ value, onChange, label }: EditorProps) {
  const editor = useRef<HTMLDivElement>(null);
  const lastValue = useRef<string | null>(null);
  const [overLimit, setOverLimit] = useState(false);
  // Do not replace the live DOM (and therefore caret/undo history) on each keystroke.
  useLayoutEffect(() => {
    if (!editor.current || lastValue.current === value) return;
    editor.current.innerHTML = sanitizeWriting(value);
    lastValue.current = value;
  }, [value]);
  function commit() {
    if (!editor.current) return;
    const next = sanitizeWriting(editor.current.innerHTML);
    if (next.length > MAX_WRITING_LENGTH || onChange(next) === false) {
      // Revert only the rejected edit, never silently truncate a stored answer.
      editor.current.innerHTML = sanitizeWriting(lastValue.current ?? value);
      setOverLimit(true);
      return;
    }
    setOverLimit(false);
    lastValue.current = next;
  }
  function command(name: string, argument?: string) {
    if (!editor.current) return;
    editor.current.focus({ preventScroll: true });
    document.execCommand(name, false, argument);
    commit();
  }
  function paste(event: ClipboardEvent<HTMLDivElement>) {
    event.preventDefault();
    command("insertText", event.clipboardData.getData("text/plain"));
  }
  const tools = [
    { label: "عنوان فرعي", Icon: Heading2, run: () => command("formatBlock", "h2") },
    { label: "نص عريض", Icon: Bold, run: () => command("bold") },
    { label: "نص مائل", Icon: Italic, run: () => command("italic") },
    { label: "قائمة نقطية", Icon: List, run: () => command("insertUnorderedList") },
    { label: "قائمة مرقمة", Icon: ListOrdered, run: () => command("insertOrderedList") },
    { label: "جدول 3 × 3", Icon: Table2, run: () => command("insertHTML", "<table><tbody><tr><th>Item</th><th>Working</th><th>Amount</th></tr><tr><td> </td><td> </td><td> </td></tr><tr><td> </td><td> </td><td> </td></tr></tbody></table><p><br></p>") },
    { label: "تراجع", Icon: Undo2, run: () => command("undo") },
    { label: "إعادة", Icon: Redo2, run: () => command("redo") },
  ];
  const words = writingText(value).split(/\s+/u).filter(Boolean).length;
  return (
    <div className="dm-editor-wrap" data-mock-writing>
      <div className="dm-editor-tools" role="group" aria-label="أدوات تحرير الإجابة">
        {tools.map(({ Icon, label, run }) => (
          <button type="button" key={label} title={label} aria-label={label} onMouseDown={(event) => event.preventDefault()} onClick={run}>
            <Icon aria-hidden="true" size={17} />
          </button>
        ))}
        <span aria-live="polite" className="dm-words">{words} كلمة</span>
      </div>
      <div ref={editor} className="dm-editor" role="textbox" aria-label={label} aria-multiline="true"
        contentEditable suppressContentEditableWarning dir="auto" spellCheck
        data-placeholder="Write your answer here… / اكتب إجابتك هنا"
        onInput={commit} onPaste={paste} onDrop={(event) => event.preventDefault()} />
      {overLimit && <p className="dm-storage-warning" role="alert">تجاوزت السعة؛ لم يُحفظ هذا التعديل. يمكنك اختصار النص والمحاولة مجددًا.</p>}
      <div className="dm-editor-foot">احفظ خطوات الحل والشرح هنا. يمكنك استخدام جدول الحسابات لإعداد الأرقام.</div>
    </div>
  );
}

export function MockSpreadsheet({ cells, onChange }: { cells: Record<string, string>; onChange: (cells: Record<string, string>) => void }) {
  const [selected, setSelected] = useState("A1");
  const [focused, setFocused] = useState<string | null>(null);
  const results = useMemo(() => calculateSpreadsheet(cells), [cells]);
  const rows = SHEET_ROWS;
  function update(ref: string, value: string) {
    const next = { ...cells };
    if (value === "") delete next[ref];
    else next[ref] = value;
    onChange(next);
  }
  function display(ref: string) {
    const result = results[ref];
    return result && result.kind !== "blank" ? String(result.value) : "";
  }
  const selectedResult = display(selected);
  return (
    <section className="dm-spreadsheet" aria-label="جدول الحسابات">
      <div className="dm-sheet-help">
        <strong>جدول الحسابات</strong>
        <span>يدعم <code dir="ltr">=SUM(A1:A5)</code> والعمليات الأربع ومراجع الخلايا.</span>
      </div>
      <div className="dm-formula-bar" dir="ltr">
        <span className="dm-formula-cell">{selected}</span><span aria-hidden="true">ƒx</span>
        <input aria-label="صيغة الخلية المختارة" value={cells[selected] ?? ""} onChange={(event) => update(selected, event.target.value)} placeholder="=SUM(A1:A5)" maxLength={240} />
        <output aria-label="نتيجة الخلية" data-mock-formula-result>{selectedResult}</output>
      </div>
      <div className="dm-sheet-scroll" dir="ltr" tabIndex={0} aria-label="خلايا جدول الحسابات؛ مرّر لاستعراض الصفوف والأعمدة">
        <table className="dm-sheet-grid">
          <thead><tr><th scope="col">#</th>{SHEET_COLUMNS.map((col) => <th key={col} scope="col">{col}</th>)}</tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row}><th scope="row">{row}</th>
                {SHEET_COLUMNS.map((col) => {
                  const ref = `${col}${row}`;
                  const result = results[ref];
                  return <td key={ref} data-selected={selected === ref || undefined} data-error={result?.kind === "error" || undefined}>
                    <input aria-label={ref} data-mock-cell={ref} maxLength={240} autoComplete="off" spellCheck={false}
                      value={focused === ref ? cells[ref] ?? "" : display(ref)}
                      onFocus={() => { setSelected(ref); setFocused(ref); }}
                      onBlur={() => setFocused(null)}
                      onChange={(event) => update(ref, event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          const next = event.currentTarget.closest("table")?.querySelector<HTMLInputElement>(`[data-mock-cell="${col}${Number(row) + 1}"]`);
                          if (next) next.focus(); else event.currentTarget.blur();
                        }
                      }} />
                  </td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="dm-hint">أدخل القيم أو الصيغ بدءًا بعلامة =. تظهر الأخطاء بدل اختلاق نتيجة.</p>
    </section>
  );
}

export function MockCalculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  function solve() {
    if (!expression.trim()) return;
    const calculation = evaluateCell({ A1: "=" + expression }, "A1");
    setResult(calculation.kind === "number" ? String(calculation.value) : "خطأ");
  }
  return <details className="dm-calculator">
    <summary><Calculator size={18} aria-hidden="true" /> الآلة الحاسبة <span>(اختيارية)</span></summary>
    <div className="dm-calculator-display" dir="ltr">
      <input aria-label="عملية الآلة الحاسبة" value={expression} onChange={(event) => {
        if (/^[\d.+*/()\- ]*$/.test(event.target.value)) setExpression(event.target.value.slice(0, 120));
      }} onKeyDown={(event) => { if (event.key === "Enter") solve(); }} placeholder="0" />
      <output aria-live="polite" data-mock-calculator-result>{result}</output>
    </div>
    <div className="dm-calculator-buttons" dir="ltr">
      {["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "(", ")", "+", "⌫", "C", "="].map((key) =>
        <button type="button" key={key} aria-label={key === "⌫" ? "حذف آخر رمز" : key === "C" ? "مسح الآلة" : key}
          onClick={() => key === "=" ? solve() : key === "C" ? (setExpression(""), setResult("")) : setExpression((old) => key === "⌫" ? old.slice(0, -1) : (old + key).slice(0, 120))}>{key}</button>
      )}
    </div>
  </details>;
}
