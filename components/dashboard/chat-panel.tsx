"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Hash, Users, ShieldCheck, MoreVertical, Search, Image as ImageIcon, Smile, MessageSquare } from "lucide-react"
import type { OnboardingData } from "@/lib/playverse-data"
import { Button } from "@/components/ui/button"

interface Message {
  id: string
  sender: string
  text: string
  timestamp: string
  isMe: boolean
  isSystem?: boolean
}

interface ChatRoom {
  id: string
  name: string
  type: "team" | "global" | "tournament"
  unread: number
  activePlayers: number
}

const CHAT_ROOMS: ChatRoom[] = [
  { id: "r1", name: "Squad Alpha", type: "team", unread: 2, activePlayers: 4 },
  { id: "r2", name: "Hyderabad Regional", type: "global", unread: 0, activePlayers: 142 },
  { id: "r3", name: "BGMI Scrims LFG", type: "tournament", unread: 15, activePlayers: 64 },
]

const INITIAL_MESSAGES: Record<string, Message[]> = {
  r1: [
    { id: "m1", sender: "System", text: "Welcome to Squad Alpha chat!", timestamp: "10:00 AM", isMe: false, isSystem: true },
    { id: "m2", sender: "Arjun Reddy", text: "Hey guys, when are we queuing up for the next match?", timestamp: "10:05 AM", isMe: false },
    { id: "m3", sender: "Sneha Kapoor", text: "I'll be online in 20 mins. Need to update my loadout first.", timestamp: "10:12 AM", isMe: false },
  ],
  r2: [
    { id: "m1", sender: "System", text: "Joined Hyderabad Regional. Keep it friendly!", timestamp: "Yesterday", isMe: false, isSystem: true },
    { id: "m2", sender: "Rohit Verma", text: "Anyone down for a 5v5 turf football match this weekend at Gachibowli?", timestamp: "9:30 AM", isMe: false },
  ]
}

export function ChatPanel({ profile }: { profile: OnboardingData }) {
  const [activeRoomId, setActiveRoomId] = useState("r1")
  const [messages, setMessages] = useState<Record<string, Message[]>>(INITIAL_MESSAGES)
  const [newMessage, setNewMessage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const activeRoom = CHAT_ROOMS.find((r) => r.id === activeRoomId)
  const currentMessages = messages[activeRoomId] || []

  // Auto-scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [currentMessages])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    const newMsg: Message = {
      id: Math.random().toString(36).substring(7),
      sender: profile.name,
      text: newMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isMe: true,
    }

    setMessages((prev) => ({
      ...prev,
      [activeRoomId]: [...(prev[activeRoomId] || []), newMsg],
    }))
    setNewMessage("")
  }

  return (
    <div className="flex h-[calc(100svh-120px)] overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
      {/* Sidebar - Chat Rooms */}
      <div className="w-72 flex-shrink-0 border-r border-border bg-background/50 flex flex-col hidden md:flex">
        <div className="p-4 border-b border-border">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <Users className="size-5 text-primary" />
            Comms & Chat
          </h2>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search rooms..."
              className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-4 text-xs outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-none">
          {CHAT_ROOMS.map((room) => {
            const isActive = activeRoomId === room.id
            return (
              <button
                key={room.id}
                onClick={() => setActiveRoomId(room.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                  isActive ? "bg-primary/10 border border-primary/30 shadow-sm" : "hover:bg-secondary border border-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`grid size-9 place-items-center rounded-lg ${isActive ? "bg-primary/20 text-primary" : "bg-card text-muted-foreground"}`}>
                    <Hash className="size-4" />
                  </div>
                  <div className="text-left">
                    <p className={`text-sm font-bold ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                      {room.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{room.activePlayers} online</p>
                  </div>
                </div>
                {room.unread > 0 && !isActive && (
                  <span className="grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-md">
                    {room.unread}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-card relative">
        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-border p-4 bg-background/50 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="md:hidden grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Hash className="size-5" />
            </div>
            <div>
              <h3 className="font-black text-lg text-foreground flex items-center gap-2">
                {activeRoom?.name}
                {activeRoom?.type === "team" && <ShieldCheck className="size-4 text-primary" />}
              </h3>
              <p className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <span className="relative flex size-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full size-2 bg-emerald-500"></span>
                </span>
                {activeRoom?.activePlayers} players online
              </p>
            </div>
          </div>
          <button className="p-2 text-muted-foreground hover:bg-secondary rounded-lg transition-colors">
            <MoreVertical className="size-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
          {currentMessages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-2 opacity-50">
              <MessageSquare className="size-10" />
              <p className="text-sm font-semibold">No messages yet. Start the conversation!</p>
            </div>
          )}

          {currentMessages.map((msg) => {
            if (msg.isSystem) {
              return (
                <div key={msg.id} className="flex justify-center">
                  <span className="bg-secondary text-muted-foreground text-[10px] font-bold px-3 py-1 rounded-full border border-border">
                    {msg.text}
                  </span>
                </div>
              )
            }

            return (
              <div key={msg.id} className={`flex flex-col max-w-[80%] ${msg.isMe ? "ml-auto items-end" : "mr-auto items-start"}`}>
                <div className="flex items-baseline gap-2 mb-1 px-1">
                  <span className="text-xs font-bold text-foreground">{msg.isMe ? "You" : msg.sender}</span>
                  <span className="text-[10px] text-muted-foreground">{msg.timestamp}</span>
                </div>
                <div className={`px-4 py-2.5 rounded-2xl text-sm ${msg.isMe ? "bg-primary text-primary-foreground rounded-tr-sm shadow-md" : "bg-secondary text-foreground rounded-tl-sm border border-border"}`}>
                  {msg.text}
                </div>
              </div>
            )
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border bg-background/50">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <button type="button" className="p-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl transition-colors shrink-0">
              <ImageIcon className="size-5" />
            </button>
            <div className="relative flex-1">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder={`Message in ${activeRoom?.name}...`}
                className="w-full rounded-xl border border-border bg-card py-3 pl-4 pr-12 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
              />
              <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground hover:text-foreground transition-colors">
                <Smile className="size-5" />
              </button>
            </div>
            <Button type="submit" size="icon" className="shrink-0 h-11 w-11 rounded-xl glow-primary" disabled={!newMessage.trim()}>
              <Send className="size-5" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
