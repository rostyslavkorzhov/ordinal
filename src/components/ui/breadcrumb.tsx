import * as React from "react"
import { ArrowRight01Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { usePart, type PartProps } from "@/hooks/use-part"
import { shorten } from "@/lib/shorten"
import { cn } from "@/lib/utils"

/** The way back up, from the outermost place to this page. */
function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="Breadcrumb" data-slot="breadcrumb" className={cn("min-w-0", className)} {...props} />
}

/**
 * One line of 13px text. Parents shrink first, down to 30px; the current page keeps its space. It starts 4px early, so
 * that the first word lines up with what is below it and the ground of a hovered link reaches past the line.
 */
function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "-ms-1 hstack min-w-0 gap-px text-xs text-muted-foreground",
        "[&>[data-slot=breadcrumb-item]:not(:last-child)]:shrink-[1000] [&>[data-slot=breadcrumb-item]:not(:last-child):has([data-slot=breadcrumb-link])]:min-w-7.5",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("hstack min-w-0 gap-1", className)} {...props} />
}

/** 28px high. An icon may stand in front of the words, and words in a `span` are cut off by themselves. */
const place = "inline-hstack icons-14 h-7 min-w-0 gap-1.5 px-1 [&>span]:truncate"

/** A place further up. */
function BreadcrumbLink({ children, ...props }: PartProps<"a">) {
  return usePart(
    "a",
    {
      slot: "breadcrumb-link",
      className: cn(place, "rounded-md focus-glow transition-colors hover:bg-muted hover:text-foreground"),
    },
    { ...props, children: shorten(children) }
  )
}

/** This page. */
function BreadcrumbPage({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-current="page"
      data-slot="breadcrumb-page"
      className={cn(place, "truncate font-medium text-foreground", className)}
      {...props}
    >
      {shorten(children)}
    </span>
  )
}

/** A small arrow. Pass another sign as children. */
function BreadcrumbSeparator({ className, children, ...props }: React.ComponentProps<"li">) {
  return (
    <li aria-hidden data-slot="breadcrumb-separator" className={cn("icons-12 shrink-0", className)} {...props}>
      {children ?? <Icon flip icon={ArrowRight01Icon} />}
    </li>
  )
}

/** Stands in for hidden parents. Where people should still reach them, use a menu with a button instead. */
function BreadcrumbEllipsis({
  label = "More",
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** What screen readers hear. */
  label?: string
}) {
  return (
    <span data-slot="breadcrumb-ellipsis" className={cn("grid size-5 place-items-center", className)} {...props}>
      <Icon icon={MoreHorizontalIcon} className="size-3.5" />
      <span className="sr-only">{label}</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
}
