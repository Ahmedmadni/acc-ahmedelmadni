# CMA source-review inventory — 3 December 2026

Scope: effective source-review scoring gate; not translation completion, source certification, or a list of incorrect answers. Current generated curriculum metadata contains 3,771 question records, 3,330 scoring-eligible records, and 441 held records. Part 1: 390 held; Part 2: 51 held. Counts change as the source bank is reviewed.

Run `node scripts/check-cma-mock.mjs --write-source-review-inventory` in the repository/CI to emit an identifier-only inventory under artifacts/cma-source-review/inventory.json. The normal content validation logs the summary automatically, checks uniqueness and verifies per-topic counts against the existing scoring gate.

Classification uses existing review ledgers for Units 14–20, explicit inferred-key and extraction flags, ICMA layout flags, and duplicate-option indicators. Categories may overlap. Where no detailed reason is recorded, the row remains labeled manual-hold-detail-needed. No question is released by this audit. A source page and its complete context must be verified before any release.

Highest-priority queues by held volume (current metadata): Part 1 Unit 15 (47), Unit 20 (36), Unit 18 (34), Unit 19 (32), Unit 9 (31); Part 2 Unit 10 (24), Unit 13 (16). Prioritize by available evidence and severity rather than volume alone. Keep missing-context, inferred-key, extraction and ambiguous-source cases quarantined until reviewed.
