'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  createHabitSchema,
  type CreateHabitInput,
} from '@/lib/validation/habitSchemas';
import type { Habit } from '@/lib/api/client/habits';

type Props = {
  habit?: Habit | null;
  onSubmit: (data: CreateHabitInput) => void;
  onCancel: () => void;
  isLoading?: boolean;
};

export function HabitForm({ habit, onSubmit, onCancel, isLoading }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateHabitInput>({
    resolver: zodResolver(createHabitSchema),
    defaultValues: {
      name: habit?.name ?? '',
      description: habit?.description ?? '',
      targetPerDay: habit?.targetPerDay ?? 1,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" {...register('name')} placeholder="Drink water" />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description (optional)</Label>
        <Input
          id="description"
          {...register('description')}
          placeholder="Stay hydrated throughout the day"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="targetPerDay">Target per day</Label>
        <Input
          id="targetPerDay"
          type="number"
          min={1}
          max={100}
          {...register('targetPerDay', { valueAsNumber: true })}
        />
        {errors.targetPerDay && (
          <p className="text-sm text-destructive">
            {errors.targetPerDay.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : habit ? 'Update' : 'Create'}
        </Button>
      </div>
    </form>
  );
}
