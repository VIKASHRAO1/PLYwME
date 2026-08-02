"use client"

import { useState, useEffect } from "react"
import { Logo } from "@/components/logo"
import { Sparkles, Trophy, Zap, Globe2 } from "lucide-react"

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setFading(true)
    }, 1100)

    const timer2 = setTimeout(() => {
      onFinish()
    }, 1500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [onFinish])

  return (
    <div
      onClick={onFinish}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-opacity duration-500 cursor-pointer ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background ambient light blooms */}
      <div className="absolute size-96 rounded-full bg-primary/25 blur-3xl animate-pulse" />
      <div className="absolute size-80 rounded-full bg-accent/20 blur-3xl animate-pulse delay-300" />

      {/* Grid overlay */}
      <div className="arena-grid absolute inset-0 opacity-50" />

      {/* Logo & Tagline */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-4 p-6 animate-in zoom-in-95 duration-500">
        <div className="grid size-24 place-items-center rounded-3xl border-2 border-primary/50 bg-primary/20 shadow-2xl backdrop-blur-2xl glow-primary">
          <Logo className="size-16" />
        </div>

        <div>
          <h1 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">
            PLAY<span className="text-primary">VERSE</span>
          </h1>
          <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Play. Compete. Grow Together.
          </p>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 pt-2">
          <span className="flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <Globe2 className="size-3.5" /> India Nationwide
          </span>
          <span className="flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
            <Zap className="size-3.5" /> Gen Z Super App
          </span>
        </div>

        {/* Loading Spinner */}
        <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
          <div className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <span>Entering Arena...</span>
        </div>
      </div>
    </div>
  )
}
