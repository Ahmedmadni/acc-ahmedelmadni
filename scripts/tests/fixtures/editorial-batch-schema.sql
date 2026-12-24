-- Isolated test fixture: relevant columns and RLS from committed knowledge migrations.
-- Never run this fixture against an existing database.
CREATE TABLE public.kb_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text UNIQUE NOT NULL,
  name_ar text NOT NULL, name_en text NOT NULL, icon text NOT NULL DEFAULT 'BookOpen', sort_order int NOT NULL DEFAULT 0
);
CREATE TYPE public.article_status AS ENUM ('draft','pending_review','approved','published','rejected');
CREATE TABLE public.kb_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text UNIQUE NOT NULL,
  category_id uuid NOT NULL REFERENCES public.kb_categories(id),
  title_ar text NOT NULL, title_en text NOT NULL, excerpt_ar text NOT NULL, excerpt_en text NOT NULL,
  content_ar jsonb NOT NULL DEFAULT '[]', content_en jsonb, author_name text NOT NULL DEFAULT 'Ahmed Elmadani',
  author_title text DEFAULT 'Senior Accounting Consultant', featured_image text,
  published_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
  reading_minutes int NOT NULL DEFAULT 5, faq jsonb NOT NULL DEFAULT '[]', faq_en jsonb,
  "references" jsonb NOT NULL DEFAULT '[]', keywords text[] NOT NULL DEFAULT '{}', is_featured boolean NOT NULL DEFAULT false,
  status public.article_status NOT NULL DEFAULT 'published', meta_title text, meta_description text,
  external_sources jsonb NOT NULL DEFAULT '[]', generation_source text NOT NULL DEFAULT 'manual', content_hash text
);
CREATE TABLE public.kb_internal_links (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), article_id uuid NOT NULL REFERENCES public.kb_articles(id),
 target_article_id uuid NOT NULL REFERENCES public.kb_articles(id), anchor_text text NOT NULL
);
CREATE ROLE editorial_fixture_anon NOLOGIN;
GRANT USAGE ON SCHEMA public TO editorial_fixture_anon;
GRANT SELECT ON public.kb_articles,public.kb_categories,public.kb_internal_links TO editorial_fixture_anon;
ALTER TABLE public.kb_articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY articles_read_published ON public.kb_articles FOR SELECT TO public USING (status='published');
ALTER TABLE public.kb_internal_links ENABLE ROW LEVEL SECURITY;
-- The committed drizzle hardening leaves no public-read policy on the link registry.
INSERT INTO public.kb_categories(slug,name_ar,name_en) VALUES
 ('ifrs','معايير IFRS','IFRS'),('vat','ضريبة القيمة المضافة','VAT'),('financial-accounting','المحاسبة المالية','Financial accounting');
-- Synthetic legacy record, deliberately unchanged by the batch.
INSERT INTO public.kb_articles(slug,category_id,title_ar,title_en,excerpt_ar,excerpt_en)
VALUES ('existing-fixture-article',(SELECT id FROM public.kb_categories WHERE slug='ifrs'),'مقال موجود','Existing article','محتوى سابق','Existing content');
INSERT INTO public.kb_articles(slug,category_id,title_ar,title_en,excerpt_ar,excerpt_en)
SELECT t.slug,c.id,t.title_ar,t.slug,'وصف تجريبي','Synthetic fixture'
FROM (VALUES ('ifrs-18','ifrs','معيار IFRS 18'),('vat-return-common-mistakes','vat','أخطاء الإقرار'),('construction-accounting-percentage-of-completion','financial-accounting','محاسبة المقاولات')) AS t(slug,cat,title_ar)
JOIN public.kb_categories c ON c.slug=t.cat;
