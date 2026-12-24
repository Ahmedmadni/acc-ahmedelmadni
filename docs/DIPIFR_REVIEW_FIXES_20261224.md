# DipIFR lab, Muse review corrections — 24 Dec 2026

Base: main `d4b2824074d41a7b2d7c1f25bbdc7dcd3d28cab3`. All 30 original mock papers remain available. No answer files changed. No ACCA exam text, PDF, names from exams, or solutions copied into this repository.

## Correction plan and implementation

- The actual original question document is shared between the examination and review. Review displays it closed at the top of each question, without an answer editor or answer navigation; all existing exhibits, rows, paragraphs and requirements remain exact.
- Enrichment is explicitly attached to affected **parts** in paper metadata: 02-Q3(b,c) foreign operation translation/net investment (Q3a is not labelled); 03-Q1 step acquisition; 04-Q1 partial disposal/loss of control, Q4(a) cash flow prep; 05-Q1 foreign subsidiary and the IFRS 7 disclosure element only in Q3(c). The verified past-paper plan identifies these historical enrichment topics. No marks excluded or changed. The catalog heading is consistently النموذج N, with topics as separate subtitles.
- Pre-mark review has a distinct state (لسه ما علّمتش نقاط), no fail badge, no numeric result in main score or exported assessment. Numeric score and 50 threshold remain the same once valid criteria are selected. Undoing all checks returns to unmarked.
- Missed points select the correct question and then focus/scroll to and visibly highlight the actual criterion; no implicit marking. IDs and saved answers unchanged.
- 07-Q1 blank label corrected to Required. Arabic-Indic SHOW ordinal prefixes in model 07 are normalized **only during rendering**, leaving numbers in original calculations and all stored answers untouched.
- Canonical displayed question links generated from declared standards: missing IAS 2 (02-Q1), IFRS 18 (03-Q1), IFRS 9/IAS 12/IAS 16 (14-Q1), IAS 36 (14-Q3), IAS 32 (24-Q1), IFRS 3 (27-Q1); 15 missing ethics references normalized to [IESBA Code](https://www.ethicsboard.org/iesba-code); extra IAS 16 (07-Q3) and IFRIC 1 (22-Q3) omitted from question-level list. Existing IFRIC-related reasoning and rubric mappings remain intact. Every question's visible link set equals its declared standards plus one glossary. Grouped missed links also stay within declared standards.
- Student answer is a native disclosure closed by default on mobile and sticky/open by default on desktop, with a bounded scrollable answer area. The navigation button opens it when requested. Study mode remains independent.

## Official ACCA index (links only)

Source: [ACCA Past exams](https://www.accaglobal.com/gb/en/student/exam-support-resources/dipifr-study-resources/past-examinations.html), actual rendered index observed on 24 Dec 2026. Six listed question launchers and six answers PDF links for D23, J24, D24, J25, D25, J26, verified from the official DOM. Their published answer grids were read for topic classification. The 24 short bilingual topic descriptions are original summaries, not exam wording; historical topics may differ from the current syllabus. Links open on ACCA, with copyright and source notice. No mirror or exam-text copying, no files hosted. The front catalog includes an explicit anchor to this section.

## Integrity and testing

Immutable JSON SHA-256 over every original question ID/title/standards, all exhibits, all requirements/marks (excluding only corrected/added metadata): `057442372e913c990ef03271cfd680f1ab5cc88697ccf149d8462604ecda15e1`. Over 120 complete solutions' SHOW, EXPLAIN, table cells, traps, marking IDs and marks, excluding link metadata: `fee82b1458697268b55647703fa18af238e1c2c66afe464ce6b96118c48197d8`. Both snapshots from base main, enforced automatically. Existing 197 mock tests remain, plus five audit tests and focused browser acceptance for the archive, scope tags, exact question content, neutral score, cross-question jump, canonical links, sticky/mobile answer, export and no horizontal overflow at 360/390/1440. Existing full and layout browser gates remain blocking. No merge, deployment, publication, or direct main push.
