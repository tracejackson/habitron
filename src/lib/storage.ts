// storage.ts — the only file that reads/writes to localStorage.
// All other files call these functions instead of touching storage directly.
// This makes it easy to swap localStorage for a database later (Phase 4).

import { Habit, Completion } from "./types";

const HABITS_KEY = "habitron_habits";
const COMPLETIONS_KEY = "habitron_completions";

// --- Habits ---

export function getHabits(): Habit[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(HABITS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveHabits(habits: Habit[]): void {
  localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

export function addHabit(habit: Habit): void {
  const habits = getHabits();
  habits.push(habit);
  saveHabits(habits);
}

export function deleteHabit(habitId: string): void {
  const habits = getHabits().filter((h) => h.id !== habitId);
  saveHabits(habits);
}

// --- Completions ---

export function getCompletions(): Completion[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(COMPLETIONS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveCompletions(completions: Completion[]): void {
  localStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completions));
}

export function getCompletionsForDate(date: string): Completion[] {
  return getCompletions().filter((c) => c.date === date);
}

export function toggleCompletion(habitId: string, date: string): void {
  const completions = getCompletions();
  const existing = completions.findIndex(
    (c) => c.habitId === habitId && c.date === date
  );

  if (existing >= 0) {
    // Already completed — remove it (uncheck)
    completions.splice(existing, 1);
  } else {
    // Not completed — add it (check)
    completions.push({
      id: crypto.randomUUID(),
      habitId,
      userId: "local",
      date,
      value: 1,
      createdAt: new Date().toISOString(),
    });
  }

  saveCompletions(completions);
}

// --- Helper ---

export function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}
