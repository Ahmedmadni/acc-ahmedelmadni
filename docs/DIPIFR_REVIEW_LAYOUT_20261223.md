# DipIFR — readable model-answer review

Separate review-only improvement on current main. No question, solution data, calculation, mark value, criterion ID, scoring engine, attempt storage, exam timer or reveal gate changed. The approved environment remains the same while writing an exam; all papers use the same review component once the learner explicitly reveals the solutions.

## Reading order (mobile first)

- Score, question selector, compact language and reading-mode controls. The potentially long missed-standard audit is now a collapsed, clearly labelled summary; expand at any time. Question score and per-part score are visible without searching for the bottom of the review.
- The original English requirement precedes each answer. Direct question-part and phase controls jump and focus on the exact section, including the student answer and marking grid.
- Model answer is the first reading column: **SHOW → worked tables → EXPLAIN**. Existing bilingual step strings and table cells are rendered exactly as stored. Original numbering is retained; unnumbered steps receive a visual number. Mobile stacks the answer and the submitted student's work without horizontal page scrolling. Desktop comparison keeps two columns, with the model answer wider; "الحل فقط" offers an optional full-width study view. Returning to comparison restores the same submitted student work.
- Default Arabic. Choose Arabic + English to see aligned translations, or English alone to study exam phrasing. The same control applies to SHOW, EXPLAIN, table headings/cells, exam traps and criteria; no solution content or numeric value is recomputed. Table scroll stays within focusable accessible regions, numeric cells and contiguous arithmetic expressions in Arabic text use isolated left-to-right formatting, and important total rows have visual emphasis without changing the string. Desktop and mobile use the existing ivory/gold/ink and subdued green identity.
- Marking grid is immediately after the answer/optional comparison with part progress, a clear selected state and exact existing point IDs. The existing review reporting/50-mark threshold, learner answer export/print and retry confirmation remain unchanged. No marks are auto-awarded. No links are underlined, and visible keyboard focus is retained.

## Verification

The dedicated browser workflow reads the source answer data and checks the actual DOM for exact Arabic/English lines, numeric table cells, criterion IDs and marks. Two deliberately different Q1 tables (paper 01 two-column statement and paper 14 ten-column equity statement), multi-part Q2, all three language choices, jump/focus, comparison/full-width study, local scroll, saved marks, explicit solution reveal and page overflow at 360 / 390 / 1440px. Existing full mock-browser acceptance and accounting content/build checks remain intact; the renderer works on the available and future papers without paper-specific UI rules. No production deployment or merge by Dot.
