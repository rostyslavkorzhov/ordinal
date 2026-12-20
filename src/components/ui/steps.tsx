import * as React from "react"
import { Tick02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** Only the step someone is at has the colour. What is done steps back: a grey ground, and a tick. */
const tones = {
  default:
    "[--step-done-ink:var(--foreground)] [--step-done:var(--pill)] [--step-ink:var(--interactive-solid-foreground)] [--step-line:var(--strong-border)] [--step:var(--interactive-solid)]",
  /** Black, and white in the dark, for a page where the blue is needed for something else. */
  neutral:
    "[--step-done-ink:var(--foreground)] [--step-done:var(--pill)] [--step-ink:var(--background)] [--step-line:var(--strong-border)] [--step:var(--foreground)]",
  /** What is done is green. */
  success:
    "[--step-done-ink:var(--success-foreground)] [--step-done:var(--success)] [--step-ink:var(--interactive-solid-foreground)] [--step-line:--alpha(var(--success-foreground)/40%)] [--step:var(--interactive-solid)]",
} as const

/**
 * How far someone is in a task with a fixed order. `current` counts from 1.
 * For events over time use Timeline, for what an assistant did use ChainOfThought.
 */
function Steps({
  className,
  current,
  orientation = "horizontal",
  tone = "default",
  doneLabel = "done",
  children,
  ...props
}: React.ComponentProps<"ol"> & {
  current: number
  orientation?: "horizontal" | "vertical"
  /** The colour of the step someone is at and of what is done. */
  tone?: keyof typeof tones
  /** What screen readers hear after the title of a step that is done. */
  doneLabel?: string
}) {
  const steps = React.Children.toArray(children).filter(React.isValidElement) as React.ReactElement<StepProps>[]
  return (
    <ol
      data-slot="steps"
      data-orientation={orientation}
      className={cn(
        "group/steps flex min-w-0 [--steps-gap:1.5rem]",
        orientation === "vertical" ? "flex-col" : "w-full",
        tones[tone],
        className
      )}
      {...props}
    >
      {steps.map((step, index) =>
        React.cloneElement(step, {
          index: index + 1,
          state: index + 1 < current ? "done" : index + 1 === current ? "active" : "open",
          last: index === steps.length - 1,
          doneLabel,
        })
      )}
    </ol>
  )
}

interface StepProps extends Omit<React.ComponentProps<"li">, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  /** Instead of the number. */
  icon?: React.ReactNode
  /** Set by `Steps`. */
  index?: number
  /** Set by `Steps`. */
  state?: "done" | "active" | "open"
  /** Set by `Steps`. */
  last?: boolean
  /** Set by `Steps`. */
  doneLabel?: string
}

/** One step. A check replaces the number once it is done. */
function Step({
  className,
  title,
  description,
  icon,
  index,
  state = "open",
  last = false,
  doneLabel,
  children,
  ...props
}: StepProps) {
  return (
    <li
      data-slot="step"
      data-state={state}
      aria-current={state === "active" ? "step" : undefined}
      className={cn(
        "relative flex min-w-0 gap-2.5 group-data-[orientation=horizontal]/steps:flex-1 group-data-[orientation=horizontal]/steps:flex-col group-data-[orientation=vertical]/steps:pb-(--steps-gap) group-data-[orientation=horizontal]/steps:last:flex-none group-data-[orientation=vertical]/steps:last:pb-0",
        className
      )}
      {...props}
    >
      {!last && (
        <span
          aria-hidden
          data-slot="step-rail"
          className={cn(
            "absolute bg-border transition-colors duration-fast",
            "group-data-[orientation=horizontal]/steps:start-8 group-data-[orientation=horizontal]/steps:end-2 group-data-[orientation=horizontal]/steps:top-3 group-data-[orientation=horizontal]/steps:h-px",
            "group-data-[orientation=vertical]/steps:start-3 group-data-[orientation=vertical]/steps:top-8 group-data-[orientation=vertical]/steps:bottom-2 group-data-[orientation=vertical]/steps:w-px",
            state === "done" && "bg-(--step-line)"
          )}
        />
      )}
      <span
        aria-hidden
        data-slot="step-mark"
        className={cn(
          "centered icons-14 size-6 shrink-0 rounded-sm border small-print font-medium tabular-nums transition-colors duration-fast",
          state === "open" && "border-border bg-background",
          state === "active" && "border-transparent bg-(--step) text-(--step-ink)",
          state === "done" && "border-transparent bg-(--step-done) text-(--step-done-ink)"
        )}
      >
        {state === "done" ? <Icon icon={Tick02Icon} /> : (icon ?? index)}
      </span>
      <div data-slot="step-content" className="vstack take-rest gap-0.5 pe-3">
        <span
          data-slot="step-title"
          className={cn("hstack min-h-6 text-sm font-medium", state === "open" && "text-muted-foreground")}
        >
          {title}
          {state === "done" && <span className="sr-only">, {doneLabel}</span>}
        </span>
        {description && (
          <span data-slot="step-description" className="text-xs/5 text-muted-foreground">
            {description}
          </span>
        )}
        {children}
      </div>
    </li>
  )
}

export { Step, Steps }
