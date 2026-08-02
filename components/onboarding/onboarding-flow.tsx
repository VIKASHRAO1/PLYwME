"use client"

import { useState } from "react"
import type { Category, OnboardingData, SkillLevel } from "@/lib/playverse-data"
import { AuthScreen } from "./auth-screen"
import { StepShell } from "./step-shell"
import { LocationStep } from "./location-step"
import { CategoryStep } from "./category-step"
import { SportStep } from "./sport-step"
import { SkillStep } from "./skill-step"

type Phase = "auth" | 0 | 1 | 2 | 3

export function OnboardingFlow({ onComplete }: { onComplete: (data: OnboardingData) => void }) {
  const [phase, setPhase] = useState<Phase>("auth")
  const [name, setName] = useState("")
  const [username, setUsername] = useState("")
  const [country, setCountry] = useState("India")
  const [state, setState] = useState("")
  const [district, setDistrict] = useState("")
  const [city, setCity] = useState("")
  const [region, setRegion] = useState("")
  const [pincode, setPincode] = useState("")
  const [category, setCategory] = useState<Category | "">("")
  const [sport, setSport] = useState("")
  const [gameId, setGameId] = useState("")
  const [skill, setSkill] = useState<SkillLevel | "">("")

  if (phase === "auth") {
    return (
      <AuthScreen
        onContinue={(n, u) => {
          setName(n)
          setUsername(u)
          setPhase(0)
        }}
      />
    )
  }

  function back() {
    if (phase === 0) setPhase("auth")
    else if (typeof phase === "number") setPhase((phase - 1) as Phase)
  }

  function next() {
    if (phase === 3) {
      onComplete({
        name,
        username,
        country,
        state,
        district,
        city,
        region,
        pincode,
        category: category as Category,
        sport,
        gameId,
        skill: skill as SkillLevel,
      })
      return
    }
    if (typeof phase === "number") setPhase((phase + 1) as Phase)
  }

  if (phase === 0) {
    return (
      <StepShell
        step={0}
        title="Where do you play?"
        subtitle="Set your location so we can connect you with your local scene across India."
        canContinue={Boolean(state && city)}
        onBack={back}
        onContinue={next}
      >
        <LocationStep
          country={country}
          state={state}
          district={district}
          city={city}
          region={region}
          pincode={pincode}
          onChange={({ country: co, state: s, district: d, city: c, region: r, pincode: p }) => {
            if (co) setCountry(co)
            setState(s)
            if (d !== undefined) setDistrict(d)
            setCity(c)
            setRegion(r)
            if (p !== undefined) setPincode(p)
          }}
        />
      </StepShell>
    )
  }

  if (phase === 1) {
    return (
      <StepShell
        step={1}
        title="Pick your arena"
        subtitle="Choose the world you want to dive into first. You can switch anytime."
        canContinue={Boolean(category)}
        onBack={back}
        onContinue={next}
      >
        <CategoryStep
          value={category}
          onChange={(v) => {
            setCategory(v)
            setSport("")
            setGameId("")
          }}
        />
      </StepShell>
    )
  }

  if (phase === 2) {
    return (
      <StepShell
        step={2}
        title={category === "esports" ? "Choose your game" : "Choose your sport"}
        subtitle="This shapes your dashboard, matches, and recommendations."
        canContinue={Boolean(sport && (category === "physical" || gameId.trim().length > 0))}
        onBack={back}
        onContinue={next}
      >
        <SportStep 
          category={category as Category} 
          value={sport} 
          onChange={setSport}
          gameId={gameId}
          onGameIdChange={setGameId}
        />
      </StepShell>
    )
  }

  return (
    <StepShell
      step={3}
      title="What's your level?"
      subtitle="We'll match you with players and events that fit your skill."
      canContinue={Boolean(skill)}
      onBack={back}
      onContinue={next}
      isLast
    >
      <SkillStep value={skill} onChange={setSkill} />
    </StepShell>
  )
}
