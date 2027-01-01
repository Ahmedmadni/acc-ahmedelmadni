import { ias28Topics } from "./ias28-topic-workbook.ts";
import { ifrs11Topics } from "./ifrs11-topic-workbook.ts";
import { ias27Topics } from "./ias27-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasInvestmentCode = "IAS 28" | "IFRS 11" | "IAS 27";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : item.journals.some(row=>row.account.en.startsWith("Consolidation") || row.account.en.startsWith("Group worksheet")) ? "adjustment" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasInvestmentTopicWorkbooks = {"IAS 28": withCaseMetadata(ias28Topics), "IFRS 11": withCaseMetadata(ifrs11Topics), "IAS 27": withCaseMetadata(ias27Topics)} as const;
