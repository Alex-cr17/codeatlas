import { habits } from '../schema/habits';
import { and, desc, eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';

export async function getHabits(db: NodePgDatabase<Record<string, unknown>>, tenantId: string) {
  return db
    .select()
    .from(habits)
    .where(eq(habits.tenantId, tenantId))
    .orderBy(desc(habits.createdAt));
}

export async function getHabitById(
  db: NodePgDatabase<Record<string, unknown>>,
  id: string,
  tenantId: string
) {
  const result = await db
    .select()
    .from(habits)
    .where(and(eq(habits.id, id), eq(habits.tenantId, tenantId)))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function createHabit(
  db: NodePgDatabase<Record<string, unknown>>,
  input: {
    name: string;
    description?: string;
    targetPerDay?: number;
    tenantId: string;
  }
) {
  const [habit] = await db
    .insert(habits)
    .values(input)
    .returning();

  return habit;
}

export async function updateHabit(
  db: NodePgDatabase<Record<string, unknown>>,
  id: string,
  tenantId: string,
  input: {
    name?: string;
    description?: string;
    targetPerDay?: number;
    isActive?: boolean;
  }
) {
  const result = await db
    .update(habits)
    .set(input)
    .where(and(eq(habits.id, id), eq(habits.tenantId, tenantId)))
    .returning();

  return result.length > 0 ? result[0] : null;
}

export async function deleteHabit(
  db: NodePgDatabase<Record<string, unknown>>,
  id: string,
  tenantId: string
) {
  const result = await db
    .delete(habits)
    .where(and(eq(habits.id, id), eq(habits.tenantId, tenantId)));

  return result.rowCount;
}
