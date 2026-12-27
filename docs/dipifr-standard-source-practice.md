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
