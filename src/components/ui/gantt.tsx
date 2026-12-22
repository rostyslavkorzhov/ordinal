"use client"

import * as React from "react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useHydrated } from "@/hooks/use-hydrated"
import { addDays, daysBetween, daysFrom } from "@/lib/dates"
import { focusRing } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

export interface GanttTask {
  id: string
  title: string
  detail?: string
  start: Date
  /** The last day, included. */
  end: Date
  icon?: React.ReactNode
  color?: Hue
  /** Not confirmed yet: dashed outline and stripes. */
  tentative?: boolean
}

type Span = Pick<GanttTask, "start" | "end">

const ganttLabels = {
  instructions: "Alt with an arrow key moves it by a day. With Shift as well, only the end moves.",
  create: (day: string) => `Add on ${day}`,
  range: (from: string, to: string) => `${from} to ${to}`,
}

/** Keeps at least one day, and pushes the other end along when a handle passes it. */
const shift = ({ start, end }: Span, part: "all" | "start" | "end", days: number): Span => {
  if (part === "all") return { start: addDays(start, days), end: addDays(end, days) }
  const length = daysBetween(start, end)
  return part === "start"
    ? { start: addDays(start, Math.min(days, length)), end }
    : { start, end: addDays(end, Math.max(days, -length)) }
}

/**
 * A schedule with 100px days, shaded weekends and 28px bars. `from` and `to` are both included.
 * A month without room for its whole name shows a shorter one, such as "Sep".
 * With `onChange` bars can be dragged and stretched by whole days, with `onDayWidthChange` people can zoom:
 * pinch, hold ⌘ or Ctrl and scroll, or press plus and minus.
 */
function Gantt({
  className,
  tasks,
  from,
  to,
  dayWidth = 100,
  minDayWidth = 14,
  maxDayWidth = 200,
  onDayWidthChange,
  marker,
  selectedId,
  onSelect,
  onChange,
  onCreate,
  locale = "en",
  label = "Schedule",
  labels,
}: {
  className?: string
  tasks: GanttTask[]
  from: Date
  to: Date
  /** The width of a day in pixels. Pass it together with `onDayWidthChange` to let people zoom. */
  dayWidth?: number
  /** How far people can zoom out. */
  minDayWidth?: number
  /** How far people can zoom in. */
  maxDayWidth?: number
  onDayWidthChange?: (width: number) => void
  /** A vertical line with a flag, for today or a deadline. Without a colour it is red, like today in a calendar. */
  marker?: { date: Date; label: string; color?: Hue }
  /** The task that is open next to the plan. */
  selectedId?: string | null
  /** Runs when somebody clicks a task. */
  onSelect?: (id: string) => void
  onChange?: (id: string, span: Span) => void
  /** Adds a row at the end where a click on a day starts a new task. */
  onCreate?: (day: Date) => void
  locale?: string
  /** The name of the plan for screen readers. */
  label?: string
  labels?: Partial<typeof ganttLabels>
}) {
  const text = { ...ganttLabels, ...labels }
  const hydrated = useHydrated()
  const root = React.useRef<HTMLDivElement>(null)
  const still = React.useRef<{ day: number; x: number } | null>(null)
  const [message, setMessage] = React.useState("")
  const hint = React.useId()

  const days = daysFrom(from, daysBetween(from, to) + 1)
  const months = days.reduce<{ key: string; day: Date; span: number }[]>((all, day) => {
    const key = `${day.getFullYear()}-${day.getMonth()}`
    const last = all.at(-1)
    if (last?.key === key) last.span += 1
    else all.push({ key, day, span: 1 })
    return all
  }, [])
  const long = (day: Date) => day.toLocaleDateString(locale, { day: "numeric", month: "long" })
  const range = ({ start, end }: Span) => text.range(long(start), long(end))

  const viewport = () => root.current!.querySelector<HTMLElement>("[data-slot=scroll-area-viewport]")!
  // The day under the pointer stays under it, so zooming never loses the place.
  const zoom = React.useEffectEvent((factor: number, clientX?: number) => {
    const next = Math.min(maxDayWidth, Math.max(minDayWidth, Math.round(dayWidth * factor)))
    if (next === dayWidth) return
    const view = viewport()
    const box = view.getBoundingClientRect()
    const rtl = getComputedStyle(view).direction === "rtl"
    const x = clientX === undefined ? box.width / 2 : rtl ? box.right - clientX : clientX - box.left
    still.current = { day: (Math.abs(view.scrollLeft) + x) / dayWidth, x }
    onDayWidthChange?.(next)
  })
  React.useLayoutEffect(() => {
    if (!still.current) return
    const { day, x } = still.current
    still.current = null
    const view = viewport()
    const passed = day * dayWidth - x
    view.scrollLeft = getComputedStyle(view).direction === "rtl" ? -passed : passed
  }, [dayWidth])
  const zoomable = hydrated && onDayWidthChange !== undefined
  React.useEffect(() => {
    if (!zoomable) return
    const view = viewport()
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      zoom(Math.exp(-event.deltaY / 200), event.clientX)
    }
    // React listens passively, and a passive listener cannot stop the page itself from zooming.
    view.addEventListener("wheel", onWheel, { passive: false })
    return () => view.removeEventListener("wheel", onWheel)
  }, [zoomable])

  // A day begins at another moment on a server in another time zone, so the bars wait for the browser.
  if (!hydrated) return <div data-slot="gantt" aria-busy className={cn("h-full w-full", className)} />

  return (
    <div
      ref={root}
      data-slot="gantt"
      className={cn("h-full w-full", className)}
      onKeyDown={(event) => {
        if (!zoomable || event.metaKey || event.ctrlKey || event.altKey) return
        if (event.key === "+" || event.key === "=") zoom(1.25)
        else if (event.key === "-") zoom(0.8)
      }}
    >
      <ScrollArea orientation="both" className="size-full ground-background">
        <div
          data-slot="gantt-timeline"
          className="relative min-h-full overflow-clip"
          style={{ width: days.length * dayWidth }}
        >
          <div aria-hidden className={cn("absolute inset-0 flex", dayWidth >= 24 && "divide-x divide-subtle-border")}>
            {days.map((day) => (
              <div
                key={day.getTime()}
                className={cn(
                  "h-full shrink-0",
                  dayWidth < 24 && day.getDay() === 1 && "border-s border-subtle-border",
                  [0, 6].includes(day.getDay()) && "bg-band"
                )}
                style={{ width: dayWidth }}
              />
            ))}
          </div>

          <div aria-hidden data-slot="gantt-header" className="sticky top-0 z-20 h-15 bg-background">
            <div className="flex h-8">
              {months.map((month) => (
                <GanttMonth key={month.key} day={month.day} width={month.span * dayWidth} locale={locale} />
              ))}
            </div>
            <div className="flex">
              {days.map((day) => (
                <div
                  key={day.getTime()}
                  className={cn(
                    "hstack h-7 shrink-0 gap-1 border-b border-subtle-border text-xs whitespace-nowrap",
                    dayWidth >= 24 ? "justify-center" : "ps-1"
                  )}
                  style={{ width: dayWidth }}
                >
                  {(dayWidth >= 24 || day.getDay() === 1) && <span>{day.getDate()}</span>}
                  {dayWidth >= 44 && (
                    <span className="text-muted-foreground">
                      {day.toLocaleDateString(locale, { weekday: "narrow" })}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <ul aria-label={label} data-slot="gantt-feature-list" className="relative vstack gap-4 pb-4">
            {tasks.map((task) => (
              <li key={task.id} className="relative h-9">
                <GanttBar
                  task={task}
                  from={from}
                  dayWidth={dayWidth}
                  selected={task.id === selectedId}
                  onSelect={onSelect}
                  describe={range}
                  hint={onChange && hint}
                  onChange={
                    onChange &&
                    ((span) => {
                      onChange(task.id, span)
                      setMessage(`${task.title}, ${range(span)}`)
                    })
                  }
                />
              </li>
            ))}
            {onCreate && (
              <GanttCreate days={days} dayWidth={dayWidth} onCreate={onCreate} name={(day) => text.create(long(day))} />
            )}
          </ul>

          {marker && (
            <div
              data-slot="gantt-marker"
              className={cn(
                marker.color && `hue-${marker.color}`,
                marker.color
                  ? "[--flag-ink:white] [--flag:var(--hue-solid)]"
                  : "[--flag-ink:var(--now-foreground)] [--flag:var(--now)]",
                "pointer-events-none absolute inset-y-0 top-1.5 z-20 vstack w-px items-center"
              )}
              style={{ insetInlineStart: daysBetween(from, marker.date) * dayWidth }}
            >
              <span className="sticky top-1.5 rounded-sm bg-(--flag) px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap text-(--flag-ink)">
                {marker.label}
              </span>
              <span className="h-full w-px bg-(--flag)" />
            </div>
          )}
        </div>
      </ScrollArea>
      {onChange && (
        <>
          <span id={hint} hidden>
            {text.instructions}
          </span>
          <span role="status" className="sr-only">
            {message}
          </span>
        </>
      )}
    </div>
  )
}

/** The name of a month, in the longest form that has room: "September 2026", "Sep 2026" or "Sep". */
function GanttMonth({ day, width, locale }: { day: Date; width: number; locale: string }) {
  const measure = React.useRef<HTMLDivElement>(null)
  const [widths, setWidths] = React.useState<number[]>([])
  const names = [
    day.toLocaleDateString(locale, { month: "long", year: "numeric" }),
    day.toLocaleDateString(locale, { month: "short", year: "numeric" }),
    day.toLocaleDateString(locale, { month: "short" }),
  ]
  React.useLayoutEffect(() => {
    const copies = Array.from(measure.current!.children)
    const update = () => setWidths(copies.map((copy) => parseFloat(getComputedStyle(copy).width)))
    update()
    // A font that has just arrived makes them wider or narrower.
    const observer = new ResizeObserver(update)
    copies.forEach((copy) => observer.observe(copy))
    return () => observer.disconnect()
  }, [locale])
  // Without room for any of them it is -1, and `at` takes the last and shortest.
  const fits = widths.findIndex((needed) => needed <= width)
  return (
    <div data-slot="gantt-month" className="min-w-0 shrink-0" style={{ width }}>
      <div
        ref={measure}
        inert
        className="pointer-events-none invisible absolute flex h-0 w-max overflow-hidden text-xs font-medium whitespace-nowrap"
      >
        {names.map((name, i) => (
          <span key={i} className="shrink-0 px-3">
            {name}
          </span>
        ))}
      </div>
      <span className="sticky start-0 inline-flex max-w-full px-3 py-2 text-xs font-medium whitespace-nowrap">
        <span className="truncate">{names.at(fits)}</span>
      </span>
    </div>
  )
}

function GanttBar({
  task,
  from,
  dayWidth,
  selected,
  onSelect,
  onChange,
  describe,
  hint,
}: {
  task: GanttTask
  from: Date
  dayWidth: number
  selected: boolean
  onSelect?: (id: string) => void
  onChange?: (span: Span) => void
  describe: (span: Span) => string
  hint?: string
}) {
  const [draft, setDraft] = React.useState<Span | null>(null)
  const dragged = React.useRef(false)
  const span = draft ?? task

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (!onChange || event.button !== 0) return
    const edge = (event.target as Element).closest<HTMLElement>("[data-edge]")?.dataset.edge
    const part = (edge ?? "all") as "all" | "start" | "end"
    const bar = event.currentTarget
    const sign = getComputedStyle(bar).direction === "rtl" ? -1 : 1
    const startX = event.clientX
    let next: Span = task
    dragged.current = false
    const follow = (pointer: PointerEvent) => {
      const distance = (pointer.clientX - startX) * sign
      if (!dragged.current && Math.abs(distance) < 4) return
      if (!dragged.current) bar.setPointerCapture(event.pointerId)
      dragged.current = true
      next = shift(task, part, Math.round(distance / dayWidth))
      setDraft(next)
    }
    const stop = (pointer: PointerEvent) => {
      window.removeEventListener("pointermove", follow)
      window.removeEventListener("pointerup", stop)
      window.removeEventListener("pointercancel", stop)
      setDraft(null)
      const changed = daysBetween(task.start, next.start) !== 0 || daysBetween(task.end, next.end) !== 0
      if (pointer.type === "pointerup" && changed) onChange(next)
    }
    window.addEventListener("pointermove", follow)
    window.addEventListener("pointerup", stop)
    window.addEventListener("pointercancel", stop)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
    const days = { ArrowRight: forward, ArrowLeft: -forward }[event.key]
    if (!onChange || !event.altKey || !days) return
    event.preventDefault()
    onChange(shift(task, event.shiftKey ? "end" : "all", days))
  }

  const shared = {
    "data-slot": "gantt-bar",
    "data-dragging": draft ? "" : undefined,
    className: cn(
      "group/gantt-bar absolute top-1 hstack h-7 gap-2 overflow-hidden rounded-md border bg-card p-0.75 pe-2 text-start text-xs",
      task.tentative && "border-dashed border-strong-border",
      (onSelect || onChange) && ["cursor-pointer hover:border-strong-border", focusRing],
      selected && "z-10 border-interactive-border bg-interactive-soft hover:border-interactive-hover-border",
      onChange &&
        "touch-pan-y select-none data-dragging:z-10 data-dragging:cursor-grabbing data-dragging:border-popover-border data-dragging:shadow-raised"
    ),
    style: {
      insetInlineStart: daysBetween(from, span.start) * dayWidth,
      width: (daysBetween(span.start, span.end) + 1) * dayWidth - 1,
    },
  }
  const handle = {
    "aria-hidden": true,
    "data-slot": "gantt-bar-handle",
    className:
      "absolute inset-y-0 w-2 cursor-ew-resize touch-none after:absolute after:inset-y-1.5 after:w-0.5 after:rounded-full after:bg-foreground/30 after:opacity-0 group-hover/gantt-bar:after:opacity-100 group-focus-visible/gantt-bar:after:opacity-100",
  }
  const content = (
    <>
      {task.icon && (
        <span
          className={cn(
            "centered icons-12 size-5 shrink-0 rounded-xs",
            task.color ? `hue-${task.color} bg-hue-soft text-hue-solid` : "bg-muted text-muted-foreground"
          )}
        >
          {task.icon}
        </span>
      )}
      <span className="flex take-rest items-baseline gap-1">
        <span className="max-w-full shrink-0 truncate font-medium">{task.title}</span>
        {task.detail && <span className="min-w-0 truncate text-muted-foreground">· {task.detail}</span>}
      </span>
      <span className="sr-only">, {describe(span)}</span>
      {onChange && (
        <>
          <span {...handle} data-edge="start" className={cn(handle.className, "start-0 after:start-0.5")} />
          <span {...handle} data-edge="end" className={cn(handle.className, "end-0 after:end-0.5")} />
        </>
      )}
    </>
  )
  if (!onSelect && !onChange) return <div {...shared}>{content}</div>
  return (
    <button
      type="button"
      {...shared}
      aria-pressed={onSelect ? selected : undefined}
      aria-describedby={hint}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      onClick={() => {
        // The click that ends a drag is not a click on the bar.
        if (!dragged.current) onSelect?.(task.id)
        dragged.current = false
      }}
    >
      {content}
    </button>
  )
}

/** One dashed button that follows the pointer along the last row. With the keyboard the arrow keys move it. */
function GanttCreate({
  days,
  dayWidth,
  onCreate,
  name,
}: {
  days: Date[]
  dayWidth: number
  onCreate: (day: Date) => void
  name: (day: Date) => string
}) {
  const [at, setAt] = React.useState(0)
  const go = (index: number) => setAt(Math.min(days.length - 1, Math.max(0, index)))
  return (
    <li
      data-slot="gantt-create"
      className="relative h-9"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
        go(Math.floor((rtl ? box.right - event.clientX : event.clientX - box.left) / dayWidth))
      }}
    >
      <button
        type="button"
        aria-label={name(days[at])}
        onClick={() => onCreate(days[at])}
        onKeyDown={(event) => {
          const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
          const by = { ArrowRight: forward, ArrowLeft: -forward }[event.key]
          if (!by) return
          event.preventDefault()
          go(at + by)
          event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })
        }}
        className="absolute top-1 centered icons-14 h-7 cursor-pointer rounded-md border border-dashed border-strong-border bg-background text-muted-foreground opacity-0 focus-glow focus-visible:opacity-100 in-[li:hover]:opacity-100"
        style={{ insetInlineStart: at * dayWidth, width: dayWidth - 1 }}
      >
        <Icon icon={Add01Icon} />
      </button>
    </li>
  )
}

export { Gantt }
