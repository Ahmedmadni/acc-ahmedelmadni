import * as XLSX from "xlsx";

export interface ExcelRow {
  labelAr: string;
  labelEn: string;
  value: number;
}

export function exportDeclarationExcel(opts: {
  fileName: string;
  titleAr: string;
  titleEn: string;
  notice: { ar: string; en: string };
  periodLabel: string;
  notes?: { ar: string; en: string }[];
  inputs: ExcelRow[];
  results: ExcelRow[];
}) {
  const aoa: (string | number)[][] = [];
  aoa.push([opts.titleEn]);
  aoa.push([opts.titleAr]);
  aoa.push([opts.notice.en]);
  aoa.push([opts.notice.ar]);
  for (const note of opts.notes ?? []) aoa.push([note.en], [note.ar]);
  const fullWidthRows = aoa.length;
  aoa.push(["Period / الفترة", opts.periodLabel]);
  aoa.push([]);
  aoa.push(["INPUTS / المدخلات"]);
  aoa.push(["Label (EN)", "Label (AR)", "Value"]);
  for (const r of opts.inputs) aoa.push([r.labelEn, r.labelAr, r.value]);
  aoa.push([]);
  aoa.push(["RESULTS / النتائج"]);
  aoa.push(["Label (EN)", "Label (AR)", "Value"]);
  for (const r of opts.results) aoa.push([r.labelEn, r.labelAr, r.value]);

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  // Give the bilingual title and notice their own full-width rows.
  ws["!merges"] = Array.from({ length: fullWidthRows }, (_, r) => ({ s: { r, c: 0 }, e: { r, c: 3 } }));
  ws["!cols"] = [{ wch: 32 }, { wch: 32 }, { wch: 18 }, { wch: 40 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Draft");
  XLSX.writeFile(wb, `${opts.fileName}.xlsx`);
}
