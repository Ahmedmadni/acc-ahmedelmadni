# Exam duplicate fingerprint migration

## Why the current hash is unsafe to replace blindly

The historical migration used MD5 over lowercased whitespace-normalized question text. The current application uses a 32-bit rolling hash after an ASCII-oriented nonword replacement. It drops Arabic letters and accounting punctuation (including minus signs and decimal separators); both formats omit track and choices. The partial unique index on duplicate_hash makes an in-place change potentially disruptive.

## Stage 1: read-only preflight (this change)

Run scripts/audit-exam-duplicate-hashes.sql using a privileged read-only connection on a staging copy or a suitable production snapshot. It reports only counts and ends in ROLLBACK. Use PostgreSQL 13+ with UTF-8 encoding. Record the database version and timestamp; verify that all rows are visible, not just public approved questions.

The duplicate groups are counted by language, certification track, NFC-normalized stem and sorted choices. Conflicting answer groups compare selected answer text, not option position. These are review candidates, not deletion instructions. SQL and JavaScript case/whitespace normalization can differ with database locale; establish parity on fixtures before a future migration.

## Stage 2: proposed migration (not executed)

- Add a separate versioned fingerprint field rather than replacing duplicate_hash immediately.
- Establish a shared Unicode-safe canonical format and SHA-256 digest; preserve meaningful signs, figures and choices. Decide how to handle cross-language matches and duplicate option text before enforcing uniqueness.
- Backfill in staging, reconcile duplicate candidates and answer disagreements manually. Never infer or overwrite an answer key from a duplicate match.
- Check parity across application and database, then verify concurrent inserts, edit behavior, rollback and mixed-version clients. Enforce a new unique constraint only after resolving conflicts.
- Retain all original IDs, source links, review states and question records. Retire the legacy constraint only after the new invariant is proven and rollback is rehearsed.

No live database connection, audit counts, backfill or migration execution are claimed by this change.
