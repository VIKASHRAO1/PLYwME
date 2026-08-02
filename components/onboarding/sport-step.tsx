"use client"

import { type Category, ESPORTS_GAMES, PHYSICAL_SPORTS } from "@/lib/playverse-data"
import { Users, Check } from "lucide-react"

export function SportStep({
  category,
  value,
  onChange,
  gameId,
  onGameIdChange,
}: {
  category: Category
  value: string
  onChange: (v: string) => void
  gameId?: string
  onGameIdChange?: (v: string) => void
}) {
  const options = category === "physical" ? PHYSICAL_SPORTS : ESPORTS_GAMES

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {options.map((opt) => {
          const selected = value === opt.name
          return (
            <button
              key={opt.name}
              type="button"
              onClick={() => onChange(opt.name)}
              className={`group relative flex flex-col items-center gap-2 rounded-2xl border p-3.5 text-center transition-all hover:-translate-y-1 overflow-hidden shadow-lg ${
                selected
                  ? "border-primary bg-primary/15 ring-2 ring-primary/50 shadow-primary/20"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              {selected && (
                <span className="absolute right-2.5 top-2.5 z-20 grid size-5 place-items-center rounded-full bg-primary text-primary-foreground shadow-md">
                  <Check className="size-3" />
                </span>
              )}

              {opt.image ? (
                <div className="relative size-16 w-full overflow-hidden rounded-xl bg-secondary mb-1">
                  <img
                    src={opt.image}
                    alt={opt.name}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {opt.tag && (
                    <span className="absolute bottom-1 left-1 rounded bg-background/80 px-1.5 py-0.5 text-[9px] font-black text-primary backdrop-blur-md">
                      {opt.tag}
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-3xl my-1" aria-hidden>
                  {opt.icon}
                </span>
              )}

              <span className="text-sm font-bold leading-tight text-foreground group-hover:text-primary transition-colors">
                {opt.name}
              </span>
              <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                <Users className="size-3" />
                {opt.players} active
              </span>
            </button>
          )
        })}
      </div>

      {category === "esports" && value && onGameIdChange && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 rounded-xl border border-primary/30 bg-primary/5 p-4 space-y-3">
          <div>
            <label htmlFor="gameId" className="block text-sm font-bold text-foreground">
              Enter your {value} ID / Username
            </label>
            <p className="text-xs text-muted-foreground mt-0.5">
              Required to verify your profile and connect with teammates.
            </p>
          </div>
          <input
            id="gameId"
            type="text"
            value={gameId || ""}
            onChange={(e) => onGameIdChange(e.target.value)}
            placeholder={`e.g. Player#1234`}
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      )}
    </div>
  )
}
