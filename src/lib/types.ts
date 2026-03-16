// These types define the shape of our data.
// Every part of the app imports from here — it's the single source of truth.
// We're defining more fields than Phase 1 needs so the structure
// stays the same when we add features later.

export type HabitType = "boolean" | "quantity" | "weekly";

export interface Habit {
  id: string;
  userId: string;
  name: string;
  emoji: string | null;
  type: HabitType;
  target: number | null; // null for boolean; step goal for quantity; times-per-week for weekly
  unit: string | null; // "steps", "servings", etc.
  color: string;
  isArchived: boolean;
  createdAt: string; // ISO timestamp
  sortOrder: number;
}

export interface Completion {
  id: string;
  habitId: string;
  userId: string;
  date: string; // "YYYY-MM-DD" — no timezone ambiguity
  value: number; // 1 for boolean check-off; actual count for quantity
  createdAt: string; // ISO timestamp
}
