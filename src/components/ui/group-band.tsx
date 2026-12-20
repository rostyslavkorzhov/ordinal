"use client"

import * as React from "react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/**
 * The heading of a group of rows, cards or fields, 32px high. Above rows it has a pale ground, the only one in a list at
 * rest. With `onOpenChange` the title folds the group, and an `icon` gives its place to the arrow while the pointer is on it.
 */
function GroupBand({
  className,
  icon,
  title,
  meta,
  actions,
  variant = "default",
  level = 3,
  open = true,
  onOpenChange,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  /** The count or the sum of the group. */
  meta?: React.ReactNode
  actions?: React.ReactNode
  /** `default` stands above rows, has a pale ground and lines up with their words. `plain` is for cards and fields. */
  variant?: "default" | "plain"
  /** The level of the heading, for the outline of the page. */
  level?: 2 | 3 | 4 | 5 | 6
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const Heading = `h${level}` as const
  const text = (
    <>
      <span data-slot="group-band-title" className="truncate text-sm font-medium text-foreground">
        {title}
      </span>
      {meta !== undefined && (
        <span
          data-slot="group-band-meta"
          className="take-rest truncate text-sm font-normal text-muted-foreground tabular-nums"
        >
          {meta}
        </span>
      )}
    </>
  )
  return (
    <div
      data-slot="group-band"
      data-variant={variant}
      data-state={open ? "open" : "closed"}
      className={cn(
        "group/group-band hstack icons-16 h-8 min-w-0 gap-2 rounded-lg",
        variant === "default" &&
          "bg-band ps-2.5 pe-2 has-[[data-slot=group-band-trigger]]:hover:bg-(--surface-hover) has-[>[data-slot=group-band-actions]:last-child]:pe-1",
        className
      )}
      {...props}
    >
      <Heading data-slot="group-band-heading" className="hstack min-w-6 flex-1 gap-2 self-stretch">
        {onOpenChange ? (
          <button
            type="button"
            data-slot="group-band-trigger"
            aria-expanded={open}
            onClick={() => onOpenChange(!open)}
            className="group/trigger hstack take-rest cursor-pointer gap-2 self-stretch rounded-md pe-1 text-start focus-glow"
          >
            <span aria-hidden className="relative centered size-5 shrink-0">
              {icon && (
                <span className="flex transition-opacity duration-quick group-hover/group-band:opacity-0 group-focus-visible/trigger:opacity-0 [@media(hover:none)]:hidden">
                  {icon}
                </span>
              )}
              <Icon
                icon={ArrowRight01Icon}
                className={cn(
                  "size-3.5 text-muted-foreground transition-[opacity,rotate] duration-quick group-aria-expanded/trigger:rotate-90 motion-reduce:transition-none rtl:not-group-aria-expanded/trigger:rotate-180",
                  icon &&
                    "absolute opacity-0 group-hover/group-band:opacity-100 group-focus-visible/trigger:opacity-100 [@media(hover:none)]:opacity-100"
                )}
              />
            </span>
            {text}
          </button>
        ) : (
          <>
            {icon}
            {text}
          </>
        )}
      </Heading>
      {children}
      {actions && (
        <div data-slot="group-band-actions" className="hstack shrink-0 gap-0.5 text-muted-foreground">
          {actions}
        </div>
      )}
    </div>
  )
}

export { GroupBand }
