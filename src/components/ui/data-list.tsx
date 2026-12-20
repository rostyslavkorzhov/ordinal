"use client"

import * as React from "react"

import { Dot } from "@/components/ui/dot"
import { GroupBand } from "@/components/ui/group-band"
import { cn } from "@/lib/utils"

export interface DataListGroup<Row> {
  id: string
  label: React.ReactNode
  icon?: React.ReactNode
  /** Small words at the end of the band: a sum, a date. */
  aside?: React.ReactNode
  /** Small buttons at the end of the band. */
  actions?: React.ReactNode
  rows: Row[]
}

/** With more rows than this, the browser skips the ones that are out of view. Fewer are drawn at once. */
const MANY = 60

/**
 * The same records as a DataTable, one under the other: for phones, narrow panels and lists that read like an inbox.
 * In a long list the browser skips the rows that are out of view, so a few thousand of them are fine.
 */
function DataList<Row>({
  className,
  label,
  rows,
  groups,
  rowId,
  renderRow,
  rowHeight = 44,
  collapsed,
  onCollapsedChange,
  level,
  empty = "Nothing here yet",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** What the list shows, for screen readers. */
  label: string
  rows?: Row[]
  groups?: DataListGroup<Row>[]
  /** What tells the rows apart. Keep it stable, or rows lose their state. */
  rowId: (row: Row) => string
  /** Return a DataListRow. */
  renderRow: (row: Row) => React.ReactNode
  /** The height of a row in pixels. All rows are the same, so long lists only draw what is visible. */
  rowHeight?: number
  /** The groups that are folded, by `id`. */
  collapsed?: ReadonlySet<string>
  onCollapsedChange?: (collapsed: Set<string>) => void
  /** The level of the headings of the groups, for the outline of the page. Right under the title of a page it is 2. */
  level?: React.ComponentProps<typeof GroupBand>["level"]
  /** What stands there when no row is left. */
  empty?: React.ReactNode
}) {
  const count = (groups ?? [{ rows: rows ?? [] }]).reduce((sum, group) => sum + group.rows.length, 0)
  const skipping = { contentVisibility: "auto", containIntrinsicBlockSize: `auto ${rowHeight}px` } as const
  const list = (items: Row[], name: string) => (
    <ul aria-label={name} className="rows">
      {items.map((row) => (
        <li key={rowId(row)} style={count > MANY ? skipping : undefined} className="min-w-0">
          {renderRow(row)}
        </li>
      ))}
    </ul>
  )
  const none = count === 0
  return (
    <div data-slot="data-list" className={cn("vstack min-w-0 gap-2 text-sm", className)} {...props}>
      {none && <div className="flex justify-center px-4 py-8 text-muted-foreground">{empty}</div>}
      {!none && rows && list(rows, label)}
      {!none &&
        groups?.map((group) => {
          const open = !collapsed?.has(group.id)
          return (
            <section key={group.id} aria-label={typeof group.label === "string" ? group.label : label}>
              {/* While the list scrolls, the rows pass under the band. So it lies on the ground of the page. */}
              <div className="sticky top-0 z-10 bg-ground pb-0.5">
                <GroupBand
                  level={level}
                  icon={group.icon}
                  title={group.label}
                  meta={group.rows.length}
                  actions={group.actions}
                  open={open}
                  onOpenChange={
                    onCollapsedChange &&
                    ((next) => {
                      const ids = new Set(collapsed)
                      if (next) ids.delete(group.id)
                      else ids.add(group.id)
                      onCollapsedChange(ids)
                    })
                  }
                >
                  {group.aside && <span className="small-print">{group.aside}</span>}
                </GroupBand>
              </div>
              {open && list(group.rows, label)}
            </section>
          )
        })}
    </div>
  )
}

/** The whole row is one button. What can be used by itself lies above that button, and everything else lets a click pass. */
const onTop =
  "pointer-events-none relative z-10 [&_:is(a,button,input,label,[role=checkbox],[tabindex])]:pointer-events-auto"

/**
 * One record: a mark, the title with a quiet line below it, and up to two values at the end. With
 * `density="compact"` everything stands in one line of 36px, and the pills at the end go in as children.
 */
function DataListRow({
  className,
  density = "default",
  media,
  title,
  description,
  value,
  note,
  unread = false,
  current = false,
  selected = false,
  onOpen,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** `compact` is one line of 36px. The title is the strongest thing in it. Pass `rowHeight={36}` to the list, too. */
  density?: "default" | "compact"
  /** What stands before the title: a face, a checkbox, a number. */
  media?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  value?: React.ReactNode
  note?: React.ReactNode
  /** A dot and a stronger title. */
  unread?: boolean
  /** The row whose record is open. It has a grey ground. */
  current?: boolean
  /** A row that is ticked. It is blue. */
  selected?: boolean
  /** Runs on a click and on Enter. */
  onOpen?: () => void
}) {
  const line = density === "compact"
  return (
    <div
      data-slot="data-list-row"
      data-density={density}
      data-current={current || undefined}
      data-selected={selected || undefined}
      className={cn(
        // What lies above the button stays inside the row, and below the heading that stays in view.
        "group/list-row relative isolate hstack min-w-0 gap-2.5 row-ground",
        line ? "h-9 ps-2.5 pe-3" : "min-h-11 px-3 py-2",
        // Only a row that opens something answers to the pointer.
        !onOpen && "[--row-hover:var(--row,transparent)]",
        className
      )}
      {...props}
    >
      {media && <span className={cn("hstack icons-16 shrink-0 gap-2.5", onTop)}>{media}</span>}
      <span className={cn("take-rest", line && "hstack gap-2.5")}>
        <span className={cn("flex min-w-0 items-center gap-1.5", (line || unread) && "font-medium")}>
          {unread && <Dot data-slot="data-list-unread" color="blue" />}
          <span className="truncate">{title}</span>
        </span>
        {description && <span className={cn("truncate small-print", !line && "block")}>{description}</span>}
      </span>
      {(value || note) && (
        <span className={cn("shrink-0", line ? "hstack gap-2.5" : "vstack items-end")}>
          {value && <span className="tabular-nums">{value}</span>}
          {note && <span className="small-print">{note}</span>}
        </span>
      )}
      {children && <span className={cn("hstack shrink-0", line ? "gap-2.5" : "gap-1", onTop)}>{children}</span>}
      {onOpen && (
        // Covers the whole row, so the row is one big target but its checkbox and buttons still work.
        <button
          type="button"
          onClick={onOpen}
          aria-current={current || undefined}
          className="absolute inset-0 cursor-pointer rounded-inherit focus-line"
        >
          <span className="sr-only">{title}</span>
        </button>
      )}
    </div>
  )
}

export { DataList, DataListRow }
