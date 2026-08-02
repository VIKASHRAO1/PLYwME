"use client"

import { useState, useEffect } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"
import { type Venue, VENUE_CATEGORIES, generateVenuesForLocation } from "@/lib/playverse-data"
import { getCityGeo } from "@/lib/india/localities"
import {
  MapPin,
  Star,
  Clock,
  Phone,
  Navigation,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Building2,
  Layers,
} from "lucide-react"

// Create custom colored marker icons for Leaflet
function createCustomIcon(category: string, isSelected: boolean) {
  let emoji = "🏟️"
  let color = "#3b82f6"

  if (category.includes("Football")) {
    emoji = "⚽"
    color = "#10b981"
  } else if (category.includes("Gaming") || category.includes("LAN")) {
    emoji = "🎮"
    color = "#8b5cf6"
  } else if (category.includes("Cricket")) {
    emoji = "🏏"
    color = "#f59e0b"
  } else if (category.includes("Badminton")) {
    emoji = "🏸"
    color = "#ec4899"
  } else if (category.includes("Gym")) {
    emoji = "🏋️"
    color = "#ef4444"
  } else if (category.includes("Tennis")) {
    emoji = "🎾"
    color = "#84cc16"
  }

  const svgHtml = `
    <div style="
      background-color: ${isSelected ? "#38bdf8" : color};
      width: ${isSelected ? "38px" : "32px"};
      height: ${isSelected ? "38px" : "32px"};
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${isSelected ? "18px" : "15px"};
      box-shadow: 0 0 ${isSelected ? "15px #38bdf8" : "8px rgba(0,0,0,0.5)"};
      border: 2px solid white;
      transition: all 0.2s ease;
    ">
      ${emoji}
    </div>
  `

  return L.divIcon({
    html: svgHtml,
    className: "custom-leaflet-marker",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  })
}

function RecenterMap({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap()
  useEffect(() => {
    map.flyTo([lat, lng], 13, { duration: 1.2 })
  }, [lat, lng, map])
  return null
}

export interface VenueMapProps {
  state: string
  city: string
  area: string
  radius?: number
}

export function VenueMap({ state = "Telangana", city = "Hyderabad", area = "Gachibowli", radius = 20 }: VenueMapProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null)

  // Get geo coordinates for the current city
  const geo = getCityGeo(state, city)

  // Dynamic venues list generated for the selected Indian location and radius
  const venues = generateVenuesForLocation(state, city, area, geo.lat, geo.lng, radius)

  const filteredVenues = selectedCategory === "All"
    ? venues
    : venues.filter((v) => v.category.includes(selectedCategory) || v.sport.includes(selectedCategory))

  // Set default selected venue
  useEffect(() => {
    if (filteredVenues.length > 0) {
      setSelectedVenue(filteredVenues[0])
    }
  }, [state, city, area, selectedCategory])

  return (
    <div className="space-y-4">
      {/* Category filter bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground shrink-0 pr-1">
          <Layers className="size-3.5 text-primary" /> Filter Map:
        </span>
        {VENUE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? "border-primary bg-primary/20 text-primary font-semibold shadow-sm"
                : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Map Container */}
        <div className="relative h-[420px] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl lg:col-span-2">
          <MapContainer
            center={[geo.lat, geo.lng]}
            zoom={13}
            scrollWheelZoom={false}
            className="h-full w-full z-0"
            style={{ background: "#0f172a" }}
          >
            <RecenterMap lat={geo.lat} lng={geo.lng} />

            {/* Dark mode Leaflet tiles from CartoDB */}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />

            {filteredVenues.map((v) => (
              <Marker
                key={v.id}
                position={[v.lat, v.lng]}
                icon={createCustomIcon(v.category, selectedVenue?.id === v.id)}
                eventHandlers={{
                  click: () => setSelectedVenue(v),
                }}
              >
                <Popup className="custom-leaflet-popup">
                  <div className="p-1 space-y-1">
                    <p className="font-bold text-xs">{v.name}</p>
                    <p className="text-[10px] text-muted-foreground">{v.category} · ★ {v.rating}</p>
                    <p className="text-[10px] text-emerald-400 font-semibold">{v.price}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Floating location header overlay */}
          <div className="absolute top-3 left-3 z-10 flex items-center gap-2 rounded-xl border border-border/80 bg-background/80 px-3 py-1.5 backdrop-blur-md text-xs font-semibold text-foreground">
            <MapPin className="size-3.5 text-primary" />
            <span>{area || city}, {state}</span>
          </div>

          <div className="absolute bottom-3 right-3 z-10 rounded-xl border border-border/80 bg-background/80 px-3 py-1.5 backdrop-blur-md text-[10px] text-muted-foreground font-mono">
            {filteredVenues.length} Venues Found
          </div>
        </div>

        {/* Selected Venue Details Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5">
          {selectedVenue ? (
            <div className="space-y-4">
              <div className="relative h-36 overflow-hidden rounded-xl bg-secondary">
                <img
                  src={selectedVenue.image}
                  alt={selectedVenue.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-background/80 px-2.5 py-1 backdrop-blur-md text-xs font-semibold text-foreground">
                  {selectedVenue.category}
                </span>
                {selectedVenue.verified && (
                  <span className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 backdrop-blur-md text-[11px] font-semibold text-emerald-400 border border-emerald-500/30">
                    <ShieldCheck className="size-3" /> Verified
                  </span>
                )}
              </div>

              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-base leading-snug">{selectedVenue.name}</h3>
                  <span className="flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-400 shrink-0">
                    <Star className="size-3.5 fill-amber-400" />
                    {selectedVenue.rating}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {selectedVenue.reviewsCount} Google Reviews · {selectedVenue.distanceKm} km away
                </p>
              </div>

              <div className="space-y-2 text-xs text-muted-foreground border-t border-b border-border py-3">
                <div className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-primary shrink-0" />
                  <span className="truncate">{selectedVenue.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="size-3.5 text-primary shrink-0" />
                  <span>{selectedVenue.openingHours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="size-3.5 text-primary shrink-0" />
                  <span>{selectedVenue.contactPhone}</span>
                </div>
              </div>

              {/* Facilities Tags */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Facilities Available:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedVenue.facilities.map((fac) => (
                    <span
                      key={fac}
                      className="flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      <CheckCircle2 className="size-3 text-emerald-400" />
                      {fac}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price & Directions action */}
              <div className="pt-2 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] text-muted-foreground">Pricing</p>
                  <p className="font-bold text-sm text-primary">{selectedVenue.price}</p>
                </div>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selectedVenue.lat},${selectedVenue.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
                >
                  <Navigation className="size-3.5" />
                  <span>Get Directions</span>
                  <ExternalLink className="size-3" />
                </a>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center text-muted-foreground">
              <Building2 className="size-8 text-primary opacity-50 mb-2" />
              <p className="text-sm font-medium">Select a venue on the map to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
