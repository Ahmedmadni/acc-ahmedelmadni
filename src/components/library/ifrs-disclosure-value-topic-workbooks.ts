import { ifrs12Topics } from "./ifrs12-topic-workbook.ts";
import { ifrs13Topics } from "./ifrs13-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IfrsDisclosureValueCode = "IFRS 12" | "IFRS 13";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const ifrsDisclosureValueTopicWorkbooks = {"IFRS 12": withCaseMetadata(ifrs12Topics), "IFRS 13": withCaseMetadata(ifrs13Topics)} as const;
