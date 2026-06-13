"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { type Habit } from "@/lib/habits"
import { Check, Plus, Trash2 } from "lucide-react"

export function HabitList({
  habits,
  onAdd,
  onToggle,
  onDelete,
}: {
  habits: Habit[]
  onAdd: (name: string) => void
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}) {
  const [value, setValue] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const name = value.trim()
    if (!name) {
      setError("Please enter a habit name.")
      return
    }
    if (name.length > 60) {
      setError("Keep habit names under 60 characters.")
      return
    }
    setError("")
    onAdd(name)
    setValue("")
  }

  return (
    <Card className="p-6">
      <h2 className="text-base font-semibold">Your habits</h2>
      <p className="mb-4 text-sm text-muted-foreground">
        Check off what you complete today.
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2" noValidate>
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. Read for 20 minutes"
          aria-label="New habit name"
        />
        <Button type="submit" className="shrink-0 gap-1.5">
          <Plus className="size-4" aria-hidden="true" />
          Add
        </Button>
      </form>
      {error ? (
        <p className="mt-2 text-sm text-[color:var(--danger)]" role="alert">
          {error}
        </p>
      ) : null}

      <ul className="mt-5 flex flex-col gap-2">
        {habits.length === 0 ? (
          <li className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
            No habits yet. Add one above to get started.
          </li>
        ) : (
          habits.map((habit) => (
            <li
              key={habit.id}
              className="flex items-center gap-3 rounded-lg border border-border bg-secondary/40 px-3 py-2.5"
            >
              <button
                type="button"
                onClick={() => onToggle(habit.id)}
                aria-pressed={habit.completed}
                aria-label={`Mark ${habit.name} as ${habit.completed ? "incomplete" : "complete"}`}
                className={`flex size-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  habit.completed
                    ? "border-transparent bg-[color:var(--success)] text-[color:var(--success-foreground)]"
                    : "border-border text-transparent hover:border-foreground/40"
                }`}
              >
                <Check className="size-4" aria-hidden="true" />
              </button>
              <span
                className={`flex-1 text-sm ${
                  habit.completed ? "text-muted-foreground line-through" : "text-foreground"
                }`}
              >
                {habit.name}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onDelete(habit.id)}
                aria-label={`Delete ${habit.name}`}
                className="text-muted-foreground hover:text-[color:var(--danger)]"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </Button>
            </li>
          ))
        )}
      </ul>
    </Card>
  )
}
