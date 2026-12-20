export type BilingualSheetText = Readonly<{ ar: string; en: string }>;
type Bi = BilingualSheetText;
export type Ias16CalculationPart = Bi | Readonly<{ math: string }>;

export interface Ias16StudySheet {
  readonly id: string;
  readonly title: Bi;
  readonly summary: Bi;
  readonly rules: readonly { readonly title: Bi; readonly detail: Bi; readonly ref: string }[];
  readonly flow: readonly Bi[];
  readonly compare: readonly { readonly item: Bi; readonly treatment: Bi; readonly ref: string }[];
  readonly cases: readonly {
    readonly title: Bi;
    readonly prompt: Bi;
    readonly calculation: readonly Ias16CalculationPart[];
    readonly journals: readonly { readonly account: Bi; readonly debit: number; readonly credit: number }[];
    readonly ref: string;
  }[];
  readonly takeaways: readonly Bi[];
}
