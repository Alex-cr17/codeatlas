import { requireUser } from '@/lib/auth/requireUser';
import { withAuthDb } from '@/lib/db/withAuthDb';
import { createHabit, getHabits } from '@/lib/db/queries/habits';
import { createHabitSchema } from '@/lib/validation/habitSchemas';
import { ok, fail, created } from '@/lib/api/responses';
import { getActiveTenantId } from '@/lib/tenants/activeTenant';

export async function GET() {
  const { user, session } = await requireUser();

  if (!user || !session) {
    return fail('UNAUTHENTICATED', 'Authentication required', 401);
  }

  try {
    const activeTenantId = await getActiveTenantId();
    if (!activeTenantId) {
      return fail('BAD_REQUEST', 'No active tenant selected', 400);
    }

    const habits = await withAuthDb(session.access_token, (db) =>
      getHabits(db, activeTenantId)
    );
    return ok(habits);
  } catch (error) {
    console.error('[GET /api/habits]', error);
    return fail('INTERNAL_SERVER_ERROR', 'Failed to fetch habits', 500);
  }
}

export async function POST(req: Request) {
  const { user, session } = await requireUser();

  if (!user || !session) {
    return fail('UNAUTHENTICATED', 'Authentication required', 401);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail('INVALID_JSON', 'Invalid JSON body', 400);
  }

  const parsed = createHabitSchema.safeParse(body);
  if (!parsed.success) {
    return fail('VALIDATION_ERROR', 'Invalid request body', 400);
  }

  try {
    const activeTenantId = await getActiveTenantId();
    if (!activeTenantId) {
      return fail('BAD_REQUEST', 'No active tenant selected', 400);
    }

    const habit = await withAuthDb(session.access_token, (db) =>
      createHabit(db, { ...parsed.data, tenantId: activeTenantId })
    );

    return created(habit);
  } catch (error) {
    console.error('[POST /api/habits]', error);
    return fail('INTERNAL_SERVER_ERROR', 'Failed to create habit', 500);
  }
}
