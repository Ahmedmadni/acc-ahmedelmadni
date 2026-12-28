import { ifrs9Topics } from "./ifrs9-topic-workbook.ts";
import { ias32Topics } from "./ias32-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";

export type IfrsFinancialCode = "IFRS 9" | "IAS 32";
/** Financial instruments use the shared interactive case renderer. A non-entry case is explicitly labelled a reconciliation/analysis, never a fictitious journal. */
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => item.journals.length ? "transaction" as const : "reconciliation" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const ifrsFinancialTopicWorkbooks = {
  "IFRS 9": withCaseMetadata(ifrs9Topics),
  "IAS 32": withCaseMetadata(ias32Topics),
} as const;
