"use client"

import * as React from "react"
import { Avatar as Base } from "@base-ui/react/avatar"
import { cva, type VariantProps } from "class-variance-authority"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const avatarVariants = cva(
  [
    "group/avatar relative isolate flex shrink-0 bg-background select-none",
    // A thin line over the edge keeps pale photos from dissolving into the page.
    "after:absolute after:size-full after:rounded-inherit after:inset-ring after:inset-ring-foreground/5",
  ],
  {
    variants: {
      /** 18, 24, 32, 40 and 48px. */
      size: { xs: "size-4.5", sm: "size-6", default: "size-8", lg: "size-10", xl: "size-12" },
      /** People are round, teams and workspaces square. */
      shape: { circle: "rounded-full", square: "" },
    },
    compoundVariants: [
      { shape: "square", size: "xs", class: "rounded-xs" },
      { shape: "square", size: "sm", class: "rounded-sm" },
      { shape: "square", size: "default", class: "rounded-md" },
      { shape: "square", size: "lg", class: "rounded-lg" },
      { shape: "square", size: "xl", class: "rounded-xl" },
    ],
    defaultVariants: { size: "default", shape: "circle" },
  }
)

/**
 * People are circles, companies and workspaces are squares. Screen readers skip the initials, because the name
 * stands next to them. Where it does not, put it in `aria-label`.
 */
function Avatar({
  className,
  size = "default",
  shape = "circle",
  color,
  ...props
}: Omit<Base.Root.Props, "color"> & VariantProps<typeof avatarVariants> & { color?: Hue }) {
  return (
    <Base.Root
      data-slot="avatar"
      data-size={size}
      data-shape={shape}
      data-color={color}
      role={props["aria-label"] ? "img" : undefined}
      className={cn(avatarVariants({ size, shape }), color && `hue-${color}`, className)}
      {...props}
    />
  )
}

/** The photo. Until it is there, and when there is none, the fallback stands in its place. */
function AvatarImage({ className, alt = "", ...props }: Base.Image.Props) {
  return (
    <Base.Image
      data-slot="avatar-image"
      alt={alt}
      className={cn("size-full rounded-inherit bg-muted object-cover", className)}
      {...props}
    />
  )
}

/** Initials or an icon, on a light tint of the colour. */
function AvatarFallback({
  className,
  variant = "default",
  ...props
}: Base.Fallback.Props & {
  /** `solid` is the full colour with white letters, for one face that stands alone. `inverse` is the dark tile of a workspace. */
  variant?: "default" | "solid" | "inverse"
}) {
  return (
    <Base.Fallback
      aria-hidden
      data-slot="avatar-fallback"
      data-variant={variant}
      className={cn(
        "grid icons-16 size-full place-items-center overflow-hidden rounded-inherit text-xs font-semibold select-none",
        "group-data-[size=lg]/avatar:text-base group-data-[size=sm]/avatar:icons-12 group-data-[size=sm]/avatar:text-3xs group-data-[size=xl]/avatar:icons-20 group-data-[size=xl]/avatar:text-base group-data-[size=xs]/avatar:icons-10 group-data-[size=xs]/avatar:text-4xs group-data-[size=xs]/avatar:leading-none",
        variant === "default" &&
          "bg-muted text-muted-foreground group-data-color/avatar:bg-hue-soft group-data-color/avatar:text-hue-soft-foreground",
        variant === "solid" &&
          "bg-muted text-muted-foreground group-data-color/avatar:bg-hue-fill group-data-color/avatar:text-white",
        variant === "inverse" && "bg-foreground text-background uppercase",
        className
      )}
      {...props}
    />
  )
}

/** A presence dot or a small mark in the corner, green unless it has another colour. The smallest sizes show the dot alone. */
function AvatarBadge({
  className,
  placement = "bottom-end",
  color = "emerald",
  ...props
}: Omit<React.ComponentProps<"span">, "color"> & {
  /** The corner it hangs on. */
  placement?: "top-end" | "bottom-end"
  color?: Hue
}) {
  return (
    <span
      data-slot="avatar-badge"
      data-placement={placement}
      className={cn(
        "absolute end-0 z-10 grid place-items-center rounded-full ring-2 ring-ground select-none",
        `hue-${color} bg-hue-fill text-white`,
        placement === "top-end" ? "top-0" : "bottom-0",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=lg]/avatar:size-3 group-data-[size=sm]/avatar:size-2 group-data-[size=xl]/avatar:size-3.5 group-data-[size=xs]/avatar:size-1.5",
        "[&>svg]:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden group-data-[size=xl]/avatar:[&>svg]:size-2.5 group-data-[size=xs]/avatar:[&>svg]:hidden",
        className
      )}
      {...props}
    />
  )
}

/**
 * Overlapping people. Each size overlaps by as much as leaves the initials whole: 2, 3, 4, 6 and 8px. With `max`, the rest
 * becomes "+3".
 * With `interactive` the one under the pointer rises, and its neighbours a little with it.
 */
function AvatarGroup({
  className,
  edge = "ring",
  interactive = false,
  max,
  moreLabel = "more",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /**
   * What separates them. `ring` is 2px in the colour of the surface, `clip` cuts the gap out, for a picture or a row
   * that changes its colour, and with `none` they touch.
   */
  edge?: "ring" | "clip" | "none"
  interactive?: boolean
  max?: number
  /** What screen readers hear after "+3". */
  moreLabel?: string
}) {
  const people = React.Children.toArray(children)
  const shown = max === undefined ? people : people.slice(0, max)
  const hidden = people.length - shown.length
  const items =
    hidden > 0
      ? [
          ...shown,
          <AvatarGroupCount key="more">
            +{hidden}
            <span className="sr-only"> {moreLabel}</span>
          </AvatarGroupCount>,
        ]
      : shown
  return (
    <div
      data-slot="avatar-group"
      data-edge={edge}
      data-interactive={interactive || undefined}
      className={cn(
        "group/avatar-group hstack *:not-last:-me-(--avatar-overlap) *:focus-visible:relative *:focus-visible:z-10 *:has-focus-visible:relative *:has-focus-visible:z-10",
        "[--avatar-overlap:--spacing(1)] has-[[data-slot=avatar][data-size=lg]]:[--avatar-overlap:--spacing(1.5)] has-[[data-slot=avatar][data-size=sm]]:[--avatar-overlap:--spacing(0.75)] has-[[data-slot=avatar][data-size=xl]]:[--avatar-overlap:--spacing(2)] has-[[data-slot=avatar][data-size=xs]]:[--avatar-overlap:--spacing(0.5)]",
        edge === "ring" && "[&_[data-slot=avatar]]:ring-2 [&_[data-slot=avatar]]:ring-ground",
        edge === "clip" && "avatar-clip",
        interactive && "lift-row",
        className
      )}
      {...props}
    >
      {interactive
        ? items.map((item, index) => (
            <span key={index} data-slot="avatar-group-item" className="flex shrink-0">
              {item}
            </span>
          ))
        : items}
    </div>
  )
}

/** "+3" or an icon at the end of a group. */
function AvatarGroupCount({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      dir="auto"
      data-slot="avatar-group-count"
      className={cn(
        "relative grid icons-16 size-8 shrink-0 place-content-center place-items-center rounded-full bg-muted text-sm text-muted-foreground group-data-[edge=ring]/avatar-group:ring-2 group-data-[edge=ring]/avatar-group:ring-ground",
        "group-has-data-[size=lg]/avatar-group:icons-20 group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:icons-12 group-has-data-[size=sm]/avatar-group:size-6 group-has-data-[size=sm]/avatar-group:text-3xs group-has-data-[size=xl]/avatar-group:icons-20 group-has-data-[size=xl]/avatar-group:size-12 group-has-data-[size=xs]/avatar-group:size-4.5 group-has-data-[size=xs]/avatar-group:text-4xs group-has-data-[size=xs]/avatar-group:[&_svg]:size-2",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage }
