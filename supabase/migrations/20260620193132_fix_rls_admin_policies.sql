/*
# Fix Row Level Security — Admin-Gated Policies

## Summary
Replaces all insecure RLS policies across every table with a proper
admin-only write model. Introduces an `admin_users` lookup table and a
`SECURITY DEFINER` helper function `is_admin()` so write operations are
gated on a real identity check, not the weak `auth.role()` or `USING(true)`.

## Problems Fixed
1. `FOR ALL` policies — replaced with 4 explicit per-verb policies on each
   table (SELECT / INSERT / UPDATE / DELETE) so there is no ambiguity.
2. `auth.role() = 'authenticated'` — this evaluates to true for EVERY signed-in
   user, not just the admin. Replaced with `is_admin()` which checks the
   authenticated user's UID against the `admin_users` table.
3. `USING (true)` on write policies — allows any authenticated user to
   mutate data. Fixed: all write policies now check `is_admin()`.
4. `anon` + `authenticated` on INSERT for non-public tables — removed.

## New Objects
- `public.admin_users` table: stores admin UIDs. RLS-protected so only
  the service-role key (never exposed to clients) can insert rows.
- `public.is_admin()` function: SECURITY DEFINER, reads `admin_users`
  with elevated privileges so the anon key cannot enumerate the table.

## Access Matrix After Migration
| Table           | anon SELECT | auth SELECT | anon INSERT | auth INSERT | UPDATE | DELETE |
|-----------------|-------------|-------------|-------------|-------------|--------|--------|
| services        | yes (all)   | yes         | no          | admin only  | admin  | admin  |
| projects        | yes (all)   | yes         | no          | admin only  | admin  | admin  |
| notifications   | yes (active)| yes         | no          | admin only  | admin  | admin  |
| announcements   | yes (active)| yes         | no          | admin only  | admin  | admin  |
| contact_info    | yes (all)   | yes         | no          | admin only  | admin  | admin  |
| theme_settings  | yes (all)   | yes         | no          | admin only  | admin  | admin  |
| user_requests   | no          | admin only  | yes (anon)  | yes (auth)  | admin  | admin  |
| admin_users     | no          | no          | no          | no          | no     | no     |

## Notes
- The `admin_users` table has RLS enabled with NO policies — it is
  completely inaccessible via the anon/service key. `is_admin()` runs as
  the function owner (elevated) so it can still read it.
- To register an admin: after the user signs up through Supabase Auth,
  insert their `auth.uid()` into `admin_users` via the Supabase dashboard
  or a one-time service-role script.
- Public SELECT on content tables uses `TO anon, authenticated` so the
  landing page works without any auth session.
- `user_requests` anonymous INSERT has `WITH CHECK (true)` — acceptable
  because the form is intentionally public. No SELECT/UPDATE/DELETE is
  granted to anonymous users.
*/

-- ============================================================
-- 1. Admin users lookup table
-- ============================================================
CREATE TABLE IF NOT EXISTS admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Lock it down completely — no client-side access at all
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- No policies means no client (anon or authenticated) can touch it.
-- is_admin() below runs SECURITY DEFINER so it can still read it.

-- ============================================================
-- 2. is_admin() helper — runs with elevated privileges
-- ============================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

-- Revoke direct execution from public; only DB owner / service role
-- can grant it, but anon/authenticated callers go through RLS-checked
-- tables which call is_admin() internally.
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- ============================================================
-- 3. SERVICES — drop all old policies, create clean set
-- ============================================================
DROP POLICY IF EXISTS "services_read_public"  ON services;
DROP POLICY IF EXISTS "services_write_admin"  ON services;

-- Public can read all services (landing page)
CREATE POLICY "services_select_public"
  ON services FOR SELECT
  TO anon, authenticated
  USING (true);

-- Only the admin can create services
CREATE POLICY "services_insert_admin"
  ON services FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

-- Only the admin can edit services
CREATE POLICY "services_update_admin"
  ON services FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Only the admin can delete services
CREATE POLICY "services_delete_admin"
  ON services FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================================
-- 4. PROJECTS — drop all old policies, create clean set
-- ============================================================
DROP POLICY IF EXISTS "projects_read_public"  ON projects;
DROP POLICY IF EXISTS "projects_write_admin"  ON projects;

CREATE POLICY "projects_select_public"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "projects_insert_admin"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "projects_update_admin"
  ON projects FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "projects_delete_admin"
  ON projects FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================================
-- 5. NOTIFICATIONS — drop all old policies, create clean set
-- ============================================================
DROP POLICY IF EXISTS "notif_read_public"  ON notifications;
DROP POLICY IF EXISTS "notif_all_admin"    ON notifications;

-- Public sees only active notifications (dashboard widget)
CREATE POLICY "notifications_select_public"
  ON notifications FOR SELECT
  TO anon, authenticated
  USING (active = true);

CREATE POLICY "notifications_insert_admin"
  ON notifications FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "notifications_update_admin"
  ON notifications FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "notifications_delete_admin"
  ON notifications FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================================
-- 6. ANNOUNCEMENTS — drop all old policies, create clean set
-- ============================================================
DROP POLICY IF EXISTS "ann_read_public"  ON announcements;
DROP POLICY IF EXISTS "ann_all_admin"    ON announcements;

CREATE POLICY "announcements_select_public"
  ON announcements FOR SELECT
  TO anon, authenticated
  USING (active = true);

CREATE POLICY "announcements_insert_admin"
  ON announcements FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "announcements_update_admin"
  ON announcements FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "announcements_delete_admin"
  ON announcements FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================================
-- 7. CONTACT INFO — drop all old policies, create clean set
-- ============================================================
DROP POLICY IF EXISTS "contact_read_public"  ON contact_info;
DROP POLICY IF EXISTS "contact_write_admin"  ON contact_info;

-- Public can read contact details (Contact section)
CREATE POLICY "contact_info_select_public"
  ON contact_info FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "contact_info_insert_admin"
  ON contact_info FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "contact_info_update_admin"
  ON contact_info FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "contact_info_delete_admin"
  ON contact_info FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================================
-- 8. THEME SETTINGS — drop all old policies, create clean set
-- ============================================================
DROP POLICY IF EXISTS "theme_read_public"  ON theme_settings;
DROP POLICY IF EXISTS "theme_write_admin"  ON theme_settings;

CREATE POLICY "theme_settings_select_public"
  ON theme_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "theme_settings_insert_admin"
  ON theme_settings FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "theme_settings_update_admin"
  ON theme_settings FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "theme_settings_delete_admin"
  ON theme_settings FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================================
-- 9. USER REQUESTS — drop all old policies, create clean set
-- ============================================================
DROP POLICY IF EXISTS "requests_insert_public"  ON user_requests;
DROP POLICY IF EXISTS "requests_read_admin"     ON user_requests;
DROP POLICY IF EXISTS "requests_update_admin"   ON user_requests;
DROP POLICY IF EXISTS "requests_delete_admin"   ON user_requests;

-- Anonymous visitors can submit the Get Started form — intentionally public
CREATE POLICY "user_requests_insert_public"
  ON user_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only admin can read submissions
CREATE POLICY "user_requests_select_admin"
  ON user_requests FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- Only admin can update status
CREATE POLICY "user_requests_update_admin"
  ON user_requests FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Only admin can delete requests
CREATE POLICY "user_requests_delete_admin"
  ON user_requests FOR DELETE
  TO authenticated
  USING (public.is_admin());
