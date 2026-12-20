import * as React from "react"

import { usePart, type PartProps } from "@/hooks/use-part"
import { linksBelow } from "@/lib/styles"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

const middle = "flex-col items-center justify-center gap-4 rounded-2xl p-6 text-center text-balance"
const frames = {
  plain: middle,
  dashed: [middle, "border border-dashed border-strong-border"],
  subtle: [middle, "bg-subtle"],
  inline:
    "gap-2 py-1.5 text-start leading-6 text-muted-foreground [&_[data-slot=empty-title]]:font-normal [&_[data-slot=empty-title]]:text-muted-foreground",
} as const

/**
 * Says what would be here and offers the first step.
 * `plain` is quiet, `dashed` marks an area that can be filled, `subtle` has a fill, `inline` is one line in a list.
 */
function Empty({
  variant = "plain",
  ...props
}: PartProps<"div"> & {
  /** `plain` in the middle of a page or a table, `dashed` where something can be dropped or added, `subtle` on a grey field, `inline` as one line in a record. */
  variant?: keyof typeof frames
}) {
  return usePart(
    "div",
    {
      slot: "empty",
      "data-variant": variant,
      className: cn("group/empty flex w-full take-rest text-sm", frames[variant]),
    },
    props
  )
}

/** Picture, title and text, one under the other. */
function EmptyHeader({ className, ...props }: Div) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        "grid max-w-sm content-start justify-items-center gap-1.5 in-data-[variant=inline]:justify-items-start",
        className
      )}
      {...props}
    />
  )
}

const media = {
  icon: "mb-2 icons-16 size-8 rounded-lg bg-muted text-foreground",
  plain: "mb-2 icons-24 [--icon-stroke:1.875px]",
  dot: "m-0.75 size-3.5 rounded-full border-[1.5px] border-dashed border-subtle-foreground in-data-[variant=inline]:my-1.25",
} as const

/** `icon` is a 32px tile, `plain` a bare 24px icon, `dot` a dashed circle for a one-line hint. */
function EmptyMedia({ variant = "icon", className, ...props }: Div & { variant?: keyof typeof media }) {
  return (
    <div
      data-slot="empty-media"
      data-variant={variant}
      className={cn("grid shrink-0 place-items-center", media[variant], className)}
      {...props}
    />
  )
}

const tile = "rounded-lg border bg-card text-muted-foreground [&_svg]:size-[round(calc(var(--tile-size)/2),1px)]"

const tileTone = {
  default: "[--tile-left:var(--interactive-foreground)] [--tile-right:var(--warning-icon)]",
  success: "[--tile-left:var(--success-foreground)] [--tile-right:var(--interactive-foreground)]",
  destructive:
    "[--tile-center:var(--destructive)] [--tile-left:var(--interactive-foreground)] [--tile-right:var(--warning-icon)]",
} as const

/** Three overlapping tiles that spread out and take on colour while the pointer is over the empty state. */
function EmptyTiles({
  className,
  left,
  center,
  right,
  size = "default",
  tone = "default",
  ...props
}: Omit<Div, "children"> & {
  left: React.ReactNode
  /** The large tile in front. `left` and `right` peek out behind it. */
  center: React.ReactNode
  right: React.ReactNode
  size?: "sm" | "default"
  tone?: keyof typeof tileTone
}) {
  return (
    <div
      aria-hidden
      data-slot="empty-tiles"
      className={cn(
        "tile-fan mb-2 shrink-0",
        size === "sm" ? "[--tile-size:2rem]" : "[--tile-size:2.5rem]",
        tileTone[tone],
        className
      )}
      {...props}
    >
      <div className={tile}>{left}</div>
      <div className={tile}>{center}</div>
      <div className={tile}>{right}</div>
    </div>
  )
}

/** What is missing, in a few words: "No orders yet". */
function EmptyTitle({ className, ...props }: Div) {
  return (
    <div data-slot="empty-title" className={cn("font-medium tracking-tight text-foreground", className)} {...props} />
  )
}

/** Why it is empty, or what will show up here. */
function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn("max-w-xs text-muted-foreground", linksBelow, className)}
      {...props}
    />
  )
}

/** The first step, or two next to each other. `vertical` stacks them, for a button with a link under it. */
function EmptyContent({
  orientation = "horizontal",
  className,
  ...props
}: Div & { orientation?: "horizontal" | "vertical" }) {
  return (
    <div
      data-slot="empty-content"
      data-orientation={orientation}
      className={cn(
        "centered w-full max-w-sm min-w-0 flex-wrap in-data-[variant=inline]:w-auto in-data-[variant=inline]:shrink-0",
        orientation === "vertical" ? "flex-col gap-2.5" : "gap-2",
        className
      )}
      {...props}
    />
  )
}

export { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTiles, EmptyTitle }
