export const MAX_QUESTION_IMPORT_BYTES = 10 * 1024 * 1024;
export const MAX_QUESTION_IMPORT_PAGES = 200;
export const MAX_QUESTION_IMPORT_TEXT = 120_000;
export const MAX_QUESTION_IMPORT_CELLS = 250_000;

function validateImportedText(text: string): string {
  if (text.length > MAX_QUESTION_IMPORT_TEXT) {
    throw new Error("Import exceeds the 120,000-character limit. Split the file into smaller batches.");
  }
  return text;
}

export async function readQuestionImportFile(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  if (!/\.(txt|md|csv|json|docx|xlsx|xls|pdf)$/.test(name)) {
    throw new Error("Unsupported question-bank file type.");
  }
  if (file.size === 0 || file.size > MAX_QUESTION_IMPORT_BYTES) {
    throw new Error("Choose a nonempty file no larger than 10 MB.");
  }
  if (name.endsWith(".docx")) {
    const mammoth = await import("mammoth/mammoth.browser");
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return validateImportedText(result.value);
  }
  if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
    const XLSX = await import("xlsx");
    const workbook = XLSX.read(await file.arrayBuffer(), { type: "array" });
    if (workbook.SheetNames.length > 50) throw new Error("Split the workbook into batches of at most 50 sheets.");
    const sheets: string[] = [];
    let cellBudget = MAX_QUESTION_IMPORT_CELLS;
    let length = 0;
    for (const sheetName of workbook.SheetNames) {
      const sheet = workbook.Sheets[sheetName];
      if (sheet["!ref"]) {
        const range = XLSX.utils.decode_range(sheet["!ref"]);
        const rows = range.e.r - range.s.r + 1;
        const columns = range.e.c - range.s.c + 1;
        const cells = rows * columns;
        if (!Number.isSafeInteger(cells) || rows <= 0 || columns <= 0 || cells > cellBudget) {
          throw new Error("Workbook exceeds the 250,000-cell range limit. Split the workbook or remove unused rows and columns.");
        }
        cellBudget -= cells;
      }
      const text = `Sheet: ${sheetName}\n${XLSX.utils.sheet_to_csv(sheet)}`;
      length += text.length + (sheets.length ? 2 : 0);
      if (length > MAX_QUESTION_IMPORT_TEXT) throw new Error("Import exceeds the 120,000-character limit. Split the file.");
      sheets.push(text);
    }
    return sheets.join("\n\n");
  }
  if (name.endsWith(".pdf")) {
    const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/legacy/build/pdf.worker.mjs",
      import.meta.url,
    ).toString();
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
    try {
      const pdf = await loadingTask.promise;
      if (pdf.numPages > MAX_QUESTION_IMPORT_PAGES) throw new Error("Split the PDF into batches of at most 200 pages.");
      const pages: string[] = [];
      let length = 0;
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        try {
          const content = await page.getTextContent();
          const text = content.items.map((item) => ("str" in item ? item.str : "")).join(" ");
          length += text.length + (pages.length ? 2 : 0);
          if (length > MAX_QUESTION_IMPORT_TEXT) throw new Error("Import exceeds the 120,000-character limit. Split the file.");
          pages.push(text);
        } finally {
          page.cleanup();
        }
      }
      return pages.join("\n\n");
    } finally {
      await loadingTask.destroy();
    }
  }
  return validateImportedText(await file.text());
}

export function questionFingerprint(value: string) {
  const normalized = value
    .toLowerCase()
    .replace(/[\s\W_]+/g, " ")
    .trim();
  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1)
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  return hash.toString(16).padStart(8, "0");
}
