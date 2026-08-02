"use client"

import { useState } from "react"
import { Coins, X, ShoppingBag, Gift, Sparkles, CheckCircle2, Ticket } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PerkItem {
  id: string
  title: string
  cost: number
  category: "Turf Pass" | "Gaming Café" | "Tournament Fee" | "Profile Cosmetic"
  description: string
}

export function CoinsModal({
  isOpen,
  onClose,
  coins,
  onRedeem,
}: {
  isOpen: boolean
  onClose: () => void
  coins: number
  onRedeem: (cost: number) => void
}) {
  const [redeemed, setRedeemed] = useState<string[]>([])

  const perks: PerkItem[] = [
    {
      id: "p1",
      title: "50% Off Turf Booking Pass",
      cost: 500,
      category: "Turf Pass",
      description: "Valid at any partner football or cricket turf across India.",
    },
    {
      id: "p2",
      title: "2 Hours Free Gaming Café Pass",
      cost: 400,
      category: "Gaming Café",
      description: "240Hz PC or PS5 gaming session at CyberStorm Gaming Café.",
    },
    {
      id: "p3",
      title: "Free Entry Pass to BGMI Tournament",
      cost: 300,
      category: "Tournament Fee",
      description: "Bypass entry fees for official PLYwME Weekend Scrims.",
    },
    {
      id: "p4",
      title: "Golden Verified Profile Badge",
      cost: 1000,
      category: "Profile Cosmetic",
      description: "Display a golden verified badge on your profile and team cards.",
    },
  ]

  if (!isOpen) return null

  const handleRedeemClick = (perk: PerkItem) => {
    if (coins < perk.cost) {
      alert(`You need ${perk.cost - coins} more coins to redeem this perk!`)
      return
    }

    onRedeem(perk.cost)
    setRedeemed((prev) => [...prev, perk.id])
    alert(`🎉 Successfully redeemed '${perk.title}'! Promo code sent to your notifications.`)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-xl rounded-2xl border border-primary/40 bg-card p-6 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30">
              <Coins className="size-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                PLYwME Coins & Rewards Store
                <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-mono font-bold text-amber-400">
                  {coins.toLocaleString()} COINS
                </span>
              </h3>
              <p className="text-xs text-muted-foreground">Redeem coins for turf discounts, gaming hours & tournament entry passes</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-border p-1.5 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Perks Grid */}
        <div className="grid gap-3 sm:grid-cols-2 max-h-96 overflow-y-auto pr-1">
          {perks.map((perk) => {
            const isRedeemed = redeemed.includes(perk.id)
            const canAfford = coins >= perk.cost

            return (
              <div
                key={perk.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-background/50 p-4 space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="rounded-md bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                      {perk.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-amber-400 flex items-center gap-1">
                      <Coins className="size-3" /> {perk.cost}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-foreground mt-1">{perk.title}</h4>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{perk.description}</p>
                </div>

                <Button
                  size="sm"
                  disabled={isRedeemed}
                  onClick={() => handleRedeemClick(perk)}
                  className={`w-full text-xs font-bold ${
                    isRedeemed
                      ? "bg-emerald-500/20 text-emerald-400"
                      : canAfford
                      ? "glow-primary"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {isRedeemed ? (
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="size-3.5" /> Redeemed
                    </span>
                  ) : (
                    `Redeem (${perk.cost} Coins)`
                  )}
                </Button>
              </div>
            )
          })}
        </div>

        <div className="pt-2 flex justify-end">
          <Button variant="secondary" onClick={onClose} className="text-xs">
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
