'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchHabits,
  fetchHabit,
  createHabit,
  updateHabit,
  deleteHabit,
  type Habit,
} from '@/lib/api/client/habits';
import type { CreateHabitInput, UpdateHabitInput } from '@/lib/validation/habitSchemas';
import { useAppStore } from '@/store/appStore';

export const habitKeys = {
  all: (tenantId: string | null) => ['habits', tenantId] as const,
  detail: (tenantId: string | null, id: string) => ['habits', tenantId, 'detail', id] as const,
};

export function useHabits() {
  const activeTenant = useAppStore((s) => s.activeTenant);

  return useQuery({
    queryKey: habitKeys.all(activeTenant?.id ?? null),
    queryFn: fetchHabits,
    enabled: !!activeTenant,
  });
}

export function useHabit(id: string) {
  const activeTenant = useAppStore((s) => s.activeTenant);
  return useQuery({
    queryKey: habitKeys.detail(activeTenant?.id ?? null, id),
    queryFn: () => fetchHabit(id),
    enabled: !!id && !!activeTenant,
  });
}

export function useCreateHabit() {
  const queryClient = useQueryClient();
  const activeTenant = useAppStore((s) => s.activeTenant);

  return useMutation({
    mutationFn: (input: CreateHabitInput) => createHabit(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: habitKeys.all(activeTenant?.id ?? null) });
    },
  });
}

export function useUpdateHabit() {
  const queryClient = useQueryClient();
  const activeTenant = useAppStore((s) => s.activeTenant);

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateHabitInput }) =>
      updateHabit(id, input),
    onSuccess: (data: Habit) => {
      queryClient.invalidateQueries({ queryKey: habitKeys.all(activeTenant?.id ?? null) });
      queryClient.invalidateQueries({
        queryKey: habitKeys.detail(activeTenant?.id ?? null, data.id),
      });
    },
  });
}

export function useDeleteHabit() {
  const queryClient = useQueryClient();
  const activeTenant = useAppStore((s) => s.activeTenant);

  return useMutation({
    mutationFn: (id: string) => deleteHabit(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: habitKeys.all(activeTenant?.id ?? null) });
    },
  });
}
