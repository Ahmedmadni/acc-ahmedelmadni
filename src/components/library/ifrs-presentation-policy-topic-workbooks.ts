import { ifrs18Topics } from "./ifrs18-topic-workbook.ts";
import { ias8Topics } from "./ias8-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IfrsPresentationPolicyCode = "IFRS 18" | "IAS 8";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const ifrsPresentationPolicyTopicWorkbooks = {"IFRS 18": withCaseMetadata(ifrs18Topics), "IAS 8": withCaseMetadata(ias8Topics)} as const;
