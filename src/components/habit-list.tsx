// habit-list.tsx — The daily checklist.
// "use client" tells Next.js this component runs in the browser
// because it needs interactivity (checkboxes, state, localStorage).

"use client";

import { useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { Habit, Completion } from "@/lib/types";
import {
  getHabits,
  getCompletionsForDate,
  toggleCompletion,
  getTodayString,
} from "@/lib/storage";

// refreshKey is a number that changes when a new habit is added.
// When it changes, this component re-reads from localStorage.
export function HabitList({ refreshKey }: { refreshKey: number }) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<Completion[]>([]);

  // useEffect runs code when the component first appears on screen,
  // and again whenever refreshKey changes.
  useEffect(() => {
    setHabits(getHabits());
    setCompletions(getCompletionsForDate(getTodayString()));
  }, [refreshKey]);

  function handleToggle(habitId: string) {
    toggleCompletion(habitId, getTodayString());
    // Re-read completions so the UI updates
    setCompletions(getCompletionsForDate(getTodayString()));
  }

  function isCompleted(habitId: string): boolean {
    return completions.some((c) => c.habitId === habitId);
  }

  // Filter out archived habits
  const activeHabits = habits.filter((h) => !h.isArchived);

  if (activeHabits.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg mb-2">No habits yet!</p>
        <p className="text-sm">
          Tap the + button below to add your first habit.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {activeHabits.map((habit) => (
        <Card
          key={habit.id}
          className={`p-4 flex items-center gap-3 cursor-pointer transition-opacity ${
            isCompleted(habit.id) ? "opacity-60" : ""
          }`}
          onClick={() => handleToggle(habit.id)}
        >
          <Checkbox
            checked={isCompleted(habit.id)}
            onCheckedChange={() => handleToggle(habit.id)}
            onClick={(e) => e.stopPropagation()}
          />
          <span className="text-lg">{habit.emoji || "✅"}</span>
          <span
            className={`font-medium ${
              isCompleted(habit.id) ? "line-through text-muted-foreground" : ""
            }`}
          >
            {habit.name}
          </span>
        </Card>
      ))}

      <p className="text-center text-sm text-muted-foreground pt-4">
        {completions.length}/{activeHabits.length} completed today
      </p>
    </div>
  );
}
