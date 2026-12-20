import * as React from "react"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

/** One number that matters: a name above it, its change beside it, one line of explanation below. */
function Figure({
  className,
  label,
  value,
  delta,
  description,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label?: React.ReactNode
  value: React.ReactNode
  /** Text is grey. Pass a `CardKpiDelta` or a badge when the change is good or bad news. */
  delta?: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <div data-slot="figure" className={cn("vstack gap-0.5", className)} {...props}>
      {label && <span className="text-2xs leading-4 font-medium text-muted-foreground">{label}</span>}
      <div className="flex flex-wrap items-baseline gap-2">
        <bdi className="text-2xl font-medium text-foreground">{value}</bdi>
        {typeof delta === "string" ? <bdi className="text-sm font-medium text-muted-foreground">{delta}</bdi> : delta}
      </div>
      {description && <span className="text-sm leading-5 text-muted-foreground">{description}</span>}
    </div>
  )
}

export interface MeterPart {
  label: string
  value: number
  color: Hue
  /** What to print instead of the raw number. */
  display?: string
}

/** Parts of a whole on one 12px bar, with the numbers listed below. Pass `total` to leave the rest empty. */
function SegmentedMeter({
  className,
  parts,
  total,
  legend = true,
  label,
  ...props
}: Omit<React.ComponentProps<"figure">, "children"> & {
  /** The parts in order, each with a name, an amount and a colour. */
  parts: MeterPart[]
  total?: number
  /** The names and amounts under the bar. */
  legend?: boolean
  /** What the bar shows, for screen readers. */
  label?: string
}) {
  const sum = total ?? parts.reduce((all, part) => all + part.value, 0)
  const shown = parts.filter((part) => part.value > 0)
  return (
    <figure data-slot="meter" aria-label={label} className={cn("vstack w-full gap-3", className)} {...props}>
      <div data-slot="meter-track" aria-hidden className="track h-3 rounded-full">
        {shown.map((part) => (
          <span
            key={part.label}
            className={cn(
              `hue-${part.color}`,
              "h-full shrink-0 bg-hue-solid transition-[width] duration-medium ease-smooth-out last:rounded-e-full"
            )}
            style={{ width: `${(part.value / (sum || 1)) * 100}%` }}
          />
        ))}
      </div>
      <dl className={cn("vstack gap-2 text-sm", !legend && "sr-only")}>
        {parts.map((part) => (
          <div key={part.label} className="hstack gap-2">
            <dt className="hstack take-rest gap-2 text-muted-foreground">
              <span
                aria-hidden
                className={cn(`hue-${part.color}`, "size-3 shrink-0 rounded-sm border border-border bg-hue-solid")}
              />
              <span className="truncate">{part.label}</span>
            </dt>
            <dd className="shrink-0 text-end">{part.display ?? part.value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

export { Figure, SegmentedMeter }
