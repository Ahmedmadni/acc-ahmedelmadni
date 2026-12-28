import { ifrs20Topics } from "./ifrs20-topic-workbook.ts";
import { ias34Topics } from "./ias34-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IfrsRegulatoryInterimCode = "IFRS 20" | "IAS 34";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const ifrsRegulatoryInterimTopicWorkbooks = {"IFRS 20": withCaseMetadata(ifrs20Topics), "IAS 34": withCaseMetadata(ias34Topics)} as const;
