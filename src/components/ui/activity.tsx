import * as React from "react"

import { cn } from "@/lib/utils"

/** What happened to a record, oldest first, with comments in between. */
function Activity({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="activity" className={cn("vstack", className)} {...props} />
}

/** `glyph` is a 16px avatar or icon. Children are the comment, if there is one. */
function ActivityItem({
  className,
  glyph,
  sentence,
  time,
  dateTime,
  children,
  ...props
}: React.ComponentProps<"li"> & {
  glyph: React.ReactNode
  /** Who did what: "Priya created the order". */
  sentence: React.ReactNode
  time: string
  /** Machine-readable time, for example `2026-09-15T07:45`. */
  dateTime?: string
}) {
  return (
    <li
      data-slot="activity-item"
      className={cn("group/activity-item relative flex items-start gap-2.5 small-print", className)}
      {...props}
    >
      <span className="hstack h-8 shrink-0">
        <span data-slot="activity-glyph" className="centered icons-16 size-4 shrink-0 [&>[data-slot=avatar]]:size-4">
          {glyph}
        </span>
      </span>
      <div className={cn("vstack take-rest", children && "pb-1.5")}>
        <div className="hstack h-8 gap-1">
          <span data-slot="activity-sentence" className="min-w-0 truncate">
            {sentence}
          </span>
          <span aria-hidden className="shrink-0">
            ·
          </span>
          <time data-slot="activity-time" dateTime={dateTime} className="shrink-0 tabular-nums">
            {time}
          </time>
        </div>
        {children && (
          <div data-slot="activity-comment-body" className="text-sm wrap-anywhere whitespace-pre-wrap text-foreground">
            {children}
          </div>
        )}
      </div>
      <span
        aria-hidden
        data-slot="activity-connector"
        className="absolute start-[7.5px] top-6.5 -bottom-1.5 border-s group-last/activity-item:hidden"
      />
    </li>
  )
}

/** The person, or the changed value, inside a sentence. */
function ActivityActor({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="activity-actor" className={cn("font-medium text-foreground", className)} {...props} />
}

export { Activity, ActivityActor, ActivityItem }
