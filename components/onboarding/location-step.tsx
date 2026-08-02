"use client"

import { SmartLocationSelector, type SmartLocationValue } from "@/components/ui/smart-location-selector"
import { MapPin, Globe2, Sparkles } from "lucide-react"

export function LocationStep({
  country = "India",
  state,
  district = "",
  city,
  region,
  pincode = "",
  onChange,
}: {
  country?: string
  state: string
  district?: string
  city: string
  region: string
  pincode?: string
  onChange: (next: { country?: string; state: string; district?: string; city: string; region: string; pincode?: string }) => void
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-4 border border-primary/20">
        <div className="flex items-center gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg">
            <Globe2 className="size-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm sm:text-base">Nationwide India Ecosystem</h3>
            <p className="text-xs text-muted-foreground">
              Connect with players, grounds, gaming cafés, and tournaments anywhere in India.
            </p>
          </div>
        </div>
        <span className="hidden sm:flex items-center gap-1 text-xs font-semibold text-primary bg-primary/15 px-2.5 py-1 rounded-full border border-primary/30">
          <Sparkles className="size-3" />
          36 States & UTs
        </span>
      </div>

      <SmartLocationSelector
        value={{
          country,
          state,
          district,
          city,
          area: region,
          pincode,
        }}
        onChange={(val: SmartLocationValue) => {
          onChange({
            country: val.country,
            state: val.state,
            district: val.district,
            city: val.city,
            region: val.area,
            pincode: val.pincode,
          })
        }}
      />
    </div>
  )
}
