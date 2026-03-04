# Database Migrations

## Core Migrations (DO NOT DELETE)

| File | Purpose |
|------|---------|
| `0001_auth_trigger_handle_new_user.sql` | RLS policies for multi-tenant security |
| `0002_rls_policies.sql` | Auto-creates user + tenant on signup |

**Deleting these files will break authentication and data isolation.**

## Migration Workflow

### Step 1: Create/modify schema
```
src/lib/db/schema/{entity}.ts
```
All business entities must have `tenantId` field.

### Step 2: Generate migration
```bash
npm run db:generate
```
This creates a new SQL file in `supabase/migrations/`.

### Step 3: Add RLS policies
Open the generated file and add RLS policies after table creation:

```sql
ALTER TABLE {entity} ENABLE ROW LEVEL SECURITY;

CREATE POLICY "{entity}_select" ON {entity} FOR SELECT USING (
  EXISTS (SELECT 1 FROM tenant_users WHERE tenant_id = {entity}.tenant_id AND user_id = auth.uid())
);

CREATE POLICY "{entity}_insert" ON {entity} FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM tenant_users WHERE tenant_id = {entity}.tenant_id AND user_id = auth.uid())
);

CREATE POLICY "{entity}_update" ON {entity} FOR UPDATE USING (
  EXISTS (SELECT 1 FROM tenant_users WHERE tenant_id = {entity}.tenant_id AND user_id = auth.uid())
) WITH CHECK (
  EXISTS (SELECT 1 FROM tenant_users WHERE tenant_id = {entity}.tenant_id AND user_id = auth.uid())
);

CREATE POLICY "{entity}_delete" ON {entity} FOR DELETE USING (
  EXISTS (SELECT 1 FROM tenant_users WHERE tenant_id = {entity}.tenant_id AND user_id = auth.uid())
);
```

### Step 4: Apply migration
```bash
npm run db:migrate
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run db:generate` | Generate migration from schema changes |
| `npm run db:migrate` | Apply pending migrations to database |
