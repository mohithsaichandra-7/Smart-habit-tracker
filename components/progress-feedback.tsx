"use client"

import { Card } from "@/components/ui/card"
import { type Habit, completionPercent, feedbackLevel, feedbackMeta } from "@/lib/habits"

export function ProgressFeedback({ habits }: { habits: Habit[] }) {
  const pct = completionPercent(habits)
  const level = feedbackLevel(habits)
  const meta = feedbackMeta[level]
  const done = habits.filter((h) => h.completed).length

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div
            className="relative flex size-20 shrink-0 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(${meta.token} ${pct * 3.6}deg, var(--muted) 0deg)`,
            }}
            role="img"
            aria-label={`${pct} percent of habits completed`}
          >
            <div className="flex size-15 items-center justify-center rounded-full bg-card">
              <span className="text-xl font-semibold tabular-nums">{pct}%</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ background: meta.token }}
                aria-hidden="true"
              />
              <p className={`text-sm font-medium ${meta.text}`}>{meta.label}</p>
            </div>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground text-pretty">
              {meta.message}
            </p>
          </div>
        </div>

        <div className="flex gap-6 sm:flex-col sm:gap-1 sm:text-right">
          <div>
            <p className="text-2xl font-semibold tabular-nums">{done}</p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
          <div className="sm:hidden">
            <p className="text-2xl font-semibold tabular-nums">{habits.length}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </div>
        </div>
      </div>

      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: meta.token }}
        />
      </div>
    </Card>
  )
}
