"use client"

import { useEffect, useState } from "react"
import { LoginForm } from "@/components/login-form"
import { Dashboard } from "@/components/dashboard"
import { clearSession, getSession, setSession } from "@/lib/habits"

export default function Page() {
  const [user, setUser] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setUser(getSession())
    setReady(true)
  }, [])

  function handleLogin(name: string) {
    setSession(name)
    setUser(name)
  }

  function handleLogout() {
    clearSession()
    setUser(null)
  }

  if (!ready) return null

  return user ? (
    <Dashboard user={user} onLogout={handleLogout} />
  ) : (
    <LoginForm onLogin={handleLogin} />
  )
}
