'use client';

import { Trash2, Edit, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Habit } from '@/lib/api/client/habits';

type Props = {
  habit: Habit;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
};

export function HabitCard({ habit, onEdit, onDelete }: Props) {
  return (
    <Card className={habit.isActive ? '' : 'opacity-60'}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">{habit.name}</CardTitle>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={() => onEdit(habit)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(habit.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {habit.description && (
          <p className="text-sm text-muted-foreground mb-2">
            {habit.description}
          </p>
        )}
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Target className="h-4 w-4" />
          <span>{habit.targetPerDay}x per day</span>
        </div>
      </CardContent>
    </Card>
  );
}
