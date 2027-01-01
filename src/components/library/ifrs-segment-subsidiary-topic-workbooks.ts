import { ifrs8Topics } from "./ifrs8-topic-workbook.ts";
import { ifrs19Topics } from "./ifrs19-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IfrsSegmentSubsidiaryCode = "IFRS 8" | "IFRS 19";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const ifrsSegmentSubsidiaryTopicWorkbooks = {"IFRS 8": withCaseMetadata(ifrs8Topics), "IFRS 19": withCaseMetadata(ifrs19Topics)} as const;
