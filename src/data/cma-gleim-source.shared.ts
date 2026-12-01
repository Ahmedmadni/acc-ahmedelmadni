export interface GleimSourceRecord {
  unit: number;
  section: number;
  number: number;
  page: number;
  topicId: string;
  stem: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
  answerStatus: string;
  sourceTextStatus?: "reconstructed" | "table-reflowed";
  /** Optional reviewed Arabic translation. Used only when all three are present and complete. */
  stemAr?: string;
  choicesAr?: string[];
  explanationAr?: string;
}

/** True only for a complete Arabic translation: stem, explanation and one Arabic choice per English choice. */
export function hasCompleteArabic(item: Pick<GleimSourceRecord, "choices" | "stemAr" | "choicesAr" | "explanationAr">): boolean {
  return (
    typeof item.stemAr === "string" && item.stemAr.trim() !== "" &&
    typeof item.explanationAr === "string" && item.explanationAr.trim() !== "" &&
    Array.isArray(item.choicesAr) && item.choicesAr.length === item.choices.length &&
    item.choicesAr.every((c) => typeof c === "string" && c.trim() !== "")
  );
}

/** JSON imports widen literal strings. Validate the source-status boundary before mapping. */
export type GleimRawRecord = Omit<GleimSourceRecord,"sourceTextStatus"> & {sourceTextStatus?:string};
export function assertGleimSourceRecords(records:readonly GleimRawRecord[]):asserts records is readonly GleimSourceRecord[]{
  for(const record of records){
    if(record.sourceTextStatus!==undefined&&record.sourceTextStatus!=="reconstructed"&&record.sourceTextStatus!=="table-reflowed"){
      throw Error("Unknown Gleim source text status: "+record.unit+"."+record.section+"."+record.number);
    }
  }
}
