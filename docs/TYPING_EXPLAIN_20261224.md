# Professional explanation typing practice

Scope: `/tools/typing-test` only. General texts remain the default; Arabic,
English, French and Spanish, the 30/60/120-second timer, character-position
accuracy, 5-character WPM and local personal best remain available.

Choose **EXPLAIN · Professional certificates**, then the certificate / collection,
standard or study unit, and paragraph. Choose Arabic or English in the existing
language control. The same paragraph is retained when switching between those
two languages or changing the timer, and “New text” advances to another
paragraph in that topic. French and Spanish return to general practice. Source
links open the standard's teaching page (and worksheet anchor when available)
or the CMA learning library. The library is not the DipIFR examinable-syllabus
list. No new CMA content or exam-model answer material is edited.

## Provenance and catalogue (397 bilingual pairs)

| Collection | Topics | Paragraph pairs | Source |
| --- | ---: | ---: | --- |
| IAS 16 worksheets | 1 standard | 41 | Existing why lenses and worksheet rule details |
| IAS 23 worksheets | 1 standard | 56 | Existing why lenses, all 12 explicit worked EXPLAIN paragraphs and worksheet rule details |
| Other IFRS / IAS | 41 standards | 164 | Existing guide accounting and presentation prose and original reference-note key rules |
| CMA Part 1 | 20 study units | 80 | Existing independently authored beginner-note `idea` only |
| CMA Part 2 | 15 study units | 56 | Existing independently authored beginner-note `idea` only |
| **Total** | **78** | **397** | **794 localized text selections** |

Data reuses the site's original bilingual source strings via a lazy catalogue
import; no hand-copied duplicate text, newly authored paragraphs, protected
ACCA/ICMA exam questions, third-party book content, or hidden model-exam
solutions are included. CMA examples/answer banks are not selected. General
practice does not load the catalogue until the user chooses it.

The final result and local personal best use the final typed string, including
the last keystroke. Timeout uses the latest input rather than a stale timer
closure. The original five-character WPM model and character-position metric
are retained. Text is preserved verbatim; the user is reminded that punctuation
and characters affect accuracy. No external storage or internet service is
required for scoring; local personal-best persistence remains.

Verification: `node --test scripts/tests/typing-explain.test.mjs` validates
catalogue counts, stable IDs, original provenance, all 12 worked IAS 23 EXPLAIN
paragraphs and score math. `scripts/browser/typing-explain.mjs` exercises the real
route using 360/390/1440px × Arabic/English interface, all four legacy languages,
all three durations, completing a paragraph and timer expiry, original text
selection, source links, personal best and no overflow. The new workflow runs
the browser test, while the existing content workflow runs the unit checks.
