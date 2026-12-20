"use client"

import * as React from "react"
import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup as Base } from "@base-ui/react/toggle-group"

import { toggleVariants, type ToggleProps } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

type Look = Pick<ToggleProps, "variant" | "size">

/** What every item needs to know: how it looks, and the classes that round the ends of the row. */
const RowContext = React.createContext<Look & { ends?: string }>({})

/** The corners of the first and the last item, where the items touch. */
const ends = {
  horizontal: {
    xs: "first:rounded-s-sm last:rounded-e-sm",
    sm: "first:rounded-s-md last:rounded-e-md",
    default: "first:rounded-s-lg last:rounded-e-lg",
    lg: "first:rounded-s-lg last:rounded-e-lg",
    border: "not-first:border-s-0",
  },
  vertical: {
    xs: "first:rounded-t-sm last:rounded-b-sm",
    sm: "first:rounded-t-md last:rounded-b-md",
    default: "first:rounded-t-lg last:rounded-b-lg",
    lg: "first:rounded-t-lg last:rounded-b-lg",
    border: "not-first:border-t-0",
  },
} as const

/**
 * One choice, or several, from a short visible list. The items touch and share their borders;
 * `spacing` sets them apart, in steps of 4px.
 */
function ToggleGroup({
  variant = "default",
  size = "default",
  spacing = 0,
  fullWidth = false,
  orientation = "horizontal",
  className,
  style,
  children,
  ...props
}: Base.Props &
  Look & {
    spacing?: number
    /** Fills the row and shares it evenly. */
    fullWidth?: boolean
    orientation?: "horizontal" | "vertical"
  }) {
  const gap = { gap: `${spacing * 0.25}rem` }
  const around = ends[orientation]
  const look = {
    variant,
    size,
    ends: cn(
      fullWidth && "flex-1",
      spacing === 0 && [
        "rounded-none px-2 has-[>[data-icon=inline-end]]:pe-1.5 has-[>[data-icon=inline-start]]:ps-1.5",
        around[size ?? "default"],
        variant === "outline" && around.border,
      ]
    ),
  }
  return (
    <Base
      data-slot="toggle-group"
      orientation={orientation}
      className={cn(
        "flex",
        fullWidth ? "w-full" : "w-fit",
        orientation === "vertical" ? "flex-col" : "items-center",
        className
      )}
      style={typeof style === "function" ? (state) => ({ ...gap, ...style(state) }) : { ...gap, ...style }}
      {...props}
    >
      <RowContext value={look}>{children}</RowContext>
    </Base>
  )
}

/** One of them. It looks as the group says; set `variant` and `size` there. */
function ToggleGroupItem({ variant = "default", size = "default", className, ...props }: ToggleProps) {
  const row = React.use(RowContext)
  const look = { variant: row.variant ?? variant, size: row.size ?? size }
  return (
    <Toggle
      data-slot="toggle-group-item"
      data-variant={look.variant}
      data-size={look.size}
      className={cn(toggleVariants(look), "shrink-0 focus:z-10", row.ends, className)}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
