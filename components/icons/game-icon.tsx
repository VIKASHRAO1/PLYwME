"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { logoUrl, type GameDef } from "@/lib/games"
import { SPORT_ICONS } from "./sport-icons"

interface GameIconProps {
  game: GameDef
  size?: number
  className?: string
  /** Renders the icon inside a tinted rounded tile. */
  tile?: boolean
}

/**
 * Renders the real brand logo for esports titles (from theSVG.org) and a
 * line-art icon for physical sports. Falls back to a tinted monogram when a
 * title has no published brand mark.
 */
export function GameIcon({ game, size = 28, className, tile = false }: GameIconProps) {
  const [failed, setFailed] = useState(false)
  const url = logoUrl(game)
  const SportGlyph = game.sportIcon ? SPORT_ICONS[game.sportIcon] : undefined

  let inner: React.ReactNode

  if (game.category === "physical" && SportGlyph) {
    inner = <SportGlyph width={size} height={size} style={{ color: game.color }} aria-hidden="true" />
  } else if (url && !failed) {
    inner = (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url || "/placeholder.svg"}
        alt={`${game.name} logo`}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{ width: size, height: size, objectFit: "contain" }}
      />
    )
  } else if (SportGlyph) {
    inner = <SportGlyph width={size} height={size} style={{ color: game.color }} aria-hidden="true" />
  } else {
    inner = (
      <span
        aria-hidden="true"
        className="font-mono font-bold leading-none"
        style={{ color: game.color, fontSize: size * 0.5 }}
      >
        {game.short}
      </span>
    )
  }

  if (!tile) return <span className={cn("inline-flex items-center justify-center", className)}>{inner}</span>

  return (
    <span
      className={cn("inline-flex items-center justify-center rounded-xl border", className)}
      style={{
        width: size * 1.7,
        height: size * 1.7,
        backgroundColor: `${game.color}1f`,
        borderColor: `${game.color}44`,
      }}
    >
      {inner}
    </span>
  )
}
