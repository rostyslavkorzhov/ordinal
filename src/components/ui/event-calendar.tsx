"use client"

import * as React from "react"
import {
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Calendar03Icon,
  SquareLock02Icon,
} from "@hugeicons/core-free-icons"

import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Dot } from "@/components/ui/dot"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Icon } from "@/components/ui/icon"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Spinner } from "@/components/ui/spinner"
import { Tooltip, TooltipContent, TooltipTrigger, TruncationTooltip } from "@/components/ui/tooltip"
import { useHydrated } from "@/hooks/use-hydrated"
import {
  addDays,
  addMinutes,
  daysBetween,
  daysFrom,
  minutesInto,
  sameDay,
  startOfDay,
  startOfWeek,
  weekNumber,
} from "@/lib/dates"
import {
  isLong,
  lastDay,
  layBlocks,
  layLanes,
  outsideHours,
  touches,
  type Block,
  type Lane,
  type Span,
} from "@/lib/event-layout"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

export type CalendarView = "year" | "month" | "week" | "day" | "agenda"

export interface CalendarPerson {
  name: string
  image?: string
  color?: Hue
}

export interface CalendarEvent extends Span {
  id: string
  title: string
  start: Date
  /** The moment it ends. For an event that takes whole days, the last day itself. */
  end: Date
  allDay?: boolean
  /** Names the kind of appointment. */
  color?: Hue
  /** Who it is with, shown as a face. */
  person?: CalendarPerson
  /** Where it stands: a dot with a word. */
  status?: { label: string; color: Hue }
  /** A place or a few words, after the time. */
  detail?: React.ReactNode
  /** A sentence or two, for the agenda. */
  description?: React.ReactNode
  /** It comes from elsewhere. Nobody can open or move it here. A text says where it comes from. */
  locked?: boolean | string
  /** A wider span it has to stay in, such as a delivery window. Shown while the pointer is on it. */
  window?: Span
}

export interface CalendarSlot extends Span {
  allDay: boolean
}

const calendarLabels = {
  today: "Today",
  previous: "Previous",
  next: "Next",
  view: "View",
  year: "Year",
  month: "Month",
  week: "Week",
  day: "Day",
  agenda: "Agenda",
  allDay: "All day",
  showAll: "Show all entries that take the whole day",
  showFewer: "Show fewer entries that take the whole day",
  loading: "Loading entries",
  emptyTitle: "Nothing planned",
  emptyText: "There are no entries in these 30 days.",
  locked: "Locked",
  weekNumber: (week: number) => `W${week}`,
  more: (count: number) => `${count} more`,
  events: (count: number) => (count === 1 ? "1 event" : `${count} events`),
  part: (day: number, days: number) => `Day ${day}/${days}`,
  before: (time: string) => `Before ${time}`,
  after: (time: string) => `After ${time}`,
  duration: (minutes: number) =>
    minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h${minutes % 60 ? ` ${minutes % 60}m` : ""}`,
  moved: (title: string, when: string) => `${title}, moved to ${when}`,
  range: (from: string, to: string) => `${from} to ${to}`,
}

const VIEWS: CalendarView[] = ["year", "month", "week", "day", "agenda"]
const LETTERS: Record<CalendarView, string> = { year: "Y", month: "M", week: "W", day: "D", agenda: "A" }
/** Entries start and end on a quarter of an hour. */
const SNAP = 15
const AGENDA_DAYS = 30
/** The slot that is being drawn is laid out like an entry with this name. */
const DRAWN = "drawn slot"

interface CalendarContextValue {
  events: CalendarEvent[]
  /** A slot that is being drawn, or that a form is open for. */
  slot: CalendarSlot | null
  today: Date
  now: Date
  locale: string
  hourCycle: "h12" | "h23"
  hours: [number, number]
  startHour?: number
  selectedId: string | null
  draggingId: string | null
  select: (event: CalendarEvent) => void
  details?: (event: CalendarEvent) => React.ReactNode
  editable: boolean
  grab: (event: CalendarEvent, pointer: React.PointerEvent, edge?: "start" | "end") => void
  onKeyDown: (event: CalendarEvent, key: React.KeyboardEvent) => void
  openDay: (day: Date) => void
  /** Draws a slot over the free places of a view. */
  draw?: (pointer: React.PointerEvent) => void
  create?: (slot: CalendarSlot) => void
  labels: typeof calendarLabels
}

/** What an `EventItem` goes by on its own, in a list or a hover card. */
const standalone: CalendarContextValue = {
  events: [],
  slot: null,
  today: new Date(0),
  now: new Date(0),
  locale: "en",
  hourCycle: "h12",
  hours: [0, 24],
  selectedId: null,
  draggingId: null,
  select: () => {},
  editable: false,
  grab: () => {},
  onKeyDown: () => {},
  openDay: () => {},
  labels: calendarLabels,
}
const CalendarContext = React.createContext(standalone)
const useCalendar = () => React.use(CalendarContext)

type Words = Pick<CalendarContextValue, "locale" | "hourCycle" | "labels">

const hourCycleOf = (locale: string): "h12" | "h23" =>
  new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hour12 ? "h12" : "h23"

/** 10:00 and 13:30, or 10am and 1:30pm. */
function formatTime(date: Date, { locale, hourCycle }: Pick<Words, "locale" | "hourCycle">) {
  if (hourCycle === "h23") return date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hourCycle })
  const minute = date.getMinutes() ? "2-digit" : undefined
  const time = date.toLocaleTimeString(locale, { hour: "numeric", minute, hourCycle })
  return locale.startsWith("en") ? time.replace(/\s/g, "").toLowerCase() : time
}

/** The hours down the side: 09:00 or 9 AM. */
const formatHour = (hour: number, { locale, hourCycle }: Pick<Words, "locale" | "hourCycle">) =>
  new Date(2000, 0, 1, hour).toLocaleTimeString(
    locale,
    hourCycle === "h23" ? { hour: "2-digit", minute: "2-digit", hourCycle } : { hour: "numeric", hourCycle }
  )

/** The day and the time in full words, with who it is with. For screen readers. */
function describe(event: CalendarEvent, words: Words) {
  const { labels, locale } = words
  const day = (date: Date) => date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })
  const last = lastDay(event)
  const time = (date: Date) => formatTime(date, words)
  const when = event.allDay
    ? sameDay(event.start, last)
      ? `${day(event.start)}, ${labels.allDay}`
      : labels.range(day(event.start), day(last))
    : isLong(event)
      ? labels.range(`${day(event.start)}, ${time(event.start)}`, `${day(event.end)}, ${time(event.end)}`)
      : `${day(event.start)}, ${labels.range(time(event.start), time(event.end))}`
  return [when, event.person?.name, event.status?.label, event.locked && labels.locked].filter(Boolean).join(", ")
}

/** The time, checked twice a minute for the line in the day and week views. */
function useNow(fixed?: Date) {
  const [now, setNow] = React.useState(() => fixed ?? new Date())
  React.useEffect(() => {
    if (fixed) return
    const timer = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(timer)
  }, [fixed])
  return fixed ?? now
}

/** Keeps a value inside the component unless it is passed from outside. */
function useOwn<T>(value: T | undefined, initial: T, onChange?: (value: T) => void) {
  const [own, setOwn] = React.useState(initial)
  return [
    value ?? own,
    (next: T) => {
      setOwn(next)
      onChange?.(next)
    },
  ] as const
}

/** Follows the pointer until it is let go. Escape gives up. `end` hears whether it moved and was not given up. */
function follow(
  start: React.PointerEvent,
  on: { move: (pointer: PointerEvent) => void; end: (keep: boolean) => void }
) {
  let moved = false
  // Letting go after a drag is also a click. That one opens nothing and adds nothing.
  const swallow = (click: MouseEvent) => click.stopPropagation()
  const swallowClick = () => {
    window.addEventListener("click", swallow, true)
    setTimeout(() => window.removeEventListener("click", swallow, true))
  }
  const move = (pointer: PointerEvent) => {
    moved ||= Math.hypot(pointer.clientX - start.clientX, pointer.clientY - start.clientY) >= 4
    if (moved) on.move(pointer)
  }
  const stop = (keep: boolean) => {
    window.removeEventListener("pointermove", move)
    window.removeEventListener("pointerup", drop)
    window.removeEventListener("pointercancel", cancel)
    window.removeEventListener("keydown", escape, true)
    on.end(keep && moved)
  }
  const drop = () => {
    if (moved) swallowClick()
    stop(true)
  }
  const cancel = () => stop(false)
  const escape = (key: KeyboardEvent) => {
    if (key.key !== "Escape") return
    key.stopPropagation()
    if (moved) window.addEventListener("pointerup", swallowClick, { once: true })
    stop(false)
  }
  window.addEventListener("pointermove", move)
  window.addEventListener("pointerup", drop)
  window.addEventListener("pointercancel", cancel)
  window.addEventListener("keydown", escape, true)
}

/** The day under the pointer, and the minute in views that have hours. */
function locate(point: { clientX: number; clientY: number }) {
  const cell = document
    .elementsFromPoint(point.clientX, point.clientY)
    .find((element): element is HTMLElement => element instanceof HTMLElement && element.dataset.day !== undefined)
  if (!cell) return null
  const box = cell.getBoundingClientRect()
  const [from, to] = (cell.dataset.hours ?? "").split("-").map(Number)
  return {
    day: new Date(Number(cell.dataset.day)),
    minutes: cell.dataset.hours ? (from + ((point.clientY - box.top) / box.height) * (to - from)) * 60 : null,
  }
}

type Place = NonNullable<ReturnType<typeof locate>>

/** From the quarter of an hour where the pointer went down to the one it is on now. Or from day to day. */
function slotBetween(from: Place, to: Place): CalendarSlot {
  if (from.minutes === null || to.minutes === null) {
    const [start, end] = from.day <= to.day ? [from.day, to.day] : [to.day, from.day]
    return { start, end, allDay: true }
  }
  const quarter = (minutes: number) => Math.floor(minutes / SNAP) * SNAP
  const [first, last] = [quarter(from.minutes), quarter(to.minutes)].sort((a, b) => a - b)
  return { start: addMinutes(from.day, first), end: addMinutes(from.day, last + SNAP), allDay: false }
}

/**
 * Turns the months with the wheel, if nothing else here wants to scroll: not the page and no list in a cell. On a page
 * that scrolls it takes Ctrl or Cmd.
 */
function useWheel(ref: React.RefObject<HTMLElement | null>, on: boolean, onTurn: (direction: 1 | -1) => void) {
  const turn = React.useEffectEvent(onTurn)
  React.useEffect(() => {
    const element = ref.current
    if (!on || !element) return
    let way = 0
    let last = 0
    let turned = 0
    const wheel = (event: WheelEvent) => {
      if (event.defaultPrevented || !event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      const scrolls = (box: Element | null) => box !== null && box.scrollHeight > box.clientHeight + 1
      for (let box = event.target as Element | null; box && box !== element; box = box.parentElement)
        if (scrolls(box) && /auto|scroll/.test(getComputedStyle(box).overflowY)) return
      if (event.shiftKey || (event.ctrlKey || event.metaKey) !== scrolls(document.scrollingElement)) return
      event.preventDefault()
      const step = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1)
      way = event.timeStamp - last > 180 || way * step < 0 ? step : way + step
      last = event.timeStamp
      if (Math.abs(way) < 600 || event.timeStamp - turned < 700) return
      turned = event.timeStamp
      turn(way > 0 ? 1 : -1)
      way = 0
    }
    element.addEventListener("wheel", wheel, { passive: false })
    return () => element.removeEventListener("wheel", wheel)
  }, [ref, on])
}

export interface EventCalendarProps extends Omit<React.ComponentProps<"div">, "children" | "onSelect" | "slot"> {
  events: CalendarEvent[]
  /** The day the view is built around. */
  date?: Date
  defaultDate?: Date
  onDateChange?: (date: Date) => void
  view?: CalendarView
  defaultView?: CalendarView
  /** Runs when somebody picks another view. */
  onViewChange?: (view: CalendarView) => void
  /** The views people can choose: `year`, `month`, `week`, `day`, `agenda`. */
  views?: CalendarView[]
  /** The entry that is open next to the calendar. */
  selectedId?: string | null
  /** Runs when somebody opens an entry. */
  onSelect?: (event: CalendarEvent) => void
  /** Lets people move events with the pointer or with Alt and the arrow keys, and change when they end. */
  onEventChange?: (event: CalendarEvent, span: Span) => void
  /** Called with the slot that was clicked or drawn. */
  onCreate?: (slot: CalendarSlot) => void
  /** Keeps a slot marked while the form for a new entry is open. */
  slot?: CalendarSlot | null
  /** Shown in a card while the pointer rests on an event, instead of its title and time. */
  details?: (event: CalendarEvent) => React.ReactNode
  /** A column after every week of a month, for a total. */
  weekAside?: { title: React.ReactNode; render: (days: Date[]) => React.ReactNode }
  /** 0 is Sunday, 1 Monday, 6 Saturday. */
  weekStartsOn?: 0 | 1 | 6
  /** Adds the number of the week to the title of a week. */
  weekNumbers?: boolean
  /** The hours of the day and week views, such as `[8, 18]`. What lies outside is listed above and below. */
  hours?: [number, number]
  /** Where the day and week views open. Without it, an hour before now or before the first entry. */
  startHour?: number
  /** `lanes` draws entries that take whole days as bars across them, `pile` as one per day with a number on it. */
  allDayLayout?: "lanes" | "pile"
  locale?: string
  /** `h12` writes 2pm, `h23` writes 14:00. Follows the locale unless it is set. */
  hourCycle?: "h12" | "h23"
  /** Where Y, M, W, D and A change the view: while the focus is in the calendar, or anywhere on the page. */
  letters?: "inside" | "page" | "off"
  /** Fixes the present, for examples and tests. */
  now?: Date
  /** Entries are on their way. */
  loading?: boolean
  /** The border and the round corners. Leave them out where the calendar fills a card or a page. */
  frame?: boolean
  /** Controls in front of the choice of views, such as a filter. */
  tools?: React.ReactNode
  /** Buttons at the end of the toolbar, such as the one for a new entry. */
  actions?: React.ReactNode
  labels?: Partial<typeof calendarLabels>
}

/** Events by day, week, month or year or as an agenda, with a toolbar. Give it a height: the days fill it. */
function EventCalendar({
  className,
  events,
  date: dateProp,
  defaultDate,
  onDateChange,
  view: viewProp,
  defaultView = "month",
  onViewChange,
  views = VIEWS,
  selectedId = null,
  onSelect,
  onEventChange,
  onCreate,
  slot = null,
  details,
  weekAside,
  weekStartsOn = 1,
  weekNumbers = true,
  hours = [0, 24],
  startHour,
  allDayLayout = "lanes",
  locale = "en",
  hourCycle = hourCycleOf(locale),
  letters = "inside",
  now: fixedNow,
  loading = false,
  frame = true,
  tools,
  actions,
  labels,
  ref,
  onBlur,
  ...props
}: EventCalendarProps) {
  const text = { ...calendarLabels, ...labels }
  const words = { locale, hourCycle, labels: text }
  const now = useNow(fixedNow)
  const today = startOfDay(now)
  const [date, setDate] = useOwn(dateProp, defaultDate ?? today, onDateChange)
  const [view, setView] = useOwn(viewProp, defaultView, onViewChange)
  const [draft, setDraft] = React.useState<(Span & { id: string }) | null>(null)
  const [drawn, setDrawn] = React.useState<CalendarSlot | null>(null)
  const [message, setMessage] = React.useState("")
  const hydrated = useHydrated()
  const root = React.useRef<HTMLDivElement>(null)
  const body = React.useRef<HTMLDivElement>(null)
  const todayLabel = React.useRef<HTMLSpanElement>(null)
  React.useImperativeHandle(ref, () => root.current!)

  // On another day an entry is a new element. Moved there with the keyboard, it gets the focus back.
  const carried = React.useRef<string | null>(null)
  React.useLayoutEffect(() => {
    if (carried.current && document.activeElement === document.body)
      root.current?.querySelector<HTMLElement>(`[data-event="${CSS.escape(carried.current)}"]`)?.focus()
  })

  const shown = draft ? events.map((event) => (event.id === draft.id ? { ...event, ...draft } : event)) : events
  const say = (event: CalendarEvent, span: Span) =>
    setMessage(text.moved(event.title, describe({ ...event, ...span }, words)))

  const grab = (event: CalendarEvent, pointer: React.PointerEvent, edge?: "start" | "end") => {
    // A finger scrolls the calendar. Moving events is for a mouse, a pen or the keyboard.
    if (!onEventChange || event.locked || pointer.button !== 0 || pointer.pointerType === "touch") return
    const origin = locate(pointer)
    if (!origin) return
    let span: Span | null = null
    follow(pointer, {
      move: (next) => {
        const at = locate(next)
        if (!at) return
        const days = daysBetween(origin.day, at.day)
        const minutes =
          origin.minutes === null || at.minutes === null ? 0 : Math.round((at.minutes - origin.minutes) / SNAP) * SNAP
        const shift = (moment: Date) => addMinutes(addDays(moment, days), minutes)
        if (!edge) span = { start: shift(event.start), end: shift(event.end) }
        else if (edge === "end") {
          const end = addMinutes(event.end, minutes)
          const least = addMinutes(event.start, SNAP)
          span = { start: event.start, end: end > least ? end : least }
        } else {
          const start = addMinutes(event.start, minutes)
          const most = addMinutes(event.end, -SNAP)
          span = { start: start < most ? start : most, end: event.end }
        }
        setDraft({ id: event.id, ...span })
      },
      end: (keep) => {
        setDraft(null)
        if (!keep || !span) return
        onEventChange(event, span)
        say(event, span)
      },
    })
  }

  const draw = (pointer: React.PointerEvent) => {
    if (pointer.target !== pointer.currentTarget || pointer.button !== 0 || pointer.pointerType === "touch") return
    const origin = locate(pointer)
    if (!origin) return
    let next: CalendarSlot | null = null
    follow(pointer, {
      move: (moved) => {
        const at = locate(moved)
        // Hours stay on the day where they began.
        if (!at || (origin.minutes !== null && (at.minutes === null || !sameDay(at.day, origin.day)))) return
        next = slotBetween(origin, at)
        setDrawn(next)
      },
      end: (keep) => {
        setDrawn(null)
        if (keep && next) onCreate?.(next)
      },
    })
  }

  const onKeyDown = (event: CalendarEvent, key: React.KeyboardEvent) => {
    if (!onEventChange || event.locked || !key.altKey) return
    const timed = (view === "day" || view === "week") && !event.allDay
    const forward = getComputedStyle(key.currentTarget).direction === "rtl" ? -1 : 1
    const [days, minutes] =
      {
        ArrowLeft: [-forward, 0],
        ArrowRight: [forward, 0],
        ArrowUp: timed ? [0, -SNAP] : [-7, 0],
        ArrowDown: timed ? [0, SNAP] : [7, 0],
      }[key.key] ?? []
    if (days === undefined || minutes === undefined) return
    key.preventDefault()
    const shift = (moment: Date) => addMinutes(addDays(moment, days), minutes)
    const end = shift(event.end)
    // With Shift the start stays and only the end moves.
    const span = key.shiftKey
      ? { start: event.start, end: end > event.start ? end : event.end }
      : { start: shift(event.start), end }
    onEventChange(event, span)
    say(event, span)
    carried.current = event.id
    if (daysBetween(date, span.start)) setDate(startOfDay(span.start))
  }

  const step = (direction: 1 | -1) =>
    setDate(
      {
        year: () => new Date(date.getFullYear() + direction, 0, 1),
        month: () => new Date(date.getFullYear(), date.getMonth() + direction, 1),
        week: () => addDays(date, 7 * direction),
        day: () => addDays(date, direction),
        agenda: () => addDays(date, AGENDA_DAYS * direction),
      }[view]()
    )
  useWheel(body, hydrated && view === "month", step)

  const onLetter = React.useEffectEvent((key: KeyboardEvent) => {
    const from = key.target as HTMLElement
    if (letters === "off" || key.altKey || key.ctrlKey || key.metaKey || key.defaultPrevented) return
    if (from.matches("input, textarea, select, [contenteditable=true]")) return
    if (letters === "inside" && !root.current?.contains(from)) return
    const next = views.find((name) => LETTERS[name] === key.key.toUpperCase())
    if (next) setView(next)
  })
  React.useEffect(() => {
    document.addEventListener("keydown", onLetter)
    return () => document.removeEventListener("keydown", onLetter)
  }, [])

  const surface = cn(
    "@container/calendar vstack min-h-0 w-full min-w-0 cursor-default overflow-hidden ground-background [--event-gap:4px] [--event-height:24px] [--gutter:3.5rem] [--hour-label-height:24px] [--week-cells-height:64px]",
    frame && "rounded-3xl border",
    className
  )
  // Nine o'clock on a server is another time than nine o'clock here, so the entries wait for the browser.
  if (!hydrated) return <div data-slot="event-calendar" aria-busy className={surface} {...props} />

  return (
    <CalendarContext
      value={{
        events: shown,
        slot: drawn ?? slot,
        today,
        now,
        locale,
        hourCycle,
        hours,
        startHour,
        selectedId,
        draggingId: draft?.id ?? null,
        select: (event) => !event.locked && onSelect?.(event),
        details,
        editable: Boolean(onEventChange),
        grab,
        onKeyDown,
        openDay: (day) => {
          setDate(day)
          if (views.includes("day")) setView("day")
        },
        draw: onCreate && draw,
        create: onCreate,
        labels: text,
      }}
    >
      <div
        ref={root}
        onBlur={(event) => {
          carried.current = null
          onBlur?.(event)
        }}
        data-slot="event-calendar"
        data-view={view}
        aria-busy={loading || undefined}
        className={surface}
        {...props}
      >
        <div data-slot="calendar-toolbar" className="ends shrink-0 flex-wrap gap-2 bg-background p-3">
          <div className="hstack min-w-0 gap-1">
            <TruncationTooltip targetRef={todayLabel}>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="@max-[30rem]/calendar:aspect-square @max-[30rem]/calendar:p-0!"
                    onClick={() => setDate(today)}
                  />
                }
              >
                <Icon icon={Calendar03Icon} className="@min-[30rem]/calendar:hidden" />
                <span ref={todayLabel} className="@max-[30rem]/calendar:sr-only">
                  {text.today}
                </span>
              </TooltipTrigger>
              <TooltipContent>{text.today}</TooltipContent>
            </TruncationTooltip>
            <div className="hstack @2xl/calendar:gap-1">
              <Button variant="ghost" size="icon-sm" aria-label={text.previous} onClick={() => step(-1)}>
                <Icon flip icon={ArrowLeft01Icon} />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label={text.next} onClick={() => step(1)}>
                <Icon flip icon={ArrowRight01Icon} />
              </Button>
            </div>
            <h2 aria-live="polite" className="truncate text-sm font-semibold">
              <bdi>
                <Title view={view} date={date} weekStartsOn={weekStartsOn} weekNumbers={weekNumbers} />
              </bdi>
            </h2>
            {loading && <Spinner size="xs" label={text.loading} className="ms-1 text-muted-foreground" />}
          </div>
          <div className="ms-auto hstack gap-2">
            {tools}
            {views.length > 1 && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="sm" aria-label={`${text.view}: ${text[view]}`} className="gap-1.5" />
                  }
                >
                  <span className="@max-[30rem]/calendar:hidden">{text[view]}</span>
                  <span className="@min-[30rem]/calendar:hidden">{text[view].charAt(0).toUpperCase()}</span>
                  <Icon icon={ArrowDown01Icon} className="-me-1 opacity-60" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-32">
                  {VIEWS.filter((name) => views.includes(name)).map((name) => (
                    <DropdownMenuItem
                      key={name}
                      aria-current={name === view ? "true" : undefined}
                      onClick={() => setView(name)}
                    >
                      {text[name]}
                      {letters !== "off" && <DropdownMenuShortcut>{LETTERS[name]}</DropdownMenuShortcut>}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {actions}
          </div>
        </div>
        <div ref={body} className="vstack min-h-0 flex-1">
          {view === "year" && (
            <YearView
              year={date.getFullYear()}
              weekStartsOn={weekStartsOn}
              onOpenMonth={(month) => {
                setDate(month)
                if (views.includes("month")) setView("month")
              }}
            />
          )}
          {view === "month" && <MonthView date={date} weekStartsOn={weekStartsOn} weekAside={weekAside} />}
          {view === "week" && (
            <TimeView view="week" days={daysFrom(startOfWeek(date, weekStartsOn), 7)} allDayLayout={allDayLayout} />
          )}
          {view === "day" && <TimeView view="day" days={[startOfDay(date)]} allDayLayout={allDayLayout} />}
          {view === "agenda" && <AgendaView days={daysFrom(startOfDay(date), AGENDA_DAYS)} />}
        </div>
        <span role="status" className="sr-only">
          {message}
        </span>
      </div>
    </CalendarContext>
  )
}

/** What the toolbar says: 2026, September 2026, 14–20 Sept · W38, Thu, 17 September 2026 or Sept–Oct 2026. */
function Title({
  view,
  date,
  weekStartsOn,
  weekNumbers,
}: {
  view: CalendarView
  date: Date
  weekStartsOn: number
  weekNumbers: boolean
}) {
  const { locale, labels } = useCalendar()
  const write = (options: Intl.DateTimeFormatOptions, to?: Date) => {
    const format = new Intl.DateTimeFormat(locale, options)
    return to ? format.formatRange(date, to) : format.format(date)
  }
  if (view === "year") return write({ year: "numeric" })
  if (view === "day")
    return (
      <>
        <span className="@max-xl/calendar:hidden">
          {write({ weekday: "short", day: "numeric", month: "long", year: "numeric" })}
        </span>
        <span className="@xl/calendar:hidden">{write({ day: "numeric", month: "short", year: "numeric" })}</span>
      </>
    )
  if (view === "week") {
    const [from, to] = [startOfWeek(date, weekStartsOn), addDays(startOfWeek(date, weekStartsOn), 6)]
    const year = from.getFullYear() === to.getFullYear() ? undefined : "numeric"
    const range = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year }).formatRange(from, to)
    if (!weekNumbers) return range
    return (
      <>
        {range}
        <span className="@max-[30rem]/calendar:hidden">{` · ${labels.weekNumber(weekNumber(date, weekStartsOn))}`}</span>
      </>
    )
  }
  const last = addDays(date, AGENDA_DAYS - 1)
  if (view === "agenda" && last.getMonth() !== date.getMonth()) return write({ month: "short", year: "numeric" }, last)
  return write({ month: "long", year: "numeric" })
}

/** In a view of days an entry has a thin wash of its colour, over the ground of the page. What is over steps back. */
const wash = [
  "bg-background bg-linear-to-r from-hue-solid/12 to-hue-solid/12 text-hue-tint-foreground hover:from-hue-solid/18 hover:to-hue-solid/18",
  "data-past:not-hover:from-hue-solid/6 data-past:not-hover:to-hue-solid/6",
]
/** What comes from elsewhere is grey and has a lock. */
const foreign = "cursor-default bg-muted text-muted-foreground data-past:not-hover:bg-band"

function Face({ person }: { person: CalendarPerson }) {
  return (
    <Avatar size="xs" color={person.color} aria-hidden className="shrink-0">
      {person.image && <AvatarImage src={person.image} />}
      <AvatarFallback>{initials(person.name)}</AvatarFallback>
    </Avatar>
  )
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .filter((_, index, all) => index === 0 || index === all.length - 1)
    .join("")
    .toUpperCase()

/** Title, day, time and length. For the window that opens on an entry. */
function EventSummary({ event }: { event: CalendarEvent }) {
  const { labels, ...words } = useCalendar()
  const day = (date: Date) =>
    date.toLocaleDateString(words.locale, { weekday: "short", day: "numeric", month: "short" })
  const last = lastDay(event)
  const minutes = (event.end.getTime() - event.start.getTime()) / 60_000
  return (
    <div className="vstack w-full min-w-0 gap-0.5">
      <span className="hstack min-w-0 gap-1.5 font-medium wrap-break-word">
        <span className="min-w-0">{event.title}</span>
        {event.status && <Dot color={event.status.color} aria-label={event.status.label} />}
      </span>
      <span className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5 small-print">
        <span className="shrink-0">
          {sameDay(event.start, last) ? day(event.start) : `${day(event.start)} – ${day(last)}`}
        </span>
        <span className="shrink-0 opacity-40">·</span>
        <span className="shrink-0">
          {event.allDay ? labels.allDay : `${formatTime(event.start, words)} – ${formatTime(event.end, words)}`}
        </span>
        {!event.allDay && !isLong(event) && minutes > 0 && (
          <span className="shrink-0 tabular-nums">· {labels.duration(minutes)}</span>
        )}
      </span>
    </div>
  )
}

/** How many lines of 16px the title of a block gets. 0 puts title and time on one line. */
function titleLines(minutes: number, face: boolean) {
  const inside = (minutes / 60) * 64 - 4 - 10
  return inside < (face ? 18 : 16) + 16 ? 0 : Math.min(minutes >= 120 ? 3 : 2, Math.floor((inside - 16) / 16))
}

/** One entry. `bar` fills a row of a month, `block` a piece of a day, `detail` a line in the agenda or in a list. */
function EventItem({
  className,
  event,
  appearance = "bar",
  showTime,
  part,
  end,
  locale,
  ...props
}: Omit<React.ComponentProps<"button">, "children" | "part"> & {
  event: CalendarEvent
  /** `bar` is one line, `block` a piece of a day, `detail` has its time below the title. */
  appearance?: "bar" | "block" | "detail"
  /** Writes the time in front of the title of a bar. Without it, entries of one day get it where there is room. */
  showTime?: boolean
  /** The second of three days, for an entry that comes back every day. */
  part?: { day: number; days: number }
  /** What stands at the end of the first line instead of the face. */
  end?: React.ReactNode
  /** The language of the times, outside a calendar. */
  locale?: string
}) {
  const around = useCalendar()
  const calendar = locale ? { ...around, locale, hourCycle: hourCycleOf(locale) } : around
  // The server may live in another time zone. A new key writes the time once more in the browser.
  const hydrated = useHydrated()
  const place = hydrated ? "browser" : "server"
  const selected = calendar.selectedId === event.id
  const color = event.color ?? "gray"
  const past = (event.allDay ? addDays(startOfDay(event.end), 1) : event.end) < calendar.now
  const times = event.allDay
    ? [calendar.labels.allDay]
    : [formatTime(event.start, calendar), `– ${formatTime(event.end, calendar)}`]
  if (part) times.push(`· ${calendar.labels.part(part.day, part.days)}`)
  const lines = titleLines((event.end.getTime() - event.start.getTime()) / 60_000, Boolean(event.person))
  // In a narrow piece of a day the face leaves, so that a word does not have to break.
  const face =
    end ??
    (event.person && (
      <span className="contents @max-[6.75rem]/entry:hidden">
        <Face person={event.person} />
      </span>
    ))
  const lock = event.locked && <Icon icon={SquareLock02Icon} className="size-2.5 shrink-0" />
  const source = typeof event.locked === "string" && event.locked

  const button = (
    <button
      type="button"
      data-slot="event-item"
      data-event={event.id}
      data-past={past || undefined}
      data-selected={selected || undefined}
      data-dragging={calendar.draggingId === event.id || undefined}
      aria-disabled={event.locked ? true : undefined}
      aria-pressed={calendar.selectedId === null || event.locked ? undefined : selected}
      onClick={() => calendar.select(event)}
      onPointerDown={appearance === "detail" ? undefined : (pointer) => calendar.grab(event, pointer)}
      onKeyDown={(key) => calendar.onKeyDown(event, key)}
      className={cn(
        "flex w-full min-w-0 cursor-pointer text-start transition outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
        appearance === "detail"
          ? "flex-col gap-0.5 row-ground px-3 py-2 data-past:text-muted-foreground"
          : "overflow-hidden rounded-sm border border-ground font-medium data-dragging:cursor-grabbing data-dragging:shadow-raised data-linked:ring-2 data-linked:ring-ring/50 data-selected:ring-2 data-selected:ring-interactive/50",
        event.locked ? "cursor-default" : `hue-${color}`,
        appearance !== "detail" && (event.locked ? foreign : wash),
        appearance === "bar" && "h-(--event-height,24px) items-center gap-1 px-1 text-[10px] sm:px-2 sm:text-xs",
        appearance === "block" && "size-full px-1.5 py-1 text-[10px]/4 sm:text-xs/4",
        appearance === "block" && (lines === 0 ? "items-center gap-1" : "flex-col"),
        className
      )}
      {...props}
    >
      {appearance === "bar" && (
        <>
          <span className="hstack take-rest gap-1">
            <span dir="auto" className="min-w-0 truncate text-match-parent">
              {(showTime ?? !isLong(event)) && (
                <span
                  key={place}
                  aria-hidden
                  suppressHydrationWarning
                  className={cn("font-normal opacity-70 sm:text-[11px]", !showTime && "@max-5xl/calendar:hidden")}
                >
                  {formatTime(event.start, calendar)}{" "}
                </span>
              )}
              {event.title}
            </span>
            {lock}
          </span>
          {isLong(event) ? face : <span className="contents @max-lg/calendar:hidden">{face}</span>}
        </>
      )}
      {appearance === "block" && lines === 0 && (
        <>
          <span className="flex h-lh take-rest flex-wrap overflow-hidden">
            <span dir="auto" className="min-w-1/2 grow basis-0 truncate text-match-parent">
              {event.title}
            </span>
            {times.map((time) => (
              <span key={time} aria-hidden className="ms-1 whitespace-nowrap opacity-70">
                {time}
              </span>
            ))}
          </span>
          {lock}
          {face}
        </>
      )}
      {appearance === "block" && lines > 0 && (
        <>
          <span className="flex min-h-0 w-full min-w-0 items-start gap-1">
            <span
              className="line-clamp-(--title-lines) max-h-full take-rest break-words"
              style={{ "--title-lines": event.locked ? 1 : lines } as React.CSSProperties}
            >
              {/* A dir of its own would put the dots behind the edge. */}
              <bdi>{event.title}</bdi>
            </span>
            {lock && <span className="hstack h-lh">{lock}</span>}
            {face}
          </span>
          {/* What does not fit on the line disappears as a whole: first the end, then the start. */}
          <span
            aria-hidden
            className="flex h-lh w-full min-w-0 shrink-0 flex-wrap gap-x-1 overflow-hidden font-normal opacity-70 sm:text-[11px]"
          >
            {times.map((time) => (
              <span key={time} className="whitespace-nowrap">
                {time}
              </span>
            ))}
          </span>
          {/* It takes the place of a second line of the title. */}
          {source && lines > 1 && (
            <span dir="auto" className="w-full truncate text-match-parent font-normal opacity-70 sm:text-[11px]">
              {source}
            </span>
          )}
        </>
      )}
      {appearance === "detail" && (
        <>
          <span className="hstack w-full min-w-0 gap-2 text-sm font-medium">
            <span
              aria-hidden
              className={cn("size-2 shrink-0 rounded-[3px]", event.locked ? "bg-strong-border" : "bg-hue-solid")}
            />
            <span dir="auto" className="take-rest truncate text-match-parent">
              {event.title}
            </span>
            {lock && <span className="hstack text-muted-foreground">{lock}</span>}
            {face}
          </span>
          <span key={place} suppressHydrationWarning className="ps-4 small-print tabular-nums">
            <span aria-hidden>{times.join(" ")}</span>
            {(event.detail || source) && ` · ${event.detail ?? source}`}
          </span>
          {event.description && (
            <span dir="auto" className="ps-4 pt-0.5 text-match-parent text-xs">
              {event.description}
            </span>
          )}
        </>
      )}
      <span key={`${place} in full`} suppressHydrationWarning className="sr-only">
        {`, ${describe(event, calendar)}`}
      </span>
    </button>
  )
  if (appearance === "detail" || calendar.draggingId || around === standalone) return button
  return calendar.details ? (
    <HoverCard>
      <HoverCardTrigger delay={200} closeDelay={100} render={button} />
      <HoverCardContent
        data-slot="event-details"
        side="inline-end"
        align="start"
        alignOffset={0}
        sideOffset={8}
        className="w-80 max-w-[calc(100vw-2rem)] [--hovercard-padding:--spacing(4)]"
      >
        {calendar.details(event)}
      </HoverCardContent>
    </HoverCard>
  ) : (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent
        side="inline-end"
        align="start"
        sideOffset={8}
        className="vstack max-w-64 items-start gap-2 p-2.5 text-sm"
      >
        <EventSummary event={event} />
      </TooltipContent>
    </Tooltip>
  )
}

/** All entries behind a number, in a small window. The day stands on top, or the time if they share it. */
function EventList({ events, title, note }: { events: CalendarEvent[]; title: string; note?: string }) {
  const { labels, select, ...words } = useCalendar()
  return (
    <PopoverContent
      data-slot="timed-event-stack-popover"
      variant="flush"
      side="inline-end"
      align="start"
      sideOffset={8}
      className="w-80 max-w-[calc(100vw-2rem)]"
    >
      <div className="shrink-0 px-3.5 pt-3 pb-1">
        <div className="ends min-w-0 items-baseline gap-3">
          <PopoverTitle className="min-w-0 truncate text-sm">{title}</PopoverTitle>
          <span className="shrink-0 small-print">{labels.events(events.length)}</span>
        </div>
        {note && <div className="small-print tabular-nums">{note}</div>}
      </div>
      <ScrollArea className="vstack min-h-0 flex-1" viewportClassName="h-auto min-h-0 flex-1">
        <ul className="vstack p-1">
          {events.map((event) => (
            <li key={event.id}>
              <Button
                variant="ghost"
                aria-disabled={event.locked ? true : undefined}
                onClick={() => select(event)}
                className="h-auto w-full flex-col items-start justify-start gap-0 rounded-md border-0 px-2.5 py-2 text-start whitespace-normal focus-line focus-visible:ring-0"
              >
                <span className="line-clamp-2 w-full text-sm leading-snug font-medium">{event.title}</span>
                {!note && (
                  <span className="small-print font-normal tabular-nums">
                    {event.allDay
                      ? labels.allDay
                      : `${formatTime(event.start, words)} – ${formatTime(event.end, words)}`}
                  </span>
                )}
                {(event.status || event.person) && (
                  <span className="mt-1.5 hstack min-w-0 flex-wrap gap-x-3 gap-y-1 text-xs font-normal">
                    {event.status && (
                      <span className="hstack gap-1.5">
                        <Dot color={event.status.color} />
                        {event.status.label}
                      </span>
                    )}
                    {event.person && (
                      <span className="hstack min-w-0 gap-1.5">
                        <Face person={event.person} />
                        <span className="truncate">{event.person.name}</span>
                      </span>
                    )}
                  </span>
                )}
              </Button>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </PopoverContent>
  )
}

/** Several entries in one place: the first one, with the faces or the number of all of them. */
function EventPile({
  events,
  title,
  note,
  children,
}: {
  events: CalendarEvent[]
  title: string
  note?: string
  /** Draws the first one. It keeps the room free for what lies on it. */
  children: (end: React.ReactNode) => React.ReactNode
}) {
  const { labels } = useCalendar()
  const people = events
    .flatMap((event) => event.person ?? [])
    .filter((person, index, all) => all.findIndex((other) => other.name === person.name) === index)
  const faces = people.slice(0, 2)
  const rest = events.length - faces.length
  const room = faces.length === 1 ? "w-10" : faces.length === 2 && !rest ? "w-6.75" : "w-12"
  return (
    <div data-slot="timed-event-stack" className="relative size-full">
      {children(<span aria-hidden className={cn("h-4.5 shrink-0", room)} />)}
      <Popover>
        <PopoverTrigger
          openOnHover
          delay={150}
          closeDelay={100}
          className="absolute end-1 top-1 z-10 hstack h-4.5 cursor-pointer gap-1 rounded-sm text-3xs font-medium text-muted-foreground tabular-nums focus-glow after:absolute after:-inset-1"
        >
          <span className="sr-only">{`${labels.events(events.length)}, ${title}`}</span>
          {faces.length > 0 ? (
            <>
              <AvatarGroup
                edge="clip"
                // Half a pair of initials would only be noise, so behind the first face there is just a colour.
                className="has-[[data-slot=avatar][data-size=xs]]:[--avatar-overlap:9px] [&>:not(:last-child)_[data-slot=avatar-fallback]]:text-transparent"
              >
                {faces.map((person) => (
                  <Face key={person.name} person={person} />
                ))}
              </AvatarGroup>
              {rest > 0 && (
                <bdi aria-hidden className="px-0.5">
                  +{rest}
                </bdi>
              )}
            </>
          ) : (
            <span aria-hidden className="px-0.5">
              {labels.events(events.length)}
            </span>
          )}
        </PopoverTrigger>
        <EventList events={events} title={title} note={note} />
      </Popover>
    </div>
  )
}

/** The number of a day, 24px. Today it stands on red, the way the line for this minute is red. */
const dayMark =
  "inline-centered size-6 shrink-0 rounded-sm text-sm tabular-nums data-today:bg-now data-today:font-semibold data-today:text-now-foreground"

/** The day of a cell. It opens that day. */
function DayNumber({ day }: { day: Date }) {
  const { today, locale, openDay, events, labels } = useCalendar()
  const isToday = sameDay(day, today)
  return (
    <button
      type="button"
      data-slot="calendar-day-number"
      data-today={isToday || undefined}
      aria-current={isToday ? "date" : undefined}
      // The name contains what is written on the button, so that people can say it to open the day.
      aria-label={`${day.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })}, ${labels.events(events.filter((event) => touches(event, day)).length)}`}
      onClick={() => openDay(day)}
      className={cn(dayMark, "pointer-events-auto cursor-pointer focus-glow hover:bg-muted data-today:hover:bg-now/90")}
    >
      {day.getDate()}
    </button>
  )
}

/** The weekday with the number. Today is red. */
function DayHeading({ day }: { day: Date }) {
  const { today, locale } = useCalendar()
  const isToday = sameDay(day, today) || undefined
  return (
    <span
      data-slot="calendar-day-heading"
      data-today={isToday}
      aria-current={isToday && "date"}
      className="inline-hstack gap-1 text-sm whitespace-nowrap text-muted-foreground data-today:font-medium data-today:text-foreground"
    >
      <span>{day.toLocaleDateString(locale, { weekday: "short" })}</span>
      <span data-slot="calendar-day-number" data-today={isToday} className={dayMark}>
        {day.getDate()}
      </span>
    </span>
  )
}

/** How many event rows fit under the number of a day. All weeks are equally high, so measuring one is enough. */
function useRows() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [rows, setRows] = React.useState(3)
  React.useLayoutEffect(() => {
    const week = ref.current?.querySelector("[data-slot=month-week]")
    if (!week) return
    // 32px for the number, 4px below the last row and the line.
    const update = () => setRows(Math.max(1, Math.floor((week.clientHeight - 37) / 28)))
    const observer = new ResizeObserver(update)
    observer.observe(week)
    update()
    return () => observer.disconnect()
  }, [])
  return { ref, rows }
}

function MonthView({
  date,
  weekStartsOn,
  weekAside,
}: {
  date: Date
  weekStartsOn: number
  weekAside: EventCalendarProps["weekAside"]
}) {
  const { events, slot, locale } = useCalendar()
  const first = startOfWeek(new Date(date.getFullYear(), date.getMonth(), 1), weekStartsOn)
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0)
  const weeks = Array.from({ length: Math.ceil((daysBetween(first, last) + 1) / 7) }, (_, week) =>
    addDays(first, week * 7)
  )
  const { ref, rows } = useRows()
  const aside = cn("grid-cols-[minmax(0,1fr)]", weekAside && "@2xl/calendar:grid-cols-[minmax(0,7fr)_9rem]")
  const all: CalendarEvent[] = slot ? [{ id: DRAWN, title: "", ...slot }, ...events] : events
  return (
    <div ref={ref} data-slot="month-view" className="vstack min-h-0 flex-1 overflow-y-auto">
      <div className={cn("grid shrink-0 border-b border-border/70", aside)}>
        <div className="grid grid-cols-7">
          {daysFrom(first, 7).map((day) => (
            <div key={day.getDay()} className="truncate py-2 text-center text-sm text-muted-foreground">
              {day.toLocaleDateString(locale, { weekday: "short" })}
            </div>
          ))}
        </div>
        {weekAside && (
          <div
            data-slot="month-week-aside-header"
            className="truncate px-3 py-2 text-sm text-muted-foreground @max-2xl/calendar:hidden"
          >
            {weekAside.title}
          </div>
        )}
      </div>
      {weeks.map((week) => (
        <div
          key={week.getTime()}
          data-slot="month-week"
          className={cn(
            // Without a height from outside there is room for two, three or four entries a day.
            "group/week relative grid min-h-24 flex-[1_1_calc(37px+2*28px)] border-b border-border/70 last:border-b-0 sm:basis-[calc(37px+3*28px)] lg:basis-[calc(37px+4*28px)]",
            aside
          )}
        >
          <MonthWeek days={daysFrom(week, 7)} month={date.getMonth()} rows={rows} lanes={layLanes(all, week, 7)} />
          {weekAside && (
            <div
              data-slot="month-week-aside"
              className="vstack min-w-0 justify-end gap-1 border-s border-border/70 p-3 text-xs @max-2xl/calendar:hidden"
            >
              {weekAside.render(daysFrom(week, 7))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function MonthWeek({
  days,
  month,
  rows,
  lanes,
}: {
  days: Date[]
  month: number
  rows: number
  lanes: Lane<CalendarEvent>[]
}) {
  const { draw, create, locale } = useCalendar()
  const on = (index: number) => lanes.filter(({ from, to }) => from <= index && to >= index)
  const isFull = (index: number) => on(index).some(({ lane }) => lane >= rows)
  return (
    <div className="relative min-w-0">
      <div className="absolute inset-0 grid grid-cols-7">
        {days.map((day) => (
          <div
            key={day.getTime()}
            data-day={day.getTime()}
            data-slot="month-day"
            data-outside={day.getMonth() !== month || undefined}
            className="min-w-0 border-e border-border/70 last:border-e-0 data-outside:bg-muted/25"
            onPointerDown={draw}
            onClick={() => create?.({ start: day, end: day, allDay: true })}
          />
        ))}
      </div>
      <div className="pointer-events-none relative grid grid-cols-7 pt-2">
        {days.map((day) => (
          <div
            key={day.getTime()}
            data-outside={day.getMonth() !== month || undefined}
            className="h-6 px-0.5 data-outside:text-subtle-foreground @2xl/calendar:px-1"
          >
            <DayNumber day={day} />
          </div>
        ))}
      </div>
      <div className="pointer-events-none relative grid auto-rows-(--event-height) grid-cols-7 gap-y-(--event-gap) pt-(--event-gap) *:pointer-events-auto *:mx-0.5 @2xl/calendar:*:mx-1">
        {lanes.map(({ event, from, to, lane }) => {
          // A row that does not fit on any of its days goes behind "3 more".
          const full = days.some((_, index) => index >= from && index <= to && isFull(index))
          if (lane >= rows || (full && lane === rows - 1)) return null
          return (
            <div
              key={event.id}
              className="min-w-0"
              style={{ gridColumn: `${from + 1} / ${to + 2}`, gridRow: lane + 1 }}
            >
              {event.id === DRAWN ? (
                <div data-slot="calendar-slot" className="h-(--event-height) rounded-sm bg-interactive/15" />
              ) : (
                <EventItem
                  event={event}
                  className={cn(
                    daysBetween(event.start, days[0]) > 0 && "rounded-s-none",
                    daysBetween(days[6], lastDay(event)) > 0 && "rounded-e-none"
                  )}
                />
              )}
            </div>
          )
        })}
        {days.map((day, index) => {
          if (!isFull(index)) return null
          const here = on(index).filter(({ event }) => event.id !== DRAWN)
          return (
            <div key={day.getTime()} className="min-w-0" style={{ gridColumn: index + 1, gridRow: rows }}>
              <MoreEvents
                title={day.toLocaleDateString(locale, { weekday: "short", day: "numeric" })}
                events={here.map(({ event }) => event)}
                count={here.filter(({ lane }) => lane >= rows - 1).length}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** "+ 3 more" at the foot of a day, with all entries of that day behind it. */
function MoreEvents({ title, events, count }: { title: string; events: CalendarEvent[]; count: number }) {
  const { labels } = useCalendar()
  const popup = React.useRef<HTMLDivElement>(null)
  return (
    <Popover>
      <PopoverTrigger className="hstack h-(--event-height) w-full min-w-0 cursor-pointer overflow-hidden rounded-sm px-1 text-start text-[10px] text-muted-foreground focus-glow transition select-none hover:bg-muted hover:text-foreground sm:px-2 sm:text-xs">
        <bdi aria-hidden className="@2xl/calendar:hidden">
          + {count}
        </bdi>
        <bdi className="truncate @max-2xl/calendar:sr-only">+ {labels.more(count)}</bdi>
      </PopoverTrigger>
      <PopoverContent
        ref={popup}
        // On the first entry its tooltip would open at once, and Escape would only close that.
        initialFocus={popup}
        className="w-52 gap-2 [--event-height:24px] [--popover-padding:--spacing(3)]"
      >
        <PopoverTitle className="text-sm">{title}</PopoverTitle>
        <div className="vstack gap-1">
          {events.map((event) => (
            <EventItem key={event.id} event={event} />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

/** The words down the side of the day and week views. */
/** 10px on a phone, where seven days have to fit side by side. */
const tiny = "text-[10px] sm:text-xs"
const gutterText = `${tiny} flex justify-end text-end text-muted-foreground`
const gutterCell = "sticky start-0 z-10 border-e border-border/70 bg-background"

function TimeView({
  view,
  days,
  allDayLayout,
}: {
  view: "day" | "week"
  days: Date[]
  allDayLayout: "lanes" | "pile"
}) {
  const { events, hours, startHour, now, today, labels, ...words } = useCalendar()
  const content = React.useRef<HTMLDivElement>(null)
  const open = React.useEffectEvent(() => {
    const first = Math.min(
      ...days.flatMap((day) => layBlocks(events, day, hours).map(({ start }) => minutesInto(day, start) / 60))
    )
    const hour = days.some((day) => sameDay(day, today))
      ? now.getHours() - 1
      : Number.isFinite(first)
        ? Math.floor(first) - 1
        : 7
    const row = content.current?.querySelector<HTMLElement>(
      `[data-hour="${Math.max(hours[0], Math.min(hours[1] - 1, startHour ?? hour))}"]`
    )
    const scroller = content.current?.closest("[data-slot=scroll-area-viewport]")
    if (!row || !scroller || !content.current) return
    // The time is written on the line, half of it above. 12px more keep it out from under the heading.
    scroller.scrollTop = row.offsetTop - 12
    // A week that is wider than the screen opens with today next to the hours.
    const column = content.current.querySelector<HTMLElement>(`[data-day="${today.getTime()}"][data-hours]`)
    if (!column) return
    const backwards = getComputedStyle(scroller).direction === "rtl"
    const start = backwards ? content.current.clientWidth - column.offsetLeft - column.offsetWidth : column.offsetLeft
    if (start + column.offsetWidth > scroller.clientWidth)
      scroller.scrollLeft = (start - row.offsetWidth) * (backwards ? -1 : 1)
  })
  React.useLayoutEffect(() => open(), [])

  const columns = { gridTemplateColumns: `var(--gutter) repeat(${days.length}, minmax(0, 1fr))` }
  const long = events.filter((event) => event.allDay && days.some((day) => touches(event, day)))
  const outside = days.map((day) => outsideHours(events, day, hours))
  const wide = days.length > 1
  return (
    <ScrollArea
      data-slot={`${view}-view`}
      orientation="both"
      className={cn(
        "vstack min-h-0 flex-[1_1_52rem]",
        wide ? "@2xl/calendar:[--gutter:5rem]" : "border-t border-border/70 @2xl/calendar:[--gutter:6.5rem]"
      )}
      viewportClassName="min-h-0 flex-1 rounded-none"
    >
      <div ref={content} className={cn("relative", wide && "min-w-[calc(52rem-2px)]")}>
        <div className="sticky top-0 z-40 bg-background">
          {wide && (
            <div className="grid border-b border-border/70" style={columns}>
              <div aria-hidden className="sticky start-0 z-10 h-9 bg-background" />
              {days.map((day) => (
                <div key={day.getTime()} className="centered py-1 text-center">
                  <DayHeading day={day} />
                </div>
              ))}
            </div>
          )}
          {long.length > 0 && (
            <div className="border-b border-border/70 bg-background">
              {allDayLayout === "lanes" ? (
                <AllDayLanes days={days} columns={columns} events={long} />
              ) : (
                <AllDayPiles days={days} columns={columns} events={long} />
              )}
            </div>
          )}
          <OutsideHours
            side="before"
            label={labels.before(formatHour(hours[0], words))}
            days={days}
            columns={columns}
            events={outside.map(({ before }) => before)}
          />
        </div>
        <div className="grid" style={columns}>
          <div aria-hidden className="sticky start-0 z-30 border-e border-border/70 bg-background">
            {Array.from({ length: hours[1] - hours[0] }, (_, index) => hours[0] + index).map((hour, index) => (
              <div key={hour} data-hour={hour} className="relative h-(--week-cells-height)">
                {index > 0 && (
                  <span
                    className={cn(
                      gutterText,
                      "absolute inset-x-0 top-[calc(var(--hour-label-height)/-2)] h-(--hour-label-height) items-center pe-2 tabular-nums sm:pe-4"
                    )}
                  >
                    {formatHour(hour, words)}
                  </span>
                )}
              </div>
            ))}
          </div>
          {days.map((day) => (
            <DayColumn key={day.getTime()} day={day} />
          ))}
        </div>
        <OutsideHours
          side="after"
          label={labels.after(formatHour(hours[1], words))}
          days={days}
          columns={columns}
          events={outside.map(({ after }) => after)}
          className="sticky bottom-0 z-40"
        />
      </div>
    </ScrollArea>
  )
}

interface BandProps {
  days: Date[]
  columns: React.CSSProperties
}

/** Entries that take whole days, as bars across them. More than three rows fold up behind an arrow. */
function AllDayLanes({ days, columns, events }: BandProps & { events: CalendarEvent[] }) {
  const { draw, create, labels, locale } = useCalendar()
  const id = React.useId()
  const [expanded, setExpanded] = React.useState(false)
  const lanes = layLanes(events, days[0], days.length)
  const count = Math.max(...lanes.map(({ lane }) => lane + 1))
  const folds = count > 3
  const visible = folds && !expanded ? 2 : count
  const rows = visible + Number(visible < count)
  return (
    <div data-slot="all-day-lanes" data-expanded={(folds && expanded) || undefined} className="grid" style={columns}>
      <div className={cn(gutterCell, "vstack justify-between")}>
        <div className={cn(gutterText, "items-start ps-1 pe-2 pt-2 wrap-anywhere sm:ps-2 sm:pe-4", !folds && "pb-2")}>
          {labels.allDay}
        </div>
        {folds && (
          <div className="flex justify-end pe-1 pb-1 sm:pe-3">
            <Button
              variant="muted"
              size="icon-xs"
              aria-expanded={expanded}
              aria-controls={id}
              aria-label={expanded ? labels.showFewer : labels.showAll}
              onClick={() => setExpanded(!expanded)}
            >
              <Icon icon={ArrowDown01Icon} className={cn("transition-transform", expanded && "rotate-x-180")} />
            </Button>
          </div>
        )}
      </div>
      <div
        id={id}
        className="relative col-[2/-1] grid min-h-full min-w-0 overflow-hidden transition-[height] duration-fast ease-smooth-out"
        style={{
          gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, 28px) minmax(4px, 1fr)`,
          height: rows * 28 + 4,
        }}
      >
        {days.map((day, index) => (
          <div
            key={day.getTime()}
            data-day={day.getTime()}
            className="border-e border-border/70 last-of-type:border-e-0"
            style={{ gridColumn: index + 1, gridRow: "1 / -1" }}
            onPointerDown={draw}
            onClick={() => create?.({ start: day, end: day, allDay: true })}
          />
        ))}
        {lanes.map(({ event, from, to, lane }) => {
          if (lane >= visible) return null
          const begins = daysBetween(event.start, days[0]) <= 0
          const ends = daysBetween(days[days.length - 1], lastDay(event)) <= 0
          return (
            <div
              key={event.id}
              className={cn("relative z-10 min-w-0 pt-(--event-gap)", begins && "ps-0.5", ends && "pe-0.5")}
              style={{ gridColumn: `${from + 1} / ${to + 2}`, gridRow: lane + 1 }}
            >
              <EventItem event={event} className={cn(!begins && "rounded-s-none", !ends && "rounded-e-none")} />
            </div>
          )
        })}
        {visible < count &&
          days.map((day, index) => {
            const here = lanes.filter(({ from, to }) => from <= index && to >= index)
            const hidden = here.filter(({ lane }) => lane >= visible).length
            if (!hidden) return null
            const title = day.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })
            return (
              <Popover key={day.getTime()}>
                <PopoverTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="xs"
                      aria-label={`+${labels.events(hidden)}, ${title}`}
                      className={cn(
                        tiny,
                        "z-10 mx-0.5 mt-(--event-gap) min-w-0 justify-start px-1.5 text-muted-foreground sm:px-2"
                      )}
                      style={{ gridColumn: index + 1, gridRow: rows }}
                    />
                  }
                >
                  <bdi className="truncate">+{labels.events(hidden)}</bdi>
                </PopoverTrigger>
                <EventList title={title} events={here.map(({ event }) => event)} />
              </Popover>
            )
          })}
      </div>
    </div>
  )
}

/** Entries that take whole days, one per day with the number of the others on it. */
function AllDayPiles({ days, columns, events }: BandProps & { events: CalendarEvent[] }) {
  const { draw, create, labels, locale } = useCalendar()
  return (
    <div data-slot="all-day-piles" className="grid" style={columns}>
      <div className={cn(gutterCell, gutterText, "items-end ps-1 pe-2 pb-2 wrap-anywhere sm:ps-2 sm:pe-4")}>
        {labels.allDay}
      </div>
      {days.map((day) => {
        const here = events.filter((event) => touches(event, day))
        const [first] = here
        const ends = first && sameDay(lastDay(first), day)
        const item = (end?: React.ReactNode) => (
          <EventItem
            event={first}
            end={end}
            className={cn(!sameDay(first.start, day) && "rounded-s-none", !ends && "rounded-e-none")}
          />
        )
        return (
          <div
            key={day.getTime()}
            data-day={day.getTime()}
            className="relative min-h-8 border-e border-border/70 p-1 last:border-e-0"
            onPointerDown={draw}
            onClick={(click) =>
              click.target === click.currentTarget && create?.({ start: day, end: day, allDay: true })
            }
          >
            {here.length > 1 ? (
              <EventPile
                events={here}
                title={day.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })}
              >
                {item}
              </EventPile>
            ) : (
              first && item()
            )}
          </div>
        )
      })}
    </div>
  )
}

/** What begins or ends outside the hours of the view. */
function OutsideHours({
  side,
  label,
  days,
  columns,
  events,
  className,
}: BandProps & { side: "before" | "after"; label: string; events: CalendarEvent[][]; className?: string }) {
  if (events.every((day) => day.length === 0)) return null
  return (
    <div
      data-slot={`out-of-window-band-${side}`}
      className={cn(
        "border-border/70 bg-background bg-linear-to-r from-muted/50 to-muted/50",
        side === "before" ? "border-b" : "border-t",
        className
      )}
    >
      <div className="grid" style={columns}>
        <div
          className={cn(
            gutterCell,
            gutterText,
            "items-end bg-transparent ps-1 pe-2 pb-2 wrap-anywhere sm:ps-2 sm:pe-4"
          )}
        >
          {label}
        </div>
        {days.map((day, index) => (
          <div key={day.getTime()} className="vstack min-w-0 gap-0.5 border-e border-border/70 p-1 last:border-e-0">
            {events[index].map((event) => (
              <EventItem key={event.id} event={event} showTime />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function DayColumn({ day }: { day: Date }) {
  const { events, slot, now, today, hours, draw, create } = useCalendar()
  const [from, to] = hours
  const place = (span: Span) => {
    const within = (moment: Date) => Math.max(from * 60, Math.min(to * 60, minutesInto(day, moment)))
    const [top, bottom] = [within(span.start), within(span.end)]
    return {
      top: `calc(${(top - from * 60) / 60} * var(--week-cells-height))`,
      height: `calc(${(bottom - top) / 60} * var(--week-cells-height))`,
    }
  }
  const marked = slot && !slot.allDay && sameDay(slot.start, day)
  return (
    <div
      data-day={day.getTime()}
      data-hours={`${from}-${to}`}
      data-slot="calendar-day"
      className="relative border-e border-border/70 bg-[linear-gradient(to_bottom,transparent_calc(100%-1px),color-mix(in_oklab,var(--border)_70%,transparent)_calc(100%-1px))] bg-size-[100%_var(--week-cells-height)] last:border-e-0"
      onPointerDown={draw}
      onClick={(click) => {
        const at = locate(click)
        if (click.target !== click.currentTarget || !at || at.minutes === null) return
        const start = addMinutes(day, Math.floor(at.minutes / SNAP) * SNAP)
        create?.({ start, end: addMinutes(start, 60), allDay: false })
      }}
    >
      {marked && (
        <div
          data-slot="calendar-slot"
          className="pointer-events-none absolute start-0 z-[18] w-[95%] px-0.5"
          style={place(slot)}
        >
          <div className="size-full rounded-sm bg-interactive/15" />
        </div>
      )}
      {layBlocks(events, day, hours).map((block) => (
        <DayBlock key={block.event.id} block={block} place={place} />
      ))}
      {sameDay(day, today) && now.getHours() >= from && now.getHours() < to && (
        <div
          aria-hidden
          data-slot="calendar-now"
          className="pointer-events-none absolute inset-x-0 z-20 hstack -translate-y-1/2 in-data-[slot=day-view]:z-35"
          style={{ top: place({ start: now, end: now }).top }}
        >
          <span className="absolute -start-1 size-2 rounded-full bg-now" />
          <span className="h-px w-full bg-now" />
        </div>
      )}
    </div>
  )
}

/** An entry that takes several days lights up on all of them. */
function link(element: HTMLElement, on: boolean) {
  const id = element.querySelector<HTMLElement>("[data-event]")?.dataset.event
  const view = element.closest("[data-slot=event-calendar]")
  if (!id || !view) return
  for (const other of view.querySelectorAll(`[data-event="${CSS.escape(id)}"], [data-window="${CSS.escape(id)}"]`))
    other.toggleAttribute("data-linked", on)
}

function DayBlock({
  block,
  place,
}: {
  block: Block<CalendarEvent>
  place: (span: Span) => { top: string; height: string }
}) {
  const { editable, grab, draggingId, locale, hourCycle } = useCalendar()
  const { event, pile, left, width, depth, day, days } = block
  const { top, height } = place(block)
  const across = { insetInlineStart: `${left * 100}%`, width: `${width * 100}%` }
  const part = day && days ? { day, days } : undefined
  const piece = { ...event, start: block.start, end: block.end }
  const item = (end?: React.ReactNode) => (
    <EventItem event={part ? piece : event} appearance="block" part={part} end={end} />
  )
  return (
    <>
      {event.window && (
        <div
          aria-hidden
          data-window={event.id}
          className="pointer-events-none absolute px-0.5 opacity-0 transition-opacity data-linked:opacity-100"
          style={{ ...place(event.window), ...across }}
        >
          <div className="relative size-full rounded-md border border-dashed border-current/25 bg-current/10 text-3xs text-muted-foreground sm:text-[11px]">
            <span className="absolute inset-x-2 top-0.5 truncate">
              {formatTime(event.window.start, { locale, hourCycle })}
            </span>
            <span className="absolute inset-x-2 bottom-0.5 truncate">
              {formatTime(event.window.end, { locale, hourCycle })}
            </span>
          </div>
        </div>
      )}
      <div
        // Entries with the keyboard focus and one that is carried come to the front.
        className="@container/entry absolute z-(--depth) px-0.5 pb-1 focus-within:z-30 has-data-dragging:z-30"
        style={{ ...across, top, height: `max(24px, ${height})`, "--depth": 10 + depth } as React.CSSProperties}
        onPointerEnter={days || event.window ? (pointer) => link(pointer.currentTarget, true) : undefined}
        onPointerLeave={days || event.window ? (pointer) => link(pointer.currentTarget, false) : undefined}
      >
        {pile.length > 1 ? (
          <EventPile
            events={pile}
            title={block.start.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })}
            note={`${formatTime(block.start, { locale, hourCycle })} – ${formatTime(block.end, { locale, hourCycle })}`}
          >
            {item}
          </EventPile>
        ) : (
          item()
        )}
        {editable &&
          !event.locked &&
          !part &&
          (["start", "end"] as const).map((edge) => (
            <span
              key={edge}
              aria-hidden
              data-slot="event-resize-handle"
              data-edge={edge}
              onPointerDown={(pointer) => {
                pointer.stopPropagation()
                grab(event, pointer, edge)
              }}
              className={cn(
                "absolute inset-x-0.5 z-20 h-1 cursor-ns-resize touch-none after:absolute after:inset-x-0 after:h-px after:rounded-full after:bg-foreground/45 after:opacity-0 after:transition-opacity hover:after:opacity-100",
                edge === "start" ? "top-0 after:top-0" : "bottom-0.5 after:top-1/2",
                draggingId && "pointer-events-none"
              )}
            />
          ))}
      </div>
    </>
  )
}

function YearView({
  year,
  weekStartsOn,
  onOpenMonth,
}: {
  year: number
  weekStartsOn: number
  onOpenMonth: (month: Date) => void
}) {
  const { events, today, locale, openDay, labels } = useCalendar()
  const ref = React.useRef<HTMLDivElement>(null)
  // The year opens with the current month in sight.
  React.useLayoutEffect(() => {
    const month = ref.current?.querySelector("[aria-current=date]")?.closest("section")
    if (ref.current && month) ref.current.scrollTop = month.offsetTop - 16
  }, [])
  return (
    <div
      ref={ref}
      data-slot="year-view"
      className="relative grid min-h-0 flex-1 grid-cols-1 gap-6 overflow-auto p-4 @xl/calendar:grid-cols-2 @3xl/calendar:grid-cols-3 @6xl/calendar:grid-cols-4"
    >
      {Array.from({ length: 12 }, (_, index) => new Date(year, index, 1)).map((month) => {
        const days = daysFrom(month, daysBetween(month, new Date(year, month.getMonth() + 1, 1)))
        const byDay = days.map((day) => events.filter((event) => touches(event, day)))
        const here = [...new Set(byDay.flat())]
        const states = [...new Map(here.flatMap(({ status }) => (status ? [[status.label, status]] : []))).values()]
        const name = month.toLocaleDateString(locale, { month: "long" })
        return (
          <section key={month.getTime()} aria-label={`${name} ${year}`} className="min-w-0">
            <div className="mb-2 ends gap-2">
              <Button variant="ghost" size="sm" className="font-semibold" onClick={() => onOpenMonth(month)}>
                {name}
                <span className="sr-only">
                  {`, ${[labels.events(here.length), ...states.map(({ label }) => label)].join(", ")}`}
                </span>
              </Button>
              <span
                aria-hidden
                title={states.map(({ label }) => label).join(", ") || undefined}
                className="hstack gap-1 small-print tabular-nums"
              >
                {states.slice(0, 3).map(({ label, color }) => (
                  <Dot key={label} color={color} />
                ))}
                {here.length}
              </span>
            </div>
            <div className="grid grid-cols-7 gap-0.5 text-center">
              {daysFrom(startOfWeek(month, weekStartsOn), 7).map((day) => (
                <span key={day.getDay()} aria-hidden className="py-1 small-print">
                  {day.toLocaleDateString(locale, { weekday: "narrow" })}
                </span>
              ))}
              {days.map((day, index) => {
                const count = byDay[index].length
                const isToday = sameDay(day, today)
                return (
                  <Button
                    key={day.getTime()}
                    variant="ghost"
                    size="sm"
                    // The name of the month is the stop for the keyboard. In the month every day can be reached.
                    tabIndex={-1}
                    aria-current={isToday ? "date" : undefined}
                    onClick={() => openDay(day)}
                    style={index === 0 ? { gridColumnStart: ((day.getDay() - weekStartsOn + 7) % 7) + 1 } : undefined}
                    className={cn(
                      // Every day keeps the place for the count free, so the numbers of a week are on one line.
                      "relative h-9 min-w-0 rounded-sm px-0 pb-2 text-xs font-normal",
                      count > 0 && "bg-pill font-medium hover:bg-pill-hover",
                      count > 2 && "bg-pill-hover hover:bg-background-active"
                    )}
                  >
                    <span className="sr-only">
                      {`${day.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })}, ${labels.events(count)}`}
                    </span>
                    <span aria-hidden className={cn(isToday && "hue-red font-semibold text-hue-soft-foreground")}>
                      {day.getDate()}
                    </span>
                    {count > 0 && (
                      <span aria-hidden className="absolute bottom-1.25 text-[10px] leading-none text-muted-foreground">
                        {count}
                      </span>
                    )}
                  </Button>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

/** The next 30 days as a list. Days without an entry are left out. */
function AgendaView({ days }: { days: Date[] }) {
  const { events, today, locale, labels } = useCalendar()
  const filled = days
    .map((day) => ({
      day,
      here: events
        .filter((event) => touches(event, day))
        .sort((a, b) => Number(isLong(b)) - Number(isLong(a)) || a.start.getTime() - b.start.getTime()),
    }))
    .filter(({ here }) => here.length > 0)
  return (
    <div data-slot="agenda-view" className="vstack min-h-0 flex-1 gap-6 overflow-y-auto px-3 pt-1 pb-4">
      {filled.map(({ day, here }) => {
        const isToday = sameDay(day, today)
        return (
          <section key={day.getTime()} className="vstack gap-1.5">
            <h3
              data-today={isToday || undefined}
              aria-current={isToday ? "date" : undefined}
              className={cn("px-3 text-sm font-semibold", isToday && "hue-red text-hue-soft-foreground")}
            >
              {day.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "short" })}
            </h3>
            <div className="rows">
              {here.map((event) => (
                <EventItem key={event.id} event={event} appearance="detail" />
              ))}
            </div>
          </section>
        )
      })}
      {filled.length === 0 && (
        <Empty className="h-full py-16">
          <EmptyHeader>
            <EmptyMedia>
              <Icon icon={Calendar03Icon} />
            </EmptyMedia>
            <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
            <EmptyDescription>{labels.emptyText}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}

export { EventCalendar, EventItem }
