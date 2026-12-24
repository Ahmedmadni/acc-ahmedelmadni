DO $$
DECLARE count_batch integer;
BEGIN
 SELECT count(*) INTO count_batch FROM public.kb_articles WHERE generation_source='editorial' AND slug IN (
 'ifrs18-ias7-cash-flow-transition-bridge','zatca-electronic-credit-note-vat-reconciliation',
 'ifrs15-construction-change-orders-claims','ias16-equipment-major-inspection-component-replacement');
 IF count_batch <> 4 THEN RAISE EXCEPTION 'expected exactly four new article rows, got %', count_batch; END IF;
 IF (SELECT count(*) FROM public.kb_internal_links) <> 3 THEN RAISE EXCEPTION 'internal links missing or duplicated'; END IF;
 IF EXISTS (SELECT 1 FROM public.kb_internal_links l JOIN public.kb_articles a ON a.id=l.article_id JOIN public.kb_articles b ON b.id=l.target_article_id WHERE a.category_id <> b.category_id) THEN RAISE EXCEPTION 'cross-category registry link'; END IF;
 IF EXISTS (SELECT 1 FROM public.kb_articles WHERE generation_source='editorial' AND status <> 'pending_review') THEN
   RAISE EXCEPTION 'editorial draft exposed or incorrectly staged';
 END IF;
 IF (SELECT count(*) FROM public.kb_articles) <> 8 THEN RAISE EXCEPTION 're-running seed added rows'; END IF;
 IF NOT EXISTS (SELECT 1 FROM public.kb_articles WHERE slug='existing-fixture-article' AND title_en='Existing article' AND status='published') THEN
   RAISE EXCEPTION 'legacy row changed';
 END IF;
 IF EXISTS (SELECT 1 FROM public.kb_articles WHERE generation_source='editorial' AND (
   jsonb_array_length(content_ar)<5 OR jsonb_array_length(content_en)<5 OR jsonb_array_length("references")<2 OR jsonb_array_length(external_sources)<1
 )) THEN RAISE EXCEPTION 'missing content or sources'; END IF;
END $$;
SET ROLE editorial_fixture_anon;
DO $$
BEGIN
 IF (SELECT count(*) FROM public.kb_articles) <> 4 THEN RAISE EXCEPTION 'public RLS draft leak'; END IF;
 IF (SELECT count(*) FROM public.kb_internal_links) <> 0 THEN RAISE EXCEPTION 'private registry leak'; END IF;
END $$;
RESET ROLE;
-- Test local publication by reviewer only. This fixture database is disposable.
UPDATE public.kb_articles SET status='published' WHERE generation_source='editorial';
SET ROLE editorial_fixture_anon;
DO $$
BEGIN
 IF (SELECT count(*) FROM public.kb_articles WHERE generation_source='editorial') <> 4 THEN RAISE EXCEPTION 'approved local fixture not visible'; END IF;
END $$;
RESET ROLE;
