"use client"

import * as React from "react"

import { Slider } from "@/components/ui/slider"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const COLUMNS = 34
const ROWS = 7
const GAP = 8

/** The same cell always gets the same number between 0 and 1, so the picture never flickers. */
const noise = (column: number, row: number) => {
  const value = Math.sin(column * 127.1 + row * 311.7) * 43758.5453
  return value - Math.floor(value)
}

/** A field of dots that fills up with the level. It is a picture; the control next to it carries the meaning. */
function EffortMatrix({
  className,
  level,
  levels,
  color = "blue",
  ...props
}: Omit<React.ComponentProps<"div">, "color" | "children"> & {
  /** The level that is chosen, from 0. */
  level: number
  /** How many levels there are. */
  levels: number
  color?: Hue
}) {
  const share = levels > 1 ? level / (levels - 1) : 1
  const top = level === levels - 1
  const reach = 0.22 + share * 0.9
  return (
    <div
      aria-hidden
      data-slot="effort-matrix"
      data-active={level > 0 || undefined}
      data-top={top || undefined}
      className={cn(
        `hue-${color}`,
        "group/effort-matrix relative h-14 w-full overflow-hidden rounded-md",
        "[--effort-ink-alpha:.6] [--effort-ink:var(--hue-solid)] [--effort-spark-alpha:.85] [--effort-spark:var(--hue-soft-foreground)]",
        "dark:[--effort-ink-alpha:.55] dark:[--effort-ink:var(--hue-soft-foreground)] dark:[--effort-spark-alpha:.8] dark:[--effort-spark:color-mix(in_oklab,var(--hue-soft-foreground)_75%,var(--foreground))]",
        className
      )}
      {...props}
    >
      <svg viewBox={`0 0 ${COLUMNS * GAP} ${ROWS * GAP}`} preserveAspectRatio="xMidYMid slice" className="size-full">
        {Array.from({ length: COLUMNS }, (_, column) =>
          Array.from({ length: ROWS }, (_, row) => {
            const chance = noise(column, row)
            const on = chance < reach - column / COLUMNS
            const spark = noise(column + 50, row) < 0.12 + (top ? 0.12 : 0)
            return (
              <circle
                key={row}
                cx={column * GAP + GAP / 2}
                cy={row * GAP + GAP / 2}
                r={1.4}
                className={cn(
                  "transition-opacity duration-300 ease-out motion-reduce:transition-none motion-reduce:delay-0",
                  on ? "opacity-100 delay-(--arrive)" : "opacity-0",
                  spark
                    ? "fill-(--effort-spark) [fill-opacity:var(--effort-spark-alpha)]"
                    : "fill-(--effort-ink) [fill-opacity:var(--effort-ink-alpha)]",
                  top && "duration-700"
                )}
                style={{ "--arrive": `${Math.round((column / COLUMNS) * 300)}ms` } as React.CSSProperties}
              />
            )
          })
        )}
      </svg>
    </div>
  )
}

export interface EffortLevel {
  value: string
  label: string
  /** What people get and what it costs them. */
  description?: string
}

/** How long an assistant may think before it answers. Put it in a popover next to the prompt. */
function EffortPicker({
  className,
  levels,
  value,
  onValueChange,
  label = "Effort",
  color,
  ...props
}: Omit<React.ComponentProps<"div">, "color" | "onChange" | "children"> & {
  levels: EffortLevel[]
  value: string
  onValueChange: (value: string) => void
  /** The name of the slider. */
  label?: string
  color?: Hue
}) {
  const at = Math.max(
    0,
    levels.findIndex((level) => level.value === value)
  )
  return (
    <div data-slot="effort-picker" className={cn("vstack w-full gap-3", className)} {...props}>
      <div className="ends items-baseline gap-2 text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">{levels[at].label}</span>
      </div>
      <EffortMatrix level={at} levels={levels.length} color={color} />
      <Slider
        aria-label={label}
        valueText={(index) => levels[index].label}
        min={0}
        max={levels.length - 1}
        step={1}
        steps
        value={at}
        onValueChange={(next) => onValueChange(levels[Array.isArray(next) ? next[0] : (next as number)].value)}
      />
      {levels[at].description && (
        <p aria-live="polite" className="small-print">
          {levels[at].description}
        </p>
      )}
    </div>
  )
}

export { EffortMatrix, EffortPicker }
