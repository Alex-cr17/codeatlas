-- =============================================================================
-- DO NOT DELETE THIS FILE - Auto-creates user record and tenant on signup
-- =============================================================================
-- This trigger runs when a user signs up via Supabase Auth.
-- It creates:
--   1. A record in public.users (synced with auth.users)
--   2. A personal tenant (workspace) for the user
--   3. The user as owner of that tenant
-- Without this trigger, new users will have no tenant and all queries fail.
-- =============================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  new_tenant_id uuid;
  tenant_name text;
BEGIN
  tenant_name := split_part(NEW.email, '@', 1) || '''s Workspace';

  INSERT INTO public.users (id, email, created_at)
  VALUES (NEW.id, NEW.email, NOW())
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.tenants (name, created_at)
  VALUES (tenant_name, NOW())
  RETURNING id INTO new_tenant_id;

  INSERT INTO public.tenant_users (tenant_id, user_id, role, created_at)
  VALUES (new_tenant_id, NEW.id, 'owner', NOW());

  RETURN NEW;

EXCEPTION
  WHEN OTHERS THEN
    RAISE WARNING 'handle_new_user() failed for user %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
