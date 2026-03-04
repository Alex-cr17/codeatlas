'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { HabitForm } from '@/components/habits/HabitForm';
import { useDialogStore, closeDialog } from '@/store/useDialogStore';
import { useCreateHabit, useUpdateHabit } from '@/hooks/useHabits';
import { useAppStore } from '@/store/appStore';
import { DIALOG_TYPES, ToastType } from '@/utils/constants';
import type { CreateHabitInput } from '@/lib/validation/habitSchemas';
import type { Habit } from '@/lib/api/client/habits';

export function HabitDialog() {
  const { dialog } = useDialogStore();
  const { type, isOpen, props } = dialog;
  const { showToast } = useAppStore();

  const createMutation = useCreateHabit();
  const updateMutation = useUpdateHabit();

  const isCreate = type === DIALOG_TYPES.HABIT.CREATE;
  const isEdit = type === DIALOG_TYPES.HABIT.EDIT;
  const habit = props?.habit as Habit | undefined;

  if (!isOpen || (!isCreate && !isEdit)) return null;

  const handleSubmit = async (data: CreateHabitInput) => {
    try {
      if (isEdit && habit) {
        await updateMutation.mutateAsync({ id: habit.id, input: data });
        showToast('Habit updated', ToastType.Success, `"${data.name}" has been updated`);
      } else {
        await createMutation.mutateAsync(data);
        showToast('Habit created', ToastType.Success, `"${data.name}" has been added`);
      }
      closeDialog();
    } catch {
      showToast('Error', ToastType.Error, 'Failed to save habit');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeDialog()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Habit' : 'Create Habit'}</DialogTitle>
        </DialogHeader>
        <HabitForm
          habit={isEdit ? habit : null}
          onSubmit={handleSubmit}
          onCancel={closeDialog}
          isLoading={createMutation.isPending || updateMutation.isPending}
        />
      </DialogContent>
    </Dialog>
  );
}
