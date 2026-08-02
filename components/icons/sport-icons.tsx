/**
 * Clean line-art sport icons. Stroke uses currentColor so they inherit
 * whatever accent the surrounding tile sets.
 */
import type { SVGProps } from "react"

type P = SVGProps<SVGSVGElement>

const base = (p: P) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: 24,
  height: 24,
  ...p,
})

export function CricketIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M14.5 3.5l6 6-9 9-6-6z" />
      <path d="M4.5 15.5l-1.6 4.2a.7.7 0 0 0 .9.9l4.2-1.6" />
      <circle cx="18.5" cy="17.5" r="2.5" />
      <path d="M16.6 15.8c1 .6 1.8 1.4 2.4 2.4" />
    </svg>
  )
}

export function FootballIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.2l3.4 2.5-1.3 4h-4.2l-1.3-4z" />
      <path d="M12 3v4.2M4.4 9.1l4.2.6M19.6 9.1l-4.2.6M7.3 20.2l2.6-3.5M16.7 20.2l-2.6-3.5" />
    </svg>
  )
}

export function BasketballIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M3 12h18" />
      <path d="M5.6 5.6c3.6 3.6 3.6 9.2 0 12.8M18.4 5.6c-3.6 3.6-3.6 9.2 0 12.8" />
    </svg>
  )
}

export function BadmintonIcon(p: P) {
  return (
    <svg {...base(p)}>
      <ellipse cx="8.8" cy="8.8" rx="5" ry="3.6" transform="rotate(-45 8.8 8.8)" />
      <path d="M11.9 11.9L20 20" />
      <path d="M16.4 6.4l1.8 1.8" />
      <path d="M14.4 8.6c1-2.4 2.4-3.6 4.8-4.4-.8 2.4-2 3.8-4.4 4.8" />
    </svg>
  )
}

export function TennisIcon(p: P) {
  return (
    <svg {...base(p)}>
      <ellipse cx="9.5" cy="8.5" rx="5.6" ry="4.2" transform="rotate(-40 9.5 8.5)" />
      <path d="M6.8 5.2l5.6 6.8M12.8 5.6L7 11.4" />
      <path d="M12.6 12.4L19 19.5" />
      <circle cx="18.5" cy="6.5" r="2.4" />
    </svg>
  )
}

export function TableTennisIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M13.6 3.4a5.6 5.6 0 0 1 0 8L9.5 15.5a5.6 5.6 0 0 1-6.6-6.6z" />
      <path d="M11 15.4l3.2 3.2a1.7 1.7 0 0 0 2.4-2.4l-3.2-3.2" />
      <circle cx="19" cy="7" r="2" />
    </svg>
  )
}

export function VolleyballIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3c-3 4-3 12 0 18" />
      <path d="M20.5 9c-4.6.6-9.6 4-11.8 8.6" />
      <path d="M3.5 9c4.6.6 9.6 4 11.8 8.6" />
    </svg>
  )
}

export function KabaddiIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="8" cy="5" r="2" />
      <path d="M8 7.4v4l-3 3M8 11.4l3.4 1.4 1.6 4" />
      <circle cx="17.6" cy="6.4" r="1.8" />
      <path d="M17.6 8.6v3.6l2.4 3.4M17.6 12.2l-2.6 1.6" />
      <path d="M3.5 20.5h17" />
    </svg>
  )
}

export function HockeyIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M5 4v9.5A4.5 4.5 0 0 0 9.5 18H12" />
      <path d="M14 4v9.5A4.5 4.5 0 0 1 9.5 18" />
      <ellipse cx="18.5" cy="18" rx="2.5" ry="1.4" />
    </svg>
  )
}

export function AthleticsIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="14.5" cy="4.5" r="2" />
      <path d="M13 7.4l-2.4 4 2.8 2 .8 5.2" />
      <path d="M10.6 11.4L6 12.6M13.4 13.4l4 1.4 1.6 3" />
      <path d="M3 20.5h18" />
    </svg>
  )
}

export function SwimmingIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="16.5" cy="7.5" r="1.8" />
      <path d="M3 12.5c1.6-1.4 3.2-1.4 4.8 0M9.8 10.6l4.4-1.6" />
      <path d="M2.5 17c1.8-1.6 3.6-1.6 5.4 0s3.6 1.6 5.4 0 3.6-1.6 5.4 0M2.5 20.5c1.8-1.6 3.6-1.6 5.4 0s3.6 1.6 5.4 0 3.6-1.6 5.4 0" />
    </svg>
  )
}

export function BoxingIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M4.5 8.5A3.5 3.5 0 0 1 8 5h4.5A3.5 3.5 0 0 1 16 8.5v2a3 3 0 0 1-3 3H7.5a3 3 0 0 1-3-3z" />
      <path d="M7 13.5v3.2A2.3 2.3 0 0 0 9.3 19h2.4a2.3 2.3 0 0 0 2.3-2.3v-3.2" />
      <path d="M16 7.6h1.8a2.2 2.2 0 0 1 0 4.4H16" />
    </svg>
  )
}

export function WrestlingIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="7.5" cy="6" r="2" />
      <circle cx="16.5" cy="6" r="2" />
      <path d="M7.5 8.4v3.2l3 1.4h3l3-1.4V8.4" />
      <path d="M7 12.6L5 19M17 12.6L19 19M10.5 13.6V19M13.5 13.6V19" />
    </svg>
  )
}

export function MartialArtsIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="4.6" r="2.1" />
      <path d="M12 7v5M9 9.5h6" />
      <path d="M12 12l-3.5 3.5V21M12 12l3.5 3.5V21" />
      <path d="M8 9.5L4.5 7M16 9.5L19.5 7" />
    </svg>
  )
}

export function ChessIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M9 3.5h6l-1 3h1.5l1 4h-9l1-4H10z" />
      <path d="M8.5 10.5c0 3-1 4.5-1 6.5h9c0-2-1-3.5-1-6.5" />
      <path d="M6 20.5h12" />
    </svg>
  )
}

export function CarromIcon(p: P) {
  return (
    <svg {...base(p)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <circle cx="6.5" cy="6.5" r="1.1" />
      <circle cx="17.5" cy="6.5" r="1.1" />
      <circle cx="6.5" cy="17.5" r="1.1" />
      <circle cx="17.5" cy="17.5" r="1.1" />
    </svg>
  )
}

export function CyclingIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="5.5" cy="17" r="3.2" />
      <circle cx="18.5" cy="17" r="3.2" />
      <path d="M8.5 17l3.5-7 3 7M12 10h4l2.5 7M9 10h5" />
      <circle cx="16.5" cy="5" r="1.6" />
    </svg>
  )
}

export function RunningIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="15" cy="4.5" r="2" />
      <path d="M13.4 7.4L10 10.6l2.6 2.4-1 4.4" />
      <path d="M10 10.6L5.6 11M12.6 13l3.6 1.2L18 18.5" />
      <path d="M11.6 17.4L8.6 20.6" />
    </svg>
  )
}

export function SquashIcon(p: P) {
  return (
    <svg {...base(p)}>
      <ellipse cx="10" cy="8" rx="5" ry="4" transform="rotate(-42 10 8)" />
      <path d="M13 11.4L19.5 19" />
      <circle cx="18.5" cy="9" r="1.8" />
    </svg>
  )
}

export function HandballIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="17" cy="6.5" r="2.6" />
      <circle cx="8" cy="4.8" r="1.9" />
      <path d="M8 6.9v4.4l-2.6 3M8 11.3l3.4 1.6 1 4.6" />
      <path d="M11.4 12.9l3.4-3.6" />
      <path d="M4 20.5h16" />
    </svg>
  )
}

export function RugbyIcon(p: P) {
  return (
    <svg {...base(p)}>
      <ellipse cx="12" cy="12" rx="9" ry="5.6" transform="rotate(-40 12 12)" />
      <path d="M9 15l6-6M10.4 11.4l2.2 2.2M12.6 9.2l2.2 2.2" />
    </svg>
  )
}

export function ShootingIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
      <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3" />
    </svg>
  )
}

export function ArcheryIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M4 20C4 11.2 11.2 4 20 4" />
      <path d="M14.5 4H20v5.5" />
      <path d="M4.5 19.5A13 13 0 0 1 17 7" />
      <path d="M8 4a12 12 0 0 1 12 12" />
    </svg>
  )
}

export function WeightliftingIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M3 8v8M6 6v12M18 6v12M21 8v8" />
      <path d="M6 12h12" />
      <path d="M9.5 9.5v5M14.5 9.5v5" />
    </svg>
  )
}

export function GymnasticsIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M3 5h18" />
      <circle cx="12" cy="9" r="2" />
      <path d="M12 5v2M12 11v3.5" />
      <path d="M12 14.5L8.5 20M12 14.5L15.5 20" />
      <path d="M8.5 11.5h7" />
    </svg>
  )
}

export function SkatingIcon(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="13.5" cy="4.5" r="2" />
      <path d="M12 7.2l-2.6 3.6 3.2 2.2.6 4.4" />
      <path d="M9.4 10.8L5.5 12M13.4 13l3.6.8" />
      <path d="M4.5 20h15" />
      <circle cx="7" cy="18.5" r="1.2" />
      <circle cx="11" cy="18.5" r="1.2" />
      <circle cx="15" cy="18.5" r="1.2" />
    </svg>
  )
}

export function SnookerIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M20.5 3.5L11 13" />
      <circle cx="8.5" cy="15.5" r="2.6" />
      <circle cx="16" cy="18" r="2.2" />
      <path d="M4 20.5h17" />
    </svg>
  )
}

export function GolfIcon(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M11 20V3.5l7 3.2-7 3.2" />
      <circle cx="8" cy="19.5" r="1.6" />
      <path d="M11 20h6" />
    </svg>
  )
}

export const SPORT_ICONS: Record<string, (p: P) => React.ReactNode> = {
  cricket: CricketIcon,
  football: FootballIcon,
  basketball: BasketballIcon,
  badminton: BadmintonIcon,
  tennis: TennisIcon,
  tabletennis: TableTennisIcon,
  volleyball: VolleyballIcon,
  kabaddi: KabaddiIcon,
  hockey: HockeyIcon,
  athletics: AthleticsIcon,
  swimming: SwimmingIcon,
  boxing: BoxingIcon,
  wrestling: WrestlingIcon,
  martialarts: MartialArtsIcon,
  chess: ChessIcon,
  carrom: CarromIcon,
  cycling: CyclingIcon,
  running: RunningIcon,
  squash: SquashIcon,
  handball: HandballIcon,
  rugby: RugbyIcon,
  shooting: ShootingIcon,
  archery: ArcheryIcon,
  weightlifting: WeightliftingIcon,
  gymnastics: GymnasticsIcon,
  skating: SkatingIcon,
  snooker: SnookerIcon,
  golf: GolfIcon,
}
