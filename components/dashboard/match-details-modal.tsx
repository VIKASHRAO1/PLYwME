"use client"

import { useState } from "react"
import { Users2, MapPin, Clock, Trophy, X, CheckCircle2, ShieldCheck, Share2, Phone, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { OpenMatch } from "@/lib/playverse-data"

export function MatchDetailsModal({
  match,
  isOpen,
  onClose,
  onJoinSuccess,
}: {
  match: OpenMatch | null
  isOpen: boolean
  onClose: () => void
  onJoinSuccess?: () => void
}) {
  const [joined, setJoined] = useState(false)

  if (!isOpen || !match) return null

  const handleJoin = () => {
    setJoined(true)
    if (onJoinSuccess) onJoinSuccess()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-lg rounded-2xl border border-primary/40 bg-card p-6 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-primary/20 text-primary font-bold">
              <Users2 className="size-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-foreground flex items-center gap-2">
                {match.title}
                {match.isHostedByMe && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold text-primary-foreground">
                    YOUR HOST
                  </span>
                )}
              </h3>
              <p className="text-xs text-muted-foreground">{match.sport || "Match"} · {match.skill} Skill Level</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-border p-1.5 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Details Content */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl border border-border/60 bg-background/40 p-3 space-y-1">
              <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider flex items-center gap-1">
                <MapPin className="size-3 text-primary" /> Location & Venue
              </span>
              <p className="font-bold text-foreground truncate">{match.venue || match.area}</p>
              <p className="text-[11px] text-muted-foreground truncate">{match.area}</p>
            </div>

            <div className="rounded-xl border border-border/60 bg-background/40 p-3 space-y-1">
              <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider flex items-center gap-1">
                <Clock className="size-3 text-primary" /> Date & Time
              </span>
              <p className="font-bold text-foreground">{match.time}</p>
              <p className="text-[11px] text-accent font-bold">{match.need}</p>
            </div>
          </div>

          {/* Host Info */}
          <div className="rounded-xl border border-border bg-card p-3 flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] text-muted-foreground uppercase font-bold">Match Host</span>
              <p className="font-bold text-foreground flex items-center gap-1 mt-0.5">
                {match.hostName || "PLYwME Verified Captain"}
                <ShieldCheck className="size-3.5 text-primary" />
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" className="text-[11px] gap-1 h-7">
                <Phone className="size-3" /> Contact
              </Button>
            </div>
          </div>

          {/* Joining status banner */}
          {joined ? (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-center space-y-1">
              <p className="text-xs font-bold text-emerald-400 flex items-center justify-center gap-1.5">
                <CheckCircle2 className="size-4" /> You're on the Roster!
              </p>
              <p className="text-[11px] text-muted-foreground">
                Slot confirmed. Reach the venue 15 minutes before start time.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-background/30 p-3 text-xs space-y-1 text-muted-foreground">
              <p><strong className="text-foreground">Entry Fee:</strong> {match.entryFee || "Free"}</p>
              <p><strong className="text-foreground">Format:</strong> Pick-up match with automatic XP reward upon match completion.</p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="pt-2 flex items-center justify-between">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href)
              alert("Match link copied!")
            }}
            className="gap-1 text-xs"
          >
            <Share2 className="size-3.5" /> Share
          </Button>

          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={onClose} className="text-xs">
              Close
            </Button>
            {!joined && (
              <Button size="sm" onClick={handleJoin} className="glow-primary text-xs font-bold px-5">
                Confirm & Join Match
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
