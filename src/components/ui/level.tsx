import * as React from "react"

import { cn } from "@/lib/utils"

const tones = {
  default: "bg-foreground",
  warning: "bg-warning-icon",
  destructive: "bg-destructive",
  success: "bg-success-foreground",
  interactive: "bg-interactive",
} as const

/** A few short bars: impact, priority, confidence. Always say the level in words as well. */
function Level({
  className,
  value,
  max = 3,
  tone = "default",
  label,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  value: number
  max?: number
  /** What the bars say. Keep `default` when more is neither good nor bad. */
  tone?: keyof typeof tones
  /** For screen readers. Leave it out when the word stands next to the bars. */
  label?: string
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-slot="level"
      className={cn("inline-hstack shrink-0 gap-0.5", className)}
      {...props}
    >
      {Array.from({ length: max }, (_, bar) => (
        <span key={bar} className={cn("h-2.5 w-1 rounded-full", bar < value ? tones[tone] : "bg-border")} />
      ))}
    </span>
  )
}

export { Level }
