# DipIFR practice by standard and source

The existing 30 independently authored mocks remain the default full-paper catalogue and are not edited. Practice by standard uses separate single-question attempt IDs, so it cannot overwrite a saved full-paper attempt. A multi-standard question appears once per filtered listing. The source filter can isolate each edition.

| Source | Entries | Paired and available | Notes |
|---|---:|---:|---|
| Original site models | 120 | 120 | 30 papers × 4 questions |
| BPP Exam Practice Kit Dec 2026 / Jun 2027 | 58 | 58 | 46 practice questions and 12 mock questions |
| BPP Practice Kit 2024–25 | 72 | 71 | 60 practice questions and 12 mock questions; Q38 incomplete |
| ACCA June 2013–June 2022 | 76 | 76 | 19 sessions × 4 questions |
| Total | 326 | 325 | 205 imported pairs + 120 existing questions; edition-specific counts, not necessarily unique underlying scenarios |

The site owner confirmed permissions for republication of the three supplied files. Historical requirements may differ from the current syllabus. Standards tags are editorial navigation, not a statement that every sub-requirement of every imported question has been manually classified. The same underlying scenarios across editions retain separate identities.

## Text extraction and source pairing

- Text extracted directly from the native PDF layer where available; optical character recognition (OCR) otherwise. The displayed status distinguishes those methods. Source PDFs remain the authority; OCR has NOT been hand-proofread character for character, especially numbers, symbols, columns and accounting tables. No missing question or amount was invented.
- Each edition stores independent question and answer collections in `public/dipifr-transcripts/<edition>/`. Every record declares the source edition, entry ID, question/answer kind, page numbers and start/end boundaries (PDF points for digital pages, original scan pixels for OCR). Answer records are separate from question records, fetched only when the student reveals solutions. The UI validates the returned record's identity.
- Adjacent answers are separated at the printed solution heading, including all twelve mock questions per kit. Duplicate pages 314 and 316 in the older PDF (same printed page as 315) and blank/feedback tail pages are omitted. Q38 Roma is visibly unavailable because the old question's printed page 46 is absent; its solution heading still establishes the end of Q37.
- Source page facsimiles are bundled with PDF page references; the user can compare OCR text to the matching original in the simulator. No automatic marking or new official marking scheme was created.
- Script tests assert complete manifest/key correspondence, non-overlapping answer boundaries across distinct questions in the same edition, no duplicate whole answers, correct counts, standards filters and isolated attempts. Browser smoke verifies matching transcripts and that answer retrieval happens after reveal, at mobile and desktop widths.

## Original-source comparison (follow-up)

All 205 complete imported records now have both a text transcript and question-/answer-specific facsimile view (1,043 source page segments across the three editions). Original page numbers and bounds are matched on every segment. Question and answer image packs are separate and loaded only when the corresponding source view is opened; answer view is still gated by the simulator's reveal flow. SHA-256 of each cropped WebP image is checked in tests and (where Web Crypto is available) in the browser. The images are grayscale, resized to at most 1,100 pixels wide, and compressed; they preserve the source layout and are not substitute authored answers. Small-scale rendering is not a claim of character-level proofing. Q01 of the current kit and Q08 of the older kit question text received a manual correction pass (including misread I/vertical bars, a wrong date and misread year-end date). The remaining OCR wording continues to be labeled unproofread and can now be checked against the associated source images.

## Additional transcript review

- Current kit Q04 (Delta, June 2023) and Q05 (Gamma, December 2020) were visually compared in full against their question and answer facsimiles: 12 page segments, four records. Corrected missing digits/signs/half-mark glyphs and logo artefacts (including closing balance 15,950 and the negative 13,000 cost-of-sales share in Q04), with source wording and printed inconsistencies retained. The two entries are marked `body-checked` on both records. This is a visual body/figure review, not independent character-level certification; the facsimile remains authoritative.
- Historical ACCA native-layer audit: **285/285 PDF-point segments** matched their original PDF's word multiset exactly; 34 scanned segments were skipped, not marked as verified. This checks token presence/count including figures, not visual table alignment, reading order, correctness of source wording or those OCR pages. Reproduce against the owner-supplied PDF with `python scripts/audit-dipifr-native-transcript.py "/path/to/June 2013-Jun 2022 IFRS Dip Exams.pdf"` (requires PyMuPDF).
- No record IDs, edition tags, source boundaries, facsimiles or original site-model content changed.

### Printed heading and old mock solution irregularities

An additional heading comparison now checks all 129 available BPP pairs against their actual transcript heading numbers. Restored the missing printed question heading on old Q40 and missing number on Q60 by viewing the source, removed the duplicate Q60 answer title, and corrected the first-page Belloso sales figure to the printed $28,000 in both question and answer. These are targeted corrections, not full proofread status.

Three older mock answers have different company names in the printed headings: M1-Q2 Theta/Gamma, M2-Q2 Delta/Gamma, M2-Q3 Epsilon/Delta. The original headings were visually confirmed and the answer content matches the question scenario (construction loan $7.8m/$8.52m and remediation; defined benefit obligation/EPS and inventory; deferred tax on the $60m machine/$40m loan and Fred). Display their discrepancies transparently on answer reveal, without changing the source names.

The old M1-Q2 has a genuine source deficiency: its printed ethics heading is followed by an unrelated consolidation spreadsheet illustration, not the ethics discussion (PDF pages 267–268). Retain the old source unmodified, explicitly mark the gap, and offer the separately labeled answer to the matching Theta June 2023 question Q07 of the new supplied kit on request only. Its ethics discussion is present on new PDF page 115. Do not silently substitute or represent the old solution as complete. All 205 imported pairs still have associated answer material; one known older answer is partial and one different older question (Q38) is unavailable altogether.

### Next visual review — current Q07

Current Kit Q07 (Theta, June 2023): visually checked all five source segments (question PDF pages 33–34; answer PDF pages 113–115), including both requirements, construction costs, loan and environmental provision, the marking guide and ethics. Corrected OCR confusions in the pronoun I, IAS, multiplication signs, decimal marks and headings; both records are now `body-checked`. Intentional transcription fidelity: the answer itself states $8,880,000 in the explanation but displays 8,800 ($'000) in its W1 table; both printed figures are retained, not silently reconciled. The six W1 components actually sum to 8,880 ($'000). This is a source discrepancy, not a missing linked answer. This pass does not certify individual characters or OCR for other entries.

### Review of current Q06 and catalogue performance

- Q06 Gamma (December 2021) now has both question and answer visually reviewed: PDF pages 31–33 (page 33 is just the retained source running heading) and 110–112. The disposal profit, discontinued operations, power plant, provision, discount unwinding, ethics and handwritten-like half-mark OCR were checked against the same source facsimiles. Removed logo OCR and corrected the marks; no new content or source boundary was invented.
- The standards catalogue now renders 24 cards initially, then adds up to 24 at a time. Search across all filtered entries (ID/title/source/standard), including the unavailable Roma entry, remains complete. The ready-made model catalogue and saved attempts remain unchanged.
- Source image requests now use HTTP Range to fetch only the byte span for the selected entry in each relevant image pack. Validate Content-Range, length, WebP signature and SHA-256, and correctly slice a full HTTP 200 response if the hosting layer ignores Range. No images load before the explicit image view; no answer data or answer images load before reveal. All original 1,043 segments, boundaries and checksums tested.
- Calculated from actual pack sizes and source locations across all 410 individual question/answer views (cold-cache sum): 86,265,692 requested range bytes instead of 450,267,220 full-pack bytes, i.e. about 80.8% less image payload if hosting honors Range. One older Q08 question view requests 128,118 bytes instead of 995,152. These are byte-budget calculations, not live-site speed or CDN measurements. The 200 fallback preserves functionality without that particular transfer reduction.

### Current Q08 visual review

Omega (December 2023): compared all seven facsimile segments, question PDF pages 34–36 and answer PDF pages 115–118 (118 is the running heading only). Corrected OCR pronouns, bullet signs, logo artefacts, standard names and marking guide decimal points (IAS 38: 2.5; IFRS 3: 4.5; total 25). Both records are body-checked, not character-certified. Source boundaries unchanged. In-memory checks passed for all 58 current pairs and 355 segments; no local checkout available for full suite. No functional or image changes.

### Current Q09–Q11 visual review (30 December 2026)

- Compared the three question/answer pairs directly against the supplied current Kit PDF (Q09 Gamma: question pp. 36–37, answer pp. 118–119; Q10 Omega: question pp. 37–38, answer pp. 119–121; Q11 Omega: question pp. 38–39, answer pp. 121–124). PDF numbers include the heading-only retained slices. All 15 corresponding local WebP segments hash-match the manifest at the parent commit. Six transcript records are now `body-checked` (eight complete current pairs reviewed in total). This remains a body/figure review, not character-level certification.
- Q09: restored printed marking totals and missing marks, multiplication signs and parentheses; retained the source's rounded $373,650 and alternative $373,633. Q10: corrected 1 October 20X4, pronoun I, half-mark symbols, and printed totals 11/8/6/25; the source's awkward interest-expense sentence remains verbatim. Q11: restored Brand names heading, IAS 38, printed half-marks and totals 8/11/6/25; the source's printed typo “that is has done so” is intentionally retained. No original question, answer figures, source boundaries, edition association or facsimile data invented or replaced.
- All 205 linked source pairs and 120 original practice questions retained. Roma Q38 remains unavailable and older M1-Q2's ethics answer remains incomplete as previously documented. No functional or image changes.
