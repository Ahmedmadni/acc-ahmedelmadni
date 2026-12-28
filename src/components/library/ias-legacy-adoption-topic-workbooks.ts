import { ias1Topics } from "./ias1-topic-workbook.ts";
import { ifrs1Topics } from "./ifrs1-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasLegacyAdoptionCode = "IAS 1" | "IFRS 1";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasLegacyAdoptionTopicWorkbooks = {"IAS 1": withCaseMetadata(ias1Topics), "IFRS 1": withCaseMetadata(ifrs1Topics)} as const;
