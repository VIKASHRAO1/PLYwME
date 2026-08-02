"use client"

import { useState, useMemo, useEffect } from "react"
import {
  getCountries,
  getStates,
  getDistrictsForState,
  getCitiesByDistrict,
  getLocalitiesForCity,
  getPincodeForLocation,
} from "@/lib/location-service"
import { MapPin, Search, ChevronDown, Check, Navigation, Globe, Building2, Map } from "lucide-react"

export interface SmartLocationValue {
  country: string
  state: string
  district: string
  city: string
  area: string
  pincode: string
}

interface SmartLocationSelectorProps {
  value: Partial<SmartLocationValue>
  onChange: (next: SmartLocationValue) => void
  showCountry?: boolean
  showPincode?: boolean
  compact?: boolean
}

export function SmartLocationSelector({
  value,
  onChange,
  showCountry = true,
  showPincode = true,
  compact = false,
}: SmartLocationSelectorProps) {
  const [country, setCountry] = useState(value.country || "India")
  const [state, setState] = useState(value.state || "")
  const [district, setDistrict] = useState(value.district || "")
  const [city, setCity] = useState(value.city || "")
  const [area, setArea] = useState(value.area || "")
  const [pincode, setPincode] = useState(value.pincode || "")

  // Search filter states for dropdowns
  const [stateSearch, setStateSearch] = useState("")
  const [districtSearch, setDistrictSearch] = useState("")
  const [citySearch, setCitySearch] = useState("")
  const [areaSearch, setAreaSearch] = useState("")

  // Dropdown open states
  const [openDropdown, setOpenDropdown] = useState<"country" | "state" | "district" | "city" | "area" | null>(null)
  const [locating, setLocating] = useState(false)

  // Sync internal state if prop changes
  useEffect(() => {
    if (value.country) setCountry(value.country)
    if (value.state !== undefined) setState(value.state)
    if (value.district !== undefined) setDistrict(value.district)
    if (value.city !== undefined) setCity(value.city)
    if (value.area !== undefined) setArea(value.area)
    if (value.pincode !== undefined) setPincode(value.pincode)
  }, [value])

  // Data sources
  const countries = useMemo(() => getCountries(), [])
  const states = useMemo(() => getStates(country), [country])
  const districts = useMemo(() => (state ? getDistrictsForState(state) : []), [state])
  const cities = useMemo(() => (state ? getCitiesByDistrict(state, district) : []), [state, district])
  const areas = useMemo(() => (state && city ? getLocalitiesForCity(state, city) : []), [state, city])

  // Filtered dropdown lists based on user search query
  const filteredStates = useMemo(() => {
    if (!stateSearch.trim()) return states
    return states.filter(
      (s) =>
        s.name.toLowerCase().includes(stateSearch.toLowerCase()) ||
        s.code.toLowerCase().includes(stateSearch.toLowerCase())
    )
  }, [states, stateSearch])

  const filteredDistricts = useMemo(() => {
    if (!districtSearch.trim()) return districts
    return districts.filter((d) => d.toLowerCase().includes(districtSearch.toLowerCase()))
  }, [districts, districtSearch])

  const filteredCities = useMemo(() => {
    if (!citySearch.trim()) return cities
    return cities.filter((c) => c.name.toLowerCase().includes(citySearch.toLowerCase()))
  }, [cities, citySearch])

  const filteredAreas = useMemo(() => {
    if (!areaSearch.trim()) return areas
    return areas.filter((a) => a.toLowerCase().includes(areaSearch.toLowerCase()))
  }, [areas, areaSearch])

  // Helper trigger change
  function emitChange(next: Partial<SmartLocationValue>) {
    const updated: SmartLocationValue = {
      country: next.country ?? country,
      state: next.state ?? state,
      district: next.district ?? district,
      city: next.city ?? city,
      area: next.area ?? area,
      pincode:
        next.pincode ??
        (next.state && next.city ? getPincodeForLocation(next.state, next.city, next.area) : pincode),
    }
    onChange(updated)
  }

  // Handle GPS button click
  function handleGPSDetect() {
    setLocating(true)
    setTimeout(() => {
      // Auto resolve to a prime demo hub in India (e.g. Telangana -> Hyderabad -> Gachibowli)
      const gpsLocation: SmartLocationValue = {
        country: "India",
        state: "Telangana",
        district: "Hyderabad",
        city: "Hyderabad",
        area: "Gachibowli",
        pincode: "500032",
      }
      setCountry(gpsLocation.country)
      setState(gpsLocation.state)
      setDistrict(gpsLocation.district)
      setCity(gpsLocation.city)
      setArea(gpsLocation.area)
      setPincode(gpsLocation.pincode)
      onChange(gpsLocation)
      setLocating(false)
    }, 600)
  }

  return (
    <div className="space-y-4">
      {/* GPS Detection Bar */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/10 p-3">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
            <MapPin className="size-4" />
          </span>
          <div>
            <p className="font-semibold leading-none">Nationwide India Coverage</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Select your state, district, city & area below</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleGPSDetect}
          disabled={locating}
          className="flex items-center gap-1.5 rounded-lg border border-primary/40 bg-card px-3 py-1.5 text-xs font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
        >
          <Navigation className={`size-3.5 ${locating ? "animate-spin" : ""}`} />
          <span>{locating ? "Locating..." : "Detect Location"}</span>
        </button>
      </div>

      <div className={`grid gap-3 ${compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
        {/* Country Selector */}
        {showCountry && (
          <div className="relative space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Globe className="size-3.5 text-primary" />
              Country
            </label>
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "country" ? null : "country")}
              className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
            >
              <span>
                {countries.find((c) => c.name === country)?.flag} {country}
              </span>
              <ChevronDown className="size-4 text-muted-foreground" />
            </button>

            {openDropdown === "country" && (
              <div className="absolute top-full z-30 mt-1 w-full rounded-xl border border-border bg-card p-1.5 shadow-2xl backdrop-blur-xl">
                {countries.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      setCountry(c.name)
                      setState("")
                      setDistrict("")
                      setCity("")
                      setArea("")
                      setOpenDropdown(null)
                      emitChange({ country: c.name, state: "", district: "", city: "", area: "" })
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                      country === c.name ? "bg-primary/20 font-semibold text-primary" : "hover:bg-secondary"
                    }`}
                  >
                    <span>
                      {c.flag} {c.name}
                    </span>
                    {country === c.name && <Check className="size-4 text-primary" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* State / UT Selector */}
        <div className="relative space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Building2 className="size-3.5 text-primary" />
            State / Union Territory
          </label>
          <button
            type="button"
            onClick={() => setOpenDropdown(openDropdown === "state" ? null : "state")}
            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
              state
                ? "border-primary/50 bg-card text-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40"
            }`}
          >
            <span className="truncate">{state || "Search & select state"}</span>
            <ChevronDown className="size-4 text-muted-foreground shrink-0" />
          </button>

          {openDropdown === "state" && (
            <div className="absolute top-full z-40 mt-1 max-h-64 w-full overflow-hidden rounded-xl border border-border bg-card p-2 shadow-2xl backdrop-blur-2xl">
              <div className="relative mb-2">
                <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Type state (e.g. Telangana, Maharashtra...)"
                  value={stateSearch}
                  onChange={(e) => setStateSearch(e.target.value)}
                  className="w-full rounded-lg border border-border bg-secondary/50 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-primary"
                  autoFocus
                />
              </div>
              <div className="max-h-48 overflow-y-auto space-y-0.5 pr-1 custom-scrollbar">
                {filteredStates.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => {
                      setState(s.name)
                      setDistrict("")
                      setCity("")
                      setArea("")
                      setStateSearch("")
                      setOpenDropdown(null)
                      emitChange({ state: s.name, district: "", city: "", area: "" })
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                      state === s.name ? "bg-primary/20 font-bold text-primary" : "hover:bg-secondary"
                    }`}
                  >
                    <div>
                      <p className="font-medium text-foreground">{s.name}</p>
                      <p className="text-[10px] text-muted-foreground">{s.type} · {s.zone} Zone</p>
                    </div>
                    {state === s.name && <Check className="size-3.5 text-primary" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* District Selector */}
        <div className="relative space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Map className="size-3.5 text-primary" />
            District
          </label>
          <button
            type="button"
            disabled={!state}
            onClick={() => setOpenDropdown(openDropdown === "district" ? null : "district")}
            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors disabled:opacity-40 ${
              district
                ? "border-primary/50 bg-card text-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40"
            }`}
          >
            <span className="truncate">{district || (state ? "Select district" : "Pick a state first")}</span>
            <ChevronDown className="size-4 text-muted-foreground shrink-0" />
          </button>

          {openDropdown === "district" && state && (
            <div className="absolute top-full z-40 mt-1 max-h-64 w-full overflow-hidden rounded-xl border border-border bg-card p-2 shadow-2xl backdrop-blur-2xl">
              <div className="relative mb-2">
                <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter district..."
                  value={districtSearch}
                  onChange={(e) => setDistrictSearch(e.target.value)}
                  className="w-full rounded-lg border border-border bg-secondary/50 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-primary"
                  autoFocus
                />
              </div>
              <div className="max-h-48 overflow-y-auto space-y-0.5 pr-1 custom-scrollbar">
                {filteredDistricts.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setDistrict(d)
                      setCity("")
                      setArea("")
                      setDistrictSearch("")
                      setOpenDropdown(null)
                      emitChange({ state, district: d, city: "", area: "" })
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                      district === d ? "bg-primary/20 font-bold text-primary" : "hover:bg-secondary"
                    }`}
                  >
                    <span>{d}</span>
                    {district === d && <Check className="size-3.5 text-primary" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* City / Town Selector */}
        <div className="relative space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Building2 className="size-3.5 text-primary" />
            City / Town
          </label>
          <button
            type="button"
            disabled={!state}
            onClick={() => setOpenDropdown(openDropdown === "city" ? null : "city")}
            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors disabled:opacity-40 ${
              city
                ? "border-primary/50 bg-card text-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40"
            }`}
          >
            <span className="truncate">{city || (state ? "Select city/town" : "Pick a state first")}</span>
            <ChevronDown className="size-4 text-muted-foreground shrink-0" />
          </button>

          {openDropdown === "city" && state && (
            <div className="absolute top-full z-40 mt-1 max-h-64 w-full overflow-hidden rounded-xl border border-border bg-card p-2 shadow-2xl backdrop-blur-2xl">
              <div className="relative mb-2">
                <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter city..."
                  value={citySearch}
                  onChange={(e) => setCitySearch(e.target.value)}
                  className="w-full rounded-lg border border-border bg-secondary/50 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-primary"
                  autoFocus
                />
              </div>
              <div className="max-h-48 overflow-y-auto space-y-0.5 pr-1 custom-scrollbar">
                {filteredCities.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      setCity(c.name)
                      if (!district && c.district) setDistrict(c.district)
                      setArea("")
                      setCitySearch("")
                      setOpenDropdown(null)
                      const code = getPincodeForLocation(state, c.name, "")
                      setPincode(code)
                      emitChange({ state, district: c.district || district, city: c.name, area: "", pincode: code })
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                      city === c.name ? "bg-primary/20 font-bold text-primary" : "hover:bg-secondary"
                    }`}
                  >
                    <div>
                      <p className="font-medium text-foreground">{c.name}</p>
                      <p className="text-[10px] text-muted-foreground">{c.district} District</p>
                    </div>
                    {city === c.name && <Check className="size-3.5 text-primary" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Area / Locality Selector */}
        <div className="relative space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <MapPin className="size-3.5 text-primary" />
            Area / Locality / Region
          </label>
          <button
            type="button"
            disabled={!city}
            onClick={() => setOpenDropdown(openDropdown === "area" ? null : "area")}
            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors disabled:opacity-40 ${
              area
                ? "border-primary/50 bg-card text-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40"
            }`}
          >
            <span className="truncate">{area || (city ? "Select locality/area" : "Pick a city first")}</span>
            <ChevronDown className="size-4 text-muted-foreground shrink-0" />
          </button>

          {openDropdown === "area" && city && (
            <div className="absolute top-full z-40 mt-1 max-h-64 w-full overflow-hidden rounded-xl border border-border bg-card p-2 shadow-2xl backdrop-blur-2xl">
              <div className="relative mb-2">
                <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter area (e.g. Gachibowli, Hinjawadi...)"
                  value={areaSearch}
                  onChange={(e) => setAreaSearch(e.target.value)}
                  className="w-full rounded-lg border border-border bg-secondary/50 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-primary"
                  autoFocus
                />
              </div>
              <div className="max-h-48 overflow-y-auto space-y-0.5 pr-1 custom-scrollbar">
                {filteredAreas.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => {
                      setArea(a)
                      setAreaSearch("")
                      setOpenDropdown(null)
                      const code = getPincodeForLocation(state, city, a)
                      setPincode(code)
                      emitChange({ state, district, city, area: a, pincode: code })
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                      area === a ? "bg-primary/20 font-bold text-primary" : "hover:bg-secondary"
                    }`}
                  >
                    <span>{a}</span>
                    {area === a && <Check className="size-3.5 text-primary" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Pincode Input */}
        {showPincode && (
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span>📮</span> Pincode (Optional)
            </label>
            <input
              type="text"
              maxLength={6}
              placeholder="e.g. 500032"
              value={pincode}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "")
                setPincode(val)
                emitChange({ country, state, district, city, area, pincode: val })
              }}
              className="w-full rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30"
            />
          </div>
        )}
      </div>

      {/* Selected hierarchy preview pills */}
      {state && city && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Hierarchy:</span>
          <span className="rounded-md bg-secondary px-2 py-0.5 text-foreground font-medium">India</span>
          <span>➔</span>
          <span className="rounded-md bg-secondary px-2 py-0.5 text-foreground font-medium">{state}</span>
          {district && (
            <>
              <span>➔</span>
              <span className="rounded-md bg-secondary px-2 py-0.5 text-muted-foreground">{district} (Dist)</span>
            </>
          )}
          <span>➔</span>
          <span className="rounded-md bg-primary/15 text-primary font-semibold">{city}</span>
          {area && (
            <>
              <span>➔</span>
              <span className="rounded-md bg-primary/20 text-primary font-bold">{area}</span>
            </>
          )}
          {pincode && (
            <span className="ml-auto rounded-md border border-border bg-card px-2 py-0.5 font-mono text-xs font-semibold text-accent">
              PIN: {pincode}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
