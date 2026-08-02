"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { Trophy, Users, Gamepad2, MapPin } from "lucide-react"

const HIGHLIGHTS = [
  { icon: Trophy, label: "Host tournaments with live brackets & prize pools" },
  { icon: Users, label: "Find teammates and build your own clubs" },
  { icon: Gamepad2, label: "Physical sports + esports, all in one place" },
  { icon: MapPin, label: "Discover players and matches near you" },
]

export function AuthScreen({
  onContinue,
}: {
  onContinue: (name: string, username: string) => void
}) {
  const [mode, setMode] = useState<"signup" | "login">("signup")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const derivedName = name.trim() || "Player One"
  const username = "@" + (name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "player_one")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onContinue(derivedName, username)
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Brand / hero panel */}
      <aside className="relative hidden overflow-hidden border-r border-border p-10 lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
          style={{ backgroundImage: 'url(/images/arena-bg.png)' }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-sidebar" />
        <div
          aria-hidden
          className="arena-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent_75%)]"
        />
        <div
          aria-hidden
          className="animate-float-slow pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-primary/20 blur-3xl"
        />
        <div
          aria-hidden
          className="animate-float-slow pointer-events-none absolute -bottom-32 -left-16 size-96 rounded-full bg-accent/20 blur-3xl"
        />
        <Logo showTagline className="relative z-10" />

        <div className="relative z-10 max-w-md">
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight">
            One arena for everyone who loves to{" "}
            <span className="text-primary text-glow">play & compete</span>.
          </h1>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Discover sports, find your squad, host events, and grow a verified profile across
            physical sports and esports.
          </p>

          <ul className="mt-8 space-y-3">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                  <Icon className="size-4.5" />
                </span>
                <span className="text-sm text-foreground/90">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-muted-foreground">
          Trusted by 2.1M+ players across 320 cities.
        </p>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center p-6 sm:p-10">
        <div className="panel w-full max-w-sm rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="mb-8 lg:hidden">
            <Logo showTagline />
          </div>

          <div className="mb-6 flex gap-1 rounded-xl border border-border bg-secondary p-1">
            {(["signup", "login"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  mode === m
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m === "signup" ? "Sign Up" : "Log In"}
              </button>
            ))}
          </div>

          <h2 className="text-2xl font-bold tracking-tight">
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "signup"
              ? "Join the community in under a minute."
              : "Log in to jump back into the action."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-sm font-medium">
                  Full name
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Arjun Reddy"
                  className="w-full rounded-lg border border-border bg-input/40 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/40"
                />
              </div>
            )}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border bg-input/40 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/40"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-border bg-input/40 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/40"
              />
            </div>

            <Button type="submit" className="w-full glow-primary" size="lg">
              {mode === "signup" ? "Create account" : "Log in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            This is a demo prototype — no real account is created.
          </p>
        </div>
      </main>
    </div>
  )
}
