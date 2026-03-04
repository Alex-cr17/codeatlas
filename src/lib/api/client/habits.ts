import type { CreateHabitInput, UpdateHabitInput } from '@/lib/validation/habitSchemas';

export type Habit = {
  id: string;
  tenantId: string;
  name: string;
  description: string | null;
  targetPerDay: number;
  isActive: boolean;
  createdAt: string;
};

export async function fetchHabits(): Promise<Habit[]> {
  const res = await fetch('/api/habits', { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch habits');
  const json = await res.json();
  return json.data ?? [];
}

export async function fetchHabit(id: string): Promise<Habit> {
  const res = await fetch(`/api/habits/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch habit');
  const json = await res.json();
  return json.data;
}

export async function createHabit(input: CreateHabitInput): Promise<Habit> {
  const res = await fetch('/api/habits', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error('Failed to create habit');
  const json = await res.json();
  return json.data;
}

export async function updateHabit(id: string, input: UpdateHabitInput): Promise<Habit> {
  const res = await fetch(`/api/habits/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error('Failed to update habit');
  const json = await res.json();
  return json.data;
}

export async function deleteHabit(id: string): Promise<void> {
  const res = await fetch(`/api/habits/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete habit');
}
