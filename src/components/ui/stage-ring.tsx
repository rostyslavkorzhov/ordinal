import * as React from "react"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

/**
 * How far a piece of work has come: dotted before it starts, then a ring that closes, then a disc with a tick. So a stage
 * can be told from the next one without its colour. The word belongs next to it.
 */
function StageRing({
  className,
  value,
  max = 3,
  color = "gray",
  label,
  ...props
}: Omit<React.ComponentProps<"svg">, "color" | "children" | "max"> & {
  /** How many steps are behind it. At 0 it waits, at `max` it is done. */
  value: number
  /** How many steps there are. */
  max?: number
  /** The colour of the stage. The same one that its pill, its column and its bar in a chart have. */
  color?: Hue
  /** For screen readers. Leave it out when the word stands next to the ring. */
  label?: string
}) {
  const state = value <= 0 ? "waiting" : value < max ? "running" : "done"
  return (
    <svg
      data-slot="stage-ring"
      data-state={state}
      data-icon="inline-start"
      viewBox="0 0 14 14"
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("pointer-events-none size-3.5 shrink-0 text-hue-solid", `hue-${color}`, className)}
      {...props}
    >
      {state === "done" ? (
        <>
          <circle cx="7" cy="7" r="6.25" fill="currentColor" />
          <path
            d="m4.4 7.2 1.8 1.8 3.5-3.8"
            stroke="var(--background)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <circle
            cx="7"
            cy="7"
            r="5.5"
            strokeWidth="1.75"
            strokeDasharray={state === "waiting" ? "1.9 1.555" : undefined}
            className={state === "waiting" ? "stroke-current" : "stroke-foreground/16"}
          />
          {state === "running" && (
            <circle
              cx="7"
              cy="7"
              r="5.5"
              pathLength={max}
              strokeDasharray={`${value} ${max}`}
              strokeWidth="1.75"
              transform="rotate(-90 7 7)"
              className="stroke-current transition-[stroke-dasharray] duration-fast ease-smooth-out motion-reduce:transition-none"
            />
          )}
        </>
      )}
    </svg>
  )
}

export { StageRing }
