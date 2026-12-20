import * as React from "react"

import { Badge } from "@/components/ui/badge"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

/** A measured value on a ruler, with the band it has to stay in. The badge turns red outside of it. */
function RangeScale({
  className,
  value,
  min = 0,
  max,
  low,
  high,
  ticks = 41,
  valueLabel,
  bandLabel,
  format = String,
  color = "blue",
  ...props
}: Omit<React.ComponentProps<"figure">, "children" | "color"> & {
  value: number
  min?: number
  max: number
  /** The band that is allowed. */
  low: number
  /** The end of the band that is allowed. */
  high: number
  /** How many lines the scale has. */
  ticks?: number
  /** The word above the value. */
  valueLabel: string
  /** The word under the band. */
  bandLabel: string
  format?: (value: number) => string
  color?: Hue
}) {
  const at = (point: number) => (100 * (Math.min(max, Math.max(min, point)) - min)) / (max - min || 1)
  const inside = value >= low && value <= high
  // Labels near an edge lean inwards instead of running out of the box.
  const lean = (percent: number) =>
    ({ insetInlineStart: `${percent}%`, "--lean": `${-percent}%` }) as React.CSSProperties
  return (
    <figure
      role="img"
      aria-label={`${valueLabel}. ${bandLabel}.`}
      data-slot="range-scale"
      data-inside={inside || undefined}
      className={cn(`hue-${color}`, "relative h-30 w-full", className)}
      {...props}
    >
      <div className="absolute inset-x-0 top-8 h-11">
        <span
          className="absolute inset-y-0 rounded-md bg-muted"
          style={{ insetInlineStart: `${at(low)}%`, width: `${at(high) - at(low)}%` }}
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between">
          {Array.from({ length: ticks }, (_, tick) => {
            const point = min + ((max - min) * tick) / (ticks - 1)
            return (
              <span
                key={tick}
                className={cn(
                  "w-px rounded-full",
                  tick % 10 === 0 ? "h-6" : tick % 5 === 0 ? "h-4.5" : "h-3",
                  point >= low && point <= high ? "bg-hue-solid" : "bg-strong-border"
                )}
              />
            )
          })}
        </div>
        <span
          className={cn(
            "absolute -top-1 bottom-0 w-0.5 -translate-x-1/2 rounded-full rtl:translate-x-1/2",
            inside ? "bg-hue-solid" : "bg-destructive"
          )}
          style={{ insetInlineStart: `${at(value)}%` }}
        />
      </div>
      <div
        className="absolute top-0 translate-x-(--lean) whitespace-nowrap rtl:-translate-x-(--lean)"
        style={lean(at(value))}
      >
        <Badge variant={inside ? "default" : "destructive"}>{valueLabel}</Badge>
      </div>
      <span
        className="absolute top-20 translate-x-(--lean) small-print whitespace-nowrap rtl:-translate-x-(--lean)"
        style={lean(at((low + high) / 2))}
      >
        {bandLabel}
      </span>
      <div className="absolute inset-x-0 bottom-0 ends text-3xs font-medium text-muted-foreground">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </figure>
  )
}

export { RangeScale }
