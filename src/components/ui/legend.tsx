import * as React from "react"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

/** What the colours of a chart mean. `row` wraps under a chart, `list` puts a value at the end of every line. */
function Legend({
  className,
  layout = "row",
  ...props
}: React.ComponentProps<"ul"> & {
  /** `list` puts every entry on its own line, with its value. */
  layout?: "row" | "list"
}) {
  return (
    <ul
      data-slot="legend"
      data-layout={layout}
      className={cn(
        "group/legend flex min-w-0",
        layout === "row" ? "flex-wrap gap-x-3 gap-y-1 small-print" : "flex-col gap-2 text-sm",
        className
      )}
      {...props}
    />
  )
}

const marks = {
  dot: "size-2 rounded-full",
  square: "size-3 rounded-2xs border border-white/20",
  line: "h-0.5 w-3 rounded-full",
  bar: "h-3 w-px",
} as const

/** One entry. Pass several colours for a mark that stands for a group. */
function LegendItem({
  className,
  color,
  mark = "dot",
  soft = false,
  value,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "color" | "value"> & {
  color?: Hue | Hue[]
  /** The shape the series has in the chart. */
  mark?: keyof typeof marks
  /** Pale, for what is only expected. Without a colour it is the grey of room that is left. */
  soft?: boolean
  value?: React.ReactNode
}) {
  const colors = color === undefined ? [undefined] : Array.isArray(color) ? color : [color]
  return (
    <li data-slot="legend-item" className={cn("hstack min-w-0 gap-1.5", className)} {...props}>
      <span aria-hidden className={cn("hstack shrink-0", colors.length > 1 && "-space-x-1 *:ring-2 *:ring-ground")}>
        {colors.map((hue, index) => (
          <span
            key={index}
            className={cn(
              marks[mark],
              hue
                ? [`hue-${hue}`, soft ? "bg-hue-solid/25" : "bg-hue-solid"]
                : soft
                  ? "bg-chart-neutral-soft"
                  : "bg-chart-neutral"
            )}
          />
        ))}
      </span>
      <span className="take-rest truncate text-muted-foreground">{children}</span>
      {value !== undefined && <span className="shrink-0 text-end text-foreground tabular-nums">{value}</span>}
    </li>
  )
}

export { Legend, LegendItem }
