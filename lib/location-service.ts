import { INDIA_STATES, type StateInfo } from "./india/districts"
import { CITIES, GENERIC_AREAS, getCities, getCitiesForDistrict, getAreas, getCityGeo, type CityInfo } from "./india/localities"

export interface CountryInfo {
  name: string
  code: string
  flag: string
  dialCode: string
}

export const COUNTRIES: CountryInfo[] = [
  { name: "India", code: "IN", flag: "🇮🇳", dialCode: "+91" },
  { name: "United States", code: "US", flag: "🇺🇸", dialCode: "+1" },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧", dialCode: "+44" },
  { name: "United Arab Emirates", code: "AE", flag: "🇦🇪", dialCode: "+971" },
  { name: "Singapore", code: "SG", flag: "🇸🇬", dialCode: "+65" },
]

export interface LocationHierarchy {
  country: string
  state: string
  district: string
  city: string
  area: string
  pincode?: string
}

/** Get list of supported countries */
export function getCountries(): CountryInfo[] {
  return COUNTRIES
}

/** Get all states / UTs for a given country (India-first with global scalability) */
export function getStates(countryName: string = "India"): StateInfo[] {
  if (countryName === "India") {
    return INDIA_STATES
  }
  // Generic fallback for future expansion
  return [
    {
      name: `${countryName} Main Region`,
      code: "MAIN",
      type: "State",
      zone: "Central",
      districts: ["Central District", "Metro District", "North District", "South District"],
    },
  ]
}

/** Get list of state names */
export function getStateNames(countryName: string = "India"): string[] {
  return getStates(countryName).map((s) => s.name)
}

/** Get districts for a given state */
export function getDistrictsForState(stateName: string): string[] {
  const found = INDIA_STATES.find((s) => s.name === stateName)
  return found?.districts ?? []
}

/** Get cities for a state & district */
export function getCitiesByDistrict(stateName: string, districtName?: string): CityInfo[] {
  if (!stateName) return []
  if (districtName) {
    return getCitiesForDistrict(stateName, districtName)
  }
  return getCities(stateName)
}

/** Get areas / localities for a city */
export function getLocalitiesForCity(stateName: string, cityName: string): string[] {
  if (!stateName || !cityName) return GENERIC_AREAS
  return getAreas(stateName, cityName)
}

/** Generate realistic PIN codes for Indian localities based on state/city */
export function getPincodeForLocation(stateName: string, cityName: string, areaName?: string): string {
  // Common state prefix codes for India
  const STATE_PREFIXES: Record<string, string> = {
    Telangana: "500",
    "Andhra Pradesh": "520",
    Karnataka: "560",
    Maharashtra: "400",
    Delhi: "110",
    "Tamil Nadu": "600",
    Kerala: "680",
    Gujarat: "380",
    Rajasthan: "302",
    "West Bengal": "700",
    "Uttar Pradesh": "226",
    Punjab: "160",
    Haryana: "122",
    Assam: "781",
    Bihar: "800",
    Goa: "403",
    Chhattisgarh: "492",
    Odisha: "751",
    Jharkhand: "834",
    "Himachal Pradesh": "171",
    "Jammu and Kashmir": "190",
    Ladakh: "194",
    Puducherry: "605",
  }

  const prefix = STATE_PREFIXES[stateName] || "500"
  // Deterministic 3-digit suffix based on string hash
  const str = `${cityName}-${areaName || "center"}`
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  const suffix = Math.abs(hash % 900) + 100
  return `${prefix.slice(0, 3)}${suffix}`
}

/** Calculate distance between two coordinates in km (Haversine formula) */
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth radius in KM
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return Math.round(R * c * 10) / 10
}

/** Quick search helper across entire location tree for autocomplete */
export function searchLocations(query: string, maxResults = 10) {
  if (!query || query.trim().length < 2) return []
  const q = query.toLowerCase().trim()

  const results: Array<{
    type: "State" | "City" | "Area"
    state: string
    district?: string
    city?: string
    area?: string
    lat?: number
    lng?: number
  }> = []

  // Search States
  for (const st of INDIA_STATES) {
    if (st.name.toLowerCase().includes(q)) {
      results.push({ type: "State", state: st.name })
      if (results.length >= maxResults) return results
    }
  }

  // Search Cities & Areas
  for (const [stName, cityList] of Object.entries(CITIES)) {
    for (const city of cityList) {
      if (city.name.toLowerCase().includes(q)) {
        results.push({
          type: "City",
          state: stName,
          district: city.district,
          city: city.name,
          lat: city.lat,
          lng: city.lng,
        })
        if (results.length >= maxResults) return results
      }

      if (city.areas) {
        for (const area of city.areas) {
          if (area.toLowerCase().includes(q)) {
            results.push({
              type: "Area",
              state: stName,
              district: city.district,
              city: city.name,
              area,
              lat: city.lat,
              lng: city.lng,
            })
            if (results.length >= maxResults) return results
          }
        }
      }
    }
  }

  return results
}
