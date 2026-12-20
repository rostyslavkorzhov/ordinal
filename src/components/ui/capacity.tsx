import * as React from "react"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

export interface CapacityPart {
  label: string
  value: number
  color: Hue
}

/** How full several things are, one 16px bar each. What goes over the limit turns red. */
function CapacityList({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="capacity-list" className={cn("vstack min-w-0 gap-3", className)} {...props} />
}

function Capacity({
  className,
  name,
  note,
  value,
  limit,
  max,
  color = "blue",
  parts,
  ...props
}: Omit<React.ComponentProps<"li">, "children" | "color" | "value"> & {
  name: React.ReactNode
  /** The numbers as people say them, such as "34 of 40 h". */
  note: string
  value?: number
  /** The normal amount. What lies beyond it is drawn as too much. */
  limit: number
  /** The end of the bar. Leaves room after the limit for what is too much. */
  max?: number
  color?: Hue
  /** Instead of one value: what takes up the room. */
  parts?: CapacityPart[]
}) {
  const used = parts ? parts.reduce((sum, part) => sum + part.value, 0) : (value ?? 0)
  const end = max ?? Math.max(limit, used)
  const share = (amount: number) => `${(100 * Math.max(0, amount)) / (end || 1)}%`
  const list = parts ?? [{ label: "", value: used, color }]
  const over = used - limit
  // Whatever lies behind the limit is cut off the last part and drawn in red.
  const shown = list.reduce<(CapacityPart & { width: number })[]>((all, part) => {
    const before = all.reduce((sum, item) => sum + item.width, 0)
    return [...all, { ...part, width: Math.min(part.value, Math.max(0, limit - before)) }]
  }, [])
  return (
    <li data-slot="capacity" className={cn("vstack min-w-0 gap-1.5", className)} {...props}>
      <div className="ends min-w-0 items-baseline gap-2">
        <span className="min-w-0 truncate text-sm font-medium">{name}</span>
        <span className={cn("shrink-0 text-xs tabular-nums", over > 0 ? "text-destructive" : "text-muted-foreground")}>
          {note}
        </span>
      </div>
      <div aria-hidden data-slot="capacity-track" className="relative track h-4 rounded-sm">
        {shown.map((part, index) => (
          <span
            key={index}
            className={cn(
              `hue-${part.color}`,
              "h-full shrink-0 bg-hue-solid transition-[width] duration-medium ease-smooth-out"
            )}
            style={{ width: share(part.width) }}
          />
        ))}
        {over > 0 && <span className="h-full shrink-0 bg-destructive" style={{ width: share(over) }} />}
        {end > limit && (
          <span className="absolute inset-y-0 w-px bg-foreground" style={{ insetInlineStart: share(limit) }} />
        )}
      </div>
    </li>
  )
}

export { Capacity, CapacityList }
