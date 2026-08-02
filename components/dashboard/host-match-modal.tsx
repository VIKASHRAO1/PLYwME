"use client"

import { useState } from "react"
import {
  X,
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Users,
  Trophy,
  Gamepad2,
  Dumbbell,
  DollarSign,
  Share2,
  CheckCircle2,
  Flame,
  ShieldCheck,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { OnboardingData, OpenMatch, SkillLevel } from "@/lib/playverse-data"
import { ESPORTS_GAMES, PHYSICAL_SPORTS } from "@/lib/playverse-data"

export interface HostMatchFormData {
  title: string
  category: "physical" | "esports"
  sport: string
  matchType: "Pick-up Friendly" | "Tournament / Scrim" | "Competitive Ranked" | "Turf Booking Split"
  date: string
  time: string
  state: string
  city: string
  area: string
  venue: string
  totalSlots: number
  neededSlots: number
  skill: SkillLevel
  entryFee: string
  prizePool: string
  contactInfo: string
  rules: string
}

interface HostMatchModalProps {
  isOpen: boolean
  onClose: () => void
  profile: OnboardingData
  onMatchHosted: (newMatch: OpenMatch) => void
}

export function HostMatchModal({
  isOpen,
  onClose,
  profile,
  onMatchHosted,
}: HostMatchModalProps) {
  const [step, setStep] = useState<"form" | "success">("form")
  const [formData, setFormData] = useState<HostMatchFormData>({
    title: "",
    category: "physical",
    sport: profile.sport || "Football",
    matchType: "Pick-up Friendly",
    date: new Date().toISOString().split("T")[0],
    time: "18:00",
    state: profile.state || "Telangana",
    city: profile.city || "Hyderabad",
    area: profile.region || "Gachibowli",
    venue: `${profile.region || "Gachibowli"} Sports Arena`,
    totalSlots: 10,
    neededSlots: 4,
    skill: (profile.skill as SkillLevel) || "Intermediate",
    entryFee: "Free",
    prizePool: "500 Coins",
    contactInfo: "+91 98765 43210 (WhatsApp)",
    rules: "Bring your own gear. Be on time 15 minutes before kick-off.",
  })

  const [createdMatch, setCreatedMatch] = useState<OpenMatch | null>(null)

  if (!isOpen) return null

  const handleSportSelect = (sportName: string, cat: "physical" | "esports") => {
    setFormData((prev) => ({
      ...prev,
      sport: sportName,
      category: cat,
      title: prev.title || `${sportName} Match @ ${prev.area}`,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const formattedTime = new Date(`${formData.date}T${formData.time}`).toLocaleTimeString([], {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    })

    const newMatch: OpenMatch = {
      id: `match_${Date.now()}`,
      title: formData.title || `${formData.sport} Match`,
      need: `Need ${formData.neededSlots} player${formData.neededSlots > 1 ? "s" : ""}`,
      area: `${formData.venue}, ${formData.area}`,
      time: `${formData.date === new Date().toISOString().split("T")[0] ? "Today" : formData.date}, ${formData.time}`,
      skill: formData.skill,
      sport: formData.sport,
      isHostedByMe: true,
      hostName: profile.name,
      venue: formData.venue,
      entryFee: formData.entryFee,
      category: formData.category,
    }

    setCreatedMatch(newMatch)
    onMatchHosted(newMatch)
    setStep("success")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-2xl border border-primary/40 bg-card p-6 shadow-2xl space-y-5 my-8">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-t-2xl"
        />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-primary/20 text-primary font-bold">
              <Sparkles className="size-5" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-foreground flex items-center gap-2">
                Host a Match or Event
                <span className="rounded-full bg-primary/20 px-2.5 py-0.5 text-[10px] font-bold text-primary border border-primary/30">
                  NATIONWIDE BROADCAST
                </span>
              </h2>
              <p className="text-xs text-muted-foreground">
                Broadcast your game to players across {formData.area || formData.city}, {formData.state}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-border p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>

        {step === "form" ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Step 1: Category & Sport Selection */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Trophy className="size-3.5 text-primary" /> Select Sport or Esports Title
              </label>

              <div className="flex items-center gap-2 mb-2">
                <Button
                  type="button"
                  variant={formData.category === "physical" ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setFormData((prev) => ({ ...prev, category: "physical" }))}
                  className="gap-1.5 text-xs rounded-xl"
                >
                  <Dumbbell className="size-3.5" /> Outdoor & Indoor Sports
                </Button>
                <Button
                  type="button"
                  variant={formData.category === "esports" ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setFormData((prev) => ({ ...prev, category: "esports" }))}
                  className="gap-1.5 text-xs rounded-xl"
                >
                  <Gamepad2 className="size-3.5" /> Esports Games
                </Button>
              </div>

              <div className="grid grid-cols-4 gap-2 max-h-36 overflow-y-auto p-1 border border-border/60 rounded-xl bg-background/40">
                {(formData.category === "physical" ? PHYSICAL_SPORTS : ESPORTS_GAMES).map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleSportSelect(item.name, formData.category)}
                    className={`flex items-center gap-2 p-2 rounded-lg border text-left text-xs font-medium transition-all ${
                      formData.sport === item.name
                        ? "border-primary bg-primary/20 text-primary font-bold shadow-sm"
                        : "border-border/50 hover:bg-secondary text-foreground"
                    }`}
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="size-5 rounded object-cover" />
                    ) : (
                      <span className="text-sm">{item.icon}</span>
                    )}
                    <span className="truncate">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Match Title & Type */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">Match / Event Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. 5v5 Friendly Turf Match"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">Match Category Type</label>
                <select
                  value={formData.matchType}
                  onChange={(e) =>
                    setFormData({ ...formData, matchType: e.target.value as HostMatchFormData["matchType"] })
                  }
                  className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
                >
                  <option value="Pick-up Friendly">Pick-up Friendly</option>
                  <option value="Tournament / Scrim">Tournament / Scrim</option>
                  <option value="Competitive Ranked">Competitive Ranked</option>
                  <option value="Turf Booking Split">Turf Booking Split</option>
                </select>
              </div>
            </div>

            {/* Step 3: Location & Venue */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground flex items-center gap-1">
                  <MapPin className="size-3.5 text-primary" /> Venue / Location Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Gachibowli Stadium Turf 2"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">Area / City</label>
                <input
                  type="text"
                  value={`${formData.area}, ${formData.city}`}
                  onChange={(e) => {
                    const parts = e.target.value.split(",")
                    setFormData({
                      ...formData,
                      area: parts[0]?.trim() || formData.area,
                      city: parts[1]?.trim() || formData.city,
                    })
                  }}
                  className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
                />
              </div>
            </div>

            {/* Step 4: Schedule Date & Time */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground flex items-center gap-1">
                  <Calendar className="size-3.5 text-primary" /> Match Date
                </label>
                <input
                  required
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground flex items-center gap-1">
                  <Clock className="size-3.5 text-primary" /> Start Time
                </label>
                <input
                  required
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
                />
              </div>
            </div>

            {/* Step 5: Slots & Skill Level */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground flex items-center gap-1">
                  <Users className="size-3.5 text-primary" /> Players Needed
                </label>
                <input
                  required
                  type="number"
                  min={1}
                  max={50}
                  value={formData.neededSlots}
                  onChange={(e) =>
                    setFormData({ ...formData, neededSlots: parseInt(e.target.value) || 1 })
                  }
                  className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">Required Skill Level</label>
                <select
                  value={formData.skill}
                  onChange={(e) =>
                    setFormData({ ...formData, skill: e.target.value as SkillLevel })
                  }
                  className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Pro">Pro</option>
                  <option value="State">State Level</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground flex items-center gap-1">
                  <DollarSign className="size-3.5 text-primary" /> Entry Fee
                </label>
                <input
                  type="text"
                  placeholder="e.g. Free or ₹100 split"
                  value={formData.entryFee}
                  onChange={(e) => setFormData({ ...formData, entryFee: e.target.value })}
                  className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
                />
              </div>
            </div>

            {/* Step 6: Rules & Contact */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">Host Contact & Joining Rules</label>
              <textarea
                rows={2}
                placeholder="Share your phone number, WhatsApp group link, or special instructions..."
                value={formData.rules}
                onChange={(e) => setFormData({ ...formData, rules: e.target.value })}
                className="w-full rounded-xl border border-border bg-input/40 px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button type="button" variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="glow-primary gap-2 font-bold px-6">
                <Sparkles className="size-4" /> Broadcast & Host Match (+100 XP)
              </Button>
            </div>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-primary/20 text-primary border border-primary/40 shadow-xl animate-bounce">
              <CheckCircle2 className="size-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-foreground">Match Live & Broadcasted! 🚀</h3>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Your match <span className="font-bold text-primary">{createdMatch?.title}</span> has been published to PLYwME in <span className="font-bold text-foreground">{createdMatch?.area}</span>. Nearby players will be notified!
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card/60 p-4 max-w-md mx-auto text-left space-y-2">
              <div className="flex items-center justify-between text-xs font-bold border-b border-border/50 pb-2">
                <span>Match Details</span>
                <span className="text-primary font-mono">+100 XP Earned</span>
              </div>
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">Host:</strong> {profile.name} (@{profile.username})
              </p>
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">Venue:</strong> {createdMatch?.venue}
              </p>
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">Time:</strong> {createdMatch?.time}
              </p>
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">Slots Needed:</strong> {createdMatch?.need}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href)
                  alert("Match invite link copied to clipboard!")
                }}
                className="gap-1.5 text-xs"
              >
                <Share2 className="size-3.5" /> Share Match Link
              </Button>

              <Button
                size="sm"
                className="glow-primary gap-1.5 font-bold"
                onClick={() => {
                  setStep("form")
                  onClose()
                }}
              >
                Done & View in Schedule
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
