import * as React from "react"

import { cn } from "@/lib/utils"

/** Work that is made of many small checks, grouped. Shows at a glance how far it is and what is missing. */
function Checklist({
  className,
  label,
  value,
  total,
  note = `${value} of ${total}`,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  label: React.ReactNode
  value: number
  /** How many things there are to do. */
  total: number
  /** The text on the right. "3 of 6" unless it is set. */
  note?: React.ReactNode
}) {
  const share = total > 0 ? (100 * value) / total : 0
  return (
    <div data-slot="checklist" className={cn("vstack min-w-0 gap-3", className)} {...props}>
      <div>
        <div className="mb-2 ends items-baseline gap-2 text-xs">
          <span className="min-w-0 truncate font-medium">{label}</span>
          <span className="shrink-0 text-muted-foreground tabular-nums">{note}</span>
        </div>
        <div
          role="progressbar"
          aria-label={typeof label === "string" ? label : undefined}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={value}
          className="track h-2 rounded-full"
        >
          <div
            className="h-full rounded-full bg-interactive transition-[width] duration-medium ease-smooth-out"
            style={{ width: `${share}%` }}
          />
        </div>
      </div>
      {children}
    </div>
  )
}

function ChecklistSection({
  className,
  title,
  count,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  /** How far this part is: "2/2". */
  count?: React.ReactNode
}) {
  return (
    <section data-slot="checklist-section" className={cn("vstack min-w-0 gap-1.5", className)} {...props}>
      <div className="ends items-baseline gap-2">
        <h3 className="min-w-0 truncate text-sm font-medium">{title}</h3>
        {count && <span className="shrink-0 text-2xs text-muted-foreground tabular-nums">{count}</span>}
      </div>
      <ul className="grid grid-cols-3 gap-1.5">{children}</ul>
    </section>
  )
}

/** Done tiles step back; open ones carry a border and a dot. With `onClick` a tile is a button. */
function ChecklistTile({
  className,
  title,
  note,
  state = "done",
  onClick,
}: {
  className?: string
  title: React.ReactNode
  /** A few words under the name. */
  note?: React.ReactNode
  /** `blocked` is waiting for something. Say what in `note`. */
  state?: "done" | "open" | "blocked"
  onClick?: () => void
}) {
  const classes = cn(
    "vstack take-rest rounded-lg border p-1.5 text-start",
    state === "done" ? "border-transparent bg-band text-muted-foreground" : "bg-card",
    onClick && "cursor-pointer focus-glow transition-colors hover:bg-muted",
    className
  )
  const content = (
    <>
      <span className="hstack min-w-0 gap-1 text-xs font-medium">
        <span className="take-rest truncate">{title}</span>
        {state !== "done" && (
          <span
            aria-hidden
            className={cn("size-1.5 shrink-0 rounded-full", state === "blocked" ? "bg-destructive" : "bg-warning-icon")}
          />
        )}
      </span>
      {note && (
        <span className={cn("mt-1 truncate text-2xs", state !== "done" && "text-muted-foreground")}>{note}</span>
      )}
      <span className="sr-only">, {state}</span>
    </>
  )
  return (
    <li data-slot="checklist-tile" data-state={state} className="flex min-w-0">
      {onClick ? (
        <button type="button" className={classes} onClick={onClick}>
          {content}
        </button>
      ) : (
        <div className={classes}>{content}</div>
      )}
    </li>
  )
}

export { Checklist, ChecklistSection, ChecklistTile }
