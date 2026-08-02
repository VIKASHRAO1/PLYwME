"use client"

import { useState } from "react"
import { Users, MapPin, Swords, Send, CheckCircle2, Sparkles, SlidersHorizontal, ShieldCheck, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { SkillLevel } from "@/lib/playverse-data"

export interface MatchRequest {
  id: string
  hostName: string
  hostUsername: string
  sport: string
  needCount: string
  skill: SkillLevel
  state: string
  city: string
  area: string
  distance: string
  time: string
  category: "Physical" | "Esports"
}

export const DEMO_MATCH_REQUESTS: MatchRequest[] = [
  {
    id: "mr1",
    hostName: "Gachibowli Strikers FC",
    hostUsername: "@gfc_captain",
    sport: "Football",
    needCount: "Need 2 Players",
    skill: "Intermediate",
    state: "Telangana",
    city: "Hyderabad",
    area: "Gachibowli Turf",
    distance: "Within 1.5 km",
    time: "Today, 6:30 PM",
    category: "Physical",
  },
  {
    id: "mr2",
    hostName: "Team Synergy",
    hostUsername: "@synergy_bgmi",
    sport: "BGMI",
    needCount: "Need 1 IGL Squad Mate",
    skill: "Pro",
    state: "Pan-India",
    city: "Online",
    area: "Esports Arena",
    distance: "Nationwide",
    time: "Tonight, 9:00 PM",
    category: "Esports",
  },
  {
    id: "mr3",
    hostName: "Smash Kings",
    hostUsername: "@smash_badminton",
    sport: "Badminton",
    needCount: "Need 1 Doubles Partner",
    skill: "Beginner",
    state: "Karnataka",
    city: "Bengaluru",
    area: "Whitefield Arena",
    distance: "Within 4 km",
    time: "Tomorrow, 7:00 AM",
    category: "Physical",
  },
  {
    id: "mr4",
    hostName: "Valorant Radiant Duo",
    hostUsername: "@ace_duelist",
    sport: "Valorant",
    needCount: "Need 1 Controller / Smoker",
    skill: "State",
    state: "Pan-India",
    city: "Online",
    area: "Mumbai Server",
    distance: "Nationwide",
    time: "Now Live",
    category: "Esports",
  },
]

export function TeamFinderPanel({ userCity = "Hyderabad", userArea = "Gachibowli" }: { userCity?: string; userArea?: string }) {
  const [requests, setRequests] = useState<MatchRequest[]>(DEMO_MATCH_REQUESTS)
  const [matchScope, setMatchScope] = useState<"Same City" | "Same District" | "Same State" | "Nationwide">("Same City")
  const [invitedIds, setInvitedIds] = useState<string[]>([])
  const [showHostModal, setShowHostModal] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Host form states
  const [newSport, setNewSport] = useState("Football")
  const [newNeed, setNewNeed] = useState("Need 2 Players")
  const [newSkill, setNewSkill] = useState<SkillLevel>("Intermediate")
  const [newDistance, setNewDistance] = useState("Within 15 km")

  function triggerInvite(req: MatchRequest) {
    if (invitedIds.includes(req.id)) return
    setInvitedIds([...invitedIds, req.id])
    setToastMessage(`🚀 Invitation sent to ${req.hostName}! They have been notified instantly.`)
    setTimeout(() => setToastMessage(null), 4000)
  }

  function handleCreatePost(e: React.FormEvent) {
    e.preventDefault()
    const created: MatchRequest = {
      id: `custom-${Date.now()}`,
      hostName: "You (Captain)",
      hostUsername: "@your_profile",
      sport: newSport,
      needCount: newNeed,
      skill: newSkill,
      state: "Telangana",
      city: userCity,
      area: `${userArea} Turf`,
      distance: newDistance,
      time: "Today, 7:00 PM",
      category: newSport === "BGMI" || newSport === "Valorant" ? "Esports" : "Physical",
    }
    setRequests([created, ...requests])
    setShowHostModal(false)
    setToastMessage(`⚡ Broadcast Live! Nearby ${newSport} players within ${newDistance} received alerts.`)
    setTimeout(() => setToastMessage(null), 4500)
  }

  return (
    <div className="space-y-6">
      {/* Toast Alert Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-primary/40 bg-card p-4 shadow-2xl backdrop-blur-xl animate-bounce">
          <Sparkles className="size-5 text-primary shrink-0" />
          <p className="text-xs font-semibold text-foreground">{toastMessage}</p>
        </div>
      )}

      {/* Header section */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-border bg-card p-5">
        <div>
          <div className="flex items-center gap-2">
            <Swords className="size-5 text-primary" />
            <h2 className="text-lg font-bold">Nationwide Team Finder & Matchmaking</h2>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Recruit teammates nearby or play with gamers across India instantly
          </p>
        </div>

        <Button onClick={() => setShowHostModal(true)} className="glow-primary gap-1.5 self-start sm:self-auto">
          <Send className="size-4" />
          <span>Post Match Request</span>
        </Button>
      </div>

      {/* Scope Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-secondary/40 p-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
          <SlidersHorizontal className="size-4 text-primary" /> Matchmaking Scope:
        </div>

        <div className="flex items-center gap-1">
          {(["Same City", "Same District", "Same State", "Nationwide"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setMatchScope(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                matchScope === s
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Match Requests Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {requests.map((r) => {
          const isInvited = invitedIds.includes(r.id)
          return (
            <div
              key={r.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 shadow-lg"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-primary">
                    <Flame className="size-3.5" /> {r.needCount}
                  </span>
                  <span className="rounded-md bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    {r.skill}
                  </span>
                </div>

                <h3 className="font-bold text-base">{r.hostName}</h3>
                <p className="text-xs text-muted-foreground">{r.hostUsername}</p>

                <div className="mt-3 space-y-1 text-xs text-muted-foreground border-t border-border pt-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Sport / Game:</span>
                    <span className="font-semibold text-primary">{r.sport}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Location:</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3 text-primary" /> {r.area}, {r.city}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Distance Range:</span>
                    <span>{r.distance}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Match Time:</span>
                    <span className="text-emerald-400 font-semibold">{r.time}</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => triggerInvite(r)}
                variant={isInvited ? "secondary" : "default"}
                disabled={isInvited}
                className={`mt-4 w-full gap-1.5 ${!isInvited ? "glow-primary" : ""}`}
              >
                {isInvited ? (
                  <>
                    <CheckCircle2 className="size-4 text-emerald-400" />
                    <span>Invitation Sent</span>
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    <span>Send Join Request</span>
                  </>
                )}
              </Button>
            </div>
          )
        })}
      </div>

      {/* Host Request Modal */}
      {showHostModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-bold text-base">Host a Match Request</h3>
              <button
                onClick={() => setShowHostModal(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Sport / Game</label>
                <select
                  value={newSport}
                  onChange={(e) => setNewSport(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 outline-none focus:border-primary"
                >
                  <option value="Football">⚽ Football</option>
                  <option value="Cricket">🏏 Cricket</option>
                  <option value="Badminton">🏸 Badminton</option>
                  <option value="BGMI">🎯 BGMI</option>
                  <option value="Valorant">🔫 Valorant</option>
                  <option value="Basketball">🏀 Basketball</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Recruitment Tagline</label>
                <input
                  type="text"
                  value={newNeed}
                  onChange={(e) => setNewNeed(e.target.value)}
                  placeholder="e.g. Need 2 Football Players"
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 outline-none focus:border-primary"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Required Skill Level</label>
                <select
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value as SkillLevel)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 outline-none focus:border-primary"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Pro">Pro</option>
                  <option value="State">State</option>
                  <option value="National">National</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Broadcast Radius</label>
                <select
                  value={newDistance}
                  onChange={(e) => setNewDistance(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 outline-none focus:border-primary"
                >
                  <option value="Within 5 km">Within 5 km</option>
                  <option value="Within 15 km">Within 15 km</option>
                  <option value="Within 50 km">Within 50 km</option>
                  <option value="Nationwide">Nationwide (Esports / Online)</option>
                </select>
              </div>

              <div className="pt-3 flex gap-2">
                <Button type="button" variant="secondary" onClick={() => setShowHostModal(false)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 glow-primary">
                  Broadcast Now
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
