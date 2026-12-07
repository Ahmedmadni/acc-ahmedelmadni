# ICMA 2024 Part 2 source-review queue — 7 December 2026

The original queue contained 51 outstanding layout reviews. After controlled clearance of C-033 and C-034, 41 remain after additional clearances (including C-051, C-053 and C-054). C-052 remains held despite visual review because its published explanation omits sales commission. This is a review queue, not a new source-PDF attestation or a claim that the answers are incorrect.

| Publisher domain | Pending |
|---|---:|
| A — Financial statement analysis | 7 |
| C — Business decision analysis | 18 |
| E — Capital investment decisions | 16 |
| Total | 41 |

Run the existing content audit with `--write-source-review-inventory` to produce the identifier-only `artifacts/cma-source-review/icma-review-queue.json`. The queue uses the imported PDF page reference, domain, CSO/LOS and curriculum topic, sorted by domain/page/ID. It distinguishes the imported page number from a visually verified physical or printed page. No stems, choices or keys are included. CI reconciles the queue with raw flags and prevents overlap with existing visual clearances.

Prioritize domain C (18), especially Unit 10 (15), then domain E (16). E-029 has duplicate source choices per the existing intake record; preserve them and the hold pending an explicit editorial resolution. Verify each question, options, layout and answer page against the matching original PDF before a scoring release. No new source PDF was inspected for this change. See CMA_ICMA_2024_PRIVATE_BANK_INTAKE.md for prior evidence and source restrictions.
