export type Habit = {
  id: string
  name: string
  completed: boolean
  createdAt: number
}

export type FeedbackLevel = "good" | "moderate" | "poor" | "empty"

const habitsKey = (user: string) => `habithue:habits:${user}`
const sessionKey = "habithue:session"

export function loadHabits(user: string): Habit[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(habitsKey(user))
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveHabits(user: string, habits: Habit[]) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(habitsKey(user), JSON.stringify(habits))
}

export function getSession(): string | null {
  if (typeof window === "undefined") return null
  return window.localStorage.getItem(sessionKey)
}

export function setSession(user: string) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(sessionKey, user)
}

export function clearSession() {
  if (typeof window === "undefined") return
  window.localStorage.removeItem(sessionKey)
}

export function completionPercent(habits: Habit[]): number {
  if (habits.length === 0) return 0
  const done = habits.filter((h) => h.completed).length
  return Math.round((done / habits.length) * 100)
}

export function feedbackLevel(habits: Habit[]): FeedbackLevel {
  if (habits.length === 0) return "empty"
  const pct = completionPercent(habits)
  if (pct >= 70) return "good"
  if (pct >= 40) return "moderate"
  return "poor"
}

export const feedbackMeta: Record<
  FeedbackLevel,
  { label: string; message: string; token: string; text: string }
> = {
  good: {
    label: "On track",
    message: "Great consistency — keep the streak alive!",
    token: "var(--success)",
    text: "text-[color:var(--success)]",
  },
  moderate: {
    label: "Getting there",
    message: "Decent progress. A little more push gets you to green.",
    token: "var(--warning)",
    text: "text-[color:var(--warning)]",
  },
  poor: {
    label: "Needs focus",
    message: "Low completion today. Pick one habit and start now.",
    token: "var(--danger)",
    text: "text-[color:var(--danger)]",
  },
  empty: {
    label: "No habits yet",
    message: "Add your first habit to start tracking.",
    token: "var(--muted-foreground)",
    text: "text-muted-foreground",
  },
}
