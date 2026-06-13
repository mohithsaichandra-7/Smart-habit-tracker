"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { HabitList } from "@/components/habit-list"
import { ProgressFeedback } from "@/components/progress-feedback"
import {
  type Habit,
  loadHabits,
  saveHabits,
} from "@/lib/habits"
import { Activity, LogOut } from "lucide-react"

export function Dashboard({
  user,
  onLogout,
}: {
  user: string
  onLogout: () => void
}) {
  const [habits, setHabits] = useState<Habit[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setHabits(loadHabits(user))
    setReady(true)
  }, [user])

  useEffect(() => {
    if (ready) saveHabits(user, habits)
  }, [habits, user, ready])

  function addHabit(name: string) {
    setHabits((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name, completed: false, createdAt: Date.now() },
    ])
  }

  function toggleHabit(id: string) {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)),
    )
  }

  function deleteHabit(id: string) {
    setHabits((prev) => prev.filter((h) => h.id !== id))
  }

  return (
    <div className="min-h-svh">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
              <Activity className="size-4" aria-hidden="true" />
            </div>
            <span className="font-semibold tracking-tight">HabitHue</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              Hi, <span className="text-foreground">{user}</span>
            </span>
            <Button variant="outline" size="sm" onClick={onLogout} className="gap-1.5">
              <LogOut className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Log out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-balance">
            Today&apos;s progress
          </h1>
          <p className="mt-1 text-sm text-muted-foreground text-pretty">
            Your color reflects how consistent you are: green is good, yellow is
            moderate, red needs focus.
          </p>
        </div>

        <ProgressFeedback habits={habits} />
        <HabitList
          habits={habits}
          onAdd={addHabit}
          onToggle={toggleHabit}
          onDelete={deleteHabit}
        />
      </main>
    </div>
  )
}
