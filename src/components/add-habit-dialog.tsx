// add-habit-dialog.tsx — Modal form to create a new habit.
// "use client" because it has form inputs and state.

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { addHabit } from "@/lib/storage";
import { Habit } from "@/lib/types";

// onHabitAdded is a function the parent passes in.
// We call it after saving so the habit list refreshes.
export function AddHabitDialog({
  onHabitAdded,
}: {
  onHabitAdded: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("");

  function handleSave() {
    if (!name.trim()) return;

    const habit: Habit = {
      id: crypto.randomUUID(),
      userId: "local",
      name: name.trim(),
      emoji: emoji.trim() || null,
      type: "boolean", // Phase 1: only daily yes/no
      target: null,
      unit: null,
      color: "#6366f1", // default indigo
      isArchived: false,
      createdAt: new Date().toISOString(),
      sortOrder: Date.now(), // simple ordering by creation time
    };

    addHabit(habit);
    setName("");
    setEmoji("");
    setOpen(false);
    onHabitAdded();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="rounded-full w-14 h-14 text-2xl fixed bottom-6 right-6 shadow-lg"
        >
          +
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Habit</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div>
            <label className="text-sm font-medium mb-1 block">
              Habit name
            </label>
            <Input
              placeholder="e.g., Read for 20 minutes"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              autoFocus
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">
              Emoji (optional)
            </label>
            <Input
              placeholder="e.g., 📖"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              className="w-20"
            />
          </div>
          <Button onClick={handleSave} className="w-full" disabled={!name.trim()}>
            Add Habit
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
