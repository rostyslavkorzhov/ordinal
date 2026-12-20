"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type TimelineState = "done" | "current" | "upcoming"

const TimelineContext = React.createContext<{ alternate: boolean }>({ alternate: false })

/** Steps of a day or a process. `alternate` swings every second step to the other side. */
function Timeline({
  className,
  alternate = false,
  children,
  ...props
}: React.ComponentProps<"ol"> & { alternate?: boolean }) {
  const items = React.Children.toArray(children)
  return (
    <TimelineContext value={{ alternate }}>
      <ol
        data-slot="timeline"
        data-alternate={alternate || undefined}
        className={cn("relative pt-2", className)}
        {...props}
      >
        {items.map((item, index) =>
          React.isValidElement<TimelineItemProps>(item)
            ? React.cloneElement(item, {
                side: alternate && index % 2 === 1 ? "end" : "start",
                last: index === items.length - 1,
              })
            : item
        )}
      </ol>
    </TimelineContext>
  )
}

interface TimelineItemProps extends Omit<React.ComponentProps<"li">, "title"> {
  /** Draws the mark and the line behind it. */
  state?: TimelineState
  icon?: React.ReactNode
  title: React.ReactNode
  /** Small badges under the title. */
  meta?: React.ReactNode
  /** Sits opposite the title, for a person or a duration. */
  aside?: React.ReactNode
  description?: React.ReactNode
  /** Set by Timeline. */
  side?: "start" | "end"
  /** Set by Timeline. */
  last?: boolean
}

function TimelineItem({
  className,
  state = "upcoming",
  icon,
  title,
  meta,
  aside,
  description,
  children,
  side = "start",
  last = false,
  ...props
}: TimelineItemProps) {
  const { alternate } = React.use(TimelineContext)
  const end = side === "end"
  return (
    <li
      data-slot="timeline-item"
      data-state={state}
      aria-current={state === "current" ? "step" : undefined}
      className={cn("relative flex gap-4", last ? "min-h-0" : "min-h-32", className)}
      {...props}
    >
      {!last && <TimelineConnector alternate={alternate} end={end} done={state === "done"} />}
      <span
        data-slot="timeline-mark"
        className={cn(
          "absolute top-0 z-10 centered icons-16 size-8 rounded-lg border",
          end ? "end-0" : "start-0",
          state === "upcoming" && "bg-ground text-muted-foreground",
          state === "done" && "border-transparent bg-pill",
          state === "current" && "border-transparent bg-interactive-solid text-interactive-solid-foreground"
        )}
      >
        {icon ?? <span className="size-2 rounded-full bg-current opacity-40" />}
      </span>
      <div
        data-slot="timeline-content"
        className={cn("relative z-10 take-rest", last ? "pb-0" : "pb-12", end ? "me-12 text-end" : "ms-12")}
      >
        <div className="flex items-start justify-between gap-2">
          <div data-slot="timeline-header" className="vstack take-rest gap-1">
            <div
              data-slot="timeline-title"
              className={cn("font-medium", state === "current" ? "text-lg font-semibold" : "text-sm")}
            >
              {title}
            </div>
            {meta && <div className={cn("flex flex-wrap gap-1", end && "justify-end")}>{meta}</div>}
          </div>
          {aside && <div className="inline-hstack min-w-0 gap-1 small-print">{aside}</div>}
        </div>
        {description && (
          <p data-slot="timeline-description" className="mt-1 text-sm text-muted-foreground">
            {description}
          </p>
        )}
        {children}
      </div>
    </li>
  )
}

/** Runs from this mark to the next one, crossing over with 20px corners when the sides alternate. */
function TimelineConnector({ alternate, end, done }: { alternate: boolean; end: boolean; done: boolean }) {
  const line = cn("absolute border-strong-border", !done && "border-dashed")
  if (!alternate) {
    return <span aria-hidden className={cn(line, "start-[15.25px] top-8 bottom-0 border-s-[1.5px]")} />
  }
  return (
    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-8 bottom-0">
      <span
        className={cn(
          line,
          "inset-x-[15.25px] top-0 h-16 border-b-[1.5px]",
          end ? "rounded-ee-[20px] border-e-[1.5px]" : "rounded-es-[20px] border-s-[1.5px]"
        )}
        style={end ? { insetInlineStart: 35 } : { insetInlineEnd: 35 }}
      />
      <span
        className={cn(
          line,
          "inset-x-[15.25px] top-[62.5px] bottom-0 w-5 border-t-[1.5px]",
          end ? "end-auto rounded-ss-[20px] border-s-[1.5px]" : "start-auto rounded-se-[20px] border-e-[1.5px]"
        )}
      />
    </span>
  )
}

export { Timeline, TimelineItem, type TimelineItemProps, type TimelineState }
