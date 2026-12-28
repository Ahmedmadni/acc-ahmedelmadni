import { ifrs7Topics } from "./ifrs7-topic-workbook.ts";
import { ias7Topics } from "./ias7-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IfrsDisclosureCashCode = "IFRS 7" | "IAS 7";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const ifrsDisclosureCashTopicWorkbooks = {"IFRS 7": withCaseMetadata(ifrs7Topics), "IAS 7": withCaseMetadata(ias7Topics)} as const;
