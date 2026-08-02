"use client"

import { type SkillLevel, SKILL_LEVELS, SKILL_META } from "@/lib/playverse-data"
import { Check } from "lucide-react"

export function SkillStep({
  value,
  onChange,
}: {
  value: SkillLevel | ""
  onChange: (v: SkillLevel) => void
}) {
  return (
    <div className="space-y-3">
      {SKILL_LEVELS.map((level, i) => {
        const selected = value === level
        return (
          <button
            key={level}
            type="button"
            onClick={() => onChange(level)}
            className={`panel flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all ${
              selected
                ? "border-primary bg-primary/10 glow-primary"
                : "border-border bg-card hover:border-primary/50"
            }`}
          >
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-lg text-sm font-bold ${
                selected ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"
              }`}
            >
              {i + 1}
            </span>
            <div className="flex-1">
              <h3 className="font-semibold">{level}</h3>
              <p className="text-sm text-muted-foreground">{SKILL_META[level].desc}</p>
            </div>
            {selected && (
              <span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-4" />
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
