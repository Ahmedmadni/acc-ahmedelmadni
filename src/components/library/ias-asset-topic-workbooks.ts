import { ias38Topics } from "./ias38-topic-workbook.ts";
import { ias2Topics } from "./ias2-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasAssetCode = "IAS 38" | "IAS 2";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : item.journals.some(row=>row.account.en.startsWith("Consolidation")) ? "adjustment" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasAssetTopicWorkbooks = {"IAS 38": withCaseMetadata(ias38Topics), "IAS 2": withCaseMetadata(ias2Topics)} as const;
