/*
# Extended Admin Tables

Adds tables needed for the expanded admin panel:
- `site_settings`: stores hero text, company name, tagline, SEO meta, footer text
- `founder_info`: stores founder bio, photo URL, social links, personal story
- `blog_posts`: blog management
- `media_library`: uploaded media metadata

Also adds `email` and `phone` columns to contact_info if missing.
*/

-- ─── site_settings ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL DEFAULT 'NEOTASKER',
  tagline text NOT NULL DEFAULT 'Advanced Multi-Tasking Platform',
  hero_subtitle text DEFAULT 'Building the future of work through AI-driven automation.',
  meta_title text DEFAULT 'NEOTASKER TECHNOLOGIES',
  meta_description text DEFAULT 'Advanced Multi-Tasking Platform built by Amar Maurya.',
  meta_keywords text DEFAULT 'neotasker, AI, automation, cyber security, web development',
  favicon_url text,
  google_verification text,
  footer_text text DEFAULT 'Advanced Multi-Tasking Platform',
  footer_copyright text DEFAULT 'All rights reserved.',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "site_settings_select_public" ON site_settings;
CREATE POLICY "site_settings_select_public" ON site_settings
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "site_settings_update_admin" ON site_settings;
CREATE POLICY "site_settings_update_admin" ON site_settings
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "site_settings_insert_admin" ON site_settings;
CREATE POLICY "site_settings_insert_admin" ON site_settings
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "site_settings_delete_admin" ON site_settings;
CREATE POLICY "site_settings_delete_admin" ON site_settings
  FOR DELETE TO authenticated USING (public.is_admin());

-- ─── founder_info ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS founder_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Amar Maurya',
  title text DEFAULT 'Founder & CEO',
  photo_url text,
  bio text DEFAULT 'Amar Maurya is the founder of NEOTASKER TECHNOLOGIES. Passionate about AI, Automation, Cyber Security and Digital Innovation.',
  personal_story text,
  skills jsonb DEFAULT '["AI & Automation","Cyber Security","Web Development","Cloud Solutions"]',
  stats jsonb DEFAULT '{"projects":50,"technologies":20,"clients":30}',
  timeline jsonb DEFAULT '[]',
  social_instagram text DEFAULT 'neotasker',
  social_linkedin text,
  social_telegram text,
  social_github text,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE founder_info ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "founder_info_select_public" ON founder_info;
CREATE POLICY "founder_info_select_public" ON founder_info
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "founder_info_update_admin" ON founder_info;
CREATE POLICY "founder_info_update_admin" ON founder_info
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "founder_info_insert_admin" ON founder_info;
CREATE POLICY "founder_info_insert_admin" ON founder_info
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "founder_info_delete_admin" ON founder_info;
CREATE POLICY "founder_info_delete_admin" ON founder_info
  FOR DELETE TO authenticated USING (public.is_admin());

-- ─── blog_posts ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text,
  content text,
  cover_url text,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "blog_select_public" ON blog_posts;
CREATE POLICY "blog_select_public" ON blog_posts
  FOR SELECT TO anon, authenticated USING (published = true);

DROP POLICY IF EXISTS "blog_insert_admin" ON blog_posts;
CREATE POLICY "blog_insert_admin" ON blog_posts
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "blog_update_admin" ON blog_posts;
CREATE POLICY "blog_update_admin" ON blog_posts
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "blog_delete_admin" ON blog_posts;
CREATE POLICY "blog_delete_admin" ON blog_posts
  FOR DELETE TO authenticated USING (public.is_admin());

-- ─── media_library ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS media_library (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  url text NOT NULL,
  type text NOT NULL DEFAULT 'image',
  size_bytes integer,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE media_library ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "media_select_admin" ON media_library;
CREATE POLICY "media_select_admin" ON media_library
  FOR SELECT TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "media_insert_admin" ON media_library;
CREATE POLICY "media_insert_admin" ON media_library
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "media_delete_admin" ON media_library;
CREATE POLICY "media_delete_admin" ON media_library
  FOR DELETE TO authenticated USING (public.is_admin());

-- ─── Seed defaults ────────────────────────────────────────────
INSERT INTO site_settings (company_name, tagline)
SELECT 'NEOTASKER', 'Advanced Multi-Tasking Platform'
WHERE NOT EXISTS (SELECT 1 FROM site_settings);

INSERT INTO founder_info (name, title)
SELECT 'Amar Maurya', 'Founder & CEO'
WHERE NOT EXISTS (SELECT 1 FROM founder_info);

-- ─── Add name column to user_requests ─────────────────────────
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='user_requests' AND column_name='name') THEN
    ALTER TABLE user_requests ADD COLUMN name text;
  END IF;
END $$;
