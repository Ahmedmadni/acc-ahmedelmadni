import { ias26Topics } from "./ias26-topic-workbook.ts";
import { ias29Topics } from "./ias29-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasRetirementInflationCode = "IAS 26" | "IAS 29";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasRetirementInflationTopicWorkbooks = {"IAS 26": withCaseMetadata(ias26Topics), "IAS 29": withCaseMetadata(ias29Topics)} as const;
