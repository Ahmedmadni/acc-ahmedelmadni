import { ias37Topics } from "./ias37-topic-workbook.ts";
import { ias40Topics } from "./ias40-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasProvisionPropertyCode = "IAS 37" | "IAS 40";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : item.journals.some(row=>row.account.en.startsWith("Consolidation") || row.account.en.startsWith("Worksheet:")) ? "adjustment" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasProvisionPropertyTopicWorkbooks = {"IAS 37": withCaseMetadata(ias37Topics), "IAS 40": withCaseMetadata(ias40Topics)} as const;
