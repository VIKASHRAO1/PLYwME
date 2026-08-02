"use client"

import { useState } from "react"
import type { OnboardingData } from "@/lib/playverse-data"
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow"
import { Dashboard } from "@/components/dashboard/dashboard"

export default function Page() {
  const [profile, setProfile] = useState<OnboardingData | null>(null)

  if (!profile) {
    return <OnboardingFlow onComplete={setProfile} />
  }

  return <Dashboard profile={profile} onReset={() => setProfile(null)} />
}
