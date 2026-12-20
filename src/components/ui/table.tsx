"use client"

import * as React from "react"
import { PlusSignIcon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { useKeyboardScroll } from "@/hooks/use-keyboard-scroll"
import { cn } from "@/lib/utils"

/** The height of a row, and the room above and below what is in it. A pill is 24px high. */
const densities = {
  /** 32px, to get as many rows as possible on the page. */
  compact: "[--row-height:--spacing(8)] [--row-padding:--spacing(1)]",
  /** 38px. */
  default: "[--row-height:--spacing(9.5)] [--row-padding:--spacing(1.5)]",
  /** 48px, for settings and for rows with a control. */
  roomy: "[--row-height:--spacing(12)] [--row-padding:--spacing(2)]",
} as const

/**
 * A plain table for settings pages, documents and short lists. For records with selection and editing, use DataTable.
 * There are no lines in it: every row has a soft ground with round corners and stands 1px from the next one.
 */
function Table({
  variant = "default",
  density = "default",
  className,
  ...props
}: React.ComponentProps<"table"> & {
  /** `outline` puts a frame around it, 4px from the rows. */
  variant?: "default" | "outline"
  /** Rows of 32, 38 or 48px. They grow with what is in them. */
  density?: keyof typeof densities
}) {
  const scroll = useKeyboardScroll<HTMLDivElement>()
  return (
    <div
      {...scroll}
      data-slot="table-container"
      data-variant={variant}
      className={cn(
        "relative w-full overflow-x-auto has-[>table>*>tr>[data-fold]]:@container/table",
        // A table that goes on to the side fades there. Where the browser cannot follow the scroll, it would always fade.
        "supports-[animation-timeline:scroll()]:edge-fade-x print:mask-none",
        variant === "outline" && "rounded-[calc(var(--radius-lg)+(--spacing(1)))] border p-0.75 pb-0.5"
      )}
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom border-separate border-spacing-x-0 border-spacing-y-px text-sm",
          densities[density],
          className
        )}
        {...props}
      />
    </div>
  )
}

/** The names of the columns, small and grey. They have no ground. */
function TableHeader(props: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" {...props} />
}

function TableBody(props: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" {...props} />
}

/** Counts and totals. They have no ground either, so nobody takes them for one more record. */
function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "[&>tr>td]:text-muted-foreground [&>tr>td[data-numeric]]:font-medium [&>tr>td[data-numeric]]:text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Only records have a ground. The names above them and the totals under them are rows of a table, too. */
const rowStyles = {
  default: "[tbody>&]:row-cells",
  ghost: "[tbody>&]:row-cells [tbody>&]:[--row:transparent]",
} as const

function TableRow({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"tr"> & {
  /** `ghost` has no ground until the pointer is on it, for the row that adds a record. */
  variant?: keyof typeof rowStyles
}) {
  return (
    <tr
      data-slot="table-row"
      data-variant={variant}
      className={cn("group/row", rowStyles[variant], className)}
      {...props}
    />
  )
}

const widths = {
  /** As narrow as its content. For checkboxes, icons and menus. */
  fit: "w-px",
  /** Takes what is left, and long text breaks into lines. For the name, which is also a little stronger. */
  fill: "w-full max-w-0 min-w-32",
  date: "min-w-28",
  status: "min-w-32",
  amount: "min-w-32",
} as const

const folds = {
  sm: "hidden @sm/table:table-cell",
  md: "hidden @md/table:table-cell",
  lg: "hidden @lg/table:table-cell",
  xl: "hidden @xl/table:table-cell",
  "2xl": "hidden @2xl/table:table-cell",
  "3xl": "hidden @3xl/table:table-cell",
} as const

interface ColumnProps {
  /** `fit` is as narrow as its content, `fill` takes the rest. A `date` is at least 112px wide, `status` and `amount` 128px. */
  width?: keyof typeof widths
  /** Leaves the column out while the table is narrower than this. Set it on the head and on every cell. */
  fold?: keyof typeof folds
  /** Right-aligned, with digits of equal width. */
  numeric?: boolean
}

/** The first and the last cell keep 12px to the round end of the row. A checkbox stands close to what it selects. */
const cellInset = "px-2.5 first:ps-3 last:pe-3 has-[[role=checkbox]]:pe-0.5"

function TableHead({
  className,
  width,
  fold,
  numeric,
  ...props
}: Omit<React.ComponentProps<"th">, "width"> & ColumnProps) {
  return (
    <th
      data-slot="table-head"
      data-fold={fold}
      data-numeric={numeric || undefined}
      scope="col"
      className={cn(
        cellInset,
        "h-8 text-start small-print font-normal whitespace-nowrap",
        width && widths[width],
        width === "fill" && "truncate",
        fold && folds[fold],
        numeric && "text-end",
        className
      )}
      {...props}
    />
  )
}

function TableCell({
  className,
  width,
  fold,
  numeric,
  muted,
  ...props
}: Omit<React.ComponentProps<"td">, "width"> &
  ColumnProps & {
    /** Grey, for what is read second. */
    muted?: boolean
  }) {
  return (
    <td
      data-slot="table-cell"
      data-fold={fold}
      data-numeric={numeric || undefined}
      className={cn(
        cellInset,
        "h-(--row-height) py-(--row-padding) whitespace-nowrap text-strong-foreground",
        width && widths[width],
        width === "fill" && "font-medium wrap-anywhere whitespace-normal text-foreground",
        fold && folds[fold],
        numeric && "text-end tabular-nums",
        muted && "text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** What the table shows, in a grey line under it. Screen readers read it first. */
function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("px-3 pt-2 text-start small-print", className)} {...props} />
}

/** The plus at the start of the row that adds a record. */
function TableNewEntryBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="table-new-entry-badge"
      className={cn(
        "centered icons-14 size-4 shrink-0 text-muted-foreground transition-colors group-hover/row:text-foreground",
        className
      )}
      {...props}
    >
      <Icon icon={PlusSignIcon} />
    </span>
  )
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableNewEntryBadge, TableRow }
