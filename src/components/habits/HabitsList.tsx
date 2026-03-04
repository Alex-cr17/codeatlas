'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HabitCard } from './HabitCard';
import { useHabits, useDeleteHabit } from '@/hooks/useHabits';
import { useAppStore } from '@/store/appStore';
import { useConfirm } from '@/hooks/useConfirm';
import { openDialog } from '@/store/useDialogStore';
import { DIALOG_TYPES, ToastType } from '@/utils/constants';
import type { Habit } from '@/lib/api/client/habits';

export function HabitsList() {
  const { data: habits, isLoading, error } = useHabits();
  const deleteMutation = useDeleteHabit();
  const { showToast } = useAppStore();
  const confirm = useConfirm();

  const handleCreate = () => {
    openDialog(DIALOG_TYPES.HABIT.CREATE);
  };

  const handleEdit = (habit: Habit) => {
    openDialog(DIALOG_TYPES.HABIT.EDIT, { habit });
  };

  const handleDelete = async (id: string) => {
    const confirmed = await confirm({
      title: 'Delete habit?',
      description: 'This action cannot be undone.',
      confirmText: 'Delete',
      destructive: true,
    });

    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(id);
      showToast('Habit deleted', ToastType.Success);
    } catch {
      showToast('Error', ToastType.Error, 'Failed to delete habit');
    }
  };

  if (isLoading) {
    return <div className="text-muted-foreground">Loading habits...</div>;
  }

  if (error) {
    return <div className="text-destructive">Failed to load habits</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">My Habits</h2>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" />
          Add Habit
        </Button>
      </div>

      {habits?.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <p>No habits yet. Create your first habit to get started!</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {habits?.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
