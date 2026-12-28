import { ias41Topics } from "./ias41-topic-workbook.ts";
import { ifrs6Topics } from "./ifrs6-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasAgriExplorationCode = "IAS 41" | "IFRS 6";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasAgriExplorationTopicWorkbooks = {"IAS 41": withCaseMetadata(ias41Topics), "IFRS 6": withCaseMetadata(ifrs6Topics)} as const;
