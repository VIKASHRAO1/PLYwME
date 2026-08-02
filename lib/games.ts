/**
 * Full PlayVerse game catalog: physical sports + esports titles.
 * Esports titles carry a real brand logo slug (served from theSVG.org).
 * Every title declares the extra detail fields we ask a player after they
 * pick their level, so profiles carry real, game-specific information.
 */

export type Category = "physical" | "esports"

export type SkillLevel = "Beginner" | "Intermediate" | "Advanced" | "Pro" | "District" | "State" | "National"

export const SKILL_LEVELS: SkillLevel[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "Pro",
  "District",
  "State",
  "National",
]

export const SKILL_META: Record<SkillLevel, { desc: string; points: number }> = {
  Beginner: { desc: "Just starting out and learning the ropes", points: 100 },
  Intermediate: { desc: "Comfortable and play regularly", points: 400 },
  Advanced: { desc: "Strong fundamentals, win most local games", points: 900 },
  Pro: { desc: "Highly competitive, club or academy level", points: 1600 },
  District: { desc: "Represented your district in tournaments", points: 2400 },
  State: { desc: "Represented at the state level", points: 3600 },
  National: { desc: "Elite, national-level competitor", points: 5200 },
}

export type FieldType = "text" | "select" | "number" | "multiselect"

export interface DetailField {
  key: string
  label: string
  type: FieldType
  options?: string[]
  placeholder?: string
  hint?: string
  required?: boolean
}

export interface GameDef {
  id: string
  name: string
  category: Category
  group: string
  players: string
  /** theSVG.org slug for a real brand logo. */
  logo?: string
  logoVariant?: "default" | "mono" | "light" | "dark"
  /** Icon key for the hand-drawn SVG sport icon set. */
  sportIcon?: string
  color: string
  short: string
  details: DetailField[]
}

/* ------------------------------------------------------------------ */
/* Shared detail field builders                                        */
/* ------------------------------------------------------------------ */

const YEARS: DetailField = {
  key: "years",
  label: "Years playing",
  type: "select",
  options: ["Under 1 year", "1–2 years", "3–5 years", "6–10 years", "10+ years"],
  required: true,
}

const FREQ: DetailField = {
  key: "frequency",
  label: "How often do you play?",
  type: "select",
  options: ["Daily", "3–4 times a week", "Weekends only", "Once a month", "Occasionally"],
  required: true,
}

const ACADEMY: DetailField = {
  key: "academy",
  label: "Club / academy / school team",
  type: "text",
  placeholder: "e.g. Gachibowli Sports Academy (leave blank if none)",
}

const ACHIEVEMENT: DetailField = {
  key: "achievement",
  label: "Best achievement so far",
  type: "text",
  placeholder: "e.g. District runner-up 2025",
}

const AVAILABILITY: DetailField = {
  key: "availability",
  label: "Usual playing time",
  type: "select",
  options: ["Early morning", "Morning", "Afternoon", "Evening", "Night", "Flexible"],
  required: true,
}

function physicalDetails(extra: DetailField[]): DetailField[] {
  return [...extra, YEARS, FREQ, AVAILABILITY, ACADEMY, ACHIEVEMENT]
}

const IGN: DetailField = {
  key: "ign",
  label: "In-game name (IGN)",
  type: "text",
  placeholder: "Your display name in the game",
  required: true,
}

const UID = (label = "Player ID / UID"): DetailField => ({
  key: "uid",
  label,
  type: "text",
  placeholder: "Numeric ID shown in your profile",
  hint: "Used by organisers to add you to a lobby",
  required: true,
})

const HOURS: DetailField = {
  key: "hours",
  label: "Hours played",
  type: "select",
  options: ["Under 50", "50–200", "200–500", "500–1500", "1500–5000", "5000+"],
  required: true,
}

const DEVICE_MOBILE: DetailField = {
  key: "device",
  label: "Device",
  type: "select",
  options: ["Android phone", "iPhone", "Android tablet", "iPad", "Emulator (PC)"],
  required: true,
}

const DEVICE_PC: DetailField = {
  key: "device",
  label: "Platform",
  type: "select",
  options: ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Cloud gaming"],
  required: true,
}

const TEAM_STATUS: DetailField = {
  key: "teamStatus",
  label: "Team status",
  type: "select",
  options: ["Solo, looking for a team", "In a team, looking for scrims", "In a roster, not looking", "Casual only"],
  required: true,
}

const TOURNEY_XP: DetailField = {
  key: "tournamentXp",
  label: "Tournament experience",
  type: "select",
  options: ["None yet", "Local / college events", "Online open qualifiers", "Regional LAN", "Tier-2 circuit", "Tier-1 / official league"],
  required: true,
}

const HIGHLIGHT: DetailField = {
  key: "highlight",
  label: "Best result or stat",
  type: "text",
  placeholder: "e.g. 4.2 K/D, Top 10 in state qualifier",
}

function esportsDetails(extra: DetailField[]): DetailField[] {
  return [IGN, ...extra, HOURS, TEAM_STATUS, TOURNEY_XP, HIGHLIGHT]
}

const rank = (options: string[], label = "Current rank"): DetailField => ({
  key: "rank",
  label,
  type: "select",
  options,
  required: true,
})

const role = (options: string[], label = "Main role"): DetailField => ({
  key: "role",
  label,
  type: "select",
  options,
  required: true,
})

/* ------------------------------------------------------------------ */
/* Physical sports                                                     */
/* ------------------------------------------------------------------ */

export const PHYSICAL_SPORTS: GameDef[] = [
  {
    id: "cricket",
    name: "Cricket",
    category: "physical",
    group: "Team Sport",
    players: "24.1k",
    sportIcon: "cricket",
    color: "#3ba55d",
    short: "CR",
    details: physicalDetails([
      role(["Batter", "Bowler", "All-rounder", "Wicket-keeper", "Wicket-keeper batter"], "Playing role"),
      {
        key: "battingStyle",
        label: "Batting style",
        type: "select",
        options: ["Right handed", "Left handed", "Not a specialist batter"],
        required: true,
      },
      {
        key: "bowlingStyle",
        label: "Bowling style",
        type: "select",
        options: [
          "Right arm fast",
          "Right arm medium",
          "Right arm off spin",
          "Right arm leg spin",
          "Left arm fast",
          "Left arm medium",
          "Left arm orthodox",
          "Left arm chinaman",
          "Does not bowl",
        ],
        required: true,
      },
      {
        key: "format",
        label: "Preferred format",
        type: "select",
        options: ["T10 / Box cricket", "T20", "One day (40–50 overs)", "Multi-day", "Gully / street cricket", "Tennis ball"],
        required: true,
      },
    ]),
  },
  {
    id: "football",
    name: "Football",
    category: "physical",
    group: "Team Sport",
    players: "12.4k",
    sportIcon: "football",
    color: "#4ade80",
    short: "FB",
    details: physicalDetails([
      role(["Goalkeeper", "Centre back", "Full back", "Defensive midfield", "Central midfield", "Attacking midfield", "Winger", "Striker"], "Primary position"),
      { key: "foot", label: "Strong foot", type: "select", options: ["Right", "Left", "Both"], required: true },
      { key: "format", label: "Preferred format", type: "select", options: ["11-a-side", "9-a-side", "7-a-side", "5-a-side / turf", "Futsal"], required: true },
    ]),
  },
  {
    id: "basketball",
    name: "Basketball",
    category: "physical",
    group: "Team Sport",
    players: "8.2k",
    sportIcon: "basketball",
    color: "#f59e0b",
    short: "BB",
    details: physicalDetails([
      role(["Point guard", "Shooting guard", "Small forward", "Power forward", "Centre"]),
      { key: "height", label: "Height (cm)", type: "number", placeholder: "e.g. 178" },
      { key: "format", label: "Preferred format", type: "select", options: ["5v5 full court", "3x3", "Half court pickup"], required: true },
    ]),
  },
  {
    id: "badminton",
    name: "Badminton",
    category: "physical",
    group: "Racket",
    players: "15.6k",
    sportIcon: "badminton",
    color: "#38bdf8",
    short: "BD",
    details: physicalDetails([
      role(["Singles", "Doubles", "Mixed doubles", "Singles and doubles"], "Preferred event"),
      { key: "hand", label: "Playing hand", type: "select", options: ["Right", "Left"], required: true },
      { key: "racket", label: "Racket", type: "text", placeholder: "e.g. Yonex Astrox 88D" },
      { key: "shuttle", label: "Shuttle preference", type: "select", options: ["Feather", "Nylon / plastic", "No preference"] },
    ]),
  },
  {
    id: "tennis",
    name: "Tennis",
    category: "physical",
    group: "Racket",
    players: "6.1k",
    sportIcon: "tennis",
    color: "#bef264",
    short: "TN",
    details: physicalDetails([
      role(["Singles", "Doubles", "Both"], "Preferred event"),
      { key: "hand", label: "Playing hand", type: "select", options: ["Right", "Left"], required: true },
      { key: "backhand", label: "Backhand", type: "select", options: ["One handed", "Two handed"] },
      { key: "surface", label: "Favourite surface", type: "select", options: ["Hard", "Clay", "Grass", "Synthetic"] },
    ]),
  },
  {
    id: "table-tennis",
    name: "Table Tennis",
    category: "physical",
    group: "Racket",
    players: "5.5k",
    sportIcon: "tabletennis",
    color: "#60a5fa",
    short: "TT",
    details: physicalDetails([
      role(["Attacker", "All-rounder", "Defender / chopper", "Blocker"], "Playing style"),
      { key: "grip", label: "Grip", type: "select", options: ["Shakehand", "Penhold"], required: true },
      { key: "hand", label: "Playing hand", type: "select", options: ["Right", "Left"], required: true },
    ]),
  },
  {
    id: "volleyball",
    name: "Volleyball",
    category: "physical",
    group: "Team Sport",
    players: "4.8k",
    sportIcon: "volleyball",
    color: "#fbbf24",
    short: "VB",
    details: physicalDetails([
      role(["Setter", "Outside hitter", "Opposite hitter", "Middle blocker", "Libero", "Universal"]),
      { key: "height", label: "Height (cm)", type: "number", placeholder: "e.g. 182" },
      { key: "format", label: "Format", type: "select", options: ["Indoor 6s", "Beach 2s", "Both"] },
    ]),
  },
  {
    id: "kabaddi",
    name: "Kabaddi",
    category: "physical",
    group: "Contact",
    players: "3.9k",
    sportIcon: "kabaddi",
    color: "#fb7185",
    short: "KB",
    details: physicalDetails([
      role(["Raider", "Left corner defender", "Right corner defender", "Left cover", "Right cover", "All-rounder"]),
      { key: "weight", label: "Weight category (kg)", type: "select", options: ["Under 55", "55–65", "65–75", "75–85", "85+"], required: true },
      { key: "signature", label: "Signature move", type: "text", placeholder: "e.g. Toe touch, Ankle hold" },
    ]),
  },
  {
    id: "kho-kho",
    name: "Kho Kho",
    category: "physical",
    group: "Contact",
    players: "2.4k",
    sportIcon: "kabaddi",
    color: "#f472b6",
    short: "KK",
    details: physicalDetails([
      role(["Attacker / chaser", "Defender / runner", "All-rounder"]),
      { key: "speed", label: "Best 100m timing (seconds)", type: "text", placeholder: "e.g. 12.4" },
    ]),
  },
  {
    id: "hockey",
    name: "Hockey",
    category: "physical",
    group: "Team Sport",
    players: "3.1k",
    sportIcon: "hockey",
    color: "#34d399",
    short: "HK",
    details: physicalDetails([
      role(["Goalkeeper", "Defender", "Midfielder", "Forward"]),
      { key: "stickSide", label: "Stick side", type: "select", options: ["Right", "Left"] },
      { key: "surface", label: "Surface", type: "select", options: ["Astro turf", "Grass", "Both"] },
    ]),
  },
  {
    id: "athletics",
    name: "Athletics",
    category: "physical",
    group: "Track & Field",
    players: "6.7k",
    sportIcon: "athletics",
    color: "#f97316",
    short: "AT",
    details: physicalDetails([
      role(
        ["100m", "200m", "400m", "800m", "1500m", "5000m", "10000m", "Marathon", "Hurdles", "Long jump", "Triple jump", "High jump", "Shot put", "Discus", "Javelin", "Relay"],
        "Main event",
      ),
      { key: "personalBest", label: "Personal best", type: "text", placeholder: "e.g. 11.8s / 6.2m", required: true },
    ]),
  },
  {
    id: "swimming",
    name: "Swimming",
    category: "physical",
    group: "Aquatics",
    players: "4.2k",
    sportIcon: "swimming",
    color: "#22d3ee",
    short: "SW",
    details: physicalDetails([
      role(["Freestyle", "Backstroke", "Breaststroke", "Butterfly", "Individual medley", "Open water"], "Main stroke"),
      { key: "distance", label: "Main distance", type: "select", options: ["50m", "100m", "200m", "400m", "800m", "1500m", "Open water"], required: true },
      { key: "personalBest", label: "Personal best time", type: "text", placeholder: "e.g. 28.4s in 50m free" },
    ]),
  },
  {
    id: "boxing",
    name: "Boxing",
    category: "physical",
    group: "Combat",
    players: "2.9k",
    sportIcon: "boxing",
    color: "#ef4444",
    short: "BX",
    details: physicalDetails([
      role(["Out-boxer", "Boxer-puncher", "Slugger", "Counter puncher"], "Style"),
      { key: "stance", label: "Stance", type: "select", options: ["Orthodox", "Southpaw", "Switch"], required: true },
      { key: "weight", label: "Weight class (kg)", type: "select", options: ["48–51", "51–54", "54–57", "57–60", "60–63.5", "63.5–67", "67–71", "71–75", "75–80", "80–86", "86–92", "92+"], required: true },
      { key: "record", label: "Bout record", type: "text", placeholder: "e.g. 12-3" },
    ]),
  },
  {
    id: "wrestling",
    name: "Wrestling",
    category: "physical",
    group: "Combat",
    players: "2.2k",
    sportIcon: "wrestling",
    color: "#dc2626",
    short: "WR",
    details: physicalDetails([
      role(["Freestyle", "Greco-Roman", "Kushti / mud wrestling"], "Discipline"),
      { key: "weight", label: "Weight category (kg)", type: "select", options: ["Under 57", "57–65", "65–74", "74–86", "86–97", "97–125", "125+"], required: true },
      { key: "akhara", label: "Akhara / training centre", type: "text", placeholder: "Where you train" },
    ]),
  },
  {
    id: "judo",
    name: "Judo",
    category: "physical",
    group: "Combat",
    players: "1.4k",
    sportIcon: "martialarts",
    color: "#e11d48",
    short: "JD",
    details: physicalDetails([
      { key: "belt", label: "Belt", type: "select", options: ["White", "Yellow", "Orange", "Green", "Blue", "Brown", "Black 1st dan", "Black 2nd dan+"], required: true },
      { key: "weight", label: "Weight category (kg)", type: "select", options: ["Under 60", "60–66", "66–73", "73–81", "81–90", "90–100", "100+"], required: true },
      { key: "signature", label: "Favourite throw", type: "text", placeholder: "e.g. Seoi nage" },
    ]),
  },
  {
    id: "karate",
    name: "Karate",
    category: "physical",
    group: "Combat",
    players: "1.9k",
    sportIcon: "martialarts",
    color: "#f43f5e",
    short: "KA",
    details: physicalDetails([
      role(["Kata", "Kumite", "Both"], "Event"),
      { key: "belt", label: "Belt", type: "select", options: ["White", "Yellow", "Orange", "Green", "Blue", "Purple", "Brown", "Black"], required: true },
      { key: "style", label: "Style", type: "select", options: ["Shotokan", "Goju-ryu", "Shito-ryu", "Wado-ryu", "Kyokushin", "Other"] },
    ]),
  },
  {
    id: "taekwondo",
    name: "Taekwondo",
    category: "physical",
    group: "Combat",
    players: "1.7k",
    sportIcon: "martialarts",
    color: "#fb923c",
    short: "TK",
    details: physicalDetails([
      role(["Poomsae", "Kyorugi (sparring)", "Both"], "Event"),
      { key: "belt", label: "Belt", type: "select", options: ["White", "Yellow", "Green", "Blue", "Red", "Black 1st dan", "Black 2nd dan+"], required: true },
      { key: "weight", label: "Weight category (kg)", type: "select", options: ["Under 54", "54–58", "58–68", "68–80", "80+"] },
    ]),
  },
  {
    id: "chess",
    name: "Chess",
    category: "physical",
    group: "Mind Sport",
    players: "18.9k",
    logo: "chessdotcom",
    sportIcon: "chess",
    color: "#81b64c",
    short: "CH",
    details: physicalDetails([
      { key: "rating", label: "FIDE / rapid rating", type: "number", placeholder: "e.g. 1650", required: true },
      { key: "opening", label: "Favourite opening", type: "text", placeholder: "e.g. Sicilian Defence" },
      role(["Classical", "Rapid", "Blitz", "Bullet", "Correspondence"], "Preferred format"),
      { key: "title", label: "Title", type: "select", options: ["None", "Candidate Master", "FIDE Master", "International Master", "Grandmaster"] },
    ]),
  },
  {
    id: "carrom",
    name: "Carrom",
    category: "physical",
    group: "Mind Sport",
    players: "5.1k",
    sportIcon: "carrom",
    color: "#d97706",
    short: "CM",
    details: physicalDetails([
      role(["Singles", "Doubles", "Both"], "Preferred event"),
      { key: "strike", label: "Striking style", type: "select", options: ["Straight", "Scissor", "Thumb shot", "Mixed"] },
    ]),
  },
  {
    id: "cycling",
    name: "Cycling",
    category: "physical",
    group: "Endurance",
    players: "7.3k",
    sportIcon: "cycling",
    color: "#14b8a6",
    short: "CY",
    details: physicalDetails([
      role(["Road racing", "Time trial", "Criterium", "MTB cross country", "MTB downhill", "Track", "Gravel", "Brevet / randonneuring"], "Discipline"),
      { key: "bike", label: "Bike", type: "text", placeholder: "e.g. Giant TCR Advanced" },
      { key: "longest", label: "Longest ride (km)", type: "number", placeholder: "e.g. 200" },
    ]),
  },
  {
    id: "running",
    name: "Running",
    category: "physical",
    group: "Endurance",
    players: "11.8k",
    sportIcon: "running",
    color: "#fb923c",
    short: "RN",
    details: physicalDetails([
      role(["5K", "10K", "Half marathon", "Marathon", "Ultra", "Trail"], "Main distance"),
      { key: "pace", label: "Average pace (min/km)", type: "text", placeholder: "e.g. 5:20", required: true },
      { key: "personalBest", label: "Personal best", type: "text", placeholder: "e.g. 1:52 half marathon" },
    ]),
  },
  {
    id: "squash",
    name: "Squash",
    category: "physical",
    group: "Racket",
    players: "1.1k",
    sportIcon: "squash",
    color: "#a3e635",
    short: "SQ",
    details: physicalDetails([
      { key: "hand", label: "Playing hand", type: "select", options: ["Right", "Left"], required: true },
      role(["Attacking", "Retrieving", "All court"], "Style"),
    ]),
  },
  {
    id: "pickleball",
    name: "Pickleball",
    category: "physical",
    group: "Racket",
    players: "2.6k",
    sportIcon: "tabletennis",
    color: "#facc15",
    short: "PB",
    details: physicalDetails([
      role(["Singles", "Doubles", "Mixed doubles"], "Preferred event"),
      { key: "duprRating", label: "DUPR rating", type: "text", placeholder: "e.g. 3.75" },
    ]),
  },
  {
    id: "throwball",
    name: "Throwball",
    category: "physical",
    group: "Team Sport",
    players: "1.3k",
    sportIcon: "volleyball",
    color: "#fdba74",
    short: "TB",
    details: physicalDetails([role(["Attacker", "Defender", "All-rounder"])]),
  },
  {
    id: "handball",
    name: "Handball",
    category: "physical",
    group: "Team Sport",
    players: "980",
    sportIcon: "handball",
    color: "#38bdf8",
    short: "HB",
    details: physicalDetails([role(["Goalkeeper", "Left wing", "Left back", "Centre back", "Right back", "Right wing", "Pivot"])]),
  },
  {
    id: "rugby",
    name: "Rugby",
    category: "physical",
    group: "Contact",
    players: "760",
    sportIcon: "rugby",
    color: "#a16207",
    short: "RG",
    details: physicalDetails([
      role(["Prop", "Hooker", "Lock", "Flanker", "Scrum-half", "Fly-half", "Centre", "Wing", "Full back"]),
      { key: "format", label: "Format", type: "select", options: ["Rugby 15s", "Rugby 7s", "Touch rugby"] },
    ]),
  },
  {
    id: "shooting",
    name: "Shooting",
    category: "physical",
    group: "Precision",
    players: "1.5k",
    sportIcon: "shooting",
    color: "#94a3b8",
    short: "SH",
    details: physicalDetails([
      role(["10m air rifle", "10m air pistol", "25m pistol", "50m rifle 3P", "Trap", "Skeet"], "Event"),
      { key: "personalBest", label: "Best score", type: "text", placeholder: "e.g. 618.7", required: true },
    ]),
  },
  {
    id: "archery",
    name: "Archery",
    category: "physical",
    group: "Precision",
    players: "1.2k",
    sportIcon: "archery",
    color: "#65a30d",
    short: "AR",
    details: physicalDetails([
      role(["Recurve", "Compound", "Indian round / barebow"], "Bow type"),
      { key: "drawWeight", label: "Draw weight (lbs)", type: "number", placeholder: "e.g. 38" },
      { key: "personalBest", label: "Best 70m score", type: "text", placeholder: "e.g. 620" },
    ]),
  },
  {
    id: "weightlifting",
    name: "Weightlifting",
    category: "physical",
    group: "Strength",
    players: "4.4k",
    sportIcon: "weightlifting",
    color: "#7dd3fc",
    short: "WL",
    details: physicalDetails([
      role(["Olympic weightlifting", "Powerlifting", "Strength training", "CrossFit"], "Discipline"),
      { key: "weight", label: "Body weight category (kg)", type: "select", options: ["Under 55", "55–61", "61–73", "73–89", "89–102", "102+"], required: true },
      { key: "personalBest", label: "Best lift", type: "text", placeholder: "e.g. 120kg clean & jerk" },
    ]),
  },
  {
    id: "gymnastics",
    name: "Gymnastics",
    category: "physical",
    group: "Artistic",
    players: "890",
    sportIcon: "gymnastics",
    color: "#c084fc",
    short: "GY",
    details: physicalDetails([
      role(["Artistic", "Rhythmic", "Trampoline", "Aerobic"], "Discipline"),
      { key: "apparatus", label: "Best apparatus", type: "text", placeholder: "e.g. Vault, Floor" },
    ]),
  },
  {
    id: "skating",
    name: "Skating",
    category: "physical",
    group: "Wheels",
    players: "2.1k",
    sportIcon: "skating",
    color: "#f0abfc",
    short: "SK",
    details: physicalDetails([
      role(["Speed skating", "Roller hockey", "Artistic", "Skateboarding", "Inline freestyle"], "Discipline"),
      { key: "personalBest", label: "Best timing / trick", type: "text", placeholder: "e.g. 500m in 52s" },
    ]),
  },
  {
    id: "snooker",
    name: "Snooker & Billiards",
    category: "physical",
    group: "Precision",
    players: "3.4k",
    sportIcon: "snooker",
    color: "#16a34a",
    short: "SN",
    details: physicalDetails([
      role(["Snooker", "English billiards", "8-ball pool", "9-ball pool"], "Format"),
      { key: "highestBreak", label: "Highest break", type: "number", placeholder: "e.g. 68" },
      { key: "cue", label: "Cue", type: "text", placeholder: "e.g. Peradon 3/4 jointed" },
    ]),
  },
  {
    id: "golf",
    name: "Golf",
    category: "physical",
    group: "Precision",
    players: "670",
    sportIcon: "golf",
    color: "#22c55e",
    short: "GF",
    details: physicalDetails([
      { key: "handicap", label: "Handicap", type: "text", placeholder: "e.g. 14", required: true },
      { key: "homeCourse", label: "Home course", type: "text", placeholder: "e.g. Hyderabad Golf Club" },
    ]),
  },
]

/* ------------------------------------------------------------------ */
/* Esports titles                                                      */
/* ------------------------------------------------------------------ */

export const ESPORTS_GAMES: GameDef[] = [
  {
    id: "bgmi",
    name: "BGMI",
    category: "esports",
    group: "Battle Royale",
    players: "48.2k",
    logo: "pubg",
    color: "#f4b942",
    short: "BG",
    details: esportsDetails([
      UID("Character ID"),
      rank(["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Crown", "Ace", "Ace Master", "Ace Dominator", "Conqueror"]),
      role(["Assaulter", "IGL", "Support", "Sniper", "Filter / entry", "Flex"]),
      DEVICE_MOBILE,
      { key: "sensitivity", label: "Control setup", type: "select", options: ["2 finger", "3 finger", "4 finger", "5 finger", "6 finger", "Gyro + 4 finger", "Full gyro"], required: true },
      { key: "map", label: "Best map", type: "select", options: ["Erangel", "Miramar", "Sanhok", "Livik", "Nusa", "Karakin"] },
    ]),
  },
  {
    id: "valorant",
    name: "Valorant",
    category: "esports",
    group: "Tactical FPS",
    players: "31.7k",
    logo: "valorant",
    color: "#fa4454",
    short: "VL",
    details: esportsDetails([
      UID("Riot ID + tagline"),
      rank(["Iron", "Bronze", "Silver", "Gold", "Platinum", "Diamond", "Ascendant", "Immortal", "Radiant"]),
      role(["Duelist", "Initiator", "Controller", "Sentinel", "Flex", "IGL"]),
      { key: "agent", label: "Main agent", type: "text", placeholder: "e.g. Jett, Omen", required: true },
      { key: "server", label: "Server", type: "select", options: ["Mumbai", "Singapore", "Hong Kong", "Tokyo", "Sydney"], required: true },
      DEVICE_PC,
    ]),
  },
  {
    id: "free-fire",
    name: "Free Fire MAX",
    category: "esports",
    group: "Battle Royale",
    players: "27.3k",
    color: "#ff6a00",
    short: "FF",
    details: esportsDetails([
      UID(),
      rank(["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Heroic", "Master", "Grandmaster"]),
      role(["Rusher", "IGL", "Support", "Sniper", "Flanker"]),
      DEVICE_MOBILE,
      { key: "character", label: "Main character", type: "text", placeholder: "e.g. Alok, Chrono" },
    ]),
  },
  {
    id: "cs2",
    name: "Counter-Strike 2",
    category: "esports",
    group: "Tactical FPS",
    players: "14.8k",
    logo: "counter-strike",
    logoVariant: "mono",
    color: "#f0b232",
    short: "CS",
    details: esportsDetails([
      UID("Steam ID / profile link"),
      rank(["Silver", "Gold Nova", "Master Guardian", "Legendary Eagle", "Supreme", "Global Elite", "Premier 5k-10k", "Premier 10k-15k", "Premier 15k-20k", "Premier 20k+"]),
      role(["Entry fragger", "AWPer", "Support", "Lurker", "IGL", "Rifler"]),
      { key: "map", label: "Best map", type: "select", options: ["Mirage", "Inferno", "Dust II", "Nuke", "Overpass", "Ancient", "Anubis", "Vertigo"] },
      DEVICE_PC,
    ]),
  },
  {
    id: "cod-mobile",
    name: "Call of Duty: Mobile",
    category: "esports",
    group: "FPS",
    players: "16.9k",
    logo: "activision",
    logoVariant: "mono",
    color: "#f97316",
    short: "CD",
    details: esportsDetails([
      UID("UID"),
      rank(["Rookie", "Veteran", "Elite", "Pro", "Master", "Grandmaster", "Legendary"]),
      role(["Slayer", "Objective", "Anchor", "Support", "Sniper"]),
      DEVICE_MOBILE,
      { key: "mode", label: "Main mode", type: "select", options: ["Multiplayer", "Battle Royale", "Ranked MP", "Both"], required: true },
    ]),
  },
  {
    id: "warzone",
    name: "Call of Duty: Warzone",
    category: "esports",
    group: "Battle Royale",
    players: "6.4k",
    logo: "activision",
    logoVariant: "mono",
    color: "#fb923c",
    short: "WZ",
    details: esportsDetails([
      UID("Activision ID"),
      rank(["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Crimson", "Iridescent", "Top 250"]),
      role(["Slayer", "IGL", "Support", "Sniper"]),
      DEVICE_PC,
    ]),
  },
  {
    id: "apex",
    name: "Apex Legends",
    category: "esports",
    group: "Battle Royale",
    players: "5.2k",
    logo: "apex",
    color: "#0d9dda",
    short: "AX",
    details: esportsDetails([
      UID("EA / Origin ID"),
      rank(["Rookie", "Bronze", "Silver", "Gold", "Platinum", "Diamond", "Master", "Apex Predator"]),
      role(["Fragger", "IGL", "Support", "Recon"]),
      { key: "legend", label: "Main legend", type: "text", placeholder: "e.g. Wraith, Bloodhound" },
      DEVICE_PC,
    ]),
  },
  {
    id: "fortnite",
    name: "Fortnite",
    category: "esports",
    group: "Battle Royale",
    players: "7.8k",
    logo: "fortnite",
    logoVariant: "mono",
    color: "#8b5cf6",
    short: "FN",
    details: esportsDetails([
      UID("Epic username"),
      rank(["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Elite", "Champion", "Unreal"]),
      role(["Fragger", "IGL", "Support", "Builder"]),
      { key: "mode", label: "Main mode", type: "select", options: ["Zero Build", "Build", "Arena / ranked", "Creative"], required: true },
      DEVICE_PC,
    ]),
  },
  {
    id: "pubg-pc",
    name: "PUBG: Battlegrounds",
    category: "esports",
    group: "Battle Royale",
    players: "4.1k",
    logo: "pubg",
    color: "#f4b942",
    short: "PU",
    details: esportsDetails([
      UID("Steam nickname"),
      rank(["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Master", "Survivor"]),
      role(["Fragger", "IGL", "Support", "Sniper", "Driver"]),
      DEVICE_PC,
    ]),
  },
  {
    id: "r6",
    name: "Rainbow Six Siege",
    category: "esports",
    group: "Tactical FPS",
    players: "2.7k",
    logo: "ubisoft",
    logoVariant: "mono",
    color: "#0ea5e9",
    short: "R6",
    details: esportsDetails([
      UID("Ubisoft ID"),
      rank(["Copper", "Bronze", "Silver", "Gold", "Platinum", "Emerald", "Diamond", "Champion"]),
      role(["Entry", "Hard breacher", "Support", "Anchor", "Roamer", "IGL"]),
      { key: "operator", label: "Main operators", type: "text", placeholder: "e.g. Ash, Jäger" },
      DEVICE_PC,
    ]),
  },
  {
    id: "overwatch",
    name: "Overwatch 2",
    category: "esports",
    group: "Hero Shooter",
    players: "3.3k",
    color: "#f59e0b",
    short: "OW",
    details: esportsDetails([
      UID("BattleTag"),
      rank(["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Master", "Grandmaster", "Champion", "Top 500"]),
      role(["Tank", "Damage", "Support", "Flex"]),
      { key: "hero", label: "Main heroes", type: "text", placeholder: "e.g. Genji, Ana" },
      DEVICE_PC,
    ]),
  },
  {
    id: "lol",
    name: "League of Legends",
    category: "esports",
    group: "MOBA",
    players: "11.2k",
    logo: "league-of-legends",
    color: "#c28f2c",
    short: "LL",
    details: esportsDetails([
      UID("Summoner name + tag"),
      rank(["Iron", "Bronze", "Silver", "Gold", "Platinum", "Emerald", "Diamond", "Master", "Grandmaster", "Challenger"]),
      role(["Top", "Jungle", "Mid", "Bot / ADC", "Support", "Fill"]),
      { key: "champion", label: "Champion pool", type: "text", placeholder: "e.g. Yasuo, Ahri, Lee Sin" },
      { key: "server", label: "Server", type: "select", options: ["SEA", "Singapore", "Europe West", "North America", "Korea"] },
      DEVICE_PC,
    ]),
  },
  {
    id: "wild-rift",
    name: "Wild Rift",
    category: "esports",
    group: "MOBA",
    players: "8.9k",
    logo: "league-of-legends",
    color: "#d4a53a",
    short: "WR",
    details: esportsDetails([
      UID("Riot ID"),
      rank(["Iron", "Bronze", "Silver", "Gold", "Platinum", "Emerald", "Diamond", "Master", "Grandmaster", "Challenger", "Sovereign"]),
      role(["Baron lane", "Jungle", "Mid lane", "Dragon lane", "Support"]),
      DEVICE_MOBILE,
      { key: "champion", label: "Champion pool", type: "text", placeholder: "e.g. Lee Sin, Jinx" },
    ]),
  },
  {
    id: "dota2",
    name: "Dota 2",
    category: "esports",
    group: "MOBA",
    players: "5.6k",
    logo: "dota-2",
    color: "#bf2e1a",
    short: "DT",
    details: esportsDetails([
      UID("Steam friend ID"),
      rank(["Herald", "Guardian", "Crusader", "Archon", "Legend", "Ancient", "Divine", "Immortal"]),
      role(["Carry (1)", "Mid (2)", "Offlane (3)", "Soft support (4)", "Hard support (5)"]),
      { key: "hero", label: "Signature heroes", type: "text", placeholder: "e.g. Invoker, Juggernaut" },
      DEVICE_PC,
    ]),
  },
  {
    id: "mlbb",
    name: "Mobile Legends: Bang Bang",
    category: "esports",
    group: "MOBA",
    players: "13.4k",
    color: "#3b82f6",
    short: "ML",
    details: esportsDetails([
      UID(),
      rank(["Warrior", "Elite", "Master", "Grandmaster", "Epic", "Legend", "Mythic", "Mythical Honor", "Mythical Glory", "Mythical Immortal"]),
      role(["Gold lane", "Exp lane", "Mid lane", "Jungler", "Roamer"]),
      DEVICE_MOBILE,
      { key: "hero", label: "Main heroes", type: "text", placeholder: "e.g. Lancelot, Estes" },
    ]),
  },
  {
    id: "clash-royale",
    name: "Clash Royale",
    category: "esports",
    group: "Strategy",
    players: "8.1k",
    logo: "supercell",
    logoVariant: "mono",
    color: "#60a5fa",
    short: "CR",
    details: esportsDetails([
      UID("Player tag (#XXXX)"),
      rank(["Arena 1-6", "Arena 7-12", "Arena 13-15", "Challenger I-III", "Master I-III", "Champion", "Grand Champion", "Royal Champion", "Ultimate Champion"]),
      role(["Beatdown", "Cycle", "Control", "Bridge spam", "Siege"], "Main archetype"),
      { key: "deck", label: "Main deck", type: "text", placeholder: "e.g. Hog 2.6" },
      DEVICE_MOBILE,
    ]),
  },
  {
    id: "coc",
    name: "Clash of Clans",
    category: "esports",
    group: "Strategy",
    players: "9.7k",
    logo: "supercell",
    logoVariant: "mono",
    color: "#facc15",
    short: "CC",
    details: esportsDetails([
      UID("Player tag (#XXXX)"),
      rank(["Bronze", "Silver", "Gold", "Crystal", "Master", "Champion", "Titan", "Legend"], "League"),
      role(["Town Hall 9", "Town Hall 10", "Town Hall 11", "Town Hall 12", "Town Hall 13", "Town Hall 14", "Town Hall 15", "Town Hall 16", "Town Hall 17"], "Town Hall level"),
      { key: "strategy", label: "Go-to attack strategy", type: "text", placeholder: "e.g. Queen Charge Hydra" },
      DEVICE_MOBILE,
    ]),
  },
  {
    id: "brawl-stars",
    name: "Brawl Stars",
    category: "esports",
    group: "Arena",
    players: "6.8k",
    logo: "supercell",
    logoVariant: "mono",
    color: "#fbbf24",
    short: "BS",
    details: esportsDetails([
      UID("Player tag (#XXXX)"),
      rank(["Bronze", "Silver", "Gold", "Diamond", "Mythic", "Legendary", "Masters", "Pro"]),
      role(["Tank", "Assassin", "Support", "Marksman", "Thrower", "Controller"]),
      { key: "brawler", label: "Main brawlers", type: "text", placeholder: "e.g. Edgar, Piper" },
      DEVICE_MOBILE,
    ]),
  },
  {
    id: "pokemon-unite",
    name: "Pokémon UNITE",
    category: "esports",
    group: "MOBA",
    players: "2.4k",
    color: "#f472b6",
    short: "PU",
    details: esportsDetails([
      UID("Trainer ID"),
      rank(["Beginner", "Great", "Expert", "Veteran", "Ultra", "Master"]),
      role(["Attacker", "All-rounder", "Speedster", "Defender", "Supporter"]),
      DEVICE_MOBILE,
    ]),
  },
  {
    id: "ea-fc",
    name: "EA SPORTS FC",
    category: "esports",
    group: "Sports Sim",
    players: "9.6k",
    logo: "fifa",
    color: "#326295",
    short: "FC",
    details: esportsDetails([
      UID("EA ID"),
      rank(["Division 10", "Division 8-9", "Division 6-7", "Division 4-5", "Division 2-3", "Division 1", "Elite Division"]),
      role(["Ultimate Team", "Pro Clubs", "Career mode", "Online seasons", "Volta"], "Main mode"),
      { key: "formation", label: "Preferred formation", type: "text", placeholder: "e.g. 4-2-3-1" },
      DEVICE_PC,
    ]),
  },
  {
    id: "efootball",
    name: "eFootball",
    category: "esports",
    group: "Sports Sim",
    players: "7.1k",
    color: "#0ea5e9",
    short: "EF",
    details: esportsDetails([
      UID("Konami ID"),
      rank(["Amateur", "Semi-Pro", "Professional", "World Class", "Superstar", "Legend"]),
      role(["Dream Team", "Online match", "eFootball League"], "Main mode"),
      DEVICE_MOBILE,
    ]),
  },
  {
    id: "nba2k",
    name: "NBA 2K",
    category: "esports",
    group: "Sports Sim",
    players: "1.6k",
    color: "#f97316",
    short: "NB",
    details: esportsDetails([
      UID("Gamertag"),
      rank(["Rookie", "Starter", "All-Star", "Superstar", "Legend"]),
      role(["Point guard", "Shooting guard", "Small forward", "Power forward", "Centre"], "Build position"),
      DEVICE_PC,
    ]),
  },
  {
    id: "real-cricket",
    name: "Real Cricket / WCC",
    category: "esports",
    group: "Sports Sim",
    players: "10.3k",
    color: "#22c55e",
    short: "RC",
    details: esportsDetails([
      UID(),
      rank(["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Elite", "Champion"]),
      role(["Batting specialist", "Bowling specialist", "All-rounder"]),
      DEVICE_MOBILE,
    ]),
  },
  {
    id: "rocket-league",
    name: "Rocket League",
    category: "esports",
    group: "Arena",
    players: "2.9k",
    logo: "epic-games",
    logoVariant: "light",
    color: "#0ea5e9",
    short: "RL",
    details: esportsDetails([
      UID("Epic / platform ID"),
      rank(["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Champion", "Grand Champion", "Supersonic Legend"]),
      role(["Striker", "Midfield", "Defender", "Flex"]),
      { key: "mode", label: "Main playlist", type: "select", options: ["1v1", "2v2", "3v3", "Hoops", "Rumble", "Dropshot"], required: true },
      DEVICE_PC,
    ]),
  },
  {
    id: "tekken",
    name: "Tekken 8",
    category: "esports",
    group: "Fighting",
    players: "1.8k",
    color: "#a855f7",
    short: "TK",
    details: esportsDetails([
      UID("Player tag"),
      rank(["Beginner", "Fighter", "Brawler", "Ranger", "Warrior", "Vanquisher", "Fujin", "Tekken King", "God of Destruction"]),
      role(["Rushdown", "Zoner", "Poker", "Mix-up", "Defensive"], "Play style"),
      { key: "character", label: "Main character", type: "text", placeholder: "e.g. Kazuya, Jin", required: true },
      DEVICE_PC,
    ]),
  },
  {
    id: "street-fighter",
    name: "Street Fighter 6",
    category: "esports",
    group: "Fighting",
    players: "1.2k",
    color: "#eab308",
    short: "SF",
    details: esportsDetails([
      UID("CFN ID"),
      rank(["Rookie", "Iron", "Bronze", "Silver", "Gold", "Platinum", "Diamond", "Master", "Grand Master"]),
      role(["Rushdown", "Zoner", "Grappler", "All-rounder"], "Play style"),
      { key: "character", label: "Main character", type: "text", placeholder: "e.g. Ryu, Cammy", required: true },
      DEVICE_PC,
    ]),
  },
  {
    id: "chess-online",
    name: "Online Chess",
    category: "esports",
    group: "Mind Sport",
    players: "12.6k",
    logo: "chessdotcom",
    color: "#81b64c",
    short: "OC",
    details: esportsDetails([
      UID("Chess.com / Lichess username"),
      rank(["Under 800", "800–1000", "1000–1200", "1200–1400", "1400–1600", "1600–1800", "1800–2000", "2000–2200", "2200+"], "Blitz rating band"),
      role(["Bullet", "Blitz", "Rapid", "Classical", "Puzzles"], "Preferred time control"),
      { key: "opening", label: "Main opening", type: "text", placeholder: "e.g. London System" },
      DEVICE_PC,
    ]),
  },
  {
    id: "asphalt",
    name: "Asphalt Legends",
    category: "esports",
    group: "Racing",
    players: "3.7k",
    color: "#38bdf8",
    short: "AS",
    details: esportsDetails([
      UID(),
      rank(["Bronze", "Silver", "Gold", "Platinum", "Legend", "Champion"]),
      role(["Class D", "Class C", "Class B", "Class A", "Class S"], "Main car class"),
      DEVICE_MOBILE,
    ]),
  },
  {
    id: "minecraft",
    name: "Minecraft",
    category: "esports",
    group: "Sandbox",
    players: "14.2k",
    color: "#57a64e",
    short: "MC",
    details: esportsDetails([
      UID("Minecraft username"),
      rank(["Casual builder", "Redstone engineer", "PvP player", "Speedrunner", "Server admin", "Competitive (Bedwars/SkyWars)"], "Play identity"),
      role(["Survival", "Creative", "Bedwars", "SkyWars", "Hardcore", "Modded", "Speedrun"], "Main mode"),
      DEVICE_PC,
    ]),
  },
  {
    id: "roblox",
    name: "Roblox",
    category: "esports",
    group: "Sandbox",
    players: "11.5k",
    logo: "roblox",
    logoVariant: "light",
    color: "#e2e8f0",
    short: "RB",
    details: esportsDetails([
      UID("Roblox username"),
      rank(["New", "Casual", "Regular", "Creator", "Competitive"], "Player type"),
      role(["Obby", "Simulator", "Tycoon", "Fighting", "Roleplay", "Studio developer"], "Favourite genre"),
      DEVICE_PC,
    ]),
  },
  {
    id: "gta-online",
    name: "GTA Online",
    category: "esports",
    group: "Open World",
    players: "6.2k",
    color: "#22d3ee",
    short: "GT",
    details: esportsDetails([
      UID("Rockstar Social Club ID"),
      rank(["Level 1-50", "Level 50-120", "Level 120-300", "Level 300-600", "Level 600+"], "Level"),
      role(["Heists", "Races", "Deathmatch", "Business grind", "Roleplay (FiveM)"], "Main activity"),
      DEVICE_PC,
    ]),
  },
  {
    id: "among-us",
    name: "Among Us",
    category: "esports",
    group: "Party",
    players: "4.9k",
    color: "#f87171",
    short: "AU",
    details: esportsDetails([
      UID("Display name"),
      rank(["Casual", "Regular", "Sweaty", "Competitive lobbies"], "Play level"),
      role(["Impostor main", "Crewmate main", "Both"], "Preference"),
      DEVICE_MOBILE,
    ]),
  },
  {
    id: "fall-guys",
    name: "Fall Guys",
    category: "esports",
    group: "Party",
    players: "2.3k",
    logo: "epic-games",
    logoVariant: "light",
    color: "#f0abfc",
    short: "FG",
    details: esportsDetails([
      UID("Epic username"),
      rank(["Under 10 crowns", "10-50 crowns", "50-150 crowns", "150-500 crowns", "500+ crowns"], "Crowns won"),
      role(["Race", "Survival", "Team", "Final", "Hunt"], "Best round type"),
      DEVICE_PC,
    ]),
  },
]

export const ALL_GAMES: GameDef[] = [...PHYSICAL_SPORTS, ...ESPORTS_GAMES]

export function findGame(name: string): GameDef | undefined {
  return ALL_GAMES.find((g) => g.name === name || g.id === name)
}

export function gamesFor(category: Category): GameDef[] {
  return category === "physical" ? PHYSICAL_SPORTS : ESPORTS_GAMES
}

export const PHYSICAL_GROUPS = Array.from(new Set(PHYSICAL_SPORTS.map((g) => g.group)))
export const ESPORTS_GROUPS = Array.from(new Set(ESPORTS_GAMES.map((g) => g.group)))

export const SVG_CDN = "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons"

export function logoUrl(game: GameDef): string | null {
  if (!game.logo) return null
  return `${SVG_CDN}/${game.logo}/${game.logoVariant ?? "default"}.svg`
}
