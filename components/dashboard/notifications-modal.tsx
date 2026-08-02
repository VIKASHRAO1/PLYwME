"use client"


import { useState } from "react"
import { Bell, X, Check, ShieldCheck, Trophy, Users, Swords, Flame, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface NotificationItem {
  id: string
  title: string
  description: string
  time: string
  type: "invite" | "tournament" | "system" | "xp"
  read: boolean
}

export function NotificationsModal({
  isOpen,
  onClose,
  notifications,
  setNotifications,
}: {
  isOpen: boolean
  onClose: () => void
  notifications: NotificationItem[]
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>
}) {


  if (!isOpen) return null

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <div className="grid size-9 place-items-center rounded-xl bg-primary/20 text-primary">
              <Bell className="size-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-foreground">PLYwME Notifications</h3>
              <p className="text-xs text-muted-foreground">Live alerts, team invites & match updates</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={markAllRead} className="text-xs text-primary">
              Mark all read
            </Button>
            <button
              onClick={onClose}
              className="rounded-xl border border-border p-1.5 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`flex items-start gap-3 rounded-xl border p-3.5 transition-all ${item.read ? "border-border bg-background/40" : "border-primary/40 bg-primary/10"
                }`}
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary mt-0.5">
                {item.type === "invite" && <Users className="size-4" />}
                {item.type === "tournament" && <Trophy className="size-4" />}
                {item.type === "xp" && <Flame className="size-4 text-orange-400" />}
                {item.type === "system" && <Sparkles className="size-4 text-cyan-400" />}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-xs text-foreground">{item.title}</p>
                  <span className="text-[10px] text-muted-foreground">{item.time}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{item.description}</p>

                {item.type === "invite" && (
                  <div className="flex items-center gap-2 mt-2">
                    <Button size="sm" className="glow-primary text-[11px] h-7 px-3">
                      Accept Invite
                    </Button>
                    <Button size="sm" variant="secondary" className="text-[11px] h-7 px-3">
                      Decline
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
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
