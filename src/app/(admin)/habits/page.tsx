import { HabitsList } from '@/components/habits/HabitsList';

export default function HabitsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Habits</h1>
        <p className="text-muted-foreground">
          Track your daily habits and build better routines.
        </p>
      </div>
      <HabitsList />
    </div>
  );
}
