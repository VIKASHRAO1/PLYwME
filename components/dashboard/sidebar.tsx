"use client"

import { Logo } from "@/components/logo"
import type { OnboardingData } from "@/lib/playverse-data"
import {
  LayoutDashboard,
  Trophy,
  Users2,
  Swords,
  Compass,
  MessageSquare,
  Sparkles,
  Settings,
  MapPin,
} from "lucide-react"

export type NavItem = "Dashboard" | "Discover" | "Matches" | "Tournaments" | "Clubs" | "Team Finder" | "AI Coach" | "Chat"

const NAV: Array<{ id: NavItem; icon: any; label: string }> = [
  { id: "Dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { id: "Discover", icon: Compass, label: "Nationwide Discover" },
  { id: "Matches", icon: Swords, label: "Matches & Venues" },
  { id: "Tournaments", icon: Trophy, label: "Tournaments" },
  { id: "Clubs", icon: Users2, label: "Clubs & Academies" },
  { id: "Team Finder", icon: Swords, label: "Team Recruitment" },
  { id: "Chat", icon: MessageSquare, label: "Team Chat" },
  { id: "AI Coach", icon: Sparkles, label: "AI Coach" },
]

export function Sidebar({
  profile,
  activeNav,
  onSelectNav,
}: {
  profile: OnboardingData
  activeNav: NavItem
  onSelectNav: (nav: NavItem) => void
}) {
  return (
    <aside className="panel sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
      <div className="p-5">
        <Logo />
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV.map(({ id, icon: Icon, label }) => {
          const active = activeNav === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectNav(id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors ${
                active
                  ? "border border-primary/30 bg-primary/15 text-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <Icon className={`size-4 ${active ? "text-primary" : ""}`} />
              <span className="truncate">{label}</span>
              {active && (
                <span className="glow-primary animate-pulse-glow ml-auto size-1.5 rounded-full bg-primary" />
              )}
            </button>
          )
        })}
      </nav>

      <div className="border-t border-border p-3 space-y-2">
        <div className="flex items-center gap-2 rounded-xl bg-primary/10 border border-primary/20 p-2.5 text-xs">
          <MapPin className="size-4 text-primary shrink-0" />
          <div className="min-w-0">
            <p className="font-bold text-foreground truncate">{profile.city || "Hyderabad"}</p>
            <p className="text-[10px] text-muted-foreground truncate">{profile.state || "Telangana"}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg bg-secondary p-2.5">
          <div className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-xs font-semibold">{profile.name}</p>
            <p className="truncate text-[10px] text-muted-foreground">{profile.username}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
