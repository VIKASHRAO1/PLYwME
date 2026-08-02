import { Zap } from "lucide-react"
import { cn } from "@/lib/utils"

export function Logo({ className, showTagline = false }: { className?: string; showTagline?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground glow-primary">
        <Zap className="size-5" strokeWidth={2.5} />
      </div>
      <div className="leading-none">
        <span className="text-xl font-bold tracking-tight">
          PLY<span className="text-primary">wME</span>
        </span>
        {showTagline && (
          <p className="mt-1 text-xs text-muted-foreground">Play. Compete. Grow Together.</p>
        )}
      </div>
    </div>
  )
}
