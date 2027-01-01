import { ias19Topics } from "./ias19-topic-workbook.ts";
import { ifrs2Topics } from "./ifrs2-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
export type IasEmployeeShareCode = "IAS 19" | "IFRS 2";
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasEmployeeShareTopicWorkbooks = {"IAS 19": withCaseMetadata(ias19Topics), "IFRS 2": withCaseMetadata(ifrs2Topics)} as const;
