# Homepage

- [ ] Audit and tighten homepage spacing and section proportions while preserving content; verify desktop/tablet/mobile and bilingual layouts.
- [x] Compact digital service details into an accessible accordion; verified Arabic/English, keyboard controls, preselected service links and desktop/tablet/mobile layouts.
- [x] Add individual website, mobile application and e-commerce detail sections with bilingual scope and existing service-request links.
- [x] Remove pricing and pending-price notices from the three digital services at the owner's request; retain details and service-request links.

- [x] Expand “What I Offer” with bilingual website, mobile app, and e-commerce services; verified details, preselected request links, and desktop/tablet/mobile presentation.
- [x] Add bilingual accounting + vibe-coding expertise section; verified Arabic/English, service link, reduced motion and desktop/tablet/mobile presentation.

# CMA release readiness — 26 November 2026

**Current baseline:** 20/20 Part 1 study units initially reviewed; 2,067/2,443 complete Arabic educational drafts (84.6%), 376 English-first records awaiting source resolution. The latter count is not the total scoring-hold count: some translated records are also held. Generate the current machine-readable inventory with `node scripts/check-cma-content.mjs --source-review-queue`. The 3,771-record repository bank is not a count of licensed or independently certified public questions.

### Completed on main

- [x] Preserve English-first study, optional Arabic, original keys, translation provenance and source-review exclusions (#445–449).
- [x] Expand bilingual glossary to 72 terms across 12 domains (#450).
- [x] Clarify six teaching examples and independently recompute 23 example results in content validation (#451).
- [x] Conservative rendering of explicit Arabic numeric tables and left-to-right calculations (#452–453).
- [x] Notebook lifecycle saving, page-targeted edits, PDF font/image readiness and responsive split layout (#454, #456).
- [x] Indexed topic lookup, unique exam attempts, track-specific scores and protection of built-in records (#457–458).

### Remaining acceptance gates

- [x] #459 merged after successful Accounting content and build validation (run 45803452416); neutral provisional lesson feedback and explicit inferred-key hold in Volume 2.
- [x] Verify Lovable project synchronization: on 26 November 2026 the project was ready and its latest commit matched main (`31c9731c67f530332c98363fbb12e8c9562f6116`).
- [ ] Verify actual published deployment corresponds to accepted main commit. A public retrieval of https://ahmedelmadni.com/library/cma on 26 November 2026 (crawl labeled today) showed 1,054 built-in Arabic source questions versus 2,067 in the repository. This is a visible content mismatch, not proof of the exact deployed commit; caching remains possible. Project synchronization alone does not certify deployment. No additional publish was triggered while source-publication rights remain unverified.
- [ ] Run real-browser checks at phone (360px), tablet (768/900/1024px), desktop (1440px) widths, Arabic/English and portrait/landscape: lesson selection, tables, formulas, notebook dock, exam navigation and focus mode.
- [ ] Verify notebook touch/stylus, page changes, backgrounding/reload, backup restore and PDF output with Arabic text, images, ink and journal tables. Confirm failed exports do not silently omit content.
- [ ] Measure loading and interaction performance using browser traces; record device/browser and actual timings rather than claiming a speed gain from code changes alone.
- [ ] Obtain authorized original source pages and verify publication/translation rights. Resolve each source hold individually with documented evidence; until then preserve keys, review warnings and scoring exclusions. No visual certification claimed.
- [ ] Prepare final handover with accepted commit, passing CI, outstanding source/rights and device gates. Keep the fallback task restricted to actionable work; avoid repetitive no-change modifications.

Historical wave entries below remain as an audit trail; their interim counts and next-step notes are not the current plan.

# CMA Arabic translation

- [x] Import the two supplied IMA 2020 sample PDFs, exclude duplicate MCQs, and add essay cases with source answers.
- [x] Verify source-answer integrity, duplicate exclusion, and display in the CMA library and exam tool.

- [x] Unit 1 initial localization review completed: 202/217 complete Arabic drafts, 15 held pending source resolution.
- [ ] Validate saved translations and verify library and exam-training display.
- [x] Unit 14 Wave 16: 160/175 complete repository-contained Arabic educational drafts (91.4%). The original English and answer keys remain unchanged.
- [x] Unit 14 reviewer ledger: 25 review-only questions documented with bilingual reasons and original PDF pages (15 English-first, 10 translated drafts still unscored).
- [ ] Original 2025 Part 1 Volume 2 source-page audit: resolve 15 English-first and 10 translated review-only holds; the available Library PDF is a 2019 Part 2 book and cannot certify them.
- [ ] Verify corrected source layouts, independent accounting calculations, Arabic terminology, and mobile/tablet exam & study presentation before lifting each scoring gate.

- [x] Unit 15 Wave 1 (24 Nov 2026): 14 complete Arabic educational drafts in §1 (14/264 overall), with original source fingerprints, answer positions, ordered numeric tokens and CI coverage enforced.
- [x] Unit 15 Wave 2 (24 Nov 2026): completed §1 16/16 and §2 12/39; total **28/264 (10.6%)** complete Arabic educational drafts. Added exact-source and six independent arithmetic regression fixtures.
- [x] Unit 15 Wave 3 (24 Nov 2026): added §2 Q13–24/Q26–28 (15 Arabic drafts), total **43/264 (16.3%)**; §1 16/16 and §2 27/39. Discovered and quarantined §2 Q25 (PDF total variance) and Q32 (interleaved source columns) from scored practice pending source-page comparison.
- [x] Unit 15 Wave 4 (24 Nov 2026): added 10 complete Arabic §2 Q29–31/Q33–39 questions, with independent budget calculations; current total **53/264 (20.1%)**, §1 16/16 and §2 37/39. Q25/Q32 remain English-first and unscored.
- [x] Unit 15 Wave 5 (24 Nov 2026): translated 13 direct-material price, quantity and responsibility questions from §3 with original source fingerprints, four-choice ordering and independent ChemKing/$135 calculations; total **66/264 (25.0%)**, §3 13/46.
- [x] Unit 15 Wave 6 (24 Nov 2026): added 13 Arabic §3 materials price and usage questions (Q10–11, Q14–15, Q18–26), original source and answer pins, nine independent material-variance computations. Unit 15 now **79/264 (29.9%)**, §3 **26/46**.
- [x] Unit 15 Wave 7 (24 Nov 2026): added 16 Arabic §3 questions (Q27–31/Q33–36/Q40–46) with independent variances/normal-loss tests; total **95/264 (36.0%)**, §3 **42/46**. Quarantined §3 Q32/Q37/Q38/Q39 from scored practice due variance-classification discrepancy and imported PDF tables.
- [x] Unit 15 Wave 8 (24 Nov 2026): added 19 full Arabic direct labor §4 drafts with immutable source checks and independent rate/efficiency math; total **114/264 (43.2%)**, §4 **19/35**. Quarantined §4 Q1/Q2/Q9/Q10/Q12/Q19/Q24/Q32 from grading due tabular extraction or questionable source algebra.
- [x] Unit 15 Wave 9 (24 Nov 2026): translated the final eight source-safe §4 direct-labor questions (27/35 in §4), plus five first §5 Mix & Yield educational drafts (5/12); total **127/264 (48.1%)**. Added source review holds for §5 Q2/Q3/Q5/Q6/Q7's corrupted publisher-table extraction; total 19 Unit 15 held from graded tests.
- [x] Unit 15 Wave 10 (24 Nov 2026): 12 Arabic drafts, §5 Q8/Q9 and §6 Q1–10. Reconciled the imported Tamsin tables and independent accounting arithmetic, without claiming a visual PDF audit. Total **139/264 (52.7%)**, §5 **7/12**, §6 **10/67**. All 19 source review holds unchanged.
- [x] Unit 15 Wave 11 (24 Nov 2026): translated §6 Q11–24 (14 educational drafts); reconciled Nanjones/Franklin overhead calculations and preserved original keys and ordered numerical tokens. Total **153/264 (58.0%)**, §6 **24/67**. All 19 existing source holds remain unchanged.
- [x] Unit 15 Wave 12 (24 Nov 2026): translated §6 Q25–27, Q29–38 (13 educational drafts); validated Patie and other overhead calculations. Q28 held from grading: fixed volume variance cannot determine actual hours. Total **166/264 (62.9%)**, §6 **37/67**, 20 source holds.
- [x] Unit 15 Wave 13 (24 Nov 2026): translated §6 Q39–52/Q54 (15 educational drafts), independent overhead rate, spending and capacity computations. Q53 held from grading for split/interleaved source table. Total **181/264 (68.6%)**, §6 **52/67**, 21 source holds.
- [x] Unit 15 Wave 14 (24 Nov 2026): translated §6 Q55–57/Q59–60/Q62–67 (11 educational drafts). Completed all currently reviewable §6 questions: 63/67. Q58/Q61 held for ambiguous investigation criteria and flexible-versus-actual cost classification. Total **192/264 (72.7%)**, 23 source holds.
- [x] Unit 15 Wave 15 (24 Nov 2026): 10 educational drafts (§7 Q14–18 and §8 Q1/Q3–5/Q12). Total **202/264 (76.5%)**, §7 **5/18**, §8 **5/31**. Added 13 explicit layout holds; full inventory is 44 (36 explicit, 8 existing source-status holds previously not counted in the wave summaries). Original source and earlier drafts unchanged.
- [x] Unit 15 Wave 16 (24 Nov 2026): reviewed all 18 remaining records, translated 15 (§8 Q13–22/Q24–25/Q27–29). Total **217/264 (82.2%)**, §8 **20/31**. Held Q26/Q31 for revenue-versus-contribution-margin ambiguity and Q30 for corrupt table. All 264 reviewed; 47 held, zero unreviewed.
- [x] Unit 15 reviewer ledger (24 Nov 2026): all 47 source holds now have bilingual explanations, original page numbers and gate types (39 explicit, 8 automatic). Study library and ExamPrep share the ledger; regression tests verify exact alignment with scoring exclusions.
- [ ] Visually audit the 47 held records using the authorized 2025 source PDF and resolve source/rights issues before any scoring release. See `docs/CMA_UNIT15_ARABIC_WAVE16_2026-11-24.md` and the full source-page inventory therein.
- [x] Unit 16 Wave 1: 20 educational Arabic drafts (§1 Q1–3/Q5–18/Q20–22), Q4/Q19 held for broken option and inferred key.
- [x] Unit 16 Wave 2: 12 further drafts (§1 Q23–34); integrated the two waves on the latest main, preserving the Unit 15 source-review ledger. **32/166 (19.3%)**, §1 **32/53**, 2 held, 132 unreviewed.
- [x] Unit 16 Wave 3: 17 additional drafts (§1 Q35–41/Q43–45/Q47–53); completed all currently reviewable §1 records. **49/166 (29.5%)**, §1 **49/53**. Q42 held for ambiguous behavioral rationale and Q46 for damaged solution table; four total holds, 113 unreviewed.
- [x] Unit 16 Wave 4: 11 educational drafts (§2 Q1–9/Q11–12); all 12 records reviewed. **60/166 (36.1%)**, §2 **11/12**. Q10 held for split monetary values and a missing solution column; five total holds, 101 unreviewed.
- [x] Unit 16 Wave 5: 12 educational drafts (§3 Q1–8/Q12–15). **72/166 (43.4%)**, §3 **12/55**. Q9/Q10/Q11 held for missing ROI assumptions and profit-center versus investment-center accountability; eight total holds, 86 unreviewed.
- [x] Unit 16 Wave 6: 13 educational drafts (§3 Q16–25/Q27–29). **85/166 (51.2%)**, §3 **25/55**. Q26 held for unspecified funding/asset-base assumption; Q30 for truncated table header. Ten total holds, 71 unreviewed.
- [x] Unit 16 Wave 7: 12 educational drafts (§3 Q31–42). **97/166 (58.4%)**, §3 **37/55**. Q43 held for unsupported corporate ROI assumption; eleven total holds, 58 unreviewed.
- [x] Unit 16 Wave 8: 11 educational drafts (§3 Q44–52/Q54–55). **108/166 (65.1%)**, §3 **48/55**; all 55 investment-center records reviewed. Q53 held for unsupported inflation/ROI assumptions; twelve total holds, 46 unreviewed.
- [x] Unit 16 Wave 9: 11 educational drafts (§4 Q1–8/Q10–12). **119/166 (71.7%)**, §4 **11/12**; all 12 balanced scorecard records reviewed. Q9 held for overlapping customer/process indicators. Thirteen total holds, 34 unreviewed.
- [x] Unit 16 Wave 10: 10 educational drafts (§5 Q4–12/Q14). **129/166 (77.7%)**, §5 **10/34**. Q1–3 held for interleaved shared-case columns, Q13 for unqualified cross-border compliance assumptions. Seventeen total holds, 20 unreviewed.
- [x] Unit 16 Wave 11: 14 educational drafts (§5 Q15–20/Q23–24/Q26–27/Q29–32). **143/166 (86.1%)**, §5 **24/34**. All 166 imported records reviewed. 23 source/assumption holds and zero unreviewed. See `docs/CMA_UNIT16_ARABIC_WAVE11_2026-11-24.md`.
- [x] Unit 16 Wave 12: bilingual review ledger for all 23 unscored questions, shown in study library and ExamPrep; preserve original keys and scoring gates. See `docs/CMA_UNIT16_REVIEW_LEDGER_2026-11-24.md`.
- [ ] Resolve Unit 16 holds against authorized source and explicit assumptions before scoring release.
- [x] Unit 17 Wave 1: 5 Arabic educational drafts (§1 Q7–9/Q13/Q15), 10 jurisdiction/scope holds, 78 unreviewed. 5/93 (5.4%). See `docs/CMA_UNIT17_ARABIC_WAVE1_2026-11-24.md`.
- [x] Unit 17 Wave 2: 9 more educational drafts (§1 Q16–17/Q19/Q21/Q23–25/Q27–28), 14/93 (15.1%); governance 14/28, all 28 reviewed. Four new scope holds Q18/20/22/26. See `docs/CMA_UNIT17_ARABIC_WAVE2_2026-11-24.md`.
- [x] Unit 17 Wave 3: 14 risk/control educational drafts (§2 Q1/Q3–14/Q16); 28/93 (30.1%), §2 14/65; Q2 held for legacy standard/context, Q15 existing reconstructed source hold. 16 total holds, 49 unreviewed. See `docs/CMA_UNIT17_ARABIC_WAVE3_2026-11-25.md`.
- [x] Unit 17 Wave 4: 12 risk/control educational drafts (§2 Q17–20/Q22–24/Q26–30); 40/93 (43.0%), §2 26/65; Q21 legacy SIAS 1 reference hold and Q25 reconstructed source hold. 18 total holds, 35 unreviewed. See `docs/CMA_UNIT17_ARABIC_WAVE4_2026-11-25.md`.
- [x] Unit 17 Wave 5: 13 risk/control educational drafts (§2 Q31–36/Q38–42/Q44–45); 53/93 (57.0%), §2 39/65; Q37 absolute efficiency/profitability claim, Q43 competing management responsibility, Q46 imprecise detection risk explanation held. 21 total holds, 19 unreviewed. See `docs/CMA_UNIT17_ARABIC_WAVE5_2026-11-25.md`.
- [x] Unit 17 Wave 6: 18 COSO educational drafts (§2 Q47–54/Q56–65); **71/93 (76.3%)**, §2 **57/65**. Q55 duplicate of Q54 retained in source and held from grading. All 93 reviewed, 22 holds, zero unreviewed. Bilingual reviewer ledger displayed in library and ExamPrep. See `docs/CMA_UNIT17_ARABIC_WAVE6_2026-11-25.md`.
- [x] Unit 18 Wave 1: 12 educational Arabic drafts (§1 Q2–9/Q11–14); **12/149 (8.1%)**, §1 12/89. Q1 batch totals may be preventive or detective depending on implementation; Q10 conflates matching before payment with liability recognition. 2 reviewed holds, 135 unreviewed. See `docs/CMA_UNIT18_ARABIC_WAVE1_2026-11-25.md`.
- [x] Unit 18 Wave 2: 12 educational Arabic drafts (§1 Q15–16/Q18–20/Q22–23/Q25–29); **24/149 (16.1%)**, §1 24/89. Q17 check-signing delegation assumptions, Q21 legacy AU 319 and overly broad audit relevance, Q24 access authorization versus actual custody held. 5 reviewed holds, 120 unreviewed. See `docs/CMA_UNIT18_ARABIC_WAVE2_2026-11-25.md`.
- [x] Unit 18 Wave 3: 12 Arabic educational drafts (§1 Q30–34/Q36–42); **36/149 (24.2%)**, §1 36/89. Q35 preventive/detective control timing, Q43 FCPA issuer scope, Q44 treasury custody/check signing assumptions held. 8 reviewed holds, 105 unreviewed. See `docs/CMA_UNIT18_ARABIC_WAVE3_2026-11-25.md`.
- [x] Unit 18 Wave 4: 13 Arabic educational drafts (§1 Q45/Q47–54/Q56–59); **49/149 (32.9%)**, §1 49/89. Q46 exception review frequency assumption and Q55 purchasing requisition responsibility assumption held. 10 reviewed holds, 90 unreviewed. See `docs/CMA_UNIT18_ARABIC_WAVE4_2026-11-25.md`.
- [x] Unit 18 Wave 5: 9 Arabic educational drafts (§1 Q60–62/Q66–67/Q69–71/Q73); **58/149 (38.9%)**, §1 58/89. Q63 test of controls vs substantive testing, Q64 identification vs safeguarding, Q65 legacy AU 314, Q68 control classification/absolute claim, Q72 multiple incompatible duties, Q74 bank transfer initiation/execution segregation held. 16 reviewed holds, 75 unreviewed. See `docs/CMA_UNIT18_ARABIC_WAVE5_2026-11-25.md`.
- [x] Unit 18 Wave 6: 13 Arabic educational drafts (§1 Q75–81/Q84–89); **71/149 (47.7%)**, §1 **71/89**, all 89 reviewed; 18 reviewed holds, 60 unreviewed. Q82 ambiguous testing methods and Q83 internally inconsistent rationale held. See `docs/CMA_UNIT18_ARABIC_WAVE6_2026-11-25.md`.
- [x] Unit 18 Wave 7: 12 systems security Arabic drafts (§2 Q1–3/Q5–9/Q11–14); **83/149 (55.7%)**, §2 12/39, 21 reviewed holds, 45 unreviewed. Q4 inferred key, Q10 multiple plausible choices, Q15 outdated access-control assumptions held. See `docs/CMA_UNIT18_ARABIC_WAVE7_2026-11-25.md`.
- [x] Unit 18 Wave 8: 10 systems security Arabic drafts (§2 Q16–24/Q27); **93/149 (62.4%)**, §2 22/39, 24 reviewed holds, 32 unreviewed. Q25 incompatible operations alternatives, Q26 reconciliation classification timing, Q28 input/processing key mismatch held. See `docs/CMA_UNIT18_ARABIC_WAVE8_2026-11-25.md`.
- [x] Unit 18 Wave 9: 8 systems security Arabic drafts (§2 Q29–32/Q34/Q37–39); **101/149 (67.8%)**, §2 **30/39**, all 39 reviewed. 27 reviewed holds, 21 unreviewed. Q33 licensing vs provenance, Q35 nonspecific symptom/legacy password guidance, Q36 logic bomb vs virus/backdoor held. See `docs/CMA_UNIT18_ARABIC_WAVE9_2026-11-25.md`.
- [x] Unit 18 Wave 10: 14 continuity Arabic drafts (§3 Q1–4/Q6–7/Q9–10/Q13/Q15–16/Q18–20); **115/149 (77.2%)**, all 149 reviewed, 34 held, zero unreviewed. §3 14/21. Q5 inferred key; Q8 firewall vs authentication; Q11 prevention/scope; Q12 key taxonomy; Q14 multiple omissions; Q17/Q21 recovery-site assumptions held. See `docs/CMA_UNIT18_ARABIC_WAVE10_2026-11-25.md`.
- [x] Unit 18 bilingual source-review ledger: 34 specific reasons with original page numbers in library and ExamPrep; all scoring holds preserved, 115/149 Arabic drafts. Review-only, no source certification. See `docs/CMA_UNIT18_REVIEW_LEDGER_2026-11-25.md`.
- [x] Unit 19 Wave 1: 8 Arabic accounting information systems drafts (§1 Q1–2/Q4–5/Q8/Q10–12); **8/110 (7.3%)**, 4 reviewed holds, 98 unreviewed. Q3 DBMS authorization/function ambiguity, Q6 physical storage absolutism, Q7 predictive data basis ambiguity, Q9 logical independence overstatement held. See `docs/CMA_UNIT19_ARABIC_WAVE1_2026-11-25.md`.
- [x] Unit 19 Wave 2: 13 Arabic reporting, data and transaction controls drafts (§1 Q13–25); **21/110 (19.1%)**, 6 reviewed holds, 83 unreviewed. Q26/Q27 check-register versus accounting posting and request/issuance timing held. See `docs/CMA_UNIT19_ARABIC_WAVE2_2026-11-25.md`.
- [x] Unit 19 Wave 3: 14 Arabic transaction controls drafts (§1 Q30–31/Q33–34/Q36–39/Q41–46); **35/110 (31.8%)**, §1 35/46, all 46 reviewed, 11 held, 64 unreviewed. Q28/Q29 payroll authorization ambiguity; Q32 missing invoice match; Q35 requisition ownership; Q40 stem/rationale mismatch held. See `docs/CMA_UNIT19_ARABIC_WAVE3_2026-11-25.md`.
- [x] Unit 19 Wave 4: 10 data governance Arabic drafts (§2 Q1–5/Q8–10/Q14–15); **45/110 (40.9%)**, 16 reviewed holds, 49 unreviewed. Q6/Q7 context-dependent risk, Q11 computational error absolutism, Q12 reconstructed source, Q13 availability claim held. See `docs/CMA_UNIT19_ARABIC_WAVE4_2026-11-25.md`.
- [x] Unit 19 Wave 5: 9 data lifecycle Arabic drafts (§2 Q16–18/Q20–24/Q26); **54/110 (49.1%)**, 20 reviewed holds, 36 unreviewed. Q19 synthesis/analytics overlap, Q25 archival trigger, Q27 archive inference, Q28 inferred key held. See `docs/CMA_UNIT19_ARABIC_WAVE5_2026-11-25.md`.
- [x] Unit 19 Wave 6: 6 records management Arabic drafts (§2 Q29–32/Q34–35); **60/110 (54.5%)**, §2 25/39, all 39 reviewed; 25 reviewed holds, 25 unreviewed. Q33 proof/retention assumptions, Q36 usefulness ambiguity, Q37–39 litigation/preservation claims held. See `docs/CMA_UNIT19_ARABIC_WAVE6_2026-11-25.md`.
- [x] Unit 19 Wave 7: 9 COSO Arabic drafts (§3 Q2–4/Q6/Q9–13); **69/110 (62.7%)**, 29 reviewed holds, 12 unreviewed. Q1 staffing risk, Q5 authentication/encryption mismatch, Q7 external-party responsibilities, Q8 senior management ambiguity held. See `docs/CMA_UNIT19_ARABIC_WAVE7_2026-11-25.md`.
- [x] Unit 19 Wave 8: 9 COSO Arabic drafts (§3 Q14–20/Q23–24); **78/110 (70.9%)**, all reviewed, 32 held, zero unreviewed. Q21/Q25 rationale and Q22 duplicate of Unit 17.2.4 held.
- [x] Unit 19 bilingual review ledger: 32 review-only reasons with page references in library and ExamPrep. See `docs/CMA_UNIT19_ARABIC_WAVE8_2026-11-25.md`.
- [x] Unit 20 Wave 1: 10 finance transformation Arabic drafts (§1 Q2/Q4–12); **10/90 (11.1%)**, 3 reviewed holds, 77 unreviewed. Q1 cloud pricing absolutism, Q3 comparative conversion risk, Q13 rollback absolutism held. See `docs/CMA_UNIT20_ARABIC_WAVE1_2026-11-25.md`.
- [x] Unit 20 Wave 2: 10 implementation and cloud Arabic drafts (§1 Q14–15/Q17/Q20–22/Q24/Q26/Q28–29); **20/90 (22.2%)**, all 31 finance transformation records reviewed, 11 held, 59 unreviewed. See `docs/CMA_UNIT20_ARABIC_WAVE2_2026-11-25.md`.
- [x] Unit 20 Wave 3: 10 data analytics Arabic drafts (§2 Q1–3/Q5–7/Q9–11/Q15); **30/90 (33.3%)**, 16 reviewed holds, 44 unreviewed. See `docs/CMA_UNIT20_ARABIC_WAVE3_2026-11-25.md`.
- [x] Unit 20 Wave 4: 7 regression and quality analytics Arabic drafts (§2 Q17/Q20/Q22–24/Q27–28); **37/90 (41.1%)**, 24 reviewed holds, 29 unreviewed. Q16/Q19/Q21 duplicate Unit 12 and remain source-only. See `docs/CMA_UNIT20_ARABIC_WAVE4_2026-11-25.md`.
- [x] Unit 20 Wave 5: 8 mining and scenario analytics Arabic drafts (§2 Q33/Q35–37/Q39/Q41/Q43/Q45); **45/90 (50%)**, 31 reviewed holds, 14 unreviewed. See `docs/CMA_UNIT20_ARABIC_WAVE5_2026-11-25.md`.
- [x] Unit 20 Wave 6: 9 exploratory, time-series and mining Arabic drafts (§2 Q47–52/Q54/Q57/Q59); **54/90 (60%)**, all 90 reviewed, 36 held, zero unreviewed. See `docs/CMA_UNIT20_ARABIC_WAVE6_2026-11-25.md`.
- [x] Unit 20 bilingual review ledger: 36 page-specific reasons in library and ExamPrep, including three duplicates, two missing charts and one inferred key. See `docs/CMA_UNIT20_SOURCE_REVIEW_2026-11-25.md`.
- [ ] Revisit governance holds with official statutory scope and original-page checks; initial §2 review is complete.

- [x] Audit all 20 imported Part 1 units: 1301/2443 complete static Arabic records; add CI coverage regression check. See `docs/CMA_PART1_SOURCE_COVERAGE_2026-11-25.md`.
- [x] Complete initial review of Volume 1 Units 1–10; retain unresolved English-first records and original keys.
- [ ] Resolve review holds against authorized original pages; distinguish Arabic drafts from verified translations and scored eligibility.

- [x] Unit 1 resumed Wave 1: seven cash flow Arabic drafts (§5 Q34–38/Q40/Q42), 155/217 complete Arabic, five additional source-review holds. See `docs/CMA_UNIT1_ARABIC_RESUME_WAVE1_2026-11-25.md`.

- [x] Unit 1 resumed Wave 2: ten cash flow Arabic drafts (§5 Q43–52), **165/217 (76.0%)**. US GAAP context and note receivable loan assumption documented. Original-page validation pending; continue Q53. See `docs/CMA_UNIT1_ARABIC_RESUME_WAVE2_2026-11-25.md`.

- [x] Unit 1 resumed Wave 3: nine cash flow Arabic drafts (§5 Q53/Q55–58/Q60–63), **174/217 (80.2%)**. Q54 historical excess tax benefit classification and Q59 malformed table held. Original-page verification pending; continue Q64. See `docs/CMA_UNIT1_ARABIC_RESUME_WAVE3_2026-11-25.md`.

- [x] Unit 1 resumed Wave 4: completed initial cash flow review (§5 Q64–69); translated Q67–69, held Q64–66, **177/217 (81.6%)**. Section 5: 60/69 translated, nine held; Section 6 next. See `docs/CMA_UNIT1_ARABIC_RESUME_WAVE4_2026-11-25.md`.

- [x] Unit 1 resumed Wave 5: eight consolidation and goodwill Arabic drafts (§6 Q1–5/Q7–8/Q10); **185/217 (85.3%)**. Q6 incomplete VIE control criteria; Q9 equity consideration assumption held. Continue Q11. See `docs/CMA_UNIT1_ARABIC_RESUME_WAVE5_2026-11-25.md`.

- [x] Unit 1 resumed Wave 6: eight consolidation Arabic drafts (§6 Q11–12/Q14–18/Q20); **193/217 (88.9%)**. Q13 source amount discrepancy, Q19 missing parent liabilities and control assumptions held. Continue §6 Q21. See `docs/CMA_UNIT1_ARABIC_RESUME_WAVE6_2026-11-25.md`.

- [x] Unit 1 resumed Wave 7: final initial review of §6 Q21–30; nine Arabic drafts, Q29 held for affiliate/measurement assumptions. **202/217 (93.1%)**, 15 held, zero unreviewed. See `docs/CMA_UNIT1_ARABIC_RESUME_WAVE7_2026-11-25.md`. Next: Unit 2 and original-source review of held records.

- [x] Unit 2 Wave 1: nine receivables and credit loss Arabic drafts (§1 Q2/Q4–5/Q7–12); **9/107 (8.4%)**. Q1 collections/classification assumptions, Q3 allowance debit/credit and measurement wording, Q6 estimated returns presentation held. Continue §1 Q13. See `docs/CMA_UNIT2_ARABIC_WAVE1_2026-11-25.md`.

- [x] Unit 2 Wave 2: eight receivables Arabic drafts (§1 Q13–20); **17/107 (15.9%)**. Section 1 initial review complete: 17 translated, three held. Continue §2 inventory fundamentals. See `docs/CMA_UNIT2_ARABIC_WAVE2_2026-11-25.md`.

- [x] Unit 2 Wave 3: seven inventory fundamentals Arabic drafts (§2 Q2/Q4–9); **24/107 (22.4%)**. Q1 opening/ending inventory label, Q3 freight responsibility, Q10 incorrect explanation subject held. Continue §2 Q11. See `docs/CMA_UNIT2_ARABIC_WAVE3_2026-11-25.md`.

- [x] Unit 2 Wave 4: eight inventory fundamentals Arabic drafts (§2 Q11–18); **32/107 (29.9%)**. Section 2 initial review complete: 15 translated and three held. Continue §3 cost flow. See `docs/CMA_UNIT2_ARABIC_WAVE4_2026-11-25.md`.

- [x] Unit 2 Wave 5: eight cost flow Arabic drafts (§3 Q1–3/Q5–7/Q9–10); **40/107 (37.4%)**. Q4 legacy revenue recognition criteria and Q8 accounting policy versus estimate ambiguity held. Continue §3 Q11. See `docs/CMA_UNIT2_ARABIC_WAVE5_2026-11-25.md`.

- [x] Unit 2 Wave 6: 26 additional cost flow Arabic drafts (§3 Q11–32/Q34–37); **66/107 (61.7%)**. Section 3 initial review complete: 34 translated, three held. Q33 retrospective LIFO transition assumption held. Continue §4 subsequent measurement. See `docs/CMA_UNIT2_ARABIC_WAVE6_2026-11-25.md`.

- [x] Unit 2 Wave 7: 28 subsequent measurement drafts (§4 Q1–3/Q5–8/Q10–11/Q13–31); **94/107 (87.9%)**, 13 held, zero unreviewed. Initial review complete; continue Unit 3. See `docs/CMA_UNIT2_ARABIC_WAVE7_2026-11-25.md`.

- [x] Unit 3 complete initial Arabic review: 109/125 (87.2%), 16 held, zero unreviewed across all five sections. See `docs/CMA_UNIT3_ARABIC_REVIEW_2026-11-25.md`. Continue Unit 4 after CI.

- [x] Unit 4 initial Arabic review: 71/86 (82.6%), 15 held, zero unreviewed across contingencies, leases, income taxes and bonds. See `docs/CMA_UNIT4_ARABIC_REVIEW_2026-11-25.md`. Continue Unit 5 after CI.

- [x] Unit 5 Wave 1: 15/21 revenue contracts drafts; six held; Unit 5 15/75 (20%). Corrected Unit 4 §4 Q14 rounding mismatch in regression: exact result 10,328.80; nearest available option 10,328, ordinary rounded value 10,329. Continue §2 over-time recognition. See `docs/CMA_UNIT5_ARABIC_WAVE1_2026-11-25.md`.

- [x] Unit 5 Wave 2: 30/33 over-time revenue drafts, three held; Unit 5 45/75 (60%), nine held, 21 unreviewed. Continue §3 impairment and disposal. See `docs/CMA_UNIT5_ARABIC_WAVE2_2026-11-25.md`.

- [x] Unit 5 Wave 3: 18/21 impairment and disposal drafts, three held; Unit 5 initial review complete, 63/75 (84%), 12 held, zero unreviewed. See `docs/CMA_UNIT5_ARABIC_WAVE3_2026-11-25.md`. Continue Unit 6 after CI.

- [x] Unit 6 initial Arabic review: 55/61 (90.2%), six held, zero unreviewed. See `docs/CMA_UNIT6_ARABIC_REVIEW_2026-11-25.md`. Continue Unit 7 after CI.

- [x] Unit 7 Wave 1: cost terminology and behavior initial review complete (55/60; five held). Unit 7 55/131 (42.0%), 71 unreviewed. See `docs/CMA_UNIT7_ARABIC_WAVE1_2026-11-25.md`. Continue §3 costing techniques.

- [x] Unit 7 Wave 2: 28 new drafts; §3 7/9 initially reviewed and §4 Q1–23 21/23 initially reviewed. Unit 7 83/131 (63.4%), nine held, 39 unreviewed. Continue §4 Q24. See `docs/CMA_UNIT7_ARABIC_WAVE2_2026-11-25.md`.

- [x] Unit 7 Wave 3: 32 additional Arabic drafts, seven holds; initial review complete 115/131 (87.8%), 16 held, zero unreviewed. See `docs/CMA_UNIT7_ARABIC_WAVE3_2026-11-25.md`. Continue Unit 8 after CI.

- [x] Unit 8 Wave 1: 26 Arabic drafts across job-order and process costing, six holds, 52 unreviewed; 26/84 (31.0%). See `docs/CMA_UNIT8_ARABIC_WAVE1_2026-11-25.md`. Continue §3 activity-based costing.

- [x] Unit 8 Wave 2: 13 new ABC drafts; held four ABC records and duplicate §2 Q11 after integrity check. Unit 8 now 38/84 (45.2%), 11 held, 35 unreviewed. See `docs/CMA_UNIT8_ARABIC_WAVE2_2026-11-25.md`. Continue §3 Q18.

- [x] Unit 8 Wave 3: 29 additional Arabic drafts; initial review complete, 67/84 (79.8%), 17 held, zero unreviewed. Fixed floating-point cents comparison from Wave 2 CI. See `docs/CMA_UNIT8_ARABIC_WAVE3_2026-11-25.md`. Continue Unit 9 after CI.

- [x] Unit 9 Wave 1: joint products and by-products initial review complete, 31/45 drafts, 14 held; Unit 9 31/115 (27.0%), 70 unreviewed. See `docs/CMA_UNIT9_ARABIC_WAVE1_2026-11-26.md`. Continue §2 overhead allocation.

- [x] Unit 9 Wave 2: overhead allocation §2 Q1–18 initial review: 17 additional drafts, one held; 48/115 (41.7%), 15 held, 52 unreviewed. See `docs/CMA_UNIT9_ARABIC_WAVE2_2026-11-26.md`. Continue §2 Q19.

- [x] Unit 9 Wave 3: §2 Q19–35 reviewed, 14 additional drafts and three holds; §2 31/35; Unit 9 62/115 (53.9%), 18 held, 35 unreviewed. See `docs/CMA_UNIT9_ARABIC_WAVE3_2026-11-26.md`. Continue §3 service department allocation.

- [x] Unit 9 Wave 4: §3 service department allocation initial review complete: 22/35 Arabic drafts, 13 held; Unit 9 84/115 (73.0%), 31 held, zero unreviewed. See `docs/CMA_UNIT9_ARABIC_WAVE4_2026-11-26.md`. Continue Unit 10 after CI.

- [x] Unit 10: initial review complete, 54/59 Arabic drafts (91.5%), five held, zero unreviewed. All 20 units now have initial coverage; original-page verification pending. See `docs/CMA_UNIT10_ARABIC_REVIEW_2026-11-26.md`.

- [x] Add machine-readable source-review queue (`node scripts/check-cma-content.mjs --source-review-queue`), covering English-first and translated-but-held records, with page locators, answer provenance, and layout flags. Enforce review gates in the normal CMA content checks. Align Volume 1 reconstructed/inferred records with the existing quarantine policy. Original-page verification remains pending; no question content or answer keys changed.

- [x] Homepage "Featured work" showcase (14 projects, dual marquee, live screenshots) under the digital-expertise section.
