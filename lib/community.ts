/**
 * Location-aware demo data engine.
 * Everything (venues, players, clubs, tournaments, matches) is generated
 * deterministically from the player's chosen state / district / city / area,
 * so PlayVerse feels populated anywhere in India.
 */

import { getAreas, getCityGeo } from "./india/localities"
import { ALL_GAMES, type Category, type GameDef, type SkillLevel } from "./games"

/* ------------------------------------------------------------------ */
/* Deterministic RNG                                                   */
/* ------------------------------------------------------------------ */

function hash(str: string) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function rng(seed: string) {
  let s = hash(seed) || 1
  return () => {
    s ^= s << 13
    s >>>= 0
    s ^= s >> 17
    s ^= s << 5
    s >>>= 0
    return s / 4294967296
  }
}

function pick<T>(r: () => number, arr: T[]): T {
  return arr[Math.floor(r() * arr.length) % arr.length]
}

function pickMany<T>(r: () => number, arr: T[], n: number): T[] {
  const copy = [...arr]
  const out: T[] = []
  while (out.length < n && copy.length) {
    out.push(copy.splice(Math.floor(r() * copy.length), 1)[0])
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Name pools (pan-India)                                              */
/* ------------------------------------------------------------------ */

const FIRST_NAMES = [
  "Arjun", "Sneha", "Rohit", "Kabir", "Ananya", "Aditya", "Ishaan", "Priya", "Vikram", "Meera",
  "Rahul", "Divya", "Karan", "Nisha", "Manish", "Pooja", "Sahil", "Riya", "Aman", "Tanvi",
  "Faizan", "Zoya", "Rajat", "Neha", "Dev", "Shruti", "Yash", "Aisha", "Gaurav", "Kavya",
  "Naveen", "Lakshmi", "Suresh", "Deepika", "Imran", "Sanya", "Pranav", "Bhavya", "Tarun", "Anjali",
  "Joshua", "Grace", "Tenzin", "Lhamo", "Bipul", "Nandini", "Ravi", "Swati", "Harpreet", "Simran",
  "Abhinav", "Charu", "Nikhil", "Mitali", "Sourav", "Trisha", "Om", "Ira", "Vivek", "Ritika",
]

const LAST_NAMES = [
  "Reddy", "Kapoor", "Verma", "Singh", "Sharma", "Iyer", "Nair", "Patel", "Das", "Gupta",
  "Chatterjee", "Mehta", "Rao", "Joshi", "Khan", "Pillai", "Bora", "Bhatia", "Naik", "Sethi",
  "Kulkarni", "Ghosh", "Menon", "Chauhan", "Yadav", "Saxena", "Dutta", "Shetty", "Kaur", "Bansal",
  "Mohanty", "Barman", "Thapa", "Lakra", "Sangma", "Lepcha", "Ahmed", "Fernandes", "D'Souza", "Jain",
]

const HANDLE_SUFFIX = ["_x", "07", "_pro", "gg", "_10", "99", "_hyd", "_smash", "yt", "_op", "_ace", "21"]

/* ------------------------------------------------------------------ */
/* Venues                                                             */
/* ------------------------------------------------------------------ */

export type VenueType = "Game Station" | "Playground" | "Club" | "Stadium" | "Academy" | "Gaming Cafe"

export interface Venue {
  id: string
  name: string
  type: VenueType
  area: string
  city: string
  address: string
  lat: number
  lng: number
  distanceKm: number
  rating: number
  reviews: number
  priceLabel: string
  openNow: boolean
  timing: string
  facilities: string[]
  sports: string[]
  phone: string
  instagram?: string
  verified: boolean
}

const VENUE_TEMPLATES: Record<VenueType, { names: string[]; facilities: string[]; price: string[] }> = {
  "Game Station": {
    names: ["{area} Game Station", "PlayZone {area}", "{area} Arena Hub", "Level Up {area}", "GG Station {area}"],
    facilities: ["PS5 consoles", "Gaming PCs", "VR zone", "Air conditioned", "Snack bar", "Private booths", "High speed fibre"],
    price: ["₹120 / hour", "₹150 / hour", "₹200 / hour", "₹99 / hour"],
  },
  "Gaming Cafe": {
    names: ["{area} Cyber Cafe", "Frag Cafe {area}", "{area} LAN House", "Respawn {area}"],
    facilities: ["RTX rigs", "144Hz monitors", "LAN tournaments", "Streaming setup", "Cafeteria", "Locker"],
    price: ["₹80 / hour", "₹100 / hour", "₹130 / hour"],
  },
  Playground: {
    names: ["{area} Municipal Ground", "{area} Public Playground", "{area} Maidan", "{area} Sports Ground", "{area} Open Turf"],
    facilities: ["Floodlights", "Open ground", "Drinking water", "Parking", "Washroom", "Seating"],
    price: ["Free entry", "₹50 / person", "₹800 / hour turf"],
  },
  Club: {
    names: ["{area} Sports Club", "{area} Recreation Club", "The {area} Club", "{area} Athletic Club"],
    facilities: ["Swimming pool", "Gym", "Indoor courts", "Coaching", "Cafe", "Members lounge", "Parking"],
    price: ["₹1,200 / month", "₹2,500 / month", "₹800 / month"],
  },
  Stadium: {
    names: ["{city} District Stadium", "{area} Indoor Stadium", "{city} Sports Complex", "{area} Athletic Stadium"],
    facilities: ["Synthetic track", "Galleries", "Changing rooms", "Floodlights", "Physio room", "Scoreboard"],
    price: ["₹200 / session", "₹100 / session", "Free for members"],
  },
  Academy: {
    names: ["{area} Sports Academy", "Champions Academy {area}", "{area} Coaching Centre", "Elite {area} Academy"],
    facilities: ["Certified coaches", "Video analysis", "Fitness lab", "Equipment provided", "Batch training"],
    price: ["₹3,000 / month", "₹1,800 / month", "₹4,500 / month"],
  },
}

const SPORT_SETS: Record<VenueType, string[]> = {
  "Game Station": ["BGMI", "Valorant", "EA SPORTS FC", "Counter-Strike 2", "Rocket League", "Tekken 8", "Free Fire MAX"],
  "Gaming Cafe": ["Valorant", "Counter-Strike 2", "League of Legends", "Dota 2", "GTA Online", "Minecraft"],
  Playground: ["Cricket", "Football", "Volleyball", "Kabaddi", "Athletics", "Kho Kho"],
  Club: ["Badminton", "Tennis", "Table Tennis", "Swimming", "Squash", "Snooker & Billiards", "Chess"],
  Stadium: ["Athletics", "Football", "Cricket", "Hockey", "Basketball", "Handball"],
  Academy: ["Cricket", "Badminton", "Boxing", "Basketball", "Swimming", "Karate", "Archery"],
}

export function generateVenues(state: string, city: string, area: string, count = 14): Venue[] {
  const r = rng(`venues:${state}:${city}:${area}`)
  const geo = getCityGeo(state, city)
  const areas = getAreas(state, city)
  const types: VenueType[] = ["Game Station", "Playground", "Club", "Stadium", "Academy", "Gaming Cafe"]

  const venues: Venue[] = []
  for (let i = 0; i < count; i++) {
    const type = types[i % types.length]
    const tpl = VENUE_TEMPLATES[type]
    const venueArea = i < 3 ? area : pick(r, areas)
    const name = pick(r, tpl.names).replace("{area}", venueArea).replace("{city}", city)
    const dLat = (r() - 0.5) * 0.09
    const dLng = (r() - 0.5) * 0.09
    const distanceKm = Math.round(Math.sqrt(dLat * dLat + dLng * dLng) * 111 * 10) / 10
    venues.push({
      id: `venue-${i}-${hash(name + venueArea)}`,
      name,
      type,
      area: venueArea,
      city,
      address: `${Math.floor(r() * 120) + 1}, ${venueArea}, ${city}`,
      lat: geo.lat + dLat,
      lng: geo.lng + dLng,
      distanceKm: Math.max(0.3, distanceKm),
      rating: Math.round((3.7 + r() * 1.3) * 10) / 10,
      reviews: Math.floor(r() * 900) + 24,
      priceLabel: pick(r, tpl.price),
      openNow: r() > 0.25,
      timing: pick(r, ["6 AM – 11 PM", "5 AM – 10 PM", "24 hours", "9 AM – 11 PM", "6 AM – 12 AM"]),
      facilities: pickMany(r, tpl.facilities, 4),
      sports: pickMany(r, SPORT_SETS[type], 3),
      phone: `+91 ${Math.floor(r() * 4 + 6)}${Math.floor(r() * 900000000 + 100000000)}`.slice(0, 17),
      instagram: r() > 0.35 ? `@${name.toLowerCase().replace(/[^a-z0-9]+/g, "")}`.slice(0, 24) : undefined,
      verified: r() > 0.55,
    })
  }
  return venues.sort((a, b) => a.distanceKm - b.distanceKm)
}

/* ------------------------------------------------------------------ */
/* Players                                                             */
/* ------------------------------------------------------------------ */

export interface Player {
  id: string
  name: string
  username: string
  game: string
  category: Category
  skill: SkillLevel
  area: string
  city: string
  state: string
  distanceKm: number
  rating: number
  matches: number
  winRate: number
  online: boolean
  bio: string
  instagram?: string
  lat: number
  lng: number
}

const SKILLS: SkillLevel[] = ["Beginner", "Intermediate", "Advanced", "Pro", "District", "State", "National"]

export function generatePlayers(
  state: string,
  city: string,
  area: string,
  game: string,
  count = 18,
): Player[] {
  const r = rng(`players:${state}:${city}:${area}:${game}`)
  const areas = getAreas(state, city)
  const geo = getCityGeo(state, city)
  const primary = ALL_GAMES.find((g) => g.name === game)
  const pool = ALL_GAMES.filter((g) => g.category === (primary?.category ?? "physical"))

  const players: Player[] = []
  for (let i = 0; i < count; i++) {
    const first = pick(r, FIRST_NAMES)
    const last = pick(r, LAST_NAMES)
    const g: GameDef = i < Math.ceil(count * 0.6) && primary ? primary : pick(r, pool)
    const dLat = (r() - 0.5) * 0.11
    const dLng = (r() - 0.5) * 0.11
    players.push({
      id: `player-${i}-${hash(first + last + g.name)}`,
      name: `${first} ${last}`,
      username: `@${first.toLowerCase()}${pick(r, HANDLE_SUFFIX)}`,
      game: g.name,
      category: g.category,
      skill: pick(r, SKILLS),
      area: i < 4 ? area : pick(r, areas),
      city,
      state,
      distanceKm: Math.max(0.2, Math.round(Math.sqrt(dLat * dLat + dLng * dLng) * 111 * 10) / 10),
      rating: Math.round((3.6 + r() * 1.4) * 10) / 10,
      matches: Math.floor(r() * 320) + 8,
      winRate: Math.floor(r() * 45) + 38,
      online: r() > 0.42,
      bio: pick(r, [
        `Plays ${g.name} every weekend. Always up for a friendly.`,
        `Looking for serious teammates for ${g.name} tournaments.`,
        `${g.name} grinder. DM for scrims and practice sessions.`,
        `Ex-college team. Now playing ${g.name} for fun and fitness.`,
        `Coach turned player. Happy to help beginners with ${g.name}.`,
      ]),
      instagram: r() > 0.4 ? `@${first.toLowerCase()}.${last.toLowerCase()}` : undefined,
      lat: geo.lat + dLat,
      lng: geo.lng + dLng,
    })
  }
  return players.sort((a, b) => a.distanceKm - b.distanceKm)
}

/* ------------------------------------------------------------------ */
/* Clubs                                                               */
/* ------------------------------------------------------------------ */

export interface Club {
  id: string
  name: string
  tag: string
  type: string
  category: Category
  game: string
  members: number
  area: string
  city: string
  state: string
  founded: number
  level: string
  instagram: string
  instagramUrl: string
  followers: string
  description: string
  openForTrials: boolean
  captain: string
  wins: number
  trophies: number
}

export function generateClubs(state: string, city: string, area: string, game: string, count = 12): Club[] {
  const r = rng(`clubs:${state}:${city}:${area}:${game}`)
  const areas = getAreas(state, city)
  const primary = ALL_GAMES.find((g) => g.name === game)

  const clubs: Club[] = []
  for (let i = 0; i < count; i++) {
    const g: GameDef = i < 3 && primary ? primary : pick(r, ALL_GAMES)
    const clubArea = i < 3 ? area : pick(r, areas)
    const isEsport = g.category === "esports"
    const name = isEsport
      ? `${pick(r, ["Team", "Squad", "Clan", "Legion", "Guild"])} ${pick(r, ["Nexus", "Titans", "Vortex", "Phantom", "Apex", "Ronin", "Cobra", "Zenith", "Blaze", "Havoc"])}`
      : `${clubArea} ${pick(r, ["Sports Club", "United", "Warriors", "Strikers", "Athletic", "Royals", "XI", "Panthers"])}`
    const handle = name.toLowerCase().replace(/[^a-z0-9]+/g, "")
    clubs.push({
      id: `club-${i}-${hash(name + clubArea)}`,
      name,
      tag: name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 3)
        .toUpperCase(),
      type: isEsport ? `${g.name} Clan` : `${g.name} Club`,
      category: g.category,
      game: g.name,
      members: Math.floor(r() * 120) + 8,
      area: clubArea,
      city,
      state,
      founded: 2012 + Math.floor(r() * 13),
      level: pick(r, ["Community", "District", "State", "Semi-pro", "Professional"]),
      instagram: `@${handle}`,
      instagramUrl: `https://instagram.com/${handle}`,
      followers: `${(r() * 48 + 0.6).toFixed(1)}k`,
      description: isEsport
        ? `Competitive ${g.name} roster from ${city}. Daily scrims, weekly bootcamps and open tryouts for new talent.`
        : `${g.name} club based in ${clubArea}, ${city}. Coaching, weekend league fixtures and open practice for all levels.`,
      openForTrials: r() > 0.4,
      captain: `${pick(r, FIRST_NAMES)} ${pick(r, LAST_NAMES)}`,
      wins: Math.floor(r() * 180) + 4,
      trophies: Math.floor(r() * 14),
    })
  }
  return clubs
}

/* ------------------------------------------------------------------ */
/* Tournaments                                                         */
/* ------------------------------------------------------------------ */

export interface Tournament {
  id: string
  title: string
  game: string
  category: Category
  prize: string
  entry: string
  filled: number
  capacity: number
  unit: string
  starts: string
  format: string
  venue: string
  city: string
  state: string
  status: "Open" | "Filling Fast" | "Live" | "Closing Soon"
  organiser: string
  instagram: string
  rules: string[]
}

export function generateTournaments(state: string, city: string, area: string, game: string, count = 10): Tournament[] {
  const r = rng(`tour:${state}:${city}:${area}:${game}`)
  const primary = ALL_GAMES.find((g) => g.name === game)
  const areas = getAreas(state, city)

  const out: Tournament[] = []
  for (let i = 0; i < count; i++) {
    const g: GameDef = i < 3 && primary ? primary : pick(r, ALL_GAMES)
    const isEsport = g.category === "esports"
    const capacity = isEsport ? pick(r, [32, 64, 100, 128]) : pick(r, [8, 16, 24, 32])
    const filled = Math.floor(capacity * (0.3 + r() * 0.65))
    const statusPool: Tournament["status"][] = ["Open", "Filling Fast", "Live", "Closing Soon"]
    out.push({
      id: `tour-${i}-${hash(g.name + city + i)}`,
      title: `${city} ${pick(r, ["Champions Cup", "Open", "Premier League", "Showdown", "Masters", "Invitational", "Clash", "Cup"])}`,
      game: g.name,
      category: g.category,
      prize: pick(r, ["₹10,000", "₹25,000", "₹50,000", "₹75,000", "₹1,00,000", "₹5,000"]),
      entry: pick(r, ["Free", "₹100", "₹300", "₹500", "₹1,000"]),
      filled,
      capacity,
      unit: isEsport ? (["BGMI", "Free Fire MAX", "Valorant"].includes(g.name) ? "squads" : "players") : "teams",
      starts: pick(r, ["Today, 7 PM", "Tomorrow, 10 AM", "Sat, 6 PM", "Sun, 9 AM", "Live now", "Next Fri, 8 PM", "In 3 days"]),
      format: isEsport
        ? pick(r, ["Single elimination", "Points table (4 matches)", "Double elimination", "Swiss + playoffs"])
        : pick(r, ["Knockout", "League + final", "Round robin", "Group stage + knockout"]),
      venue: isEsport ? pick(r, ["Online", `${pick(r, areas)} Game Station`, "Discord + LAN final"]) : `${pick(r, areas)} Ground`,
      city,
      state,
      status: pick(r, statusPool),
      organiser: `${pick(r, ["PlayVerse", city, pick(r, areas)])} ${pick(r, ["Esports", "Sports Council", "Arena", "League"])}`,
      instagram: `@playverse.${city.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
      rules: [
        isEsport ? "Latest game version and no emulators" : "Carry your own kit",
        "Report 30 minutes before start time",
        "Government ID required for prize claim",
        "Organiser decision is final in disputes",
      ],
    })
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Open matches                                                        */
/* ------------------------------------------------------------------ */

export interface OpenMatch {
  id: string
  title: string
  game: string
  category: Category
  needed: number
  spots: number
  venue: string
  area: string
  city: string
  time: string
  skill: SkillLevel
  host: string
  hostRating: number
  costPerHead: string
  joined: boolean
}

export function generateMatches(state: string, city: string, area: string, game: string, count = 10): OpenMatch[] {
  const r = rng(`match:${state}:${city}:${area}:${game}`)
  const primary = ALL_GAMES.find((g) => g.name === game)
  const areas = getAreas(state, city)

  const out: OpenMatch[] = []
  for (let i = 0; i < count; i++) {
    const g: GameDef = i < 4 && primary ? primary : pick(r, ALL_GAMES)
    const spots = Math.floor(r() * 8) + 4
    const needed = Math.max(1, Math.floor(r() * 5))
    const matchArea = i < 3 ? area : pick(r, areas)
    out.push({
      id: `match-${i}-${hash(g.name + matchArea + i)}`,
      title: g.category === "esports" ? `${g.name} ${pick(r, ["custom room", "scrim", "ranked squad", "practice lobby"])}` : `${g.name} ${pick(r, ["friendly", "practice match", "pickup game", "league fixture"])}`,
      game: g.name,
      category: g.category,
      needed,
      spots,
      venue: g.category === "esports" ? pick(r, ["Online lobby", `${matchArea} Game Station`, "Discord voice"]) : `${matchArea} ${pick(r, ["Turf", "Ground", "Court", "Stadium", "Club"])}`,
      area: matchArea,
      city,
      time: pick(r, ["Today, 6 PM", "Today, 8 PM", "Tomorrow, 7 AM", "Tomorrow, 9 PM", "Sat, 5 PM", "Sun, 6 AM"]),
      skill: pick(r, SKILLS),
      host: `${pick(r, FIRST_NAMES)} ${pick(r, LAST_NAMES)}`,
      hostRating: Math.round((3.8 + r() * 1.2) * 10) / 10,
      costPerHead: g.category === "esports" ? "Free" : pick(r, ["₹80", "₹120", "₹150", "₹200", "Free"]),
      joined: false,
    })
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Chat threads                                                        */
/* ------------------------------------------------------------------ */

export interface ChatMessage {
  id: string
  from: "me" | "them"
  text: string
  time: string
}

export interface Thread {
  id: string
  name: string
  username: string
  game: string
  online: boolean
  unread: number
  messages: ChatMessage[]
}

export function generateThreads(state: string, city: string, area: string, game: string): Thread[] {
  const r = rng(`chat:${state}:${city}:${area}:${game}`)
  const openers = [
    "Hey! Saw you play {game}. Free for a match this weekend?",
    "We need one more for {game} tonight at {area}. Interested?",
    "Good game earlier! Same time tomorrow?",
    "Our club has open trials for {game} this Sunday. Want in?",
    "Sending you the tournament bracket for {game} now.",
    "Bro your last {game} highlight was insane. How long have you been playing?",
  ]
  return Array.from({ length: 6 }).map((_, i) => {
    const first = pick(r, FIRST_NAMES)
    const last = pick(r, LAST_NAMES)
    const opener = pick(r, openers).replace("{game}", game).replace("{area}", area)
    return {
      id: `thread-${i}-${hash(first + last + i)}`,
      name: `${first} ${last}`,
      username: `@${first.toLowerCase()}${pick(r, HANDLE_SUFFIX)}`,
      game,
      online: r() > 0.5,
      unread: i < 2 ? Math.floor(r() * 3) + 1 : 0,
      messages: [
        { id: `m-${i}-0`, from: "them", text: opener, time: pick(r, ["09:12", "11:40", "14:05", "18:22", "20:47"]) },
      ],
    }
  })
}

/* ------------------------------------------------------------------ */
/* Leaderboard                                                         */
/* ------------------------------------------------------------------ */

export interface LeaderRow {
  rank: number
  name: string
  username: string
  area: string
  points: number
  game: string
  you?: boolean
}

export function generateLeaderboard(
  state: string,
  city: string,
  area: string,
  game: string,
  me: { name: string; username: string; points: number },
): LeaderRow[] {
  const r = rng(`lb:${state}:${city}:${area}:${game}`)
  const areas = getAreas(state, city)
  const rows: LeaderRow[] = Array.from({ length: 19 }).map((_, i) => {
    const first = pick(r, FIRST_NAMES)
    const last = pick(r, LAST_NAMES)
    return {
      rank: 0,
      name: `${first} ${last}`,
      username: `@${first.toLowerCase()}${pick(r, HANDLE_SUFFIX)}`,
      area: pick(r, areas),
      points: Math.floor(r() * 9000) + 1200,
      game,
    }
  })
  rows.push({ rank: 0, name: me.name || "You", username: me.username || "@you", area, points: me.points, game, you: true })
  return rows
    .sort((a, b) => b.points - a.points)
    .map((row, i) => ({ ...row, rank: i + 1 }))
}

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */

export const BADGES = [
  { label: "MVP", desc: "Player of the match 5 times", earned: true },
  { label: "Tournament Winner", desc: "Won a PlayVerse tournament", earned: true },
  { label: "Sharp Shooter", desc: "Top scorer in 3 matches", earned: true },
  { label: "Fair Play", desc: "Zero reports in 50 matches", earned: true },
  { label: "Club Captain", desc: "Lead a club of 20+ members", earned: false },
  { label: "Marathoner", desc: "Play 30 days in a row", earned: false },
  { label: "Scout", desc: "Invite 10 players who stay active", earned: false },
  { label: "State Rep", desc: "Verified state-level credential", earned: false },
]

export const DAILY_CHALLENGES = [
  { id: "c1", label: "Play one match", reward: 50, done: true },
  { id: "c2", label: "Upload a highlight", reward: 30, done: false },
  { id: "c3", label: "Invite a friend", reward: 40, done: false },
  { id: "c4", label: "Join a tournament", reward: 25, done: false },
  { id: "c5", label: "Follow 3 nearby players", reward: 20, done: false },
]
