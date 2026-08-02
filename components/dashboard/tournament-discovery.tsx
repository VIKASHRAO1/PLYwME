"use client"

import { useState, useMemo } from "react"
import { getStates, getDistrictsForState, getCitiesByDistrict, getLocalitiesForCity } from "@/lib/location-service"
import { Trophy, MapPin, Filter, Search, Calendar, DollarSign, Award, Users, ChevronRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface TournamentItem {
  id: string
  title: string
  sport: string
  category: "Physical" | "Esports"
  state: string
  district: string
  city: string
  area: string
  prize: string
  prizeNum: number
  entry: string
  slots: string
  starts: string
  status: "Open" | "Filling Fast" | "Live"
  skillLevel: string
  organizer: string
}

export const NATIONWIDE_TOURNAMENTS: TournamentItem[] = [
  {
    id: "t1",
    title: "Hyderabad Champions Cup 2026",
    sport: "Football",
    category: "Physical",
    state: "Telangana",
    district: "Hyderabad",
    city: "Hyderabad",
    area: "Gachibowli",
    prize: "₹1,00,000",
    prizeNum: 100000,
    entry: "₹1,000",
    slots: "14/16 teams",
    starts: "Sat, 6 PM",
    status: "Filling Fast",
    skillLevel: "Open to All",
    organizer: "Telangana Sports Association",
  },
  {
    id: "t2",
    title: "India BGMI Pro Scrims & Championship",
    sport: "BGMI",
    category: "Esports",
    state: "All India",
    district: "Nationwide",
    city: "Online",
    area: "Pan-India",
    prize: "₹5,00,000",
    prizeNum: 500000,
    entry: "Free",
    slots: "98/128 squads",
    starts: "Live now",
    status: "Live",
    skillLevel: "Pro",
    organizer: "PLYwME Esports",
  },
  {
    id: "t3",
    title: "Bengaluru Smash Open",
    sport: "Badminton",
    category: "Physical",
    state: "Karnataka",
    district: "Bengaluru Urban",
    city: "Bengaluru",
    area: "Whitefield",
    prize: "₹40,000",
    prizeNum: 40000,
    entry: "₹400",
    slots: "24/32 players",
    starts: "Sun, 9 AM",
    status: "Open",
    skillLevel: "Intermediate",
    organizer: "Karnataka Badminton Club",
  },
  {
    id: "t4",
    title: "Mumbai Turf League 2026",
    sport: "Football",
    category: "Physical",
    state: "Maharashtra",
    district: "Mumbai Suburban",
    city: "Mumbai",
    area: "Bandra",
    prize: "₹1,50,000",
    prizeNum: 150000,
    entry: "₹1,200",
    slots: "8/12 teams",
    starts: "Next Fri, 7 PM",
    status: "Open",
    skillLevel: "State",
    organizer: "Bandra Football Alliance",
  },
  {
    id: "t5",
    title: "Valorant National Showdown",
    sport: "Valorant",
    category: "Esports",
    state: "All India",
    district: "Nationwide",
    city: "Online",
    area: "Pan-India",
    prize: "₹2,50,000",
    prizeNum: 250000,
    entry: "Free",
    slots: "42/64 teams",
    starts: "Sat, 8 PM",
    status: "Filling Fast",
    skillLevel: "Open to All",
    organizer: "Riot India Circuit",
  },
  {
    id: "t6",
    title: "Delhi NCR Box Cricket Fest",
    sport: "Cricket",
    category: "Physical",
    state: "Delhi",
    district: "New Delhi",
    city: "New Delhi",
    area: "Connaught Place",
    prize: "₹75,000",
    prizeNum: 75000,
    entry: "₹800",
    slots: "10/16 teams",
    starts: "Sun, 4 PM",
    status: "Open",
    skillLevel: "Beginner Friendly",
    organizer: "Capital Sports Hub",
  },
]

export function TournamentDiscovery({ defaultState = "", defaultCity = "" }: { defaultState?: string; defaultCity?: string }) {
  const [scope, setScope] = useState<"India" | "State" | "District" | "City" | "Area">("India")
  const [selectedState, setSelectedState] = useState(defaultState || "Telangana")
  const [selectedDistrict, setSelectedDistrict] = useState("")
  const [selectedCity, setSelectedCity] = useState(defaultCity || "")
  const [selectedArea, setSelectedArea] = useState("")
  const [sportFilter, setSportFilter] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const states = useMemo(() => getStates("India"), [])
  const districts = useMemo(() => (selectedState ? getDistrictsForState(selectedState) : []), [selectedState])
  const cities = useMemo(() => (selectedState ? getCitiesByDistrict(selectedState, selectedDistrict) : []), [selectedState, selectedDistrict])
  const areas = useMemo(() => (selectedState && selectedCity ? getLocalitiesForCity(selectedState, selectedCity) : []), [selectedState, selectedCity])

  const filteredTournaments = useMemo(() => {
    return NATIONWIDE_TOURNAMENTS.filter((t) => {
      // Search text filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const match =
          t.title.toLowerCase().includes(q) ||
          t.sport.toLowerCase().includes(q) ||
          t.city.toLowerCase().includes(q) ||
          t.area.toLowerCase().includes(q)
        if (!match) return false
      }

      // Sport filter
      if (sportFilter !== "All" && t.sport !== sportFilter) {
        if (sportFilter === "Esports" && t.category !== "Esports") return false
        if (sportFilter === "Physical" && t.category !== "Physical") return false
        if (sportFilter !== "Esports" && sportFilter !== "Physical" && t.sport !== sportFilter) return false
      }

      // Location scope filter
      if (t.state === "All India") return true // Pan-India esports open to all

      if (scope === "State" && selectedState) {
        if (t.state !== selectedState) return false
      } else if (scope === "District" && selectedDistrict) {
        if (t.district !== selectedDistrict) return false
      } else if (scope === "City" && selectedCity) {
        if (t.city !== selectedCity) return false
      } else if (scope === "Area" && selectedArea) {
        if (t.area !== selectedArea) return false
      }

      return true
    })
  }, [searchQuery, sportFilter, scope, selectedState, selectedDistrict, selectedCity, selectedArea])

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/20 via-primary/10 to-background p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Trophy className="size-6 text-primary" />
              <h2 className="text-xl font-bold tracking-tight">Nationwide Tournament Discovery</h2>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Filter by State, District, City, Area, Sport, or Prize Pool across India
            </p>
          </div>
          <span className="flex items-center gap-1.5 rounded-xl bg-card border border-border px-3 py-1.5 text-xs font-bold text-primary self-start sm:self-auto">
            🏆 {filteredTournaments.length} Active Tournaments
          </span>
        </div>
      </div>

      {/* Cascading Location Hierarchy Toolbar */}
      <div className="rounded-2xl border border-border bg-card p-4 space-y-4 shadow-xl">
        <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <Filter className="size-4 text-primary" /> Geographic Filter Scope
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-secondary p-1">
            {(["India", "State", "District", "City", "Area"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setScope(s)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  scope === s
                    ? "bg-primary text-primary-foreground font-bold shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s === "India" ? "🇮🇳 Entire India" : s}
              </button>
            ))}
          </div>
        </div>

        {/* Cascading Selectors depending on selected scope */}
        {scope !== "India" && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {/* State selector */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-muted-foreground">State</label>
              <select
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value)
                  setSelectedDistrict("")
                  setSelectedCity("")
                  setSelectedArea("")
                }}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary"
              >
                {states.map((st) => (
                  <option key={st.name} value={st.name}>
                    {st.name}
                  </option>
                ))}
              </select>
            </div>

            {/* District selector */}
            {(scope === "District" || scope === "City" || scope === "Area") && (
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted-foreground">District</label>
                <select
                  value={selectedDistrict}
                  onChange={(e) => {
                    setSelectedDistrict(e.target.value)
                    setSelectedCity("")
                    setSelectedArea("")
                  }}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary"
                >
                  <option value="">All Districts</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* City selector */}
            {(scope === "City" || scope === "Area") && (
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted-foreground">City</label>
                <select
                  value={selectedCity}
                  onChange={(e) => {
                    setSelectedCity(e.target.value)
                    setSelectedArea("")
                  }}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary"
                >
                  <option value="">All Cities</option>
                  {cities.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Area selector */}
            {scope === "Area" && (
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted-foreground">Locality / Area</label>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary"
                >
                  <option value="">All Localities</option>
                  {areas.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {/* Sport & Search Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by tournament title, sport, city, or area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-border bg-background py-2 pl-9 pr-3 text-xs outline-none placeholder:text-muted-foreground focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {["All", "Football", "BGMI", "Badminton", "Valorant", "Cricket", "Esports", "Physical"].map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSportFilter(sp)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  sportFilter === sp
                    ? "bg-primary/20 text-primary border border-primary/40"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {sp}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tournaments Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredTournaments.map((t) => (
          <div
            key={t.id}
            className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-xl"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Trophy className="size-5" />
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    t.status === "Live"
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse"
                      : t.status === "Filling Fast"
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {t.status}
                </span>
              </div>

              <h3 className="font-bold text-base leading-snug text-foreground group-hover:text-primary transition-colors">
                {t.title}
              </h3>

              <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-primary shrink-0" />
                  <span className="truncate">
                    {t.city === "Online" ? "💻 Online Pan-India" : `${t.area}, ${t.city}, ${t.state}`}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-primary shrink-0" />
                  <span>{t.starts} · {t.skillLevel}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="size-3.5 text-primary shrink-0" />
                  <span>{t.slots}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-semibold">Prize Pool</p>
                <p className="text-lg font-black text-primary tabular-nums">{t.prize}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground uppercase font-semibold">Entry Fee</p>
                <p className="text-xs font-bold text-foreground">{t.entry}</p>
              </div>
            </div>

            <Button className="mt-3 w-full glow-primary gap-1">
              <span>Register Now</span>
              <ChevronRight className="size-4" />
            </Button>
          </div>
        ))}

        {filteredTournaments.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <Trophy className="size-12 text-muted-foreground opacity-40 mb-3" />
            <p className="text-base font-semibold">No tournaments found for this filter</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try switching to "🇮🇳 Entire India" or changing the sport category.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
