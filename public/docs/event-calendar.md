# Event calendar

Appointments by day, week, month and year, or as a list. They move with the mouse and with the keyboard.

```tsx
import { EventCalendar, EventItem } from "ordinalui/event-calendar"
```

## Do

- Let people click an empty slot or draw over several to add something there (`onCreate`).
- Use colours for kinds of appointments, and name them in a `legend`.
- Give it a height. On a page from a server the entries come in the browser, which alone knows the time zone.
- Open with the agenda on a phone, because it needs no sideways scrolling.
- Mark entries from another calendar as `locked`, with a text that says where they come from.

## Avoid

- Plans that run over weeks. That is a `gantt`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` | Opens the entry. |
| `Alt ←` `Alt →` | Moves it by a day. |
| `Alt ↑` `Alt ↓` | Moves it by a quarter of an hour, or by a week. |
| `Alt Shift` and an arrow | Moves only its end. |
| `Esc` | Gives up a drag. |
| `Y` `M` `W` `D` `A` | Shows the year, month, week, day or agenda. Works with the focus in the calendar, with `letters="page"` everywhere. |

## Accessibility

- Every entry is a button with its date and time in full words. Moves are read out.

## Parts

- `EventCalendar`: Events by day, week, month or year or as an agenda, with a toolbar. Give it a height: the days fill it. Takes everything `<div>` takes.
- `EventItem`: One entry. `bar` fills a row of a month, `block` a piece of a day, `detail` a line in the agenda or in a list. Takes everything `<button>` takes.

### EventCalendar

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `events` (required) | `CalendarEvent[]` |  |  |
| `date` | `Date` |  | The day the view is built around. |
| `defaultDate` | `Date` |  |  |
| `onDateChange` | `(date: Date) => void` |  |  |
| `view` | `"year" \| "month" \| "week" \| "day" \| "agenda"` |  |  |
| `defaultView` | `"year" \| "month" \| "week" \| "day" \| "agenda"` | `"month"` |  |
| `onViewChange` | `(view: CalendarView) => void` |  | Runs when somebody picks another view. |
| `views` | `CalendarView[]` | `VIEWS` | The views people can choose: `year`, `month`, `week`, `day`, `agenda`. |
| `selectedId` | `string \| null` | `null` | The entry that is open next to the calendar. |
| `onSelect` | `(event: CalendarEvent) => void` |  | Runs when somebody opens an entry. |
| `onEventChange` | `(event: CalendarEvent, span: Span) => void` |  | Lets people move events with the pointer or with Alt and the arrow keys, and change when they end. |
| `onCreate` | `(slot: CalendarSlot) => void` |  | Called with the slot that was clicked or drawn. |
| `slot` | `CalendarSlot \| null` | `null` | Keeps a slot marked while the form for a new entry is open. |
| `details` | `(event: CalendarEvent) => React.ReactNode` |  | Shown in a card while the pointer rests on an event, instead of its title and time. |
| `weekAside` | `{ title: React.ReactNode; render: (days: Date[]) => React.ReactNode }` |  | A column after every week of a month, for a total. |
| `weekStartsOn` | `0 \| 1 \| 6` | `1` | 0 is Sunday, 1 Monday, 6 Saturday. |
| `weekNumbers` | `boolean` | `true` | Adds the number of the week to the title of a week. |
| `hours` | `[number, number]` | `[0, 24]` | The hours of the day and week views, such as `[8, 18]`. What lies outside is listed above and below. |
| `startHour` | `number` |  | Where the day and week views open. Without it, an hour before now or before the first entry. |
| `allDayLayout` | `"lanes" \| "pile"` | `"lanes"` | `lanes` draws entries that take whole days as bars across them, `pile` as one per day with a number on it. |
| `locale` | `string` | `"en"` | The language of dates and numbers, such as `"de"`. |
| `hourCycle` | `"h12" \| "h23"` | `hourCycleOf(locale)` | `h12` writes 2pm, `h23` writes 14:00. Follows the locale unless it is set. |
| `letters` | `"inside" \| "page" \| "off"` | `"inside"` | Where Y, M, W, D and A change the view: while the focus is in the calendar, or anywhere on the page. |
| `now` | `Date` |  | Fixes the present, for examples and tests. |
| `loading` | `boolean` | `false` | Entries are on their way. |
| `frame` | `boolean` | `true` | The border and the round corners. Leave them out where the calendar fills a card or a page. |
| `tools` | `React.ReactNode` |  | Controls in front of the choice of views, such as a filter. |
| `actions` | `React.ReactNode` |  | Buttons at the end of the toolbar, such as the one for a new entry. |
| `labels` | `Partial<{ today, previous, next, view, year, month, week, day, agenda, allDay, showAll, showFewer, loading, emptyTitle, emptyText, locked, weekNumber, more, events, part, before, after, duration, moved, range }>` |  | The words inside, for other languages. |

### EventItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `event` (required) | `CalendarEvent` |  |  |
| `appearance` | `"bar" \| "block" \| "detail"` | `"bar"` | `bar` is one line, `block` a piece of a day, `detail` has its time below the title. |
| `showTime` | `boolean` |  | Writes the time in front of the title of a bar. Without it, entries of one day get it where there is room. |
| `part` | `{ day: number; days: number }` |  | The second of three days, for an entry that comes back every day. |
| `end` | `React.ReactNode` |  | What stands at the end of the first line instead of the face. |
| `locale` | `string` |  | The language of the times, outside a calendar. |

## Types

### CalendarEvent

| Field | Type |  |
| --- | --- | --- |
| `id` (required) | `string` |  |
| `title` (required) | `string` |  |
| `start` (required) | `Date` |  |
| `end` (required) | `Date` | The moment it ends. For an event that takes whole days, the last day itself. |
| `allDay` | `boolean` |  |
| `color` | `Hue` | Names the kind of appointment. |
| `person` | `CalendarPerson` | Who it is with, shown as a face. |
| `status` | `{ label: string; color: Hue }` | Where it stands: a dot with a word. |
| `detail` | `React.ReactNode` | A place or a few words, after the time. |
| `description` | `React.ReactNode` | A sentence or two, for the agenda. |
| `locked` | `boolean \| string` | It comes from elsewhere. Nobody can open or move it here. A text says where it comes from. |
| `window` | `Span` | A wider span it has to stay in, such as a delivery window. Shown while the pointer is on it. |

### CalendarPerson

| Field | Type |  |
| --- | --- | --- |
| `name` (required) | `string` |  |
| `image` | `string` |  |
| `color` | `Hue` |  |

### CalendarSlot

| Field | Type |  |
| --- | --- | --- |
| `allDay` (required) | `boolean` |  |

## Samples

### The week

Drag an entry to move it or its lower edge to make it longer. Draw over free hours to add one.

```tsx
"use client"

import * as React from "react"
import { PlusSignIcon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { EventCalendar, type CalendarEvent, type CalendarSlot } from "ordinalui/event-calendar"
import { Icon } from "ordinalui/icon"
import { people, stages } from "ordinalui/samples/data"

const now = new Date(2026, 8, 17, 10, 24)

const [ines, tomasz, amara, jonas, priya] = people

const planned: CalendarEvent[] = [
  {
    id: "away",
    title: "Jonas is away",
    start: new Date(2026, 8, 14),
    end: new Date(2026, 8, 15),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "talk",
    title: "Plan the week",
    start: new Date(2026, 8, 14, 9, 0),
    end: new Date(2026, 8, 14, 9, 45),
    color: "gray",
    person: ines,
  },
  {
    id: "course",
    title: "Repair course for beginners",
    start: new Date(2026, 8, 14, 16, 0),
    end: new Date(2026, 8, 16, 17, 30),
    color: "violet",
    detail: "Back room",
  },
  {
    id: "brakes",
    title: "Brake bleed",
    start: new Date(2026, 8, 15, 9, 0),
    end: new Date(2026, 8, 15, 10, 30),
    color: "teal",
    person: tomasz,
    status: stages.review,
    detail: "Riverside School",
  },
  {
    id: "wheels",
    title: "Build two wheels",
    start: new Date(2026, 8, 15, 10, 0),
    end: new Date(2026, 8, 15, 12, 0),
    color: "teal",
    person: amara,
    status: stages.progress,
  },
  ...[tomasz, amara, ines].map((person, index) => ({
    id: `fleet-${index + 1}`,
    title: `Fleet bike ${index + 1}`,
    start: new Date(2026, 8, 16, 11, 0),
    end: new Date(2026, 8, 16, 13, 0),
    color: "teal" as const,
    person,
    status: index === 0 ? stages.done : stages.progress,
  })),
  {
    id: "van",
    title: "Pick-up at the school",
    start: new Date(2026, 8, 17, 8, 0),
    end: new Date(2026, 8, 17, 9, 30),
    color: "amber",
    person: priya,
    detail: "14 bikes",
  },
  {
    id: "service",
    title: "Full service",
    start: new Date(2026, 8, 17, 10, 0),
    end: new Date(2026, 8, 17, 13, 30),
    color: "teal",
    person: tomasz,
    status: stages.progress,
    detail: "Halden Couriers",
    description: "The gears slip under load. Check the chain first, then the cassette.",
  },
  {
    id: "call",
    title: "Call Halden Couriers",
    start: new Date(2026, 8, 17, 11, 0),
    end: new Date(2026, 8, 17, 11, 30),
    color: "violet",
    detail: "About the battery",
  },
  {
    id: "term",
    title: "Parents’ evening",
    start: new Date(2026, 8, 17, 15, 0),
    end: new Date(2026, 8, 17, 16, 30),
    locked: "From the school calendar",
  },
  {
    id: "cargo",
    title: "Deliver the cargo bike",
    start: new Date(2026, 8, 18, 9, 30),
    end: new Date(2026, 8, 18, 10, 30),
    color: "amber",
    person: priya,
    window: { start: new Date(2026, 8, 18, 8, 0), end: new Date(2026, 8, 18, 12, 0) },
  },
  {
    id: "ride",
    title: "Test rides",
    start: new Date(2026, 8, 18, 14, 0),
    end: new Date(2026, 8, 18, 16, 0),
    color: "teal",
    person: amara,
  },
  {
    id: "fair",
    title: "Bike fair in Halden",
    start: new Date(2026, 8, 18),
    end: new Date(2026, 8, 20),
    allDay: true,
    color: "violet",
  },
  {
    id: "stock",
    title: "Count the stock",
    start: new Date(2026, 8, 24),
    end: new Date(2026, 8, 25),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "pay",
    title: "Pay the invoices",
    start: new Date(2026, 8, 30, 9, 0),
    end: new Date(2026, 8, 30, 9, 30),
    color: "gray",
  },
]

function usePlan(first = planned) {
  const [events, setEvents] = React.useState(first)
  const [selected, setSelected] = React.useState<string | null>(null)
  return {
    now,
    events,
    selectedId: selected,
    onSelect: (event: CalendarEvent) => setSelected(event.id),
    onEventChange: (event: CalendarEvent, span: { start: Date; end: Date }) =>
      setEvents((events) => events.map((one) => (one.id === event.id ? { ...one, ...span } : one))),
    onCreate: (slot: CalendarSlot) => {
      const id = `new-${events.length}`
      setEvents([...events, { id, title: "New entry", color: "teal", ...slot }])
      setSelected(id)
    },
  }
}

export function EventCalendarWeekExample() {
  const plan = usePlan()
  return (
    <EventCalendar
      {...plan}
      locale="en-GB"
      className="h-160"
      defaultView="week"
      defaultDate={now}
      startHour={8}
      actions={
        <Button size="sm" className="@max-[30rem]/calendar:aspect-square @max-[30rem]/calendar:p-0">
          <Icon icon={PlusSignIcon} data-icon="inline-start" />
          <span className="@max-[30rem]/calendar:sr-only">New entry</span>
        </Button>
      }
    />
  )
}
```

### The month

Long entries run across the days. A column at the end can add up each week.

```tsx
"use client"

import * as React from "react"
import { EventCalendar, type CalendarEvent, type CalendarSlot } from "ordinalui/event-calendar"
import { money, people, stages } from "ordinalui/samples/data"

const now = new Date(2026, 8, 17, 10, 24)

const [ines, tomasz, amara, jonas, priya] = people

const planned: CalendarEvent[] = [
  {
    id: "away",
    title: "Jonas is away",
    start: new Date(2026, 8, 14),
    end: new Date(2026, 8, 15),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "talk",
    title: "Plan the week",
    start: new Date(2026, 8, 14, 9, 0),
    end: new Date(2026, 8, 14, 9, 45),
    color: "gray",
    person: ines,
  },
  {
    id: "course",
    title: "Repair course for beginners",
    start: new Date(2026, 8, 14, 16, 0),
    end: new Date(2026, 8, 16, 17, 30),
    color: "violet",
    detail: "Back room",
  },
  {
    id: "brakes",
    title: "Brake bleed",
    start: new Date(2026, 8, 15, 9, 0),
    end: new Date(2026, 8, 15, 10, 30),
    color: "teal",
    person: tomasz,
    status: stages.review,
    detail: "Riverside School",
  },
  {
    id: "wheels",
    title: "Build two wheels",
    start: new Date(2026, 8, 15, 10, 0),
    end: new Date(2026, 8, 15, 12, 0),
    color: "teal",
    person: amara,
    status: stages.progress,
  },
  ...[tomasz, amara, ines].map((person, index) => ({
    id: `fleet-${index + 1}`,
    title: `Fleet bike ${index + 1}`,
    start: new Date(2026, 8, 16, 11, 0),
    end: new Date(2026, 8, 16, 13, 0),
    color: "teal" as const,
    person,
    status: index === 0 ? stages.done : stages.progress,
  })),
  {
    id: "van",
    title: "Pick-up at the school",
    start: new Date(2026, 8, 17, 8, 0),
    end: new Date(2026, 8, 17, 9, 30),
    color: "amber",
    person: priya,
    detail: "14 bikes",
  },
  {
    id: "service",
    title: "Full service",
    start: new Date(2026, 8, 17, 10, 0),
    end: new Date(2026, 8, 17, 13, 30),
    color: "teal",
    person: tomasz,
    status: stages.progress,
    detail: "Halden Couriers",
    description: "The gears slip under load. Check the chain first, then the cassette.",
  },
  {
    id: "call",
    title: "Call Halden Couriers",
    start: new Date(2026, 8, 17, 11, 0),
    end: new Date(2026, 8, 17, 11, 30),
    color: "violet",
    detail: "About the battery",
  },
  {
    id: "term",
    title: "Parents’ evening",
    start: new Date(2026, 8, 17, 15, 0),
    end: new Date(2026, 8, 17, 16, 30),
    locked: "From the school calendar",
  },
  {
    id: "cargo",
    title: "Deliver the cargo bike",
    start: new Date(2026, 8, 18, 9, 30),
    end: new Date(2026, 8, 18, 10, 30),
    color: "amber",
    person: priya,
    window: { start: new Date(2026, 8, 18, 8, 0), end: new Date(2026, 8, 18, 12, 0) },
  },
  {
    id: "ride",
    title: "Test rides",
    start: new Date(2026, 8, 18, 14, 0),
    end: new Date(2026, 8, 18, 16, 0),
    color: "teal",
    person: amara,
  },
  {
    id: "fair",
    title: "Bike fair in Halden",
    start: new Date(2026, 8, 18),
    end: new Date(2026, 8, 20),
    allDay: true,
    color: "violet",
  },
  {
    id: "stock",
    title: "Count the stock",
    start: new Date(2026, 8, 24),
    end: new Date(2026, 8, 25),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "pay",
    title: "Pay the invoices",
    start: new Date(2026, 8, 30, 9, 0),
    end: new Date(2026, 8, 30, 9, 30),
    color: "gray",
  },
]

function usePlan(first = planned) {
  const [events, setEvents] = React.useState(first)
  const [selected, setSelected] = React.useState<string | null>(null)
  return {
    now,
    events,
    selectedId: selected,
    onSelect: (event: CalendarEvent) => setSelected(event.id),
    onEventChange: (event: CalendarEvent, span: { start: Date; end: Date }) =>
      setEvents((events) => events.map((one) => (one.id === event.id ? { ...one, ...span } : one))),
    onCreate: (slot: CalendarSlot) => {
      const id = `new-${events.length}`
      setEvents([...events, { id, title: "New entry", color: "teal", ...slot }])
      setSelected(id)
    },
  }
}

export function EventCalendarMonthExample() {
  const plan = usePlan()
  return (
    <EventCalendar
      {...plan}
      locale="en-GB"
      className="h-160"
      defaultDate={now}
      weekAside={{
        title: "Week",
        render: (days) => {
          const count = plan.events.filter((event) => event.start >= days[0] && event.start <= days[6]).length
          return (
            <span className="flex flex-col gap-0.5">
              <span className="font-medium">{count ? money(count * 412) : "–"}</span>
              <span className="text-muted-foreground">{count === 1 ? "1 entry" : `${count} entries`}</span>
            </span>
          )
        },
      }}
    />
  )
}
```

### The day, with working hours

What lies outside `hours` is listed above and below. `details` fills the card that opens on an entry.

```tsx
"use client"

import * as React from "react"
import { EventCalendar, type CalendarEvent, type CalendarSlot } from "ordinalui/event-calendar"
import { HoverCardSeparator } from "ordinalui/hover-card"
import { people, stages } from "ordinalui/samples/data"

const now = new Date(2026, 8, 17, 10, 24)

const [ines, tomasz, amara, jonas, priya] = people

const planned: CalendarEvent[] = [
  {
    id: "away",
    title: "Jonas is away",
    start: new Date(2026, 8, 14),
    end: new Date(2026, 8, 15),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "talk",
    title: "Plan the week",
    start: new Date(2026, 8, 14, 9, 0),
    end: new Date(2026, 8, 14, 9, 45),
    color: "gray",
    person: ines,
  },
  {
    id: "course",
    title: "Repair course for beginners",
    start: new Date(2026, 8, 14, 16, 0),
    end: new Date(2026, 8, 16, 17, 30),
    color: "violet",
    detail: "Back room",
  },
  {
    id: "brakes",
    title: "Brake bleed",
    start: new Date(2026, 8, 15, 9, 0),
    end: new Date(2026, 8, 15, 10, 30),
    color: "teal",
    person: tomasz,
    status: stages.review,
    detail: "Riverside School",
  },
  {
    id: "wheels",
    title: "Build two wheels",
    start: new Date(2026, 8, 15, 10, 0),
    end: new Date(2026, 8, 15, 12, 0),
    color: "teal",
    person: amara,
    status: stages.progress,
  },
  ...[tomasz, amara, ines].map((person, index) => ({
    id: `fleet-${index + 1}`,
    title: `Fleet bike ${index + 1}`,
    start: new Date(2026, 8, 16, 11, 0),
    end: new Date(2026, 8, 16, 13, 0),
    color: "teal" as const,
    person,
    status: index === 0 ? stages.done : stages.progress,
  })),
  {
    id: "van",
    title: "Pick-up at the school",
    start: new Date(2026, 8, 17, 8, 0),
    end: new Date(2026, 8, 17, 9, 30),
    color: "amber",
    person: priya,
    detail: "14 bikes",
  },
  {
    id: "service",
    title: "Full service",
    start: new Date(2026, 8, 17, 10, 0),
    end: new Date(2026, 8, 17, 13, 30),
    color: "teal",
    person: tomasz,
    status: stages.progress,
    detail: "Halden Couriers",
    description: "The gears slip under load. Check the chain first, then the cassette.",
  },
  {
    id: "call",
    title: "Call Halden Couriers",
    start: new Date(2026, 8, 17, 11, 0),
    end: new Date(2026, 8, 17, 11, 30),
    color: "violet",
    detail: "About the battery",
  },
  {
    id: "term",
    title: "Parents’ evening",
    start: new Date(2026, 8, 17, 15, 0),
    end: new Date(2026, 8, 17, 16, 30),
    locked: "From the school calendar",
  },
  {
    id: "cargo",
    title: "Deliver the cargo bike",
    start: new Date(2026, 8, 18, 9, 30),
    end: new Date(2026, 8, 18, 10, 30),
    color: "amber",
    person: priya,
    window: { start: new Date(2026, 8, 18, 8, 0), end: new Date(2026, 8, 18, 12, 0) },
  },
  {
    id: "ride",
    title: "Test rides",
    start: new Date(2026, 8, 18, 14, 0),
    end: new Date(2026, 8, 18, 16, 0),
    color: "teal",
    person: amara,
  },
  {
    id: "fair",
    title: "Bike fair in Halden",
    start: new Date(2026, 8, 18),
    end: new Date(2026, 8, 20),
    allDay: true,
    color: "violet",
  },
  {
    id: "stock",
    title: "Count the stock",
    start: new Date(2026, 8, 24),
    end: new Date(2026, 8, 25),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "pay",
    title: "Pay the invoices",
    start: new Date(2026, 8, 30, 9, 0),
    end: new Date(2026, 8, 30, 9, 30),
    color: "gray",
  },
]

function usePlan(first = planned) {
  const [events, setEvents] = React.useState(first)
  const [selected, setSelected] = React.useState<string | null>(null)
  return {
    now,
    events,
    selectedId: selected,
    onSelect: (event: CalendarEvent) => setSelected(event.id),
    onEventChange: (event: CalendarEvent, span: { start: Date; end: Date }) =>
      setEvents((events) => events.map((one) => (one.id === event.id ? { ...one, ...span } : one))),
    onCreate: (slot: CalendarSlot) => {
      const id = `new-${events.length}`
      setEvents([...events, { id, title: "New entry", color: "teal", ...slot }])
      setSelected(id)
    },
  }
}

const evening: CalendarEvent[] = [
  ...planned,
  {
    id: "gate",
    title: "Open the gate for a delivery",
    start: new Date(2026, 8, 17, 6, 30),
    end: new Date(2026, 8, 17, 7, 15),
    color: "amber",
  },
  {
    id: "club",
    title: "Evening of the cycling club",
    start: new Date(2026, 8, 17, 19, 0),
    end: new Date(2026, 8, 17, 21, 0),
    color: "violet",
    person: ines,
  },
]

export function EventCalendarDayExample() {
  const plan = usePlan(evening)
  return (
    <EventCalendar
      {...plan}
      locale="en-GB"
      className="h-160"
      defaultView="day"
      defaultDate={now}
      hours={[8, 18]}
      details={(event) => (
        <>
          <h3 className="text-base font-medium">{event.title}</h3>
          <p className="text-muted-foreground">{event.detail ?? "No place yet"}</p>
          <HoverCardSeparator className="my-3" />
          <dl className="grid grid-cols-[6rem_1fr] gap-y-1.5">
            <dt className="text-muted-foreground">Who</dt>
            <dd>{event.person?.name ?? "Nobody yet"}</dd>
            <dt className="text-muted-foreground">Status</dt>
            <dd>{event.status?.label ?? "Planned"}</dd>
          </dl>
        </>
      )}
    />
  )
}
```

### The agenda

The next 30 days as a list, with the places and notes. The best view on a phone.

```tsx
"use client"

import * as React from "react"
import { EventCalendar, type CalendarEvent, type CalendarSlot } from "ordinalui/event-calendar"
import { people, stages } from "ordinalui/samples/data"

const now = new Date(2026, 8, 17, 10, 24)

const [ines, tomasz, amara, jonas, priya] = people

const planned: CalendarEvent[] = [
  {
    id: "away",
    title: "Jonas is away",
    start: new Date(2026, 8, 14),
    end: new Date(2026, 8, 15),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "talk",
    title: "Plan the week",
    start: new Date(2026, 8, 14, 9, 0),
    end: new Date(2026, 8, 14, 9, 45),
    color: "gray",
    person: ines,
  },
  {
    id: "course",
    title: "Repair course for beginners",
    start: new Date(2026, 8, 14, 16, 0),
    end: new Date(2026, 8, 16, 17, 30),
    color: "violet",
    detail: "Back room",
  },
  {
    id: "brakes",
    title: "Brake bleed",
    start: new Date(2026, 8, 15, 9, 0),
    end: new Date(2026, 8, 15, 10, 30),
    color: "teal",
    person: tomasz,
    status: stages.review,
    detail: "Riverside School",
  },
  {
    id: "wheels",
    title: "Build two wheels",
    start: new Date(2026, 8, 15, 10, 0),
    end: new Date(2026, 8, 15, 12, 0),
    color: "teal",
    person: amara,
    status: stages.progress,
  },
  ...[tomasz, amara, ines].map((person, index) => ({
    id: `fleet-${index + 1}`,
    title: `Fleet bike ${index + 1}`,
    start: new Date(2026, 8, 16, 11, 0),
    end: new Date(2026, 8, 16, 13, 0),
    color: "teal" as const,
    person,
    status: index === 0 ? stages.done : stages.progress,
  })),
  {
    id: "van",
    title: "Pick-up at the school",
    start: new Date(2026, 8, 17, 8, 0),
    end: new Date(2026, 8, 17, 9, 30),
    color: "amber",
    person: priya,
    detail: "14 bikes",
  },
  {
    id: "service",
    title: "Full service",
    start: new Date(2026, 8, 17, 10, 0),
    end: new Date(2026, 8, 17, 13, 30),
    color: "teal",
    person: tomasz,
    status: stages.progress,
    detail: "Halden Couriers",
    description: "The gears slip under load. Check the chain first, then the cassette.",
  },
  {
    id: "call",
    title: "Call Halden Couriers",
    start: new Date(2026, 8, 17, 11, 0),
    end: new Date(2026, 8, 17, 11, 30),
    color: "violet",
    detail: "About the battery",
  },
  {
    id: "term",
    title: "Parents’ evening",
    start: new Date(2026, 8, 17, 15, 0),
    end: new Date(2026, 8, 17, 16, 30),
    locked: "From the school calendar",
  },
  {
    id: "cargo",
    title: "Deliver the cargo bike",
    start: new Date(2026, 8, 18, 9, 30),
    end: new Date(2026, 8, 18, 10, 30),
    color: "amber",
    person: priya,
    window: { start: new Date(2026, 8, 18, 8, 0), end: new Date(2026, 8, 18, 12, 0) },
  },
  {
    id: "ride",
    title: "Test rides",
    start: new Date(2026, 8, 18, 14, 0),
    end: new Date(2026, 8, 18, 16, 0),
    color: "teal",
    person: amara,
  },
  {
    id: "fair",
    title: "Bike fair in Halden",
    start: new Date(2026, 8, 18),
    end: new Date(2026, 8, 20),
    allDay: true,
    color: "violet",
  },
  {
    id: "stock",
    title: "Count the stock",
    start: new Date(2026, 8, 24),
    end: new Date(2026, 8, 25),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "pay",
    title: "Pay the invoices",
    start: new Date(2026, 8, 30, 9, 0),
    end: new Date(2026, 8, 30, 9, 30),
    color: "gray",
  },
]

function usePlan(first = planned) {
  const [events, setEvents] = React.useState(first)
  const [selected, setSelected] = React.useState<string | null>(null)
  return {
    now,
    events,
    selectedId: selected,
    onSelect: (event: CalendarEvent) => setSelected(event.id),
    onEventChange: (event: CalendarEvent, span: { start: Date; end: Date }) =>
      setEvents((events) => events.map((one) => (one.id === event.id ? { ...one, ...span } : one))),
    onCreate: (slot: CalendarSlot) => {
      const id = `new-${events.length}`
      setEvents([...events, { id, title: "New entry", color: "teal", ...slot }])
      setSelected(id)
    },
  }
}

export function EventCalendarAgendaExample() {
  const plan = usePlan()
  return <EventCalendar {...plan} locale="en-GB" className="h-160" defaultView="agenda" defaultDate={now} />
}
```

### The year

The darker a day, the more is on it. A click on a month or a day opens it.

```tsx
"use client"

import { EventCalendar, type CalendarEvent } from "ordinalui/event-calendar"
import { people, stages } from "ordinalui/samples/data"

const now = new Date(2026, 8, 17, 10, 24)

const [ines, tomasz, amara, jonas, priya] = people

const planned: CalendarEvent[] = [
  {
    id: "away",
    title: "Jonas is away",
    start: new Date(2026, 8, 14),
    end: new Date(2026, 8, 15),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "talk",
    title: "Plan the week",
    start: new Date(2026, 8, 14, 9, 0),
    end: new Date(2026, 8, 14, 9, 45),
    color: "gray",
    person: ines,
  },
  {
    id: "course",
    title: "Repair course for beginners",
    start: new Date(2026, 8, 14, 16, 0),
    end: new Date(2026, 8, 16, 17, 30),
    color: "violet",
    detail: "Back room",
  },
  {
    id: "brakes",
    title: "Brake bleed",
    start: new Date(2026, 8, 15, 9, 0),
    end: new Date(2026, 8, 15, 10, 30),
    color: "teal",
    person: tomasz,
    status: stages.review,
    detail: "Riverside School",
  },
  {
    id: "wheels",
    title: "Build two wheels",
    start: new Date(2026, 8, 15, 10, 0),
    end: new Date(2026, 8, 15, 12, 0),
    color: "teal",
    person: amara,
    status: stages.progress,
  },
  ...[tomasz, amara, ines].map((person, index) => ({
    id: `fleet-${index + 1}`,
    title: `Fleet bike ${index + 1}`,
    start: new Date(2026, 8, 16, 11, 0),
    end: new Date(2026, 8, 16, 13, 0),
    color: "teal" as const,
    person,
    status: index === 0 ? stages.done : stages.progress,
  })),
  {
    id: "van",
    title: "Pick-up at the school",
    start: new Date(2026, 8, 17, 8, 0),
    end: new Date(2026, 8, 17, 9, 30),
    color: "amber",
    person: priya,
    detail: "14 bikes",
  },
  {
    id: "service",
    title: "Full service",
    start: new Date(2026, 8, 17, 10, 0),
    end: new Date(2026, 8, 17, 13, 30),
    color: "teal",
    person: tomasz,
    status: stages.progress,
    detail: "Halden Couriers",
    description: "The gears slip under load. Check the chain first, then the cassette.",
  },
  {
    id: "call",
    title: "Call Halden Couriers",
    start: new Date(2026, 8, 17, 11, 0),
    end: new Date(2026, 8, 17, 11, 30),
    color: "violet",
    detail: "About the battery",
  },
  {
    id: "term",
    title: "Parents’ evening",
    start: new Date(2026, 8, 17, 15, 0),
    end: new Date(2026, 8, 17, 16, 30),
    locked: "From the school calendar",
  },
  {
    id: "cargo",
    title: "Deliver the cargo bike",
    start: new Date(2026, 8, 18, 9, 30),
    end: new Date(2026, 8, 18, 10, 30),
    color: "amber",
    person: priya,
    window: { start: new Date(2026, 8, 18, 8, 0), end: new Date(2026, 8, 18, 12, 0) },
  },
  {
    id: "ride",
    title: "Test rides",
    start: new Date(2026, 8, 18, 14, 0),
    end: new Date(2026, 8, 18, 16, 0),
    color: "teal",
    person: amara,
  },
  {
    id: "fair",
    title: "Bike fair in Halden",
    start: new Date(2026, 8, 18),
    end: new Date(2026, 8, 20),
    allDay: true,
    color: "violet",
  },
  {
    id: "stock",
    title: "Count the stock",
    start: new Date(2026, 8, 24),
    end: new Date(2026, 8, 25),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "pay",
    title: "Pay the invoices",
    start: new Date(2026, 8, 30, 9, 0),
    end: new Date(2026, 8, 30, 9, 30),
    color: "gray",
  },
]

export function EventCalendarYearExample() {
  return (
    <EventCalendar locale="en-GB" className="h-160" now={now} events={planned} defaultView="year" defaultDate={now} />
  )
}
```

### Many entries for whole days

More than three rows fold up behind an arrow. `allDayLayout="pile"` shows one a day with the number of all.

```tsx
"use client"

import * as React from "react"
import { EventCalendar, type CalendarEvent } from "ordinalui/event-calendar"
import { Segment, SegmentItem } from "ordinalui/segment"
import { people, stages } from "ordinalui/samples/data"

const now = new Date(2026, 8, 17, 10, 24)

const [ines, tomasz, amara, jonas, priya] = people

const planned: CalendarEvent[] = [
  {
    id: "away",
    title: "Jonas is away",
    start: new Date(2026, 8, 14),
    end: new Date(2026, 8, 15),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "talk",
    title: "Plan the week",
    start: new Date(2026, 8, 14, 9, 0),
    end: new Date(2026, 8, 14, 9, 45),
    color: "gray",
    person: ines,
  },
  {
    id: "course",
    title: "Repair course for beginners",
    start: new Date(2026, 8, 14, 16, 0),
    end: new Date(2026, 8, 16, 17, 30),
    color: "violet",
    detail: "Back room",
  },
  {
    id: "brakes",
    title: "Brake bleed",
    start: new Date(2026, 8, 15, 9, 0),
    end: new Date(2026, 8, 15, 10, 30),
    color: "teal",
    person: tomasz,
    status: stages.review,
    detail: "Riverside School",
  },
  {
    id: "wheels",
    title: "Build two wheels",
    start: new Date(2026, 8, 15, 10, 0),
    end: new Date(2026, 8, 15, 12, 0),
    color: "teal",
    person: amara,
    status: stages.progress,
  },
  ...[tomasz, amara, ines].map((person, index) => ({
    id: `fleet-${index + 1}`,
    title: `Fleet bike ${index + 1}`,
    start: new Date(2026, 8, 16, 11, 0),
    end: new Date(2026, 8, 16, 13, 0),
    color: "teal" as const,
    person,
    status: index === 0 ? stages.done : stages.progress,
  })),
  {
    id: "van",
    title: "Pick-up at the school",
    start: new Date(2026, 8, 17, 8, 0),
    end: new Date(2026, 8, 17, 9, 30),
    color: "amber",
    person: priya,
    detail: "14 bikes",
  },
  {
    id: "service",
    title: "Full service",
    start: new Date(2026, 8, 17, 10, 0),
    end: new Date(2026, 8, 17, 13, 30),
    color: "teal",
    person: tomasz,
    status: stages.progress,
    detail: "Halden Couriers",
    description: "The gears slip under load. Check the chain first, then the cassette.",
  },
  {
    id: "call",
    title: "Call Halden Couriers",
    start: new Date(2026, 8, 17, 11, 0),
    end: new Date(2026, 8, 17, 11, 30),
    color: "violet",
    detail: "About the battery",
  },
  {
    id: "term",
    title: "Parents’ evening",
    start: new Date(2026, 8, 17, 15, 0),
    end: new Date(2026, 8, 17, 16, 30),
    locked: "From the school calendar",
  },
  {
    id: "cargo",
    title: "Deliver the cargo bike",
    start: new Date(2026, 8, 18, 9, 30),
    end: new Date(2026, 8, 18, 10, 30),
    color: "amber",
    person: priya,
    window: { start: new Date(2026, 8, 18, 8, 0), end: new Date(2026, 8, 18, 12, 0) },
  },
  {
    id: "ride",
    title: "Test rides",
    start: new Date(2026, 8, 18, 14, 0),
    end: new Date(2026, 8, 18, 16, 0),
    color: "teal",
    person: amara,
  },
  {
    id: "fair",
    title: "Bike fair in Halden",
    start: new Date(2026, 8, 18),
    end: new Date(2026, 8, 20),
    allDay: true,
    color: "violet",
  },
  {
    id: "stock",
    title: "Count the stock",
    start: new Date(2026, 8, 24),
    end: new Date(2026, 8, 25),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "pay",
    title: "Pay the invoices",
    start: new Date(2026, 8, 30, 9, 0),
    end: new Date(2026, 8, 30, 9, 30),
    color: "gray",
  },
]

const busy: CalendarEvent[] = [
  ["Inventory", 14, 18, "gray"],
  ["Trial of the new lift", 14, 20, "teal"],
  ["Amara on a course", 15, 16, "violet"],
  ["School holidays", 16, 20, "amber"],
].map(([title, from, to, color]) => ({
  id: String(title),
  title: String(title),
  start: new Date(2026, 8, Number(from)),
  end: new Date(2026, 8, Number(to)),
  allDay: true,
  color: color as CalendarEvent["color"],
}))

export function EventCalendarWholeDaysExample() {
  const [layout, setLayout] = React.useState("lanes")
  return (
    <EventCalendar
      locale="en-GB"
      className="h-120"
      now={now}
      events={[...busy, ...planned]}
      defaultView="week"
      defaultDate={now}
      allDayLayout={layout === "pile" ? "pile" : "lanes"}
      tools={
        <Segment size="sm" aria-label="Whole days" value={layout} onValueChange={setLayout}>
          <SegmentItem value="lanes">Lanes</SegmentItem>
          <SegmentItem value="pile">Piles</SegmentItem>
        </Segment>
      }
    />
  )
}
```

### While it loads

A spinner stands next to the title, and what is there already stays. Without `frame` it fills a card or a page.

```tsx
"use client"

import { EventCalendar, type CalendarEvent } from "ordinalui/event-calendar"
import { people, stages } from "ordinalui/samples/data"

const now = new Date(2026, 8, 17, 10, 24)

const [ines, tomasz, amara, jonas, priya] = people

const planned: CalendarEvent[] = [
  {
    id: "away",
    title: "Jonas is away",
    start: new Date(2026, 8, 14),
    end: new Date(2026, 8, 15),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "talk",
    title: "Plan the week",
    start: new Date(2026, 8, 14, 9, 0),
    end: new Date(2026, 8, 14, 9, 45),
    color: "gray",
    person: ines,
  },
  {
    id: "course",
    title: "Repair course for beginners",
    start: new Date(2026, 8, 14, 16, 0),
    end: new Date(2026, 8, 16, 17, 30),
    color: "violet",
    detail: "Back room",
  },
  {
    id: "brakes",
    title: "Brake bleed",
    start: new Date(2026, 8, 15, 9, 0),
    end: new Date(2026, 8, 15, 10, 30),
    color: "teal",
    person: tomasz,
    status: stages.review,
    detail: "Riverside School",
  },
  {
    id: "wheels",
    title: "Build two wheels",
    start: new Date(2026, 8, 15, 10, 0),
    end: new Date(2026, 8, 15, 12, 0),
    color: "teal",
    person: amara,
    status: stages.progress,
  },
  ...[tomasz, amara, ines].map((person, index) => ({
    id: `fleet-${index + 1}`,
    title: `Fleet bike ${index + 1}`,
    start: new Date(2026, 8, 16, 11, 0),
    end: new Date(2026, 8, 16, 13, 0),
    color: "teal" as const,
    person,
    status: index === 0 ? stages.done : stages.progress,
  })),
  {
    id: "van",
    title: "Pick-up at the school",
    start: new Date(2026, 8, 17, 8, 0),
    end: new Date(2026, 8, 17, 9, 30),
    color: "amber",
    person: priya,
    detail: "14 bikes",
  },
  {
    id: "service",
    title: "Full service",
    start: new Date(2026, 8, 17, 10, 0),
    end: new Date(2026, 8, 17, 13, 30),
    color: "teal",
    person: tomasz,
    status: stages.progress,
    detail: "Halden Couriers",
    description: "The gears slip under load. Check the chain first, then the cassette.",
  },
  {
    id: "call",
    title: "Call Halden Couriers",
    start: new Date(2026, 8, 17, 11, 0),
    end: new Date(2026, 8, 17, 11, 30),
    color: "violet",
    detail: "About the battery",
  },
  {
    id: "term",
    title: "Parents’ evening",
    start: new Date(2026, 8, 17, 15, 0),
    end: new Date(2026, 8, 17, 16, 30),
    locked: "From the school calendar",
  },
  {
    id: "cargo",
    title: "Deliver the cargo bike",
    start: new Date(2026, 8, 18, 9, 30),
    end: new Date(2026, 8, 18, 10, 30),
    color: "amber",
    person: priya,
    window: { start: new Date(2026, 8, 18, 8, 0), end: new Date(2026, 8, 18, 12, 0) },
  },
  {
    id: "ride",
    title: "Test rides",
    start: new Date(2026, 8, 18, 14, 0),
    end: new Date(2026, 8, 18, 16, 0),
    color: "teal",
    person: amara,
  },
  {
    id: "fair",
    title: "Bike fair in Halden",
    start: new Date(2026, 8, 18),
    end: new Date(2026, 8, 20),
    allDay: true,
    color: "violet",
  },
  {
    id: "stock",
    title: "Count the stock",
    start: new Date(2026, 8, 24),
    end: new Date(2026, 8, 25),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "pay",
    title: "Pay the invoices",
    start: new Date(2026, 8, 30, 9, 0),
    end: new Date(2026, 8, 30, 9, 30),
    color: "gray",
  },
]

export function EventCalendarLoadingExample() {
  return (
    <EventCalendar
      loading
      frame={false}
      locale="en-GB"
      className="h-140"
      now={now}
      events={planned.slice(0, 5)}
      defaultDate={now}
      views={["month", "week"]}
    />
  )
}
```

### One entry, three sizes

A bar in the month, a block in the week and a row in the agenda. Grey ones with a lock come from elsewhere.

```tsx
"use client"

import { EventItem, type CalendarEvent } from "ordinalui/event-calendar"
import { people, stages } from "ordinalui/samples/data"

const [ines, tomasz, amara, jonas, priya] = people

const planned: CalendarEvent[] = [
  {
    id: "away",
    title: "Jonas is away",
    start: new Date(2026, 8, 14),
    end: new Date(2026, 8, 15),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "talk",
    title: "Plan the week",
    start: new Date(2026, 8, 14, 9, 0),
    end: new Date(2026, 8, 14, 9, 45),
    color: "gray",
    person: ines,
  },
  {
    id: "course",
    title: "Repair course for beginners",
    start: new Date(2026, 8, 14, 16, 0),
    end: new Date(2026, 8, 16, 17, 30),
    color: "violet",
    detail: "Back room",
  },
  {
    id: "brakes",
    title: "Brake bleed",
    start: new Date(2026, 8, 15, 9, 0),
    end: new Date(2026, 8, 15, 10, 30),
    color: "teal",
    person: tomasz,
    status: stages.review,
    detail: "Riverside School",
  },
  {
    id: "wheels",
    title: "Build two wheels",
    start: new Date(2026, 8, 15, 10, 0),
    end: new Date(2026, 8, 15, 12, 0),
    color: "teal",
    person: amara,
    status: stages.progress,
  },
  ...[tomasz, amara, ines].map((person, index) => ({
    id: `fleet-${index + 1}`,
    title: `Fleet bike ${index + 1}`,
    start: new Date(2026, 8, 16, 11, 0),
    end: new Date(2026, 8, 16, 13, 0),
    color: "teal" as const,
    person,
    status: index === 0 ? stages.done : stages.progress,
  })),
  {
    id: "van",
    title: "Pick-up at the school",
    start: new Date(2026, 8, 17, 8, 0),
    end: new Date(2026, 8, 17, 9, 30),
    color: "amber",
    person: priya,
    detail: "14 bikes",
  },
  {
    id: "service",
    title: "Full service",
    start: new Date(2026, 8, 17, 10, 0),
    end: new Date(2026, 8, 17, 13, 30),
    color: "teal",
    person: tomasz,
    status: stages.progress,
    detail: "Halden Couriers",
    description: "The gears slip under load. Check the chain first, then the cassette.",
  },
  {
    id: "call",
    title: "Call Halden Couriers",
    start: new Date(2026, 8, 17, 11, 0),
    end: new Date(2026, 8, 17, 11, 30),
    color: "violet",
    detail: "About the battery",
  },
  {
    id: "term",
    title: "Parents’ evening",
    start: new Date(2026, 8, 17, 15, 0),
    end: new Date(2026, 8, 17, 16, 30),
    locked: "From the school calendar",
  },
  {
    id: "cargo",
    title: "Deliver the cargo bike",
    start: new Date(2026, 8, 18, 9, 30),
    end: new Date(2026, 8, 18, 10, 30),
    color: "amber",
    person: priya,
    window: { start: new Date(2026, 8, 18, 8, 0), end: new Date(2026, 8, 18, 12, 0) },
  },
  {
    id: "ride",
    title: "Test rides",
    start: new Date(2026, 8, 18, 14, 0),
    end: new Date(2026, 8, 18, 16, 0),
    color: "teal",
    person: amara,
  },
  {
    id: "fair",
    title: "Bike fair in Halden",
    start: new Date(2026, 8, 18),
    end: new Date(2026, 8, 20),
    allDay: true,
    color: "violet",
  },
  {
    id: "stock",
    title: "Count the stock",
    start: new Date(2026, 8, 24),
    end: new Date(2026, 8, 25),
    allDay: true,
    color: "gray",
    person: jonas,
  },
  {
    id: "pay",
    title: "Pay the invoices",
    start: new Date(2026, 8, 30, 9, 0),
    end: new Date(2026, 8, 30, 9, 30),
    color: "gray",
  },
]

export function EventCalendarEntriesExample() {
  const [one, other, locked] = ["service", "brakes", "term"].map((id) => planned.find((event) => event.id === id)!)
  return (
    <div className="grid w-full max-w-3xl items-start gap-6 sm:grid-cols-3">
      <div className="flex flex-col gap-1">
        {[one, other, locked].map((event) => (
          <EventItem key={event.id} event={event} locale="en-GB" />
        ))}
      </div>
      <div className="grid h-24 grid-cols-2 gap-1">
        <EventItem event={other} appearance="block" locale="en-GB" />
        <EventItem event={locked} appearance="block" locale="en-GB" />
      </div>
      <div className="rows">
        <EventItem event={one} appearance="detail" locale="en-GB" />
        <EventItem event={other} appearance="detail" locale="en-GB" />
      </div>
    </div>
  )
}
```
