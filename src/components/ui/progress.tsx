"use client"

import { Progress as Base } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

const heights = { sm: "h-0.5", default: "h-1.5", lg: "h-2" } as const

const tones = {
  default: "bg-interactive",
  success: "bg-success-foreground",
  warning: "bg-warning-icon",
  destructive: "bg-destructive",
  hue: "bg-hue-solid",
} as const

/** How far something is. `value={null}` runs without an end, for work nobody can measure. Children go above the bar. */
function Progress({
  size = "default",
  tone = "default",
  locale = "en",
  trackClassName,
  className,
  children,
  ...props
}: Base.Root.Props & {
  /** 2, 6 and 8px high. */
  size?: keyof typeof heights
  /** What the bar says. `hue` follows the `hue-*` class around it. */
  tone?: keyof typeof tones
  /** Classes for the grey line behind the bar. */
  trackClassName?: string
}) {
  return (
    <Base.Root data-slot="progress" locale={locale} className={cn("flex w-full flex-wrap gap-3", className)} {...props}>
      {children}
      <Base.Track
        data-slot="progress-track"
        data-size={size}
        className={cn("relative track w-full rounded-full", heights[size], trackClassName)}
      >
        <Base.Indicator
          data-slot="progress-indicator"
          className={cn(
            "rounded-full transition-all data-indeterminate:shrink-0 data-indeterminate:animate-progress-indeterminate",
            "motion-reduce:data-indeterminate:mx-auto motion-reduce:data-indeterminate:w-1/3 motion-reduce:data-indeterminate:animate-none",
            tones[tone]
          )}
        />
      </Base.Track>
    </Base.Root>
  )
}

/** What is running, at the start of the row above the bar. */
function ProgressLabel({ className, ...props }: Base.Label.Props) {
  return (
    <Base.Label
      data-slot="progress-label"
      className={cn("flex-1 truncate text-sm font-medium", className)}
      {...props}
    />
  )
}

/** The percentage at the end of the row, or what the function between the tags makes of it. */
function ProgressValue({ className, ...props }: Base.Value.Props) {
  return (
    <Base.Value
      data-slot="progress-value"
      className={cn("ms-auto text-sm text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

export { Progress, ProgressLabel, ProgressValue }
