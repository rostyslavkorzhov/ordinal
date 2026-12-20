import * as React from "react"
import { Calendar03Icon, PlusSignIcon } from "@hugeicons/core-free-icons"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { EventCalendar, EventItem, type CalendarEvent, type CalendarSlot } from "@/components/ui/event-calendar"
import { HoverCardSeparator } from "@/components/ui/hover-card"
import { Icon } from "@/components/ui/icon"
import { Segment, SegmentItem } from "@/components/ui/segment"
import { Step, Steps } from "@/components/ui/steps"
import { money, people, stages } from "@/components/samples/data"

const now = new Date(2026, 8, 17, 10, 24)
const [ines, tomasz, amara, jonas, priya] = people

/** A colour says what kind of work it is: at the bench, on the road or with customers. Everything else is grey. */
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

/** Keeps what people move, open and add. */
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

/** The week. Drag an entry to move it or its lower edge to make it longer. Draw over free hours to add one. */
export function EventCalendar_Week() {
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

/** The month. Long entries run across the days. A column at the end can add up each week. */
export function EventCalendar_Month() {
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

/** The day, with working hours. What lies outside `hours` is listed above and below. `details` fills the card that opens on an entry. */
export function EventCalendar_Day() {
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

/** The agenda. The next 30 days as a list, with the places and notes. The best view on a phone. */
export function EventCalendar_Agenda() {
  const plan = usePlan()
  return <EventCalendar {...plan} locale="en-GB" className="h-160" defaultView="agenda" defaultDate={now} />
}

/** The year. The darker a day, the more is on it. A click on a month or a day opens it. */
export function EventCalendar_Year() {
  return (
    <EventCalendar locale="en-GB" className="h-160" now={now} events={planned} defaultView="year" defaultDate={now} />
  )
}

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

/** Many entries for whole days. More than three rows fold up behind an arrow. `allDayLayout="pile"` shows one a day with the number of all. */
export function EventCalendar_WholeDays() {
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

/** While it loads. A spinner stands next to the title, and what is there already stays. Without `frame` it fills a card or a page. */
export function EventCalendar_Loading() {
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

/** One entry, three sizes. A bar in the month, a block in the week and a row in the agenda. Grey ones with a lock come from elsewhere. */
export function EventCalendar_Entries() {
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

/** In a row. Where someone is in a process with three to five steps. */
export function Steps_Row() {
  const [current, setCurrent] = React.useState(2)
  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <Steps current={current}>
        <Step title="Bike" description="City bike, dark green" />
        <Step title="Work" description="What should be done" />
        <Step title="Price" description="Offer and date" />
        <Step title="Hand over" />
      </Steps>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" disabled={current === 1} onClick={() => setCurrent(current - 1)}>
          Back
        </Button>
        <Button size="sm" disabled={current === 4} onClick={() => setCurrent(current + 1)}>
          Next
        </Button>
      </div>
    </div>
  )
}

/** In a column. With room for what belongs to the open step. */
export function Steps_Column() {
  return (
    <Steps current={2} orientation="vertical" tone="success" className="max-w-sm">
      <Step title="Bike came in" description="Thursday, 08:15" />
      <Step title="Waiting for the price" description="Sent to Halden Couriers">
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge variant="warning">Open since yesterday</Badge>
          <Button variant="outline" size="xs">
            Send again
          </Button>
        </div>
      </Step>
      <Step title="Repair" description="3.5 hours, Tomasz Reid" icon={<Icon icon={Calendar03Icon} />} />
      <Step title="Ready" />
    </Steps>
  )
}
