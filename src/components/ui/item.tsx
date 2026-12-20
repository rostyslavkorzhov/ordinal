"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Separator } from "@/components/ui/separator"
import { usePart, type PartProps } from "@/hooks/use-part"
import { shorten } from "@/lib/shorten"
import { focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** Whether the items stand in a list. Then each of them is one of its entries. */
const InList = React.createContext(false)

/** A list, and the items in it say so. With another `role` it is only a column with the right distances. */
function ItemGroup({ role = "list", className, ...props }: Div) {
  return (
    <InList value={role === "list"}>
      <div
        role={role}
        data-slot="item-group"
        className={cn(
          "grid w-full grid-cols-[minmax(0,1fr)] gap-2 has-data-[variant=muted]:gap-px has-data-[variant=outline]:gap-2",
          className
        )}
        {...props}
      />
    </InList>
  )
}

/** A line between two groups of items. Single items need none, they have their own ground or their own distance. */
function ItemSeparator({ className, ...props }: Omit<React.ComponentProps<typeof Separator>, "orientation">) {
  // Nothing but items may stand in a list, so there the line is only for the eye.
  return (
    <Separator
      data-slot="item-separator"
      aria-hidden={React.use(InList) || undefined}
      className={cn("my-2", className)}
      {...props}
    />
  )
}

/**
 * `--tile` and `--picture` are the sides of the two squares `ItemMedia` can draw. `--two-lines` is how high the title and
 * the first line under it are together.
 */
const row = cva(
  [
    "group/item hstack w-full flex-wrap rounded-lg border text-sm transition-colors duration-quick",
    "[button]:cursor-pointer [button]:text-start",
    focusRing,
  ],
  {
    variants: {
      /** `muted` is a row like in a table, `outline` a card of its own. */
      variant: {
        default: "border-transparent [a]:hover:bg-(--surface-hover) [button]:hover:bg-(--surface-hover)",
        outline: "border-border bg-card [a]:hover:bg-card-hover [button]:hover:bg-card-hover",
        muted: "row-ground border-transparent not-[a,button]:[--row-hover:var(--row)]",
      },
      /** `xs` is for popups. */
      size: {
        default:
          "gap-2.5 px-3 py-2.5 [--picture:--spacing(10)] [--tile:--spacing(8)] [--two-lines:calc(1.375*var(--text-sm)+--spacing(5))]",
        sm: "gap-2.5 px-3 py-2.5 [--picture:--spacing(8)] [--tile:--spacing(8)] [--two-lines:calc(1.375*var(--text-sm)+--spacing(5))]",
        xs: "gap-2 px-2.5 py-2 [--picture:--spacing(6)] [--tile:--spacing(6)] [--two-lines:calc(1.375*var(--text-sm)+--spacing(4))] in-data-[slot=dropdown-menu-content]:p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

/** One row: media, text, actions. Pass `render` to make all of it a link or a button. */
function Item({ variant = "default", size = "default", ...props }: PartProps<"div"> & VariantProps<typeof row>) {
  const inList = React.use(InList)
  // A link or a button has a role of its own, so the entry of the list goes around it.
  const wrapped = inList && props.render !== undefined
  const item = usePart(
    "div",
    {
      slot: "item",
      role: inList && !wrapped ? "listitem" : undefined,
      "data-variant": variant,
      "data-size": size,
      className: row({ variant, size }),
    },
    props
  )
  if (!wrapped) return item
  return (
    <div role="listitem" className="contents">
      {item}
    </div>
  )
}

const media = {
  /** An avatar, a checkbox or anything else with a size of its own. */
  default: "gap-2 group-has-data-[slot=item-description]/item:h-(--two-lines)",
  /** An icon on a grey tile. */
  icon: "icons-16 size-(--tile) rounded-lg bg-muted text-muted-foreground group-has-data-[slot=item-description]/item:my-[calc((var(--two-lines)-var(--tile))/2)] group-data-[size=xs]/item:rounded-md",
  /** A picture that fills its square. */
  image:
    "size-(--picture) overflow-hidden rounded-sm group-has-data-[slot=item-description]/item:my-[calc((var(--two-lines)-var(--picture))/2)] [&_img]:size-full [&_img]:object-cover",
}

/** What stands in front, in the middle of the height. If the description has two lines, it stays with the first. */
function ItemMedia({ variant = "default", className, ...props }: Div & { variant?: keyof typeof media }) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(
        "centered shrink-0 [&_svg]:pointer-events-none",
        "group-has-data-[slot=item-description]/item:self-start",
        media[variant],
        className
      )}
      {...props}
    />
  )
}

/** The text, one line below the other. It takes the room that is left, a second one only what it needs. */
function ItemContent({ className, ...props }: Div) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "vstack take-rest gap-1 group-data-[size=xs]/item:gap-0 [[data-slot=item-content]+&]:flex-none",
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({ className, children, ...props }: Div) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "hstack w-fit max-w-full gap-2 overflow-hidden leading-snug font-medium underline-offset-4",
        className
      )}
      {...props}
    >
      {shorten(children)}
    </div>
  )
}

/** Two lines at most. */
function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-start small-print font-normal",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: Div) {
  return <div data-slot="item-actions" className={cn("hstack gap-2", className)} {...props} />
}

/** A whole line of the row for itself, with room between its two ends. */
const line = "ends basis-full gap-2"

function ItemHeader({ className, ...props }: Div) {
  return <div data-slot="item-header" className={cn(line, className)} {...props} />
}

function ItemFooter({ className, ...props }: Div) {
  return <div data-slot="item-footer" className={cn(line, className)} {...props} />
}

export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
}
