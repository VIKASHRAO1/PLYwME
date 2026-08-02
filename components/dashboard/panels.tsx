"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  BADGES,
  CLUBS,
  DAILY_CHALLENGES,
  LEADERBOARD,
  NEARBY_PLAYERS,
  OPEN_MATCHES,
  TOURNAMENTS,
  type OnboardingData,
  type OpenMatch,
} from "@/lib/playverse-data"
import {
  MapPin,
  Clock,
  Trophy,
  Users2,
  Star,
  Coins,
  Check,
  Circle,
  Crown,
  ChevronRight,
} from "lucide-react"

function PanelHeader({ title, action }: { title: string; action?: string }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="font-semibold">{title}</h2>
      {action && (
        <button className="flex items-center gap-0.5 text-xs font-medium text-primary hover:underline">
          {action}
          <ChevronRight className="size-3.5" />
        </button>
      )}
    </div>
  )
}

const STATUS_STYLES: Record<string, string> = {
  Live: "bg-accent/20 text-accent",
  "Filling Fast": "bg-primary/20 text-primary",
  Open: "bg-secondary text-muted-foreground",
}

export function OpenMatchesPanel({
  sport,
  matches = OPEN_MATCHES,
  onHostMatch,
  onJoinMatch,
}: {
  sport: string
  matches?: OpenMatch[]
  onHostMatch?: () => void
  onJoinMatch?: (match: OpenMatch) => void
}) {
  return (
    <section className="panel rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-foreground flex items-center gap-2">
            Open Matches & Scheduled Events
            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold text-primary border border-primary/30">
              {matches.length} LIVE
            </span>
          </h2>
          <p className="text-xs text-muted-foreground">Join local games or host your own match</p>
        </div>

        {onHostMatch && (
          <Button size="sm" onClick={onHostMatch} className="glow-primary gap-1 text-xs rounded-xl font-bold">
            + Host Match
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {matches.map((m, idx) => (
          <div
            key={m.id || m.title + idx}
            className={`flex flex-wrap items-center gap-4 rounded-xl border p-3.5 transition-all ${
              m.isHostedByMe
                ? "border-primary/50 bg-primary/10 shadow-sm"
                : "border-border bg-background/40 hover:border-primary/30"
            }`}
          >
            <div
              className={`grid size-11 shrink-0 place-items-center rounded-lg ${
                m.isHostedByMe ? "bg-primary text-primary-foreground font-black" : "bg-secondary text-primary"
              }`}
            >
              <Users2 className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-bold text-sm">{m.title}</p>
                {m.isHostedByMe && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[9px] font-extrabold uppercase text-primary-foreground shadow-sm animate-pulse">
                    ★ HOSTED BY YOU
                  </span>
                )}
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1 font-medium text-foreground">
                  <MapPin className="size-3 text-primary" />
                  {m.area}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3" />
                  {m.time}
                </span>
                <span className="rounded-full bg-secondary px-2 py-0.5 font-medium">{m.skill}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-bold text-accent bg-accent/15 px-2.5 py-1 rounded-lg border border-accent/20">
                {m.need}
              </span>
              {m.isHostedByMe ? (
                <Button size="sm" variant="outline" className="text-xs border-primary/40 text-primary font-bold">
                  Manage Host
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  className="text-xs hover:bg-primary hover:text-primary-foreground"
                  onClick={() => onJoinMatch?.(m)}
                >
                  Join Match
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function TournamentsPanel({
  registeredTournaments = [],
  onRegisterClick,
}: {
  registeredTournaments?: string[]
  onRegisterClick?: (title: string) => void
}) {

  return (
    <section className="panel rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30">
      <PanelHeader title="Upcoming tournaments" action="Explore" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {TOURNAMENTS.map((t) => {
          const isRegistered = registeredTournaments.includes(t.title)
          return (
            <div key={t.title} className="flex flex-col rounded-xl border border-border bg-background/40 p-4">
              <div className="mb-3 flex items-start justify-between gap-2">
                <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Trophy className="size-4.5" />
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    STATUS_STYLES[t.status] ?? "bg-secondary text-muted-foreground"
                  }`}
                >
                  {t.status}
                </span>
              </div>
              <p className="font-semibold leading-tight">{t.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {t.sport} · {t.starts}
              </p>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-lg font-bold text-primary">{t.prize}</p>
                  <p className="text-xs text-muted-foreground">Prize pool</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium">{t.slots}</p>
                  <p className="text-xs text-muted-foreground">Entry {t.entry}</p>
                </div>
              </div>
              <Button
                size="sm"
                className={`mt-3 w-full ${isRegistered ? "bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30 pointer-events-none" : ""}`}
                disabled={isRegistered}
                onClick={() => onRegisterClick?.(t.title)}
              >
                {isRegistered ? "Registered ✓" : "Register"}
              </Button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

const SKILL_DOT: Record<string, string> = {
  Beginner: "text-muted-foreground",
  Intermediate: "text-primary",
  Pro: "text-accent",
  State: "text-accent",
  National: "text-accent",
}

export function NearbyPlayersPanel() {
  const [addedPlayers, setAddedPlayers] = useState<string[]>([])

  const handleAdd = (username: string) => {
    setAddedPlayers((prev) => [...prev, username])
    alert(`Friend request sent to ${username}!`)
  }

  return (
    <section className="panel rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30">
      <PanelHeader title="Players near you" action="See all" />
      <div className="space-y-3">
        {NEARBY_PLAYERS.map((p) => {
          const isAdded = addedPlayers.includes(p.username)
          return (
            <div key={p.username} className="flex items-center gap-3">
              <div className="relative shrink-0">
                <div className="grid size-10 place-items-center rounded-full bg-secondary text-sm font-bold text-foreground">
                  {p.name.charAt(0)}
                </div>
                {p.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-card bg-primary" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{p.name}</p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Circle className={`size-2 fill-current ${SKILL_DOT[p.skill]}`} />
                  {p.skill} · {p.area} · {p.distance}
                </div>
              </div>
              <span className="flex shrink-0 items-center gap-1 text-xs font-medium">
                <Star className="size-3.5 fill-primary text-primary" />
                {p.rating}
              </span>
              <Button
                size="sm"
                variant={isAdded ? "outline" : "secondary"}
                className={`shrink-0 ${isAdded ? "text-primary border-primary/40" : ""}`}
                disabled={isAdded}
                onClick={() => handleAdd(p.username)}
              >
                {isAdded ? "Added" : "Add"}
              </Button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function ClubsPanel() {
  const [joinedClubs, setJoinedClubs] = useState<string[]>([])

  const handleJoin = (name: string) => {
    setJoinedClubs((prev) => [...prev, name])
    alert(`🎉 You joined ${name}!`)
  }

  return (
    <section className="panel rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30">
      <PanelHeader title="Clubs to join" action="Browse" />
      <div className="space-y-3">
        {CLUBS.map((c) => {
          const isJoined = joinedClubs.includes(c.name)
          return (
            <div key={c.name} className="flex items-center gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/15 text-xs font-bold text-primary">
                {c.tag}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground">
                  {c.type} · {c.members + (isJoined ? 1 : 0)} members
                </p>
              </div>
              <Button
                size="sm"
                variant={isJoined ? "outline" : "secondary"}
                className={`shrink-0 ${isJoined ? "text-primary border-primary/40" : ""}`}
                disabled={isJoined}
                onClick={() => handleJoin(c.name)}
              >
                {isJoined ? "Joined ✓" : "Join"}
              </Button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function ChallengesPanel() {
  const [claimed, setClaimed] = useState<string[]>([])
  const doneCount = DAILY_CHALLENGES.filter((c) => c.done).length + claimed.length
  
  const handleClaim = (label: string) => {
    setClaimed((prev) => [...prev, label])
    alert(`🎉 Successfully claimed reward for '${label}'!`)
  }

  return (
    <section className="panel rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold">Daily challenges</h2>
        <span className="text-xs text-muted-foreground">
          {doneCount}/{DAILY_CHALLENGES.length} done
        </span>
      </div>
      <div className="space-y-2.5">
        {DAILY_CHALLENGES.map((c, i) => {
          const isClaimed = claimed.includes(c.label)
          const isDone = c.done || isClaimed
          
          return (
            <div
              key={c.label}
              className={`flex items-center gap-3 rounded-lg border p-3 ${
                isDone ? "border-primary/40 bg-primary/10" : "border-border bg-background/40"
              }`}
            >
              <span
                className={`grid size-6 shrink-0 place-items-center rounded-full ${
                  isDone ? "bg-primary text-primary-foreground" : "border border-border"
                }`}
              >
                {isDone && <Check className="size-3.5" />}
              </span>
              <span className={`flex-1 text-sm ${isDone ? "text-muted-foreground line-through" : ""}`}>
                {c.label}
              </span>
              {!isClaimed ? (
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="h-7 text-xs border-primary/40 text-primary"
                  onClick={() => handleClaim(c.label)}
                >
                  Claim {c.reward}
                </Button>
              ) : (
                <span className="flex items-center gap-1 text-xs font-medium text-primary">
                  <Coins className="size-3.5" />
                  Claimed
                </span>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function LeaderboardPanel({ city }: { city: string }) {
  return (
    <section className="panel rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30">
      <PanelHeader title={`${city || "City"} leaderboard`} action="Full ranks" />
      <div className="space-y-1">
        {LEADERBOARD.map((row) => (
          <div
            key={row.rank}
            className={`flex items-center gap-3 rounded-lg px-2 py-2 ${
              row.you ? "bg-primary/10" : ""
            }`}
          >
            <span
              className={`grid size-6 shrink-0 place-items-center rounded-md text-xs font-bold ${
                row.rank <= 3 ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {row.rank}
            </span>
            <span className={`flex-1 text-sm ${row.you ? "font-semibold" : ""}`}>
              {row.name}
              {row.you && <span className="ml-1.5 text-xs text-primary">(you)</span>}
            </span>
            <span className="text-sm font-medium tabular-nums">{row.points.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function BadgesPanel() {
  return (
    <section className="panel rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30">
      <PanelHeader title="Your badges" />
      <div className="flex flex-wrap gap-2">
        {BADGES.map((b) => (
          <span
            key={b.label}
            className="flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-1.5 text-xs font-medium"
          >
            <span aria-hidden>{b.icon}</span>
            {b.label}
          </span>
        ))}
      </div>
    </section>
  )
}

export function AiCoachPanel({ profile }: { profile: OnboardingData }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-primary/30 bg-primary/10 p-5">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-primary/20 blur-2xl"
      />
      <div className="relative flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Crown className="size-5" />
        </span>
        <div>
          <h2 className="font-semibold">AI Coach</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {`Ready for a ${profile.sport} session? I've built a 30-min drill plan to sharpen your ${profile.skill.toLowerCase()} game.`}
          </p>
          <Button 
            size="sm" 
            className="mt-3 glow-primary"
            onClick={() => alert(`Starting 30-min ${profile.skill.toLowerCase()} drill plan for ${profile.sport}!`)}
          >
            View my plan
          </Button>
        </div>
      </div>
    </section>
  )
}
