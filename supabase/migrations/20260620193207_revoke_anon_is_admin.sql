/*
# Revoke anon execute on is_admin()

The is_admin() function was inadvertently granted to the anon role
via Supabase's default role inheritance. Anon users should never be
able to call this function directly. Only authenticated users need it
(it is called internally by RLS policies on write operations).

This migration:
- Revokes EXECUTE on is_admin() from the anon role
- Confirms authenticated still has EXECUTE (required for write policies)
*/

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM anon;
-- Keep authenticated grant (needed for RLS policy evaluation)
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
