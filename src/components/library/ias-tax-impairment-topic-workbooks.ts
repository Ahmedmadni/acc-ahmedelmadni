import { ias12Topics } from "./ias12-topic-workbook.ts";
import { ias36Topics } from "./ias36-topic-workbook.ts";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import type { IfrsGroupTopic } from "./ifrs-group-topic-workbooks";

export type IasTaxImpairmentCode = "IAS 12" | "IAS 36";

/** Shared case metadata; no journal is invented for presentation or measurement-only workings. */
function withCaseMetadata(topics: readonly IfrsTopic[]): readonly IfrsGroupTopic[] {
  return topics.map(topic => ({sheet: topic.sheet, review: {...topic.review,
    entryModes: topic.sheet.cases.map(item => !item.journals.length ? "reconciliation" as const : topic.sheet.id === "ias12-group-investments" || topic.sheet.id === "ias36-goodwill-nci" ? "adjustment" as const : "transaction" as const),
    entryUnits: topic.sheet.cases.map(() => "sar" as const),
    reports: topic.sheet.cases.map(() => null),
  }}));
}
export const iasTaxImpairmentTopicWorkbooks = {
  "IAS 12": withCaseMetadata(ias12Topics),
  "IAS 36": withCaseMetadata(ias36Topics),
} as const;
