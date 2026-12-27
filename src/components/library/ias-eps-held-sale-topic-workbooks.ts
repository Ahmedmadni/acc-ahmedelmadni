import { ias33Topics } from "./ias33-topic-workbook.ts";
import { ifrs5Topics } from "./ifrs5-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasEpsHeldSaleCode = "IAS 33" | "IFRS 5";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasEpsHeldSaleTopicWorkbooks = {"IAS 33": withCaseMetadata(ias33Topics), "IFRS 5": withCaseMetadata(ifrs5Topics)} as const;
