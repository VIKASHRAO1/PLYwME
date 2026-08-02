"use client"

import { useState, useMemo } from "react"
import { VenueMapWrapper } from "@/components/maps/venue-map-wrapper"
import { TournamentDiscovery } from "./tournament-discovery"
import { TeamFinderPanel } from "./team-finder-panel"
import {
  NEARBY_PLAYERS,
  CLUBS,
  type OnboardingData,
  type SkillLevel,
} from "@/lib/playverse-data"
import {
  MapPin,
  Compass,
  Users2,
  Trophy,
  Swords,
  Building2,
  Star,
  Circle,
  ShieldCheck,
  Navigation,
  Search,
  Filter,
  Check,
  UserCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export interface DiscoverPanelProps {
  profile: OnboardingData
}

export function DiscoverPanel({ profile }: DiscoverPanelProps) {
  const [activeTab, setActiveTab] = useState<"map" | "players" | "clubs" | "tournaments" | "teams">("map")
  const [radiusFilter, setRadiusFilter] = useState<string>("20 km")
  const [sportFilter, setSportFilter] = useState<string>("All")
  const [invitedPlayerUsernames, setInvitedPlayerUsernames] = useState<string[]>([])
  const [joinedClubNames, setJoinedClubNames] = useState<string[]>([])

  // Location details derived from profile
  const userState = profile.state || "Telangana"
  const userCity = profile.city || "Hyderabad"
  const userArea = profile.region || "Gachibowli"

  function toggleInvitePlayer(username: string) {
    if (invitedPlayerUsernames.includes(username)) {
      setInvitedPlayerUsernames(invitedPlayerUsernames.filter((u) => u !== username))
    } else {
      setInvitedPlayerUsernames([...invitedPlayerUsernames, username])
    }
  }

  function toggleJoinClub(clubName: string) {
    if (joinedClubNames.includes(clubName)) {
      setJoinedClubNames(joinedClubNames.filter((c) => c !== clubName))
    } else {
      setJoinedClubNames([...joinedClubNames, clubName])
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Banner & Radius Control Bar */}
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="size-5 text-primary" />
              <h2 className="text-lg font-bold">Nationwide Discovery Hub</h2>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Exploring: <span className="font-semibold text-foreground">{userArea}, {userCity}, {userState}</span>
            </p>
          </div>

          {/* Dynamic Radius Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <span className="text-xs font-semibold text-muted-foreground mr-1 shrink-0">Radius:</span>
            {["5 km", "10 km", "20 km", "50 km", "100 km", "Nationwide"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRadiusFilter(r)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  radiusFilter === r
                    ? "bg-primary text-primary-foreground font-bold shadow-sm"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* View Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto border-t border-border pt-3 scrollbar-none">
          {[
            { id: "map", label: "Interactive Map & Venues", icon: MapPin },
            { id: "players", label: "Nearby Players", icon: Users2 },
            { id: "clubs", label: "Clubs & Academies", icon: Building2 },
            { id: "tournaments", label: "Tournaments", icon: Trophy },
            { id: "teams", label: "Team Recruitment", icon: Swords },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id as any)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold shrink-0 transition-colors ${
                activeTab === id
                  ? "border border-primary/40 bg-primary/20 text-primary"
                  : "border border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <Icon className="size-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Interactive Map & Venues */}
      {activeTab === "map" && (() => {
        const numericRadius = radiusFilter === "Nationwide" ? 1000 : parseInt(radiusFilter) || 20;
        return <VenueMapWrapper state={userState} city={userCity} area={userArea} radius={numericRadius} />;
      })()}

      {/* Tab 2: Nearby Players */}
      {activeTab === "players" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base">Players within {radiusFilter}</h3>
            <span className="text-xs text-muted-foreground">Showing verified players near {userCity}</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NEARBY_PLAYERS.map((p) => {
              const isInvited = invitedPlayerUsernames.includes(p.username)
              return (
                <div
                  key={p.username}
                  className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="grid size-11 place-items-center rounded-full bg-primary/20 font-bold text-primary">
                        {p.name.charAt(0)}
                      </div>
                      {p.online && (
                        <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-card bg-emerald-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{p.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {p.skill} · {p.area} ({p.distance})
                      </p>
                      <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-amber-400">
                        <Star className="size-3 fill-amber-400" /> {p.rating} Google Score
                      </div>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    variant={isInvited ? "secondary" : "default"}
                    onClick={() => toggleInvitePlayer(p.username)}
                    className={!isInvited ? "glow-primary" : ""}
                  >
                    {isInvited ? <Check className="size-4 text-emerald-400" /> : "Invite"}
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Clubs & Academies */}
      {activeTab === "clubs" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base">Clubs & Sports Academies</h3>
            <span className="text-xs text-muted-foreground">Registered in {userState}</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {CLUBS.map((c) => {
              const isJoined = joinedClubNames.includes(c.name)
              return (
                <div
                  key={c.name}
                  className="flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40"
                >
                  <div className="flex items-center gap-4">
                    <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-sm font-black text-primary">
                      {c.tag}
                    </div>
                    <div>
                      <h4 className="font-bold text-base">{c.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {c.type} · {c.members} Active Members
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                        <ShieldCheck className="size-3" /> Verified Club
                      </span>
                    </div>
                  </div>

                  <Button
                    variant={isJoined ? "secondary" : "default"}
                    onClick={() => toggleJoinClub(c.name)}
                    className={!isJoined ? "glow-primary" : ""}
                  >
                    {isJoined ? "Member" : "Join Club"}
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Tab 4: Tournaments */}
      {activeTab === "tournaments" && (
        <TournamentDiscovery defaultState={userState} defaultCity={userCity} />
      )}

      {/* Tab 5: Team Finder */}
      {activeTab === "teams" && (
        <TeamFinderPanel userCity={userCity} userArea={userArea} />
      )}
    </div>
  )
}
