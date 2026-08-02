"use client"

import { useState } from "react"
import { GAME_HUBS, type GameHubData } from "@/lib/playverse-data"
import { Trophy, Users, Swords, ArrowLeft, ShieldCheck, Flame, ExternalLink, Star, ChevronRight, CheckCircle2, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface GameHubProps {
  gameId: string
  onBack: () => void
  onOpenMatchmaking: () => void
}

export function GameHub({ gameId, onBack, onOpenMatchmaking }: GameHubProps) {
  const game: GameHubData = GAME_HUBS[gameId] || GAME_HUBS.bgmi
  const [activeSubTab, setActiveSubTab] = useState<"overview" | "tournaments" | "rankings" | "clubs">("overview")
  const [joinedClubs, setJoinedClubs] = useState<string[]>([])

  function toggleJoin(club: string) {
    if (joinedClubs.includes(club)) {
      setJoinedClubs(joinedClubs.filter((c) => c !== club))
    } else {
      setJoinedClubs([...joinedClubs, club])
    }
  }

  return (
    <div className="space-y-6">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4 text-primary" /> Back to Dashboard
      </button>

      {/* Hero Banner Section */}
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card shadow-2xl">
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={game.bannerImage}
            alt={game.name}
            className="h-full w-full object-cover brightness-75 transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
        </div>

        {/* Floating Game Branding Overlay */}
        <div className="relative p-6 -mt-20 sm:-mt-24 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid size-16 sm:size-20 shrink-0 place-items-center rounded-2xl bg-card border-2 border-primary text-3xl shadow-2xl">
                {game.logoImage}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-primary/20 border border-primary/30 px-2.5 py-0.5 text-[10px] font-bold text-primary uppercase tracking-wider">
                    {game.publisher}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
                    <Flame className="size-3.5 fill-emerald-400" /> {game.activePlayers}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground mt-1">
                  {game.name}
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">{game.tagline}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {game.instagramHandle && (
                <a
                  href={game.instagramUrl || `https://instagram.com/${game.instagramHandle.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-xl border border-pink-500/40 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-orange-500/20 px-3 py-2 text-xs font-bold text-pink-300 hover:text-white hover:border-pink-400 transition-all shadow-md hover:scale-105"
                >
                  <Globe className="size-4 text-pink-400" />
                  <span>{game.instagramHandle}</span>
                  <ExternalLink className="size-3 opacity-70" />
                </a>
              )}

              <Button onClick={onOpenMatchmaking} className="glow-primary gap-1.5 text-xs font-bold">
                <Swords className="size-4" /> Find Team / Squad
              </Button>
            </div>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground max-w-3xl pt-1 border-t border-border">
            {game.description}
          </p>

          {/* Sub Navigation Bar */}
          <div className="flex items-center gap-2 border-t border-border pt-3">
            {[
              { id: "overview", label: "Overview" },
              { id: "tournaments", label: "Tournaments" },
              { id: "rankings", label: "National Rankings" },
              { id: "clubs", label: "Clubs & Clans" },
            ].map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveSubTab(id as any)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  activeSubTab === id
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* View Sub-Tabs */}
      {activeSubTab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Active Tournaments Column */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Trophy className="size-4.5 text-primary" /> Active Tournaments
              </h3>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {game.tournaments.map((tName, idx) => (
                <div
                  key={tName}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary/50 shadow-lg"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 border border-emerald-500/30">
                        Registration Open
                      </span>
                      <span className="text-xs font-bold text-primary">₹{(idx + 1) * 50},000 Pool</span>
                    </div>
                    <h4 className="font-bold text-sm">{tName}</h4>
                    <p className="mt-1 text-xs text-muted-foreground">Slots: 64 Squads · Mode: Squad</p>
                  </div>
                  <Button size="sm" className="mt-3 w-full glow-primary">
                    Register Squad
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Top Rankings Column */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-amber-400" /> Leaderboard Ranks
              </h3>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
              {game.rankings.map((r) => (
                <div key={r.rank} className="flex items-center justify-between rounded-xl bg-secondary/50 p-2.5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-7 place-items-center rounded-lg bg-primary/20 text-xs font-bold text-primary">
                      #{r.rank}
                    </span>
                    <span className="font-semibold text-xs text-foreground">{r.name}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-primary">{r.score}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === "tournaments" && (
        <div className="space-y-4">
          <h3 className="font-bold text-base">Official {game.name} Tournaments</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {game.tournaments.map((tName) => (
              <div key={tName} className="rounded-2xl border border-border bg-card p-5 space-y-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/20 text-primary">
                  <Trophy className="size-5" />
                </span>
                <h4 className="font-bold text-base">{tName}</h4>
                <p className="text-xs text-muted-foreground">Official Series · Verified Host</p>
                <Button className="w-full glow-primary">Enter Tournament</Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === "rankings" && (
        <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <h3 className="font-bold text-base">National Player & Team Leaderboards</h3>
          <div className="space-y-2">
            {game.rankings.map((r) => (
              <div key={r.rank} className="flex items-center justify-between rounded-xl border border-border p-4 bg-secondary/30">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-lg font-bold text-primary">#{r.rank}</span>
                  <div>
                    <p className="font-bold text-sm">{r.name}</p>
                    <p className="text-xs text-muted-foreground">Verified India Circuit Team</p>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold text-emerald-400">{r.score}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === "clubs" && (
        <div className="space-y-4">
          <h3 className="font-bold text-base">Official Clans & Community Guilds</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {game.clubs.map((cName) => {
              const joined = joinedClubs.includes(cName)
              return (
                <div key={cName} className="flex items-center justify-between rounded-2xl border border-border bg-card p-5">
                  <div>
                    <h4 className="font-bold text-base">{cName}</h4>
                    <p className="text-xs text-muted-foreground">Active Clan · 42 Members</p>
                  </div>
                  <Button
                    variant={joined ? "secondary" : "default"}
                    onClick={() => toggleJoin(cName)}
                    className={!joined ? "glow-primary" : ""}
                  >
                    {joined ? <CheckCircle2 className="size-4 text-emerald-400" /> : "Join Clan"}
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
