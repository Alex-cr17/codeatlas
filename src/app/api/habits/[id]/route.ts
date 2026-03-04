import { requireUser } from '@/lib/auth/requireUser';
import { withAuthDb } from '@/lib/db/withAuthDb';
import { getHabitById, updateHabit, deleteHabit } from '@/lib/db/queries/habits';
import { updateHabitSchema } from '@/lib/validation/habitSchemas';
import { ok, fail, notFound } from '@/lib/api/responses';
import { getActiveTenantId } from '@/lib/tenants/activeTenant';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { user, session } = await requireUser();

  if (!user || !session) {
    return fail('UNAUTHENTICATED', 'Authentication required', 401);
  }

  try {
    const { id } = await params;
    const activeTenantId = await getActiveTenantId();
    if (!activeTenantId) {
      return fail('BAD_REQUEST', 'No active tenant selected', 400);
    }
    const habit = await withAuthDb(session.access_token, (db) =>
      getHabitById(db, id, activeTenantId)
    );

    if (!habit) {
      return notFound('Habit not found');
    }

    return ok(habit);
  } catch (error) {
    console.error('[GET /api/habits/[id]]', error);
    return fail('INTERNAL_SERVER_ERROR', 'Failed to fetch habit', 500);
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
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

  const parsed = updateHabitSchema.safeParse(body);
  if (!parsed.success) {
    return fail('VALIDATION_ERROR', 'Invalid request body', 400);
  }

  try {
    const { id } = await params;
    const activeTenantId = await getActiveTenantId();
    if (!activeTenantId) {
      return fail('BAD_REQUEST', 'No active tenant selected', 400);
    }
    const existing = await withAuthDb(session.access_token, (db) =>
      getHabitById(db, id, activeTenantId)
    );

    if (!existing) {
      return notFound('Habit not found');
    }

    const updated = await withAuthDb(session.access_token, (db) =>
      updateHabit(db, id, activeTenantId, parsed.data)
    );

    return ok(updated);
  } catch (error) {
    console.error('[PUT /api/habits/[id]]', error);
    return fail('INTERNAL_SERVER_ERROR', 'Failed to update habit', 500);
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { user, session } = await requireUser();

  if (!user || !session) {
    return fail('UNAUTHENTICATED', 'Authentication required', 401);
  }

  try {
    const { id } = await params;
    const activeTenantId = await getActiveTenantId();
    if (!activeTenantId) {
      return fail('BAD_REQUEST', 'No active tenant selected', 400);
    }
    const existing = await withAuthDb(session.access_token, (db) =>
      getHabitById(db, id, activeTenantId)
    );

    if (!existing) {
      return notFound('Habit not found');
    }

    await withAuthDb(session.access_token, (db) =>
      deleteHabit(db, id, activeTenantId)
    );

    return ok({ message: 'Habit deleted successfully' });
  } catch (error) {
    console.error('[DELETE /api/habits/[id]]', error);
    return fail('INTERNAL_SERVER_ERROR', 'Failed to delete habit', 500);
  }
}
