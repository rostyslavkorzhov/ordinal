"use client"

import * as React from "react"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { Hue } from "@/lib/tokens"
import { useKeyboardScroll } from "@/hooks/use-keyboard-scroll"
import { cn } from "@/lib/utils"

const stops = [0, 25, 50, 75, 100]
const fill = (stop: number) =>
  stop === 0 ? "var(--muted)" : `color-mix(in srgb, var(--hue-solid) ${stop}%, var(--muted))`

export interface HeatmapCell {
  /** 0 to 4. 0 means nothing happened. */
  level: 0 | 1 | 2 | 3 | 4
  /** Read out and shown on hover, for example "12 March: 4 visits". */
  label: string
}

/** Squares that fill a grid column by column. `rows` is 7 for days of the week. */
function Heatmap({
  className,
  cells,
  rows = 7,
  color = "blue",
  label,
  style,
  ref,
  ...props
}: Omit<React.ComponentProps<"div">, "color" | "children"> & {
  cells: HeatmapCell[]
  rows?: number
  color?: Hue
  /** What the map shows, for screen readers. */
  label: string
}) {
  const scroll = useKeyboardScroll(ref)
  return (
    <div
      {...scroll}
      data-slot="heatmap"
      className={cn(`hue-${color}`, "min-w-0 overflow-x-auto", className)}
      {...props}
    >
      <div
        role="img"
        aria-label={label}
        data-slot="heatmap-grid"
        className="grid grid-flow-col gap-1"
        style={{
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          gridTemplateColumns: `repeat(${Math.ceil(cells.length / rows)}, minmax(0, 1fr))`,
          ...style,
        }}
      >
        {cells.map((cell, index) => (
          <Tooltip key={index}>
            <TooltipTrigger
              render={
                <span
                  data-slot="heatmap-cell"
                  className="block aspect-square min-w-0 rounded-[min(var(--radius-xs),20%)]"
                  style={{ backgroundColor: fill(stops[cell.level]) }}
                />
              }
            />
            <TooltipContent>{cell.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  )
}

function HeatmapLegend({
  className,
  color = "blue",
  less = "Less",
  more = "More",
}: {
  className?: string
  color?: Hue
  less?: string
  more?: string
}) {
  return (
    <div
      aria-hidden
      data-slot="heatmap-legend"
      className={cn(`hue-${color}`, "hstack shrink-0 gap-1 small-print", className)}
    >
      <span>{less}</span>
      <span className="flex gap-1">
        {stops.map((stop) => (
          <span
            key={stop}
            className="size-2 rounded-[min(var(--radius-xs),20%)]"
            style={{ backgroundColor: fill(stop) }}
          />
        ))}
      </span>
      <span>{more}</span>
    </div>
  )
}

export { Heatmap, HeatmapLegend }
