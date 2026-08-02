"use client"

import type { Category } from "@/lib/playverse-data"
import { Dumbbell, Gamepad2, Check } from "lucide-react"

const OPTIONS: {
  key: Category
  title: string
  desc: string
  icon: typeof Dumbbell
  examples: string
}[] = [
  {
    key: "physical",
    title: "Physical Sports",
    desc: "Football, cricket, badminton and more. Find grounds, teams, and matches near you.",
    icon: Dumbbell,
    examples: "Football · Cricket · Badminton · Tennis",
  },
  {
    key: "esports",
    title: "Esports",
    desc: "BGMI, Valorant, Free Fire and more. Join scrims, clans, and online tournaments.",
    icon: Gamepad2,
    examples: "BGMI · Valorant · Free Fire · CS2",
  },
]

export function CategoryStep({
  value,
  onChange,
}: {
  value: Category | ""
  onChange: (v: Category) => void
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {OPTIONS.map(({ key, title, desc, icon: Icon, examples }) => {
        const selected = value === key
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            className={`panel group relative flex flex-col items-start gap-4 rounded-2xl border p-6 text-left transition-all hover:-translate-y-0.5 ${
              selected
                ? "border-primary bg-primary/10 glow-primary"
                : "border-border bg-card hover:border-primary/50"
            }`}
          >
            {selected && (
              <span className="absolute right-4 top-4 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-4" />
              </span>
            )}
            <span
              className={`grid size-12 place-items-center rounded-xl transition-colors ${
                selected ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"
              }`}
            >
              <Icon className="size-6" />
            </span>
            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
            <span className="mt-auto text-xs font-medium text-muted-foreground">{examples}</span>
          </button>
        )
      })}
    </div>
  )
}
