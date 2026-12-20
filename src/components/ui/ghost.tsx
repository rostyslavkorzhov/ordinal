import * as React from "react"

import { cn } from "@/lib/utils"

const widths = [72, 48, 86, 58, 40, 66, 78]
const delay = (row: number, column: number) => `${90 * column + 70 * row}ms`
const settle =
  "motion-safe:group-hover/ghost:animate-ghost-settle motion-safe:group-hover/ghost:[animation-delay:var(--ghost-delay)]"

/**
 * An empty table, board or chart: its outline fades out downwards and the message sits below.
 * The outline comes alive a little while the pointer is over it.
 */
function GhostFade({
  className,
  ghost,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** A `GhostRows`, `GhostChart` or anything of your own. */
  ghost: React.ReactNode
}) {
  return (
    <div
      data-slot="ghost-fade"
      className={cn("group/ghost relative min-h-80 w-full min-w-0 overflow-hidden", className)}
      {...props}
    >
      <div
        aria-hidden
        inert
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_2.5rem,transparent_11rem)] select-none"
      >
        {ghost}
      </div>
      <div
        data-slot="ghost-fade-message"
        className="relative vstack items-center gap-1 px-4 pt-50 pb-6 text-center text-sm text-balance text-muted-foreground"
      >
        {children}
      </div>
    </div>
  )
}

/** Rows of a table without any words in them. */
function GhostRows({
  className,
  columns = 4,
  rows = 5,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { columns?: number; rows?: number }) {
  return (
    <div data-slot="ghost-rows" className={cn("rows", className)} {...props}>
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="hstack h-9.5 rounded-lg bg-row">
          {Array.from({ length: columns }, (_, column) => (
            <span key={column} className="flex flex-1 px-3">
              <span
                className={cn("h-2 rounded-full bg-muted", settle)}
                style={
                  {
                    width: `${widths[(row * 2 + column * 3) % widths.length]}%`,
                    "--ghost-delay": delay(row, column),
                  } as React.CSSProperties
                }
              />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

/** Bars of a chart that has no numbers yet. */
function GhostChart({
  className,
  bars = 14,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** How many bars. */
  bars?: number
}) {
  return (
    <div
      data-slot="ghost-chart"
      className={cn("flex h-44 items-end gap-2 border-b border-border/60 px-3", className)}
      {...props}
    >
      {Array.from({ length: bars }, (_, bar) => (
        <span
          key={bar}
          className={cn(
            "flex-1 origin-bottom rounded-t-sm bg-muted",
            "motion-safe:group-hover/ghost:animate-ghost-stretch motion-safe:group-hover/ghost:[animation-delay:var(--ghost-delay)]"
          )}
          style={
            { height: `${widths[(bar * 3) % widths.length]}%`, "--ghost-delay": delay(0, bar) } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

export { GhostChart, GhostFade, GhostRows }
