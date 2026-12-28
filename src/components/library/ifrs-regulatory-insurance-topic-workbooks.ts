import { ifrs14Topics } from "./ifrs14-topic-workbook.ts";
import { ifrs17Topics } from "./ifrs17-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IfrsRegulatoryInsuranceCode = "IFRS 14" | "IFRS 17";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const ifrsRegulatoryInsuranceTopicWorkbooks = {"IFRS 14": withCaseMetadata(ifrs14Topics), "IFRS 17": withCaseMetadata(ifrs17Topics)} as const;
