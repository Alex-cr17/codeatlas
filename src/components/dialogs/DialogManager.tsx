'use client';

import { useDialogStore } from '@/store/useDialogStore';
import { DIALOG_TYPES } from '@/utils/constants';
import { HabitDialog } from './HabitDialog';

/**
 * Global Dialog Manager
 * 
 * Renders dialogs based on the current dialog state in Zustand store.
 * 
 * Usage:
 *   import { openDialog, closeDialog } from '@/store/useDialogStore';
 *   
 *   // Open dialog
 *   openDialog(DIALOG_TYPES.HABIT.CREATE);
 *   openDialog(DIALOG_TYPES.HABIT.EDIT, { habit: habitData });
 *   
 *   // Close dialog
 *   closeDialog();
 * 
 * Adding new dialogs:
 *   1. Add type to DIALOG_TYPES in utils/constants.ts
 *   2. Create dialog component in components/dialogs/
 *   3. Add case to switch below
 */
export function DialogManager() {
  const { dialog } = useDialogStore();
  const { type, isOpen } = dialog;

  if (!isOpen || !type) return null;

  switch (type) {
    case DIALOG_TYPES.HABIT.CREATE:
    case DIALOG_TYPES.HABIT.EDIT:
      return <HabitDialog />;

    default:
      return null;
  }
}
