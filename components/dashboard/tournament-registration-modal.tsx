"use client"

import { useState } from "react"
import { X, Trophy, AlertCircle, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TournamentRegistrationModal({
  isOpen,
  onClose,
  tournamentTitle,
  onRegister,
}: {
  isOpen: boolean
  onClose: () => void
  tournamentTitle: string
  onRegister: (title: string, details: any) => void
}) {
  const [teamName, setTeamName] = useState("")
  const [playerId, setPlayerId] = useState("")

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onRegister(tournamentTitle, { teamName, playerId })
    setTeamName("")
    setPlayerId("")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
        >
          <X className="size-4" />
        </button>

        <div className="flex items-center gap-3 border-b border-border pb-4 mb-4">
          <div className="grid size-10 place-items-center rounded-xl bg-primary/20 text-primary">
            <Trophy className="size-5" />
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight text-foreground">Tournament Registration</h2>
            <p className="text-xs text-muted-foreground font-medium">{tournamentTitle}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="teamName" className="text-sm font-bold text-foreground">
              Team Name / Squad Name
            </label>
            <input
              id="teamName"
              type="text"
              required
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter your team name"
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="playerId" className="text-sm font-bold text-foreground">
              Captain In-Game ID / Profile ID
            </label>
            <input
              id="playerId"
              type="text"
              required
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value)}
              placeholder="e.g. Player#1234 or IGN"
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 flex gap-2 items-start mt-2">
            <AlertCircle className="size-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-[11px] font-medium text-amber-500/90 leading-tight">
              Please ensure your details match your in-game profile. Entry fees (if any) will be collected on the next page or at the venue.
            </p>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="glow-primary">
              <CheckCircle2 className="size-4 mr-1.5" />
              Confirm Registration
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
