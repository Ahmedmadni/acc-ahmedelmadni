import { ias21Topics } from "./ias21-topic-workbook.ts";
import { ias20Topics } from "./ias20-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasCurrencyGrantCode = "IAS 21" | "IAS 20";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasCurrencyGrantTopicWorkbooks = {"IAS 21": withCaseMetadata(ias21Topics), "IAS 20": withCaseMetadata(ias20Topics)} as const;
