import { ias10Topics } from "./ias10-topic-workbook.ts";
import { ias24Topics } from "./ias24-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasEventsRelatedCode = "IAS 10" | "IAS 24";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasEventsRelatedTopicWorkbooks = {"IAS 10": withCaseMetadata(ias10Topics), "IAS 24": withCaseMetadata(ias24Topics)} as const;
