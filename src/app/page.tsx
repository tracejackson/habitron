// page.tsx — The home page of Habitron.
// This is a client component because it manages state (refreshKey)
// that coordinates between the habit list and the add dialog.

"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { HabitList } from "@/components/habit-list";
import { AddHabitDialog } from "@/components/add-habit-dialog";

export default function Home() {
  // refreshKey is a simple trick to tell child components
  // "something changed, re-read your data."
  // When we add a habit, we increment this number,
  // which causes HabitList to reload from localStorage.
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-md mx-auto px-4 py-6">
        <HabitList refreshKey={refreshKey} />
      </main>
      <AddHabitDialog onHabitAdded={() => setRefreshKey((k) => k + 1)} />
    </div>
  );
}
