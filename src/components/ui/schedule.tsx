"use client"

import * as React from "react"

import { useHydrated } from "@/hooks/use-hydrated"
import { addDays, daysBetween } from "@/lib/dates"
import type { Hue } from "@/lib/tokens"
import { shorten } from "@/lib/shorten"
import { cn } from "@/lib/utils"

export interface DayBlock {
  label: string
  /** Hours as numbers: 9.5 is half past nine. */
  start: number
  end: number
  color?: Hue
}

const clock = (hour: number) =>
  `${String(Math.floor(hour)).padStart(2, "0")}:${String(Math.round((hour % 1) * 60)).padStart(2, "0")}`

const fromTo = (from: string, to: string) => `${from} to ${to}`

/** One day for a few people or rooms, a lane each. `now` draws the line people look for first. */
function DaySchedule({
  className,
  from,
  to,
  lanes,
  now,
  every = 2,
  label,
  rangeLabel = fromTo,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** The first hour. */
  from: number
  /** The last hour. */
  to: number
  lanes: { name: string; blocks: DayBlock[] }[]
  now?: number
  /** Hours between two labels. */
  every?: number
  /** What the plan shows, for screen readers. */
  label: string
  /** How screen readers hear from when to when. */
  rangeLabel?: (from: string, to: string) => string
}) {
  const at = (hour: number) => (100 * (Math.min(to, Math.max(from, hour)) - from)) / (to - from || 1)
  const hours = Array.from({ length: Math.floor((to - from) / every) + 1 }, (_, index) => from + index * every)
  return (
    <div
      role="group"
      aria-label={label}
      data-slot="day-schedule"
      className={cn("grid grid-cols-[fit-content(5rem)_minmax(0,1fr)] gap-x-2", className)}
      {...props}
    >
      <span />
      <div aria-hidden className="relative h-5 text-2xs text-muted-foreground tabular-nums">
        {hours.map((hour) => (
          <span
            key={hour}
            className="absolute translate-x-(--lean) whitespace-nowrap rtl:-translate-x-(--lean)"
            style={{ insetInlineStart: `${at(hour)}%`, "--lean": `${-at(hour)}%` } as React.CSSProperties}
          >
            {clock(hour)}
          </span>
        ))}
      </div>
      <div className="vstack min-w-0 gap-px">
        {lanes.map((lane) => (
          <span key={lane.name} className="hstack h-10 text-xs font-medium">
            {shorten(lane.name)}
          </span>
        ))}
      </div>
      <div className="relative vstack min-w-0 gap-px">
        {lanes.map((lane) => (
          <ul key={lane.name} aria-label={lane.name} className="relative h-10 overflow-hidden rounded-lg bg-band">
            {lane.blocks.map((block) => (
              <li
                key={`${block.label}${block.start}`}
                title={block.label}
                className={cn(
                  `hue-${block.color ?? "gray"}`,
                  "@container absolute inset-y-1 hstack min-w-0 overflow-hidden rounded-sm bg-hue-soft text-xs font-medium text-hue-soft-foreground"
                )}
                style={{
                  insetInlineStart: `${at(block.start)}%`,
                  width: `calc(${at(block.end) - at(block.start)}% - 2px)`,
                }}
              >
                {/* In a block too narrow for a word, half a letter would only be noise. */}
                <span className="take-rest truncate px-2 @max-[2.5rem]:opacity-0">{block.label}</span>
                <span className="sr-only">, {rangeLabel(clock(block.start), clock(block.end))}</span>
              </li>
            ))}
          </ul>
        ))}
        {now !== undefined && now >= from && now <= to && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-px bg-now"
            style={{ insetInlineStart: `${at(now)}%` }}
          >
            <span className="hue-red absolute start-1/2 top-full hstack h-5 -translate-x-1/2 text-2xs font-medium whitespace-nowrap text-hue-soft-foreground tabular-nums rtl:translate-x-1/2">
              {clock(now)}
            </span>
          </div>
        )}
      </div>
      {now !== undefined && <span aria-hidden className="col-span-2 h-5" />}
    </div>
  )
}

export interface DateRange {
  label: React.ReactNode
  start: Date
  /** The last day, included. */
  end: Date
  color?: Hue
}

/** A few periods under the same dates: phases of a project, time off, licences. For more than six use Gantt. */
function RangeSchedule({
  className,
  from,
  to,
  ranges,
  today,
  todayLabel = "Today",
  marks = 4,
  locale = "en",
  label,
  rangeLabel = fromTo,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  from: Date
  to: Date
  ranges: DateRange[]
  /** Draws the line for today. */
  today?: Date
  /** The word next to it. */
  todayLabel?: string
  /** How many dates are written above the bars. */
  marks?: number
  locale?: string
  /** What the plan shows, for screen readers. */
  label: string
  /** How screen readers hear from when to when. */
  rangeLabel?: (from: string, to: string) => string
}) {
  // The server may live in another time zone. A new key draws the plan once more in the browser.
  const place = useHydrated() ? "browser" : "server"
  const length = daysBetween(from, to) + 1
  const at = (days: number) => `${(100 * Math.min(length, Math.max(0, days))) / length}%`
  const write = (date: Date) => date.toLocaleDateString(locale, { day: "numeric", month: "short" })
  const steps = Array.from({ length: marks }, (_, index) => Math.round(((length - 1) * index) / (marks - 1)))
  return (
    <div key={place} data-slot="range-schedule" className={cn("@container vstack min-w-0 gap-2", className)} {...props}>
      <div className="relative [--names:5rem] @sm:[--names:9rem]">
        <div
          aria-hidden
          className="ms-(--names) mb-1.5 flex justify-between text-2xs text-muted-foreground tabular-nums"
        >
          {steps.map((step) => (
            <span key={step} suppressHydrationWarning>
              {write(addDays(from, step))}
            </span>
          ))}
        </div>
        <ul aria-label={label} className="vstack gap-1">
          {ranges.map((range, index) => (
            <li
              key={index}
              className={cn(
                `hue-${range.color ?? "blue"}`,
                "grid grid-cols-[calc(var(--names)-0.5rem)_minmax(0,1fr)] gap-x-2"
              )}
            >
              <span className="hstack h-6 min-w-0 gap-1.5">
                <span aria-hidden className="size-2 shrink-0 rounded-[3px] bg-hue-solid" />
                <span className="truncate text-xs font-medium">{range.label}</span>
              </span>
              <span className="relative track h-6 rounded-sm bg-band">
                <span
                  className="absolute inset-y-1 rounded-xs bg-hue-solid"
                  style={{
                    insetInlineStart: at(daysBetween(from, range.start)),
                    insetInlineEnd: `calc(100% - ${at(daysBetween(from, range.end) + 1)})`,
                  }}
                />
                <span className="sr-only" suppressHydrationWarning>
                  {rangeLabel(write(range.start), write(range.end))}
                </span>
              </span>
            </li>
          ))}
        </ul>
        {today && (
          <span aria-hidden className="pointer-events-none absolute inset-y-0 start-(--names) end-0">
            <span
              className="absolute top-5 bottom-0 w-px bg-now"
              style={{ insetInlineStart: at(daysBetween(from, today)) }}
            />
          </span>
        )}
      </div>
      {today && (
        <span className="hstack gap-1.5 self-end small-print">
          <span aria-hidden className="h-3 w-px bg-now" />
          {todayLabel}
        </span>
      )}
    </div>
  )
}

export { DaySchedule, RangeSchedule }
