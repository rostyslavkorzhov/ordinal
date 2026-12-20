import * as React from "react"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

/** Where we are between a start and an end: access that runs out, a warranty, a delivery window. */
function TimeTrack({
  className,
  value,
  label,
  start,
  end,
  note,
  color = "blue",
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "color"> & {
  /** 0 to 100. */
  value: number
  /** Above the mark, such as "Today" or "14 days left". */
  label: string
  /** The words under the beginning. */
  start: React.ReactNode
  /** The words under the end. */
  end: React.ReactNode
  /** Between the two ends. */
  note?: React.ReactNode
  color?: Hue
}) {
  const at = Math.min(100, Math.max(0, value))
  return (
    <div data-slot="time-track" className={cn(`hue-${color}`, "vstack min-w-0 gap-2 text-xs", className)} {...props}>
      <div className="relative mx-1 pt-9 pb-1">
        {/* The label shifts by its own share, so it never leaves the track on either side. */}
        <span
          className="absolute top-0 translate-x-(--lean) font-medium whitespace-nowrap rtl:-translate-x-(--lean)"
          style={{ insetInlineStart: `${at}%`, "--lean": `${-at}%` } as React.CSSProperties}
        >
          {label}
        </span>
        <span aria-hidden className="absolute top-5 h-4 w-px bg-hue-solid" style={{ insetInlineStart: `${at}%` }} />
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(at)}
          className="relative h-1 rounded-full bg-track"
        >
          <span className="absolute inset-y-0 start-0 rounded-full bg-hue-solid" style={{ width: `${at}%` }} />
          <span className="absolute -start-1 -top-0.5 size-2 rounded-full bg-hue-solid" />
          <span className="absolute -end-1 -top-0.5 size-2 rounded-full bg-ground ring-1 ring-strong-border" />
          <span
            className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-hue-solid ring-2 ring-ground rtl:translate-x-1/2"
            style={{ insetInlineStart: `${at}%` }}
          />
        </div>
      </div>
      <div className="ends items-baseline gap-2 text-muted-foreground">
        <span className="min-w-0 truncate">{start}</span>
        {note && <span className="min-w-0 truncate text-center">{note}</span>}
        <span className="min-w-0 truncate text-end">{end}</span>
      </div>
    </div>
  )
}

export { TimeTrack }
