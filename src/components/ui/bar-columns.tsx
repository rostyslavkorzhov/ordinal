import * as React from "react"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

export interface ColumnPart {
  label: string
  value: number
  color: Hue
}

/** Up to four tall tanks that fill from the bottom: shelves, vans, tables. */
function FillColumns({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="fill-columns" className={cn("grid auto-cols-fr grid-flow-col gap-4", className)} {...props} />
}

function FillColumn({
  className,
  name,
  note,
  parts,
  total,
  ...props
}: Omit<React.ComponentProps<"li">, "children"> & {
  name: React.ReactNode
  note?: React.ReactNode
  parts: ColumnPart[]
  /** The value of a full column. */
  total: number
}) {
  return (
    <li data-slot="fill-column" className={cn("vstack min-w-0 items-center", className)} {...props}>
      <div aria-hidden className="track h-30 w-14 flex-col-reverse rounded-lg">
        {parts.map((part) => (
          <span
            key={part.label}
            className={cn(
              `hue-${part.color}`,
              "w-full shrink-0 bg-hue-solid transition-[height] duration-medium ease-smooth-out"
            )}
            style={{ height: `${(100 * part.value) / (total || 1)}%` }}
          />
        ))}
      </div>
      <span className="mt-3 max-w-full truncate text-center text-sm font-medium">{name}</span>
      {note && <span className="mt-1 max-w-full truncate text-center small-print">{note}</span>}
    </li>
  )
}

/** Two to four amounts next to each other, drawn to the same scale: quoted, ordered, invoiced. */
function CompareColumns({
  className,
  parts,
  label,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  parts: ColumnPart[]
  /** What is compared, for screen readers. */
  label: string
}) {
  const highest = Math.max(...parts.map((part) => part.value), 0) || 1
  return (
    <div
      role="img"
      aria-label={label}
      data-slot="compare-columns"
      className={cn("grid h-28 auto-cols-fr grid-flow-col items-end gap-4", className)}
      {...props}
    >
      {parts.map((part) => (
        <span
          key={part.label}
          className={cn(
            `hue-${part.color}`,
            "min-h-1 rounded-lg bg-hue-solid transition-[height] duration-medium ease-smooth-out"
          )}
          style={{ height: `${(100 * part.value) / highest}%` }}
        />
      ))}
    </div>
  )
}

export { CompareColumns, FillColumn, FillColumns }
