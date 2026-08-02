"use client"

import { useState } from "react"
import type { OnboardingData, OpenMatch } from "@/lib/playverse-data"
import { GAME_HUBS, OPEN_MATCHES } from "@/lib/playverse-data"
import { HostMatchModal } from "./host-match-modal"
import { NotificationsModal } from "./notifications-modal"
import { CoinsModal } from "./coins-modal"
import { MatchDetailsModal } from "./match-details-modal"
import { TournamentRegistrationModal } from "./tournament-registration-modal"
import type { NotificationItem } from "./notifications-modal"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { Sidebar, type NavItem } from "./sidebar"
import { DiscoverPanel } from "./discover-panel"
import { TournamentDiscovery } from "./tournament-discovery"
import { TeamFinderPanel } from "./team-finder-panel"
import { ChatPanel } from "./chat-panel"
import { GameHub } from "./game-hub"
import { VenueMapWrapper } from "@/components/maps/venue-map-wrapper"
import { SmartLocationSelector, type SmartLocationValue } from "@/components/ui/smart-location-selector"
import { SplashScreen } from "@/components/ui/splash-screen"
import { ArenaBackground, type ThemeStyle } from "@/components/arena-background"
import {
  AiCoachPanel,
  BadgesPanel,
  ChallengesPanel,
  ClubsPanel,
  LeaderboardPanel,
  NearbyPlayersPanel,
  OpenMatchesPanel,
  TournamentsPanel,
} from "./panels"
import {
  Search,
  Bell,
  Plus,
  Coins,
  Flame,
  Trophy,
  Star,
  MapPin,
  BadgeCheck,
  Globe2,
  Compass,
  Swords,
  Users2,
  Sparkles,
  Gamepad2,
  ChevronRight,
  Zap,
  Play,
  Share2,
} from "lucide-react"

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: typeof Coins
  label: string
  value: string
  sub: string
}) {
  return (
    <div className="panel group relative overflow-hidden rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
      />
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4 text-primary" />
        <span className="text-xs font-medium tracking-wide uppercase">{label}</span>
      </div>
      <p className="mt-2 font-mono text-2xl font-bold tabular-nums">{value}</p>
      <p className="text-xs text-muted-foreground">{sub}</p>
    </div>
  )
}

export function Dashboard({
  profile: initialProfile,
  onReset,
}: {
  profile: OnboardingData
  onReset: () => void
}) {
  const [profile, setProfile] = useState<OnboardingData>(initialProfile)
  const [activeNav, setActiveNav] = useState<NavItem>("Dashboard")
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null)
  const [activeTheme, setActiveTheme] = useState<ThemeStyle>("default")
  const [showSplash, setShowSplash] = useState(true)
  const [showLocationModal, setShowLocationModal] = useState(false)
  const [tempLocation, setTempLocation] = useState<SmartLocationValue>({
    country: profile.country || "India",
    state: profile.state || "Telangana",
    district: profile.district || "Hyderabad",
    city: profile.city || "Hyderabad",
    area: profile.region || "Gachibowli",
    pincode: profile.pincode || "500032",
  })

  const [showHostMatchModal, setShowHostMatchModal] = useState(false)
  const [showNotificationsModal, setShowNotificationsModal] = useState(false)
  const [showCoinsModal, setShowCoinsModal] = useState(false)
  const [coins, setCoins] = useState(1240)
  const [openMatches, setOpenMatches] = useState<OpenMatch[]>(OPEN_MATCHES)
  const [selectedMatch, setSelectedMatch] = useState<OpenMatch | null>(null)
  const [showMatchDetailsModal, setShowMatchDetailsModal] = useState(false)

  const [selectedTournament, setSelectedTournament] = useState<string | null>(null)
  const [showRegistrationModal, setShowRegistrationModal] = useState(false)
  const [registeredTournaments, setRegisteredTournaments] = useState<string[]>([])

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "1",
      title: "Team Invite Received!",
      description: "Arjun Reddy invited you to join 'Gachibowli Strikers FC' for Saturday Turf Clash.",
      time: "10 mins ago",
      type: "invite",
      read: false,
    },
    {
      id: "2",
      title: "Tournament Bracket Live",
      description: "Hyderabad Champions Cup ₹50k round 1 matches are scheduled for 6:00 PM today.",
      time: "1 hour ago",
      type: "tournament",
      read: false,
    },
    {
      id: "3",
      title: "+100 XP Level Up!",
      description: "Congratulations! You reached Level 12 Rising Star rank in PLYwME.",
      time: "2 hours ago",
      type: "xp",
      read: true,
    },
    {
      id: "4",
      title: "Location Updated",
      description: "PLYwME set to Gachibowli, Hyderabad, Telangana.",
      time: "Yesterday",
      type: "system",
      read: true,
    },
  ])

  const handleMatchHosted = (newMatch: OpenMatch) => {
    setOpenMatches((prev) => [newMatch, ...prev])
  }

  const xp = 8210
  const nextLevel = 10000
  const pct = Math.round((xp / nextLevel) * 100)

  function openGameHub(gameId: string) {
    const hub = GAME_HUBS[gameId]
    if (hub) {
      setActiveTheme(hub.bgTheme as ThemeStyle)
    }
    setSelectedGameId(gameId)
  }

  function saveLocationChange() {
    setProfile({
      ...profile,
      country: tempLocation.country,
      state: tempLocation.state,
      district: tempLocation.district,
      city: tempLocation.city,
      region: tempLocation.area,
      pincode: tempLocation.pincode,
    })
    setShowLocationModal(false)
  }

  const handleTournamentRegister = (title: string, details: { teamName: string; playerId: string }) => {
    setRegisteredTournaments((prev) => [...prev, title])
    setShowRegistrationModal(false)
    setNotifications((prev) => [
      {
        id: Math.random().toString(36).substr(2, 9),
        title: "Registration Confirmed!",
        description: `You have successfully registered for ${title} as ${details.teamName}.`,
        time: "Just now",
        type: "tournament",
        read: false,
      },
      ...prev,
    ])
  }

  return (
    <div className="flex min-h-svh bg-background text-foreground relative">
      {/* Dynamic Background with Theme Switching */}
      <ArenaBackground themeStyle={activeTheme} />

      {/* Gen Z Splash Screen */}
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <Sidebar profile={profile} activeNav={activeNav} onSelectNav={(nav) => {
        setSelectedGameId(null)
        setActiveTheme("default")
        setActiveNav(nav)
      }} />

      <div className="flex min-w-0 flex-1 flex-col z-10">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/80 px-5 py-3 backdrop-blur-xl">
          <Logo className="flex-1 lg:hidden" />

          {/* Location Switcher Button */}
          <button
            type="button"
            onClick={() => setShowLocationModal(true)}
            className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground shadow-sm"
          >
            <MapPin className="size-3.5" />
            <span className="truncate max-w-[200px]">
              {profile.region ? `${profile.region}, ` : ""}
              {profile.city || "Hyderabad"}, {profile.state || "Telangana"}
            </span>
            <span className="hidden sm:inline text-[10px] opacity-75 font-mono">
              (PIN: {profile.pincode || "500032"})
            </span>
          </button>

          {/* Search bar */}
          <div className="relative hidden flex-1 sm:block max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search games, turfs, gaming cafés, tournaments…"
              className="w-full rounded-xl border border-border bg-input/40 py-1.5 pl-9 pr-3 text-xs outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCoinsModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-secondary px-3 py-1.5 text-xs font-bold hover:bg-secondary/80 transition-colors"
            >
              <Coins className="size-4 text-primary" />
              {coins.toLocaleString()}
            </button>
            <Button
              variant="secondary"
              size="icon"
              aria-label="Notifications"
              className="size-8 rounded-xl"
              onClick={() => setShowNotificationsModal(true)}
            >
              <Bell className="size-4" />
            </Button>
            <Button
              size="sm"
              onClick={() => setShowHostMatchModal(true)}
              className="gap-1.5 glow-primary rounded-xl text-xs font-semibold hover:scale-105 transition-transform"
            >
              <Plus className="size-3.5" />
              <span className="hidden sm:inline">Host Match</span>
            </Button>
          </div>
        </header>

        {/* Mobile Nav Toolbar */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-border bg-card/60 px-4 py-2 lg:hidden scrollbar-none">
          {[
            { id: "Dashboard", label: "Dashboard", icon: Trophy },
            { id: "Discover", label: "Discover", icon: Compass },
            { id: "Matches", label: "Venues", icon: MapPin },
            { id: "Tournaments", label: "Tournaments", icon: Trophy },
            { id: "Clubs", label: "Clubs", icon: Users2 },
            { id: "Team Finder", label: "Teams", icon: Swords },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSelectedGameId(null)
                setActiveTheme("default")
                setActiveNav(id as NavItem)
              }}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold shrink-0 transition-colors ${
                activeNav === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="size-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <main className="flex-1 space-y-6 p-5">
          {/* Game Hub view override if selected */}
          {selectedGameId ? (
            <GameHub
              gameId={selectedGameId}
              onBack={() => {
                setSelectedGameId(null)
                setActiveTheme("default")
              }}
              onOpenMatchmaking={() => {
                setSelectedGameId(null)
                setActiveTheme("default")
                setActiveNav("Team Finder")
              }}
            />
          ) : (
            <>
              {activeNav === "Discover" && <DiscoverPanel profile={profile} />}

              {activeNav === "Tournaments" && (
                <TournamentDiscovery defaultState={profile.state} defaultCity={profile.city} />
              )}

              {activeNav === "Team Finder" && (
                <TeamFinderPanel userCity={profile.city} userArea={profile.region} />
              )}

              {activeNav === "Chat" && <ChatPanel profile={profile} />}

              {activeNav === "Matches" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold">Interactive Google Maps & Sports Places</h2>
                      <p className="text-xs text-muted-foreground">
                        Explore 50+ place types in {profile.region || profile.city}, {profile.state}
                      </p>
                    </div>
                  </div>
                  <VenueMapWrapper state={profile.state} city={profile.city} area={profile.region} />
                </div>
              )}

              {activeNav === "Clubs" && <DiscoverPanel profile={profile} />}

              {activeNav === "AI Coach" && (
                <div className="max-w-2xl mx-auto space-y-6">
                  <AiCoachPanel profile={profile} />
                </div>
              )}

              {activeNav === "Dashboard" && (
                <>
                  {/* Hero / welcome */}
                  <section className="panel relative overflow-hidden rounded-2xl border border-border bg-card p-6">
                    <span aria-hidden className="hud-stripes pointer-events-none absolute inset-0" />
                    <div className="relative flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Welcome to PLYwME Arena,</p>
                        <h1 className="flex items-center gap-2 text-2xl font-black tracking-tight mt-0.5">
                          {profile.name}
                          <BadgeCheck className="size-5 text-primary" />
                        </h1>
                        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                          <button
                            onClick={() => setShowLocationModal(true)}
                            className="flex items-center gap-1 rounded-full bg-primary/15 px-3 py-1 font-semibold text-primary border border-primary/30 hover:bg-primary/25 transition-colors"
                          >
                            <MapPin className="size-3 text-primary" />
                            {profile.region ? `${profile.region}, ` : ""}
                            {profile.city || "Hyderabad"}, {profile.state || "Telangana"}
                          </button>
                          <span className="rounded-full bg-secondary px-2.5 py-1 font-medium text-foreground">
                            {profile.sport}
                          </span>
                          <span className="rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">
                            {profile.skill} Level
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={onReset} className="text-muted-foreground text-xs">
                        Reset Onboarding
                      </Button>
                    </div>

                    {/* XP bar */}
                    <div className="relative mt-6">
                      <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-semibold tracking-wide uppercase">Level 12 · Rising Star</span>
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          {xp.toLocaleString()} / {nextLevel.toLocaleString()} XP
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full border border-primary/20 bg-secondary">
                        <div
                          className="glow-primary animate-pulse-glow h-full rounded-full bg-primary"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </section>

                  {/* Continue Playing / Game Hubs Section */}
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-bold flex items-center gap-2">
                        <Gamepad2 className="size-5 text-primary" /> Explore Official Game & Sports Hubs
                      </h2>
                      <span className="text-xs text-muted-foreground">Click card for official theme & branding</span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                      {[
                        { id: "bgmi", name: "BGMI", icon: "🎯", color: "from-amber-500/20 to-orange-500/20", border: "hover:border-orange-500" },
                        { id: "valorant", name: "Valorant", icon: "🔫", color: "from-fuchsia-500/20 to-pink-500/20", border: "hover:border-pink-500" },
                        { id: "football", name: "Football Turf", icon: "⚽", color: "from-emerald-500/20 to-teal-500/20", border: "hover:border-emerald-500" },
                        { id: "basketball", name: "Basketball", icon: "🏀", color: "from-orange-500/20 to-amber-500/20", border: "hover:border-amber-500" },
                        { id: "swimming", name: "Swimming", icon: "🏊‍♂️", color: "from-cyan-500/20 to-blue-500/20", border: "hover:border-cyan-500" },
                        { id: "chess", name: "Chess Masters", icon: "♟️", color: "from-yellow-500/20 to-amber-600/20", border: "hover:border-yellow-500" },
                      ].map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => openGameHub(g.id)}
                          className={`group flex flex-col justify-between rounded-2xl border border-border bg-gradient-to-br ${g.color} p-4 text-left transition-all hover:scale-105 ${g.border} shadow-lg`}
                        >
                          <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{g.icon}</div>
                          <div>
                            <p className="font-bold text-sm text-foreground">{g.name}</p>
                            <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
                              Open Hub <ChevronRight className="size-3 text-primary" />
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Stats */}
                  <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <StatCard icon={Trophy} label="Tournaments" value="14" sub="3 won this season" />
                    <StatCard icon={Flame} label="Win rate" value="68%" sub="+6% this month" />
                    <StatCard icon={Star} label="Rating" value="4.7" sub="from 92 matches" />
                    <StatCard icon={Coins} label="Coins" value="1,240" sub="redeem for perks" />
                  </section>

                  {/* Main grid */}
                  <div className="grid gap-6 xl:grid-cols-3">
                    <div className="space-y-6 xl:col-span-2">
                      <AiCoachPanel profile={profile} />
                      <OpenMatchesPanel
                        sport={profile.sport}
                        matches={openMatches}
                        onHostMatch={() => setShowHostMatchModal(true)}
                        onJoinMatch={(match) => {
                          setSelectedMatch(match)
                          setShowMatchDetailsModal(true)
                        }}
                      />
                      <TournamentsPanel 
                        registeredTournaments={registeredTournaments} 
                        onRegisterClick={(title) => {
                          setSelectedTournament(title)
                          setShowRegistrationModal(true)
                        }} 
                      />
                    </div>
                    <div className="space-y-6">
                      <ChallengesPanel />
                      <NearbyPlayersPanel />
                      <LeaderboardPanel city={profile.city} />
                      <ClubsPanel />
                      <BadgesPanel />
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </main>
      </div>

      {/* Host Match Modal */}
      <HostMatchModal
        isOpen={showHostMatchModal}
        onClose={() => setShowHostMatchModal(false)}
        profile={profile}
        onMatchHosted={handleMatchHosted}
      />

      <NotificationsModal
        isOpen={showNotificationsModal}
        onClose={() => setShowNotificationsModal(false)}
        notifications={notifications}
        setNotifications={setNotifications}
      />

      <CoinsModal
        isOpen={showCoinsModal}
        onClose={() => setShowCoinsModal(false)}
        coins={coins}
        onRedeem={(cost) => setCoins((prev) => prev - cost)}
      />

      <MatchDetailsModal
        isOpen={showMatchDetailsModal}
        onClose={() => setShowMatchDetailsModal(false)}
        match={selectedMatch}
      />

      <TournamentRegistrationModal
        isOpen={showRegistrationModal}
        onClose={() => setShowRegistrationModal(false)}
        tournamentTitle={selectedTournament || ""}
        onRegister={handleTournamentRegister}
      />

      {/* Location Switcher Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <Globe2 className="size-5 text-primary" />
                <h3 className="font-bold text-base">Change PLYwME Location (India)</h3>
              </div>
              <button
                onClick={() => setShowLocationModal(false)}
                className="text-muted-foreground hover:text-foreground font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <SmartLocationSelector
              value={tempLocation}
              onChange={setTempLocation}
            />

            <div className="pt-2 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setShowLocationModal(false)}>
                Cancel
              </Button>
              <Button onClick={saveLocationChange} className="glow-primary">
                Save & Update Dashboard
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
