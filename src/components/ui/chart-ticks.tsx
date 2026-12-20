import * as React from "react"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const heights = { sm: "h-6", md: "h-8", lg: "h-10", xl: "h-12" } as const

export interface ChartTicksProps extends Omit<React.ComponentProps<"div">, "color" | "children"> {
  /** How much of `max` is filled. With `data`, how many bars are: the rest is a forecast. */
  value: number
  max?: number
  /** How many bars. */
  ticks?: number
  /** A height per bar. Without it all bars are equally high. */
  data?: number[]
  /** Numbers above the bars. Pass an empty list to leave them out. */
  scale?: React.ReactNode[]
  /** Without a colour the bars are grey. */
  color?: Hue
  /** 24, 32, 40 and 48px high. */
  size?: keyof typeof heights
  /** Bars light up one after the other. `idle` lets a light pass over them from time to time. */
  animate?: boolean | "idle"
  /** What the bars show, for screen readers. */
  label: string
}

/** A share drawn as a row of bars: the first ones are filled, the rest stay grey. */
function ChartTicks({
  className,
  value,
  max = 100,
  ticks = 40,
  data,
  scale = data ? [] : [0, 50, 100],
  color,
  size = "lg",
  animate = false,
  label,
  ...props
}: ChartTicksProps) {
  const bars = data ?? Array.from({ length: ticks }, () => 1)
  const highest = Math.max(...bars, 0) || 1
  const filled = data ? Math.min(value, bars.length) : Math.round((Math.min(value, max) / max) * ticks)
  const meter = data
    ? ({ role: "img" } as const)
    : ({ role: "meter", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value } as const)
  return (
    <div
      {...meter}
      aria-label={label}
      data-slot="chart-ticks"
      className={cn(color && `hue-${color}`, "vstack w-full min-w-0 gap-1", className)}
      {...props}
    >
      {scale.length > 0 && (
        <div
          aria-hidden
          data-slot="chart-tick-scale"
          className="ends w-full text-3xs font-medium text-muted-foreground"
        >
          {scale.map((mark, index) => (
            <span key={index}>{mark}</span>
          ))}
        </div>
      )}
      <div aria-hidden data-slot="chart-tick-bars" className={cn("ends w-full items-end gap-1", heights[size])}>
        {bars.map((bar, index) => {
          const on = index < filled
          const delay = `calc(${index} / ${Math.max(filled - 1, 1)} * var(--duration-slow))`
          return (
            <div
              key={index}
              className={cn(
                "w-1.5 min-w-px shrink rounded-[2px]",
                on
                  ? color
                    ? "bg-hue-solid"
                    : "bg-chart-neutral"
                  : // A forecast keeps its colour, in pale. Room that is left is grey, as in every other track.
                    color && data
                    ? "bg-hue-solid/25"
                    : "bg-chart-neutral-soft",
                on && animate && (animate === "idle" ? "animate-mark-sweep-idle" : "animate-mark-sweep"),
                "motion-reduce:animate-none"
              )}
              style={{
                height: `${100 * Math.max(bar / highest, 0.06)}%`,
                animationDelay: on && animate ? `${delay}, calc(var(--duration-slow) + ${delay})` : undefined,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

export { ChartTicks }
