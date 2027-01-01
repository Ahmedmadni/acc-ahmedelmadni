# CMA & IFRS Academy roadmap

## Mission
العلم للتعلم، وليس لمجرد إضافة اسم الشهادة بجوار اسمك.
Extend the existing bilingual academy, Arabic-first, without replacing English records or reordering answer choices. No duplicate routes or new backend in the audit phase.

## Phase 1 — baseline and source audit
Repository inspection confirms existing CMA topics, guides, local question bank, interactive cases and mock/session checks. The current CMA validator requires 12 interactive cases (six per part) and 51 tasks. The IFRS guide validator expects 43 indexed standards and 43 guides. These are validator expectations, not a fresh successful run or proof of complete scientific coverage.
Existing IFRS study expansions, reviewed questions, practice cases and companion modules must be retained.
Run npm ci, npm run cma:check-content and npm run ifrs:check-content; record actual counts, missing Arabic explanations, topic-level gaps, duplicate IDs, and source provenance. Never claim coverage from counts alone.

### Source register (user supplied, not yet inspected)
- Q&A folder: https://drive.google.com/drive/folders/19U-r6U3uUysTLfBwB2uXYjvmUnjyk8y-
- SOCPA folder: https://drive.google.com/drive/folders/1TB7M3kVFW5AwJOGJOY4Zq_XAFyzm5ft8
- Standards folder: https://drive.google.com/drive/folders/1VsvB-u7BGm_WY0o3bpwYFvErIENdWKTQ
- Archive catalogue: https://archive.org/details/book_qa
- Large archive: https://drive.google.com/file/d/10bEkFNj4ttpCQ9XZRz8XS3JdnlqzQnVi/view
All entries pending access, inventory, edition and rights review. Do not ingest bulk archives or publish third-party books/questions without permission. Use official IMA learning objectives and IFRS Foundation references as authoritative baselines; verify editions and effective dates before publishing. Record title, author, edition, language, topic, URL, rights, review status and relevant page references.

## Delivery sequence
1. Baseline audit and gap matrix, including source access status.
2. Extend existing content schemas only where needed; stable IDs and bilingual fields.
3. CMA Part 1: reporting, planning, performance, cost, controls, technology.
4. CMA Part 2: analysis, corporate finance, decisions, risk, investment, ethics.
5. IFRS/IAS: recognition, measurement, presentation, disclosure, original worked examples, journal entries, effective dates and Saudi adoption notes where verified. Include interpretations and distinguish future-effective standards.
6. Searchable library of authorized references, not mirrored commercial books.
7. Link verified calculators and original practical cases to relevant lessons.
8. Review existing learning progress, mocks, notes and flashcards before adding missing features.
9. Scientific review, bilingual integrity, accessibility, mobile, SEO and build validation.

## Acceptance criteria
Every new lesson has learning objectives, Arabic explanation, English terminology, original worked example, source/version and review status. Every new question has stable ID, answer and explanation; existing English choices and keys remain unchanged. Verify numerical examples independently. Do not claim official accreditation. Proposed volume targets are secondary to verified coverage.
Use independent branches from latest main, check existing PRs and conflicts, merge only after required checks pass. Keep pending finance fixes separate. Report unresolved source access and review gaps explicitly.
