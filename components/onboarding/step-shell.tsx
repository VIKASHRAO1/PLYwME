"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"

const STEP_LABELS = ["Location", "Category", "Sport", "Skill"]

export function StepShell({
  step,
  title,
  subtitle,
  canContinue,
  onBack,
  onContinue,
  isLast,
  children,
}: {
  step: number // 0-based index into STEP_LABELS
  title: string
  subtitle: string
  canContinue: boolean
  onBack: () => void
  onContinue: () => void
  isLast?: boolean
  children: ReactNode
}) {
  return (
    <div className="relative min-h-svh overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-2xl flex-col px-5 py-8 sm:px-8">
        <header className="flex items-center justify-between">
          <Logo />
          <span className="panel rounded-full border border-border px-3 py-1 font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Step {step + 1} / {STEP_LABELS.length}
          </span>
        </header>

        {/* Progress */}
        <nav aria-label="Onboarding progress" className="mt-8">
          <ol className="flex items-center gap-2">
            {STEP_LABELS.map((label, i) => {
              const done = i < step
              const active = i === step
              return (
                <li key={label} className="flex flex-1 flex-col gap-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-colors ${
                      active
                        ? "glow-primary animate-pulse-glow bg-primary"
                        : done
                          ? "bg-primary"
                          : "bg-secondary"
                    }`}
                  />
                  <span
                    className={`flex items-center gap-1 text-xs ${
                      active ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {done && <Check className="size-3 text-primary" />}
                    {label}
                  </span>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="panel mt-8 rounded-3xl border border-border bg-card p-5 sm:p-7">
          <h1 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
          <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>

        <div className="flex-1" />

        <footer className="mt-8 flex items-center justify-between gap-4 pt-4">
          <Button variant="ghost" onClick={onBack} className="gap-2">
            <ArrowLeft className="size-4" />
            Back
          </Button>
          <Button onClick={onContinue} disabled={!canContinue} size="lg" className="gap-2 glow-primary">
            {isLast ? "Enter PLYwME" : "Continue"}
            <ArrowRight className="size-4" />
          </Button>
        </footer>
      </div>
    </div>
  )
}
