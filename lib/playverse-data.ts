export type Category = "physical" | "esports"

export type SkillLevel = "Beginner" | "Intermediate" | "Pro" | "State" | "National"

export interface OnboardingData {
  name: string
  username: string
  country?: string
  state: string
  district?: string
  city: string
  region: string
  pincode?: string
  category: Category
  sport: string
  gameId?: string
  skill: SkillLevel
}

export const SKILL_LEVELS: SkillLevel[] = ["Beginner", "Intermediate", "Pro", "State", "National"]

export const SKILL_META: Record<SkillLevel, { desc: string }> = {
  Beginner: { desc: "Just starting out and learning the ropes" },
  Intermediate: { desc: "Comfortable and play regularly" },
  Pro: { desc: "Highly competitive, club-level player" },
  State: { desc: "Represented at the state level" },
  National: { desc: "Elite, national-level competitor" },
}

export const LOCATIONS: Record<string, Record<string, string[]>> = {
  Telangana: {
    Hyderabad: ["Gachibowli", "Hitech City", "Kukatpally", "Banjara Hills"],
    Warangal: ["Hanamkonda", "Kazipet"],
  },
  Maharashtra: {
    Mumbai: ["Andheri", "Bandra", "Powai", "Dadar"],
    Pune: ["Kothrud", "Hinjewadi", "Viman Nagar"],
  },
  Karnataka: {
    Bengaluru: ["Koramangala", "Indiranagar", "Whitefield", "HSR Layout"],
    Mysuru: ["Vijayanagar", "Jayalakshmipuram"],
  },
  Delhi: {
    "New Delhi": ["Connaught Place", "Saket", "Dwarka", "Rohini"],
  },
}

export interface SportOption {
  name: string
  icon: string
  image?: string
  tag?: string
  players: string
}

export const PHYSICAL_SPORTS: SportOption[] = [
  { name: "Football", icon: "⚽", players: "12.4k" },
  { name: "Cricket", icon: "🏏", players: "24.1k" },
  { name: "Basketball", icon: "🏀", players: "8.2k" },
  { name: "Badminton", icon: "🏸", players: "15.6k" },
  { name: "Tennis", icon: "🎾", players: "6.1k" },
  { name: "Volleyball", icon: "🏐", players: "4.8k" },
  { name: "Table Tennis", icon: "🏓", players: "5.5k" },
  { name: "Kabaddi", icon: "🤼", players: "3.9k" },
]

export const ESPORTS_GAMES: SportOption[] = [
  {
    name: "BGMI",
    icon: "🎯",
    tag: "KRAFTON",
    image: "/images/bgmi-logo.png",
    players: "48.2k",
  },
  {
    name: "Valorant",
    icon: "🔫",
    tag: "RIOT GAMES",
    image: "/images/valorant-logo.png",
    players: "31.7k",
  },
  {
    name: "Free Fire MAX",
    icon: "🔥",
    tag: "GARENA",
    image: "/images/freefire-logo.png",
    players: "27.3k",
  },
  {
    name: "Call of Duty",
    icon: "🎖️",
    tag: "ACTIVISION",
    image: "/images/codm-logo.png",
    players: "19.4k",
  },
  {
    name: "CS2",
    icon: "💣",
    tag: "VALVE",
    image: "/images/cs2-logo.png",
    players: "14.8k",
  },
  {
    name: "League of Legends",
    icon: "⚔️",
    tag: "RIOT GAMES",
    image: "/images/lol-logo.png",
    players: "11.2k",
  },
  {
    name: "EA FC 24",
    icon: "🎮",
    tag: "EA SPORTS",
    image: "/images/eafc-logo.png",
    players: "9.6k",
  },
  {
    name: "Clash Royale",
    icon: "👑",
    tag: "SUPERCELL",
    image: "/images/clashroyale-logo.png",
    players: "8.1k",
  },
]

export interface NearbyPlayer {
  name: string
  username: string
  skill: SkillLevel
  area: string
  distance: string
  rating: number
  online: boolean
}

export const NEARBY_PLAYERS: NearbyPlayer[] = [
  { name: "Arjun Reddy", username: "@arjun_10", skill: "Intermediate", area: "Gachibowli", distance: "1.2 km", rating: 4.6, online: true },
  { name: "Sneha Kapoor", username: "@sneha_smash", skill: "Pro", area: "Hitech City", distance: "2.8 km", rating: 4.9, online: true },
  { name: "Rohit Verma", username: "@rohit_gk", skill: "State", area: "Kukatpally", distance: "3.5 km", rating: 4.8, online: false },
  { name: "Kabir Singh", username: "@kabir_ace", skill: "Beginner", area: "Madhapur", distance: "0.9 km", rating: 4.2, online: true },
]

export interface Tournament {
  title: string
  sport: string
  prize: string
  entry: string
  slots: string
  starts: string
  status: "Open" | "Filling Fast" | "Live"
}

export const TOURNAMENTS: Tournament[] = [
  { title: "Hyderabad Champions Cup", sport: "Football", prize: "₹50,000", entry: "₹500", slots: "12/16 teams", starts: "Sat, 6 PM", status: "Filling Fast" },
  { title: "BGMI Weekend Scrims", sport: "BGMI", prize: "₹25,000", entry: "Free", slots: "64/100 squads", starts: "Live now", status: "Live" },
  { title: "City Smash Badminton Open", sport: "Badminton", prize: "₹15,000", entry: "₹300", slots: "8/32 players", starts: "Sun, 9 AM", status: "Open" },
]

export interface OpenMatch {
  id?: string
  title: string
  need: string
  area: string
  time: string
  skill: SkillLevel
  sport?: string
  venue?: string
  isHostedByMe?: boolean
  hostName?: string
  entryFee?: string
  category?: string
}

export const OPEN_MATCHES: OpenMatch[] = [
  { title: "5-a-side Football", need: "Need 3 players", area: "Gachibowli Turf", time: "Today, 6 PM", skill: "Intermediate" },
  { title: "Doubles Badminton", need: "Need 1 player", area: "Smash Arena", time: "Today, 8 PM", skill: "Beginner" },
  { title: "Weekend Cricket", need: "Need 4 players", area: "LB Stadium", time: "Sat, 7 AM", skill: "Intermediate" },
]

export interface Club {
  name: string
  members: number
  type: string
  tag: string
}

export const CLUBS: Club[] = [
  { name: "Gachibowli FC", members: 42, type: "Football Club", tag: "GFC" },
  { name: "Team Nexus", members: 18, type: "BGMI Clan", tag: "NXS" },
  { name: "Smash Kings", members: 27, type: "Badminton Club", tag: "SMK" },
]

export interface Badge {
  label: string
  icon: string
}

export const BADGES: Badge[] = [
  { label: "MVP", icon: "🏅" },
  { label: "Tournament Winner", icon: "🔥" },
  { label: "Sharp Shooter", icon: "🎯" },
  { label: "Fair Play", icon: "💯" },
  { label: "Club Captain", icon: "👑" },
]

export interface Challenge {
  label: string
  reward: string
  done: boolean
}

export const DAILY_CHALLENGES: Challenge[] = [
  { label: "Play one match", reward: "+50 coins", done: true },
  { label: "Upload a highlight", reward: "+30 coins", done: false },
  { label: "Invite a friend", reward: "+40 coins", done: false },
  { label: "Join an event", reward: "+25 coins", done: false },
]

export interface LeaderRow {
  rank: number
  name: string
  points: number
  you?: boolean
}

export const LEADERBOARD: LeaderRow[] = [
  { rank: 1, name: "Sneha Kapoor", points: 9820 },
  { rank: 2, name: "Rohit Verma", points: 9140 },
  { rank: 3, name: "Arjun Reddy", points: 8760 },
  { rank: 4, name: "You", points: 8210, you: true },
  { rank: 5, name: "Kabir Singh", points: 7890 },
]

export interface Venue {
  id: string
  name: string
  category: string
  sport: string
  lat: number
  lng: number
  address: string
  state: string
  city: string
  area: string
  rating: number
  reviewsCount: number
  distanceKm: number
  openingHours: string
  price: string
  facilities: string[]
  contactPhone: string
  contactEmail: string
  website?: string
  whatsappPhone?: string
  bookingAvailable?: boolean
  image: string
  verified: boolean
}

export const VENUE_CATEGORIES = [
  "All",
  "Football Turf",
  "Cricket Ground",
  "Badminton Court",
  "Tennis Court",
  "Gaming Café",
  "LAN Gaming Center",
  "Basketball Court",
  "Sports Academy",
  "Gym",
] as const

export interface GameHubData {
  id: string
  name: string
  publisher: string
  tagline: string
  accentColor: string
  bgTheme: "military" | "cyberpunk" | "stadium" | "court" | "aqua" | "blackgold"
  bannerImage: string
  logoImage: string
  activePlayers: string
  description: string
  instagramHandle?: string
  instagramUrl?: string
  rankings: Array<{ rank: number; name: string; score: string }>
  tournaments: string[]
  clubs: string[]
}

export const GAME_HUBS: Record<string, GameHubData> = {
  bgmi: {
    id: "bgmi",
    name: "Battlegrounds Mobile India (BGMI)",
    publisher: "KRAFTON",
    tagline: "India's Ultimate Battle Royale Arena",
    accentColor: "#f97316",
    bgTheme: "military",
    bannerImage: "/images/bgmi-logo.png",
    logoImage: "/images/bgmi-logo.png",
    activePlayers: "48.2k Active",
    description: "Drop into Erangel, Miramar, and Sanhok. Compete in weekly PlayVerse scrims and national tournaments.",
    instagramHandle: "@battlegroundsmobilein_official",
    instagramUrl: "https://instagram.com/battlegroundsmobilein_official",
    rankings: [
      { rank: 1, name: "GodLike Esports", score: "1,420 pts" },
      { rank: 2, name: "Soul Esports", score: "1,380 pts" },
      { rank: 3, name: "Team XSpark", score: "1,290 pts" },
    ],
    tournaments: ["BGMI Weekend Scrims ₹50k", "PlayVerse Pro Series S2", "India Championship Qualifier"],
    clubs: ["Team Nexus", "GodLike Army", "Soul Fanatics"],
  },
  valorant: {
    id: "valorant",
    name: "Valorant",
    publisher: "Riot Games",
    tagline: "Defy the Limits in Tactical 5v5 Shooter",
    accentColor: "#ff4655",
    bgTheme: "cyberpunk",
    bannerImage: "/images/valorant-logo.png",
    logoImage: "/images/valorant-logo.png",
    activePlayers: "31.7k Active",
    description: "Blend your style and experience on a global, competitive stage. 13 rounds to attack and defend your side using sharp gunplay and tactical abilities.",
    instagramHandle: "@valorantind",
    instagramUrl: "https://instagram.com/valorantind",
    rankings: [
      { rank: 1, name: "Global Esports", score: "Radiant #1" },
      { rank: 2, name: "Velocity Gaming", score: "Radiant #3" },
      { rank: 3, name: "Reckoning Esports", score: "Immortal 3" },
    ],
    tournaments: ["Valorant Cyber Clash ₹1.5L", "Mumbai Server Showdown", "Agent Duel Tournament"],
    clubs: ["VLT Legion", "Global Esports Clan", "Radiant Hunters"],
  },
  football: {
    id: "football",
    name: "Football & Turf Arena",
    publisher: "PlayVerse Sports",
    tagline: "The Beautiful Game Across Every Turf in India",
    accentColor: "#10b981",
    bgTheme: "stadium",
    bannerImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    logoImage: "⚽",
    activePlayers: "24.1k Active",
    description: "Find local 5-a-side and 7-a-side turfs, book evening slots, and register your team for city championships.",
    instagramHandle: "@easportsfc",
    instagramUrl: "https://instagram.com/easportsfc",
    rankings: [
      { rank: 1, name: "Gachibowli Strikers FC", score: "18 wins" },
      { rank: 2, name: "Bandra Football Club", score: "15 wins" },
      { rank: 3, name: "Whitefield United", score: "14 wins" },
    ],
    tournaments: ["Hyderabad Champions Cup ₹1L", "Mumbai Turf League", "Bengaluru Super 8s"],
    clubs: ["Gachibowli FC", "Bandra FC", "Bengaluru Strikers"],
  },
  basketball: {
    id: "basketball",
    name: "Basketball Court League",
    publisher: "PlayVerse Sports",
    tagline: "Own the Court & Elevate Your Game",
    accentColor: "#f59e0b",
    bgTheme: "court",
    bannerImage: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    logoImage: "🏀",
    activePlayers: "12.8k Active",
    description: "Join 3v3 pick-up games, indoor arena tournaments, and streetball showdowns near you.",
    instagramHandle: "@nba",
    instagramUrl: "https://instagram.com/nba",
    rankings: [
      { rank: 1, name: "Hyderabad Hoopers", score: "12 wins" },
      { rank: 2, name: "Pune Ballers", score: "10 wins" },
      { rank: 3, name: "Delhi Dunkers", score: "9 wins" },
    ],
    tournaments: ["City 3v3 Streetball Open", "National Indoor Hoops Cup"],
    clubs: ["Hoop Kings", "Dunk Dynasty"],
  },
  swimming: {
    id: "swimming",
    name: "Swimming & Aquatic Center",
    publisher: "PlayVerse Sports",
    tagline: "Make Waves & Master the Laps",
    accentColor: "#06b6d4",
    bgTheme: "aqua",
    bannerImage: "https://images.unsplash.com/photo-1600965962361-9035dbfd1c50?auto=format&fit=crop&w=1200&q=80",
    logoImage: "🏊‍♂️",
    activePlayers: "9.4k Active",
    description: "Olympic-sized pools, swimming academies, open lap sessions, and competitive meets.",
    instagramHandle: "@world_aquatics",
    instagramUrl: "https://instagram.com/world_aquatics",
    rankings: [
      { rank: 1, name: "Aqua Sprint Club", score: "54.2s (100m)" },
      { rank: 2, name: "Blue Wave Academy", score: "56.8s (100m)" },
    ],
    tournaments: ["National Aquatics Sprint 2026", "State Championship Meet"],
    clubs: ["Aqua Swimmers Club", "Hydro Titans"],
  },
  chess: {
    id: "chess",
    name: "Chess Grandmaster Club",
    publisher: "PlayVerse Mind Sports",
    tagline: "Master the Board with Strategic Brilliance",
    accentColor: "#eab308",
    bgTheme: "blackgold",
    bannerImage: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1200&q=80",
    logoImage: "♟️",
    activePlayers: "18.5k Active",
    description: "Classical, Rapid, and Blitz chess tournaments. Play with FIDE rated players and local masters.",
    instagramHandle: "@fide_chess",
    instagramUrl: "https://instagram.com/fide_chess",
    rankings: [
      { rank: 1, name: "Arjun Erigaisi Fan Club", score: "2780 ELO" },
      { rank: 2, name: "Gukesh Knights", score: "2750 ELO" },
    ],
    tournaments: ["PlayVerse Masters Blitz ₹50k", "National Rapid Open"],
    clubs: ["Grandmaster Knights", "Checkmate Club"],
  },
}

export function generateVenuesForLocation(state: string, city: string, area: string, baseLat: number = 17.44, baseLng: number = 78.38, radius: number = 20): Venue[] {
  const areaLabel = area || city || "City Center"
  
  const baseVenues: Venue[] = [
    {
      id: "v1",
      name: `${areaLabel} Arena & FIFA Turf`,
      category: "Football Turf",
      sport: "Football",
      lat: baseLat + 0.005,
      lng: baseLng + 0.003,
      address: `Road No. 4, ${areaLabel}, ${city}, ${state}`,
      state,
      city,
      area: areaLabel,
      rating: 4.9,
      reviewsCount: 184,
      distanceKm: 1.2,
      openingHours: "6:00 AM - 11:30 PM",
      price: "₹1,200 / hr",
      facilities: ["Floodlights", "Changing Room", "Parking", "Water Dispenser", "Steam Bath"],
      contactPhone: "+91 98765 43210",
      contactEmail: `booking@${areaLabel.toLowerCase().replace(/\s+/g, "")}turf.com`,
      website: "https://playverse.app/venues/v1",
      whatsappPhone: "+919876543210",
      bookingAvailable: true,
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80",
      verified: true,
    },
    {
      id: "v2",
      name: `CyberStorm Gaming Café & Esports Arena`,
      category: "Gaming Café",
      sport: "BGMI / Valorant / CS2",
      lat: baseLat - 0.004,
      lng: baseLng + 0.006,
      address: `High Street Commercial Hub, ${areaLabel}, ${city}`,
      state,
      city,
      area: areaLabel,
      rating: 4.8,
      reviewsCount: 312,
      distanceKm: 2.1,
      openingHours: "24 Hours Open",
      price: "₹80 / hr (240Hz Rig)",
      facilities: ["240Hz Monitors", "RTX 4080 GPUs", "Fiber Gigabit WiFi", "Energy Bar", "PS5 Rigs"],
      contactPhone: "+91 91234 56789",
      contactEmail: "arena@cyberstorm.in",
      website: "https://cyberstormgaming.in",
      whatsappPhone: "+919123456789",
      bookingAvailable: true,
      image: "/images/bgmi-logo.png",
      verified: true,
    },
    {
      id: "v3",
      name: `${city} Aqua Olympic Swimming Pool & Center`,
      category: "Swimming Pool",
      sport: "Swimming",
      lat: baseLat + 0.009,
      lng: baseLng + 0.002,
      address: `Sports Complex Road, ${areaLabel}, ${city}`,
      state,
      city,
      area: areaLabel,
      rating: 4.9,
      reviewsCount: 210,
      distanceKm: 2.8,
      openingHours: "5:30 AM - 9:30 PM",
      price: "₹300 / session",
      facilities: ["50m Olympic Pool", "Temperature Controlled", "Certified Lifeguard", "Locker Room"],
      contactPhone: "+91 98877 66554",
      contactEmail: "swimming@aquahub.in",
      website: "https://aquahub.in",
      whatsappPhone: "+919887766554",
      bookingAvailable: true,
      image: "https://images.unsplash.com/photo-1600965962361-9035dbfd1c50?auto=format&fit=crop&w=600&q=80",
      verified: true,
    },
    {
      id: "v4",
      name: `${areaLabel} Royal Cricket Box & Turf`,
      category: "Cricket Ground",
      sport: "Cricket",
      lat: baseLat - 0.008,
      lng: baseLng - 0.002,
      address: `Opp. Metro Station, ${areaLabel}, ${city}`,
      state,
      city,
      area: areaLabel,
      rating: 4.6,
      reviewsCount: 98,
      distanceKm: 4.2,
      openingHours: "6:00 AM - 12:00 AM",
      price: "₹1,500 / hr",
      facilities: ["Box Cricket Net", "Bowling Machine", "Night Lights", "Pavilion Lounge"],
      contactPhone: "+91 94455 66778",
      contactEmail: "cricket@boxsports.in",
      whatsappPhone: "+919445566778",
      bookingAvailable: true,
      image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=80",
      verified: false,
    },
    {
      id: "v5",
      name: `Pulse CrossFit & Martial Arts Dojo`,
      category: "CrossFit / Martial Arts",
      sport: "Fitness / MMA",
      lat: baseLat + 0.002,
      lng: baseLng - 0.009,
      address: `Main Boulevard, ${areaLabel}, ${city}`,
      state,
      city,
      area: areaLabel,
      rating: 4.9,
      reviewsCount: 420,
      distanceKm: 1.8,
      openingHours: "5:30 AM - 10:30 PM",
      price: "₹2,500 / month",
      facilities: ["CrossFit Arena", "Personal Trainer", "Sauna", "Juice Bar", "Octagon Cage"],
      contactPhone: "+91 97766 55443",
      contactEmail: "fit@pulsehub.in",
      website: "https://pulsehub.in",
      whatsappPhone: "+919776655443",
      bookingAvailable: true,
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      verified: true,
    },
  ]

  const allVenues = [...baseVenues]
  
  // Generate more venues based on radius (e.g. 2 venues per km of radius, max 100)
  const extraCount = Math.min(100, Math.floor(radius * 1.5))
  
  // 1 degree lat/lng is approx 111km. So 1km is ~0.009 degrees.
  const degPerKm = 0.009
  
  for (let i = 0; i < extraCount; i++) {
    const template = baseVenues[i % baseVenues.length]
    // random distance up to radius (mostly favoring outer areas as it gets bigger)
    const distKm = Math.random() * radius
    // random angle
    const angle = Math.random() * Math.PI * 2
    
    const latOffset = Math.cos(angle) * distKm * degPerKm
    const lngOffset = Math.sin(angle) * distKm * degPerKm
    
    allVenues.push({
      ...template,
      id: `v${i + 6}`,
      name: `${template.name} #${i + 2}`,
      lat: baseLat + latOffset,
      lng: baseLng + lngOffset,
      distanceKm: Number(distKm.toFixed(1)),
      rating: Number((4.0 + Math.random()).toFixed(1)),
      reviewsCount: Math.floor(Math.random() * 500) + 10,
    })
  }

  return allVenues.sort((a, b) => a.distanceKm - b.distanceKm)
}


