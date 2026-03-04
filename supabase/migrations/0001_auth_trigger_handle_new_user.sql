-- =============================================================================
-- DO NOT DELETE THIS FILE - Core RLS policies for multi-tenancy security
-- =============================================================================
-- This migration enables Row Level Security on all core tables.
-- Without these policies, data isolation between tenants will NOT work.
-- =============================================================================

-- Enable RLS
alter table users enable row level security;
alter table tenants enable row level security;
alter table tenant_users enable row level security;

-- USERS
create policy "users_select_own" on users
for select using (id = auth.uid());

create policy "users_insert_self" on users
for insert with check (id = auth.uid());

create policy "users_update_self" on users
for update using (id = auth.uid())
    with check (id = auth.uid());

-- TENANTS
create policy "tenants_select_member" on tenants
for select using (
  exists (
    select 1 from tenant_users
    where tenant_users.tenant_id = tenants.id
      and tenant_users.user_id = auth.uid()
  )
);

create policy "tenants_insert_authenticated" on tenants
for insert with check (auth.uid() is not null);

-- TENANT_USERS
create policy "tenant_users_select_self" on tenant_users
for select using (user_id = auth.uid());

create policy "tenant_users_insert_owner" on tenant_users
for insert with check (
  exists (
    select 1 from tenant_users tu
    where tu.tenant_id = tenant_users.tenant_id
      and tu.user_id = auth.uid()
      and tu.role = 'owner'
  )
);

create policy "tenant_users_update_owner" on tenant_users
for update using (
  exists (
    select 1 from tenant_users tu
    where tu.tenant_id = tenant_users.tenant_id
      and tu.user_id = auth.uid()
      and tu.role = 'owner'
  )
) with check (
  exists (
    select 1 from tenant_users tu
    where tu.tenant_id = tenant_users.tenant_id
      and tu.user_id = auth.uid()
      and tu.role = 'owner'
  )
);

create policy "tenant_users_delete_owner" on tenant_users
for delete using (
  exists (
    select 1 from tenant_users tu
    where tu.tenant_id = tenant_users.tenant_id
      and tu.user_id = auth.uid()
      and tu.role = 'owner'
  )
);

-- HABITS
alter table habits enable row level security;

create policy "habits_select" on habits
for select using (
  exists (
    select 1 from tenant_users
    where tenant_users.tenant_id = habits.tenant_id
      and tenant_users.user_id = auth.uid()
  )
);

create policy "habits_insert" on habits
for insert with check (
  exists (
    select 1 from tenant_users
    where tenant_users.tenant_id = habits.tenant_id
      and tenant_users.user_id = auth.uid()
  )
);

create policy "habits_update" on habits
for update using (
  exists (
    select 1 from tenant_users
    where tenant_users.tenant_id = habits.tenant_id
      and tenant_users.user_id = auth.uid()
  )
) with check (
  exists (
    select 1 from tenant_users
    where tenant_users.tenant_id = habits.tenant_id
      and tenant_users.user_id = auth.uid()
  )
);

create policy "habits_delete" on habits
for delete using (
  exists (
    select 1 from tenant_users
    where tenant_users.tenant_id = habits.tenant_id
      and tenant_users.user_id = auth.uid()
  )
);
