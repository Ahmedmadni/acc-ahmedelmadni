-- Run against a privileged, read-only connection that can see all exam rows.
-- This report returns counts only, not question text, and never modifies rows.
BEGIN TRANSACTION READ ONLY;

WITH rows AS (
  SELECT id, track, duplicate_hash, question_en, question_ar,
         choices_en, choices_ar, answer_index
  FROM public.exam_questions
), languages AS (
  SELECT id, track, duplicate_hash, answer_index, 'en' AS lang,
         question_en AS stem, choices_en::jsonb AS choices FROM rows
  UNION ALL
  SELECT id, track, duplicate_hash, answer_index, 'ar',
         question_ar, choices_ar::jsonb FROM rows
), normalized AS (
  SELECT id, track, duplicate_hash, lang,
         lower(btrim(regexp_replace(normalize(coalesce(stem, ''), NFC), '[[:space:]]+', ' ', 'g'))) AS stem_key,
         CASE WHEN jsonb_typeof(choices) = 'array' THEN choices ELSE '[]'::jsonb END AS safe_choices,
         answer_index
  FROM languages
), keys AS (
  SELECT n.id, n.track, n.duplicate_hash, n.lang, n.stem_key,
         coalesce(c.options_key, '[]'::jsonb) AS options_key,
         c.answer_key, c.option_count, c.nonempty_count, c.string_count
  FROM normalized n
  CROSS JOIN LATERAL (
    SELECT jsonb_agg(v.option_key ORDER BY v.option_key COLLATE "C") AS options_key,
           max(v.option_key) FILTER (WHERE v.position = n.answer_index + 1) AS answer_key,
           count(*) AS option_count,
           count(*) FILTER (WHERE v.option_key <> '') AS nonempty_count,
           count(*) FILTER (WHERE v.option_type = 'string') AS string_count
    FROM (
      SELECT lower(btrim(regexp_replace(normalize(coalesce(e.value #>> '{}', ''), NFC), '[[:space:]]+', ' ', 'g'))) AS option_key,
             jsonb_typeof(e.value) AS option_type, e.position
      FROM jsonb_array_elements(n.safe_choices) WITH ORDINALITY AS e(value, position)
    ) v
  ) c
), valid AS (
  SELECT * FROM keys
  WHERE stem_key <> '' AND option_count >= 2 AND option_count = nonempty_count
    AND option_count = string_count AND answer_key IS NOT NULL
), duplicates AS (
  SELECT track, lang, stem_key, options_key,
         count(*) AS row_count, count(DISTINCT answer_key) AS answer_count
  FROM valid
  GROUP BY track, lang, stem_key, options_key
  HAVING count(*) > 1
), repeated_stems AS (
  SELECT track, lang, stem_key
  FROM valid
  GROUP BY track, lang, stem_key
  HAVING count(DISTINCT options_key) > 1
)
SELECT
  (SELECT count(*) FROM rows) AS total_rows,
  (SELECT count(*) FROM rows WHERE duplicate_hash IS NULL) AS missing_hash,
  (SELECT count(*) FROM rows WHERE duplicate_hash ~ '^[0-9a-f]{8}$') AS legacy_32bit,
  (SELECT count(*) FROM rows WHERE duplicate_hash ~ '^[0-9a-f]{32}$') AS legacy_md5,
  (SELECT count(*) FROM rows WHERE duplicate_hash IS NOT NULL
      AND duplicate_hash !~ '^([0-9a-f]{8}|[0-9a-f]{32})$') AS other_hash_formats,
  (SELECT count(*) FROM keys) - (SELECT count(*) FROM valid) AS invalid_language_records,
  (SELECT count(*) FROM duplicates) AS duplicate_language_groups,
  (SELECT count(*) FROM duplicates WHERE answer_count > 1) AS conflicting_answer_groups,
  (SELECT count(*) FROM repeated_stems) AS same_stem_different_options_groups;

ROLLBACK;
