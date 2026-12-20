import * as React from "react"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const tones = {
  neutral: "text-muted-foreground",
  interactive: "text-interactive",
  success: "text-success-foreground",
  warning: "text-warning-icon",
  destructive: "text-destructive",
} as const

const sizes = { xs: "size-1", sm: "size-1.5", default: "size-2", lg: "size-2.5" } as const

/**
 * A 6px status mark in an 8px box, so it lines up with text. `empty` is a ring for "not yet",
 * `ping` and `pulse` are for something live. Pair it with words: colour alone says nothing to some readers.
 */
function Dot({
  className,
  tone = "neutral",
  color,
  size = "default",
  variant = "solid",
  ...props
}: Omit<React.ComponentProps<"svg">, "color"> & {
  /** What the colour says. Use `color` for categories. */
  tone?: keyof typeof tones
  color?: Hue
  /** 4, 6, 8 and 10px. */
  size?: keyof typeof sizes
  variant?: "solid" | "empty" | "ping" | "pulse"
}) {
  const fill = color ? `hue-${color} text-hue-solid` : tones[tone]
  const live = variant === "ping" || variant === "pulse"
  const mark = (
    <svg
      data-slot="dot"
      data-tone={tone}
      viewBox="0 0 8 8"
      aria-hidden={props["aria-label"] ? undefined : true}
      className={cn("pointer-events-none block shrink-0 rounded-full", sizes[size], fill, !live && className)}
      {...props}
    >
      {variant === "empty" ? (
        <circle cx="4" cy="4" r="2.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      ) : (
        <circle cx="4" cy="4" r="3" fill="currentColor" />
      )}
    </svg>
  )
  if (!live) return mark
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0",
        sizes[size],
        variant === "pulse" && "animate-pulse motion-reduce:animate-none",
        className
      )}
    >
      {variant === "ping" && (
        <span
          className={cn(
            "absolute inline-flex size-full animate-ping rounded-full bg-current opacity-75 motion-reduce:animate-none",
            fill
          )}
        />
      )}
      {mark}
    </span>
  )
}

export { Dot }
