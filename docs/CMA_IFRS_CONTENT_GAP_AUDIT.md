# CMA / IFRS content gap audit — 2026-12-14

## Verified repository structure (static inspection)
- CMA topics define 20 Part 1 and 15 Part 2 study-unit identifiers, 12 domains, bilingual summaries, LOS references and optional formulas. Topic records are distributed across five modules, some generated from section arrays; do not count only literal domain fields.
- CMA guides already provide bilingual scope, concepts, workflow, pitfalls and practical cases, with optional detailed lesson sections. Existing guide modules span both parts.
- IFRS index contains 43 distinct codes (19 IFRS and 24 IAS). All 43 appear as base expansion keys in ifrs-standard-study-expansions.ts. The expansion schema includes bilingual sections, references, worked calculations and journal entries. This establishes structural presence, not scientific completeness.
- Existing validators check CMA cases, mock sessions, weekly reports, IFRS guide coverage, question integrity and study expansions. No fresh runtime result is asserted here.

## Gap matrix
| Area | Existing evidence | Next verification / improvement | Priority |
| --- | --- | --- | --- |
| CMA P1 reporting | topics, guides, formulas | Map individual IMA learning outcomes; distinguish US GAAP from IFRS | P0 |
| CMA P1 planning, performance, costs | topic and guide modules | Audit worked calculations, variances and budgeting cases | P1 |
| CMA P1 controls and technology | domain and study-unit structure | Check practical controls and analytics scenarios | P1 |
| CMA P2 analysis and finance | bilingual section arrays and guides | Audit ratios, financing, valuation assumptions | P1 |
| CMA P2 decisions, risk, investment, ethics | domain and guide modules | Audit decision cases and ethical reasoning | P1 |
| IFRS/IAS | 43 index and expansion keys | Check paragraph references, dates, supersession, recognition and disclosures | P0 |
| IFRS 18/19/20 | indexed | Verify effective dates and transition against official sources | P0 |
| External library | supplied URLs only | Inventory editions, permissions, relevance and duplication | P0 blocked by access |
| Question banks | existing validators | Measure actual per-topic coverage, bilingual completeness, answer integrity | P0 |
| Learning UI | not audited in this pass | Inspect existing routes before proposing features | P2 |

## Next delivery
Produce a machine-readable per-topic audit from loaded modules, not regex counts. Preserve existing content and English answer ordering. Run existing checks, then add original learning material only for verified gaps. Review official IMA and IFRS references before claiming alignment. External book contents have not been inspected; no book-derived coverage is claimed. This audit does not change application code.
