"use client"

import dynamic from "next/dynamic"
import type { VenueMapProps } from "./venue-map"

const VenueMapDynamic = dynamic<VenueMapProps>(
  () => import("./venue-map").then((mod) => mod.VenueMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] w-full items-center justify-center rounded-2xl border border-border bg-card">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-xs font-medium">Loading Interactive Map of India...</p>
        </div>
      </div>
    ),
  }
)

export function VenueMapWrapper(props: VenueMapProps) {
  return <VenueMapDynamic {...props} />
}
