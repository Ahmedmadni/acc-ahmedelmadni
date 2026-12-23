# DipIFR mock examination programme — implementation and quality gates

**Scope:** independent practice inside the accounting library, professional certifications → DipIFR. Batch 01 established the reusable examination environment. Batch 02–05 adds four complete original papers in the same environment after Ahmed approved it; papers 06–15 remain pending. Muse reviews as a learner and manager; no merge or deployment by the implementer. No CMA curriculum/article changes. No private course files or copied ACCA questions, answers or examiner text.

## Exam specification and sources

Aligned to the December 2026/June 2027 examination session, verified 22 December 2026:

- [ACCA syllabus and study guide](https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf), particularly exam approach and detailed learning outcomes.
- [ACCA examinable documents](https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_examinable_docs.pdf).
- [ACCA IFRS 18 guidance for DipIFR](https://www.accaglobal.com/middle-east/en/student/exam-support-resources/dipifr-study-resources/technical-articles/ifrs-18.html): IFRS 18 included; management-defined performance measures (MPMs) excluded.
- [ACCA qualification course details](https://www.accaglobal.com/an/en/qualifications/glance/dipifr/course-details.html).

Original simulations use four required questions worth 25 marks each (100 total), 195 minutes, and 50/100 as an indicative pass threshold. Suggested time: 45 minutes per question (180 minutes), leaving 15 minutes for reading/planning/review. Time is not locked per question. This is independent preparation, not an official ACCA paper, prediction or mark awarded by ACCA. Difficulty is calibrated against question roles, workload, calculation depth and rubric; equal empirical difficulty across actual sessions requires learner/independent examiner feedback and cannot be guaranteed from construction alone.

## Reusable model contract

- Stable IDs for paper, question, part and individual mark point; version changes never silently reinterpret previously saved attempts.
- Bilingual interface titles; exam requirements and exhibit facts written in original English. Marking and worked solutions separate from the exam data and loaded only after submission within the app (including timed expiry). The static public repository is not a secure examination service; there is no claim of protecting solutions from source-code/devtool inspection. No solution rendered, prefetched or exposed in ordinary learner workflow before submission.
- Papers 01–05 are playable in this draft; cards 06–15 are clearly labelled in preparation. A later paper must have four independent questions, 25 marks each, unique IDs, a complete marking grid scored against each part, independently recomputed numbers, and verified lesson links before becoming available.
- Local attempt stores writings, notes, grid inputs/formulas, flags, active selection, deadline and submission status. No cloud writes or exam-text uploads. Submission freezes answers; self-marking is distinct and not an official result. Practice/single-question modes do not misrepresent scores as a complete 100-mark mock.
- Searchable navigation must not reveal answers. No copying from past exams, including by renaming entities or replacing amounts.

## Calibration from Muse’s six-session topic-map review (December 2023–June 2026)

This is an independently described pattern, not copied past-paper content. Apply it to new original scenarios and use the official current-session guide for scope:

- Q1: one 25-mark consolidated statement or extract requirement, four or five exhibits, high calculation load and limited narrative. The post-submission rubric may split workings internally, but the exam paper does not reveal those mark allocations as separate requirements.
- Q2: two technical issues totaling approximately 20–21 marks plus a 4–5 mark professional/ethical scenario; a mixture of calculations and applied explanation.
- Q3: a deeper single-standard or advisory case, higher narrative/application demand, with working calculations that fit the scenario.
- Q4: three independent advisory issues, typically 7–11 marks each. Other scenario subdivisions usually carry 4–13 marks; keep the question total at 25.

For papers 02–15 use this structure and record topic/adjustment/requirement/mark/time diversity in the authoring matrix. Do not reproduce an historical combination of facts or questions, even with changed names or figures. Review workload against a 45-minute-per-question target; empirical difficulty remains a learner-review gate.

## Content batches

1. **01**: group CSOFP (control, NCI, fair-value depreciation, inventory profit elimination and goodwill impairment); IFRS 15/IAS 37 and five-mark ethics; IFRS 16 lessee; IAS 12/IFRS 5/IAS 10 advisory queries.
2. **02–05**, only after review: rotate group statements or permitted extracts and permitted intra-group/FV/associate issues; mix revenue, PPE/borrowing costs, impairment, financial instruments, employee benefits, foreign exchange, disclosures and ethics. No repeated set of adjustment steps or cloned factual structures.
3. **06–10**, only after review: extend to other examinable standards and question formats, including IFRS 18 statement presentation (not MPMs), financial instruments, associates/joint arrangements and specialist topics within the guide's depth.
4. **11–15**, only after review: mixed unfamiliar cases, balanced cross-topic coverage including gaps identified in prior batches, distinct consolidation scenarios, independent checks and calibrated timing.

Maintain an internal authoring matrix for standard, subtopic, question role, computation/narrative mix, mark allocation, ethics coverage and originality before each batch. An untouched paper slot is never treated as completed.

## Acceptance for every paper

- Read stems independently of the key; reconstruct totals, journals, cash flows, recognition and measurement. Q1 SFP assets = equity + liabilities, P&L profit = parent and NCI allocations; all workings reconcile to answer, dates/time proportions/rates/taxes stated. Mark points within each part sum to its requirement; each question 25, full paper 100. No unintended solution clues between parts, arbitrary assumptions, or unsupported paragraph references.
- Model answer Arabic-first with matching English, numbered SHOW calculations, concise EXPLAIN rule/why/application/conclusion, exam traps and related standards/terminology index. No invented official marking or score; self-checkable original rubric with individually observable mark points.
- Desktop 900px+ split reading and composing panes; mobiles 360/390px have question/answer/calculations/notes navigation with RTL UI, LTR English/math, no horizontal page overflow, visible focus and no underlines. Only deliberate start/submit (with confirmation) or deadline expiry alters attempt state. Clear warning before retry; no hidden saved progress loss.
- Real browser tests: list of fifteen cards and ten unavailable; all three modes; visible 195-minute countdown and time warning; reload/resume and auto-submit on real persisted deadline reconciliation; question/part navigation, flags, rich writing and undo/redo, calculations with SUM/ranges/precedence/error cases, calculator, notes, export/print, local store isolation, hidden solutions until submitted, read-only submitted answers, self-marking and retry. Test keyboard and AR/EN layouts on 360/390px and desktop; isolate network and use synthetic responses.
- Run the repository's financial/content, language, browser, production build/transfer gates and dedicated paper/engine/UI regression; do not weaken existing checks. Report exact PR head and all checks, preview screenshots/test steps, all balance and mark verification, and explicit limitations. Publish only after Muse's decision and separate deployment confirmation.

## Handoff

Current draft batch: papers 02–05, no redesign of approved workspace. Papers 06–10 only after Muse reviews this draft; papers 11–15 after subsequent review. No automatic merge or deployment.


### Batch 02–05 authoring matrix

| Paper | Q1 (25) | Q2 (20 technical + 5 ethics) | Q3 (25) | Q4 (25) |
|---|---|---|---|---|
| 02 | Consolidated P&L: mid-year acquisition, FV depreciation, intragroup inventory and PPE transfer, equity-method associate | IFRS 2 equity/cash-settled; IAS 38 R&D; ethics | IAS 21 transactions, operations and translation | IFRS 8, IFRS 13, IAS 40 |
| 03 | Consolidated SFP: step acquisition, contingent consideration, deferred tax, NCI at FV | IAS 19 defined benefit; IFRS 15 returns/financing; ethics | IAS 37 provisions and contingencies | IFRS 11, IAS 33, IFRS 18 |
| 04 | Consolidated P&L: loss of control, goodwill impairment, intragroup adjustments | IFRS 9 classification/ECL; IAS 16 revaluation; ethics | IAS 12 deferred tax and loss recognition | IAS 7 (including IFRS 18 consequential requirements), IAS 24, IAS 20 |
| 05 | Consolidated SFP: foreign subsidiary, translation, FV adjustments, intragroup loan | IFRS 16 sale and leaseback; IAS 23; ethics | IAS 32/IFRS 9 compound instrument and cash-flow hedge | IAS 36, IAS 38, IAS 41 |

All scenarios, exhibits, answers and marking points are independently authored. A genuine timed learner review remains necessary to establish difficulty empirically. IFRS 18 is included; MPMs are not examined. 
