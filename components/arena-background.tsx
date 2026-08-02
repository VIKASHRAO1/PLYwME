"use client"

import { useEffect, useState } from "react"

export type ThemeStyle = "default" | "military" | "cyberpunk" | "stadium" | "court" | "aqua" | "blackgold"

interface ArenaBackgroundProps {
  themeStyle?: ThemeStyle
}

export function ArenaBackground({ themeStyle = "default" }: ArenaBackgroundProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeStyle>(themeStyle)

  useEffect(() => {
    setCurrentTheme(themeStyle)
  }, [themeStyle])

  // Custom visual atmosphere styles for sports & games
  const THEME_EFFECTS: Record<ThemeStyle, { bloom1: string; bloom2: string; overlay: string }> = {
    default: {
      bloom1: "bg-primary/20",
      bloom2: "bg-accent/15",
      overlay: "from-primary/10 via-transparent to-background",
    },
    military: {
      bloom1: "bg-amber-600/25",
      bloom2: "bg-orange-500/20",
      overlay: "from-amber-900/20 via-slate-900/80 to-background",
    },
    cyberpunk: {
      bloom1: "bg-fuchsia-600/30",
      bloom2: "bg-cyan-500/25",
      overlay: "from-fuchsia-900/20 via-purple-950/80 to-background",
    },
    stadium: {
      bloom1: "bg-emerald-500/25",
      bloom2: "bg-teal-400/20",
      overlay: "from-emerald-950/20 via-background to-background",
    },
    court: {
      bloom1: "bg-orange-500/25",
      bloom2: "bg-amber-400/20",
      overlay: "from-orange-950/20 via-background to-background",
    },
    aqua: {
      bloom1: "bg-cyan-400/30",
      bloom2: "bg-blue-600/20",
      overlay: "from-cyan-950/30 via-sky-950/70 to-background",
    },
    blackgold: {
      bloom1: "bg-yellow-500/25",
      bloom2: "bg-amber-300/15",
      overlay: "from-yellow-950/25 via-zinc-950/90 to-background",
    },
  }

  const effect = THEME_EFFECTS[currentTheme] || THEME_EFFECTS.default

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background transition-colors duration-700">
      {/* Dynamic Veil */}
      <div className={`absolute inset-0 bg-gradient-to-b ${effect.overlay} transition-all duration-700`} />

      {/* Grid overlay */}
      <div className="arena-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_top,black,transparent_85%)]" />

      {/* Drifting light blooms tailored to theme */}
      <div
        className={`animate-float-slow absolute -left-32 top-[-10%] size-[38rem] rounded-full ${effect.bloom1} blur-3xl transition-all duration-700`}
      />
      <div
        className={`animate-float-slow absolute -right-40 top-1/3 size-[34rem] rounded-full ${effect.bloom2} blur-3xl transition-all duration-700`}
      />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}
