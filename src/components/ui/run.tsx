"use client"

import * as React from "react"
import { Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"
import { Icon } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

export type RunState = "waiting" | "running" | "done" | "failed"

const words: Record<RunState, string> = { waiting: "Waiting", running: "Running", done: "Done", failed: "Failed" }

/** An automation at work, step by step. Say the state of the whole run next to it, for example in a `Badge`. */
function Run({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="run" className={cn("vstack min-w-0", className)} {...props} />
}

/** Its icon rolls over to a spinner and then to a check; the line below fills up once the next step begins. */
function RunStep({
  className,
  icon,
  title,
  time,
  state = "waiting",
  labels = words,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  icon: React.ReactNode
  title: React.ReactNode
  time?: React.ReactNode
  /** Draws the mark and is read out with the title. */
  state?: RunState
  labels?: Record<RunState, string>
}) {
  const position = { waiting: 0, running: 1, done: 2, failed: 2 }[state]
  return (
    <li
      data-slot="run-step"
      data-state={state}
      aria-current={state === "running" ? "step" : undefined}
      className={cn("group/run-step flex min-w-0 gap-2", className)}
      {...props}
    >
      <span aria-hidden className="vstack items-center">
        <span
          className={cn(
            "centered size-6 shrink-0 rounded-sm bg-muted text-muted-foreground transition-colors duration-fast",
            state === "done" && "text-success-foreground",
            state === "failed" && "text-destructive"
          )}
        >
          <span className="h-5 overflow-hidden">
            <span
              className="vstack icons-14 transition-transform duration-medium ease-smooth-out *:flex *:size-5 *:shrink-0 *:items-center *:justify-center motion-reduce:transition-none"
              style={{ transform: `translateY(${position * -1.25}rem)` }}
            >
              <span>{icon}</span>
              <span>{state === "running" && <Spinner size={null} aria-hidden />}</span>
              <span>
                <Icon icon={state === "failed" ? Cancel01Icon : Tick02Icon} />
              </span>
            </span>
          </span>
        </span>
        <span
          data-slot="run-edge"
          className="relative my-1 w-px flex-1 bg-border group-last/run-step:hidden after:absolute after:inset-0 after:origin-top after:scale-y-0 after:bg-success-foreground/40 after:transition-transform after:duration-very-slow after:ease-smooth-out group-data-[state=done]/run-step:after:scale-y-100 motion-reduce:after:transition-none"
        />
      </span>
      <div className="take-rest pb-4 group-last/run-step:pb-0">
        <div className="ends min-h-6 gap-2">
          <span
            data-slot="run-title"
            className={cn("truncate text-sm font-medium", state === "waiting" && "text-muted-foreground")}
          >
            {title}
            <span className="sr-only">, {labels[state]}</span>
          </span>
          {time && <span className="shrink-0 small-print tabular-nums">{time}</span>}
        </div>
        {children && (
          <Collapsible open={state !== "waiting"}>
            <CollapsibleContent>
              <div className="pt-1 pb-0.5 small-print">{children}</div>
            </CollapsibleContent>
          </Collapsible>
        )}
      </div>
    </li>
  )
}

export { Run, RunStep }
