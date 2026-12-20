import type { CalendarEvent } from "@/components/ui/event-calendar"
import { day, orders, people, stages, type Order, type Person } from "@/components/samples/data"
import type { Hue } from "@/lib/tokens"

/* The invented workshop, with all it needs to be worked in: what is planned, what is done and what was written. */

const [ines, tomasz, amara, jonas, priya] = people
export const me = ines

/** Thursday, 17 September 2026, 10:24. In here it always is. */
export const now = new Date(2026, 8, 17, 10, 24)
export const today = "2026-09-17"
/** A moment in this September. The hour is a number: 9.5 is half past nine. */
export const on = (date: number, hour = 0) => new Date(2026, 8, date, Math.floor(hour), (hour % 1) * 60)

export type Span = { start: Date; end: Date }
/** A line in the history of an order: something that was done, or something that was written. */
export type Note = { person: Person; time: string; did?: string; value?: string; wrote?: string }
export type Job = Order & {
  /** What a letter calls it. */
  thing: string
  planned?: Span
  work: { name: string; done: boolean }[]
  notes: Note[]
}

/** `done` says how many steps of the work are finished. */
type Details = { thing: string; planned?: [date: number, from: number, to: number]; done: number; work: string[] }

const details: Record<string, Details & { notes?: Note[] }> = {
  "WO-1047": {
    thing: "the delivery bike",
    planned: [18, 10, 11],
    done: 0,
    work: ["Measure the dynamo", "Change the cable", "Try it in the dark"],
  },
  "WO-1046": {
    thing: "your city bike",
    planned: [18, 14, 15],
    done: 0,
    work: ["Choose a saddle", "Set the height", "Short ride"],
  },
  "WO-1045": {
    thing: "the pair of small school bikes",
    planned: [16, 14, 16],
    done: 2,
    work: ["New pads, front and rear", "Change the cables", "Test ride"],
  },
  "WO-1044": {
    thing: "the wheel",
    planned: [16, 13, 16],
    done: 1,
    work: ["Lace the wheel", "True it", "Connect the hub gear", "Test ride"],
  },
  "WO-1043": {
    thing: "your city bike",
    planned: [15, 14, 14.75],
    done: 2,
    work: ["Clean the rims", "New pads", "Test ride"],
    notes: [{ person: amara, time: "Tue", wrote: "It was the pads. The rims are fine after a good clean." }],
  },
  "WO-1042": {
    thing: "the courier bike",
    planned: [17, 10.5, 14],
    done: 2,
    work: ["Clean and measure the chain", "Change chain and cassette", "Set the gears", "Test ride"],
    notes: [
      { person: tomasz, time: "09:40", wrote: "Chain and cassette are worn. The pads are fine for another season." },
    ],
  },
  "WO-1041": {
    thing: "your bike",
    done: 1,
    work: ["Order the bracket", "Take the crank off", "Fit the new bracket", "Test ride"],
    notes: [{ person: jonas, time: "09:12", wrote: "The bracket came this morning. It is on shelf 4." }],
  },
  "WO-1040": {
    thing: "the large school bike",
    planned: [15, 9, 10],
    done: 2,
    work: ["Bleed the front brake", "Bleed the rear brake", "Test ride"],
  },
  "WO-1039": {
    thing: "the front wheel",
    planned: [15, 11, 11.75],
    done: 3,
    work: ["Check the spokes", "True the wheel", "Test ride"],
  },
  "WO-1038": {
    thing: "the cargo bike",
    planned: [17, 11.5, 13.5],
    done: 1,
    work: ["Read the error log", "Measure the battery", "Write down what it needs"],
    notes: [{ person: jonas, time: "Wed", wrote: "The log shows two deep discharges in August." }],
  },
  "WO-1037": {
    thing: "the child seat",
    planned: [21, 9, 9.5],
    done: 0,
    work: ["Check the seat tube", "Fit the seat", "Show how it comes off"],
  },
  "WO-1036": {
    thing: "your road bike",
    planned: [18, 9, 13],
    done: 1,
    work: ["Take the old parts off", "Fit crank and cassette", "Fit the chain", "Set the gears", "Test ride"],
  },
  "WO-1035": {
    thing: "the rear wheel",
    planned: [14, 15, 15.5],
    done: 2,
    work: ["Find the hole", "New tube and rim tape"],
  },
  "WO-1034": {
    thing: "the fork",
    planned: [16, 9, 12],
    done: 3,
    work: ["Take the fork apart", "Change seals and oil", "Set the pressure for 78 kg", "Test ride"],
  },
  "WO-1033": {
    thing: "the frame",
    planned: [14, 10, 11.5],
    done: 2,
    work: ["Look for cracks", "Write the report"],
  },
}

const more: Order[] = [
  {
    id: "WO-1047",
    title: "Dynamo and rear light do not work",
    customer: "Halden Couriers",
    person: jonas,
    stage: "waiting",
    due: "2026-09-23",
    hours: 1,
    total: 64,
  },
  {
    id: "WO-1046",
    title: "New saddle and a fitting",
    customer: "Ben Castell",
    person: ines,
    stage: "waiting",
    due: "2026-09-24",
    hours: 1,
    total: 88,
  },
  {
    id: "WO-1045",
    title: "Brakes on two school bikes",
    customer: "Riverside School",
    person: amara,
    stage: "progress",
    due: "2026-09-18",
    hours: 2,
    total: 156,
  },
  {
    id: "WO-1044",
    title: "Build a wheel with a hub gear",
    customer: "Oskar Brandt",
    person: ines,
    stage: "progress",
    due: "2026-09-25",
    hours: 3,
    total: 230,
  },
  {
    id: "WO-1043",
    title: "Squeaking brake in the rain",
    customer: "Leila Haddad",
    person: amara,
    stage: "review",
    due: "2026-09-17",
    hours: 0.75,
    total: 45,
  },
]

export const firstJobs: Job[] = [...more, ...orders].map((order) => {
  const { planned, done, work, notes = [], ...rest } = details[order.id]
  return {
    ...order,
    ...rest,
    planned: planned && { start: on(planned[0], planned[1]), end: on(planned[0], planned[2]) },
    work: work.map((name, index) => ({ name, done: index < done })),
    notes: [{ person: priya, time: "Mon", did: "took the bike in" }, ...notes],
  }
})

/** What stands in the calendar and is no order. */
export const firstDates: CalendarEvent[] = [
  { id: "plan", title: "Plan the week", start: on(14, 9), end: on(14, 9.75), locked: "From the shop calendar" },
  {
    id: "van",
    title: "Pick-up at the school",
    start: on(17, 8),
    end: on(17, 9.5),
    detail: "14 bikes",
    locked: "From the shop calendar",
  },
  { id: "course", title: "Repair course", start: on(16, 17), end: on(16, 18.5), locked: "From the course calendar" },
  {
    id: "fair",
    title: "Bike fair in Halden",
    start: on(18),
    end: on(20),
    allDay: true,
    locked: "From the shop calendar",
  },
]

export type Letter = { from?: Person; day: string; time: string; text: string }
export type Talk = {
  customer: string
  color: Hue
  /** Companies and schools have a square face. */
  company?: boolean
  unread?: boolean
  /** They are writing at this moment. */
  typing?: boolean
  put?: "away"
  /** What they ask for, as the title of an order that nobody has made yet. */
  wish?: string
  draft: string
  letters: Letter[]
}

/** The colours of the customers. They are never blue, because blue belongs to what people do. */
const customers: Record<string, Pick<Talk, "color" | "company">> = {
  "Mara Ellison": { color: "pink" },
  "Nora Finch": { color: "orange" },
  "Halden Couriers": { color: "lime", company: true },
  "Riverside School": { color: "cyan", company: true },
  "Oskar Brandt": { color: "purple" },
}
export const talkWith = (customer: string, letters: Letter[] = []): Talk => ({
  customer,
  draft: "",
  letters,
  ...(customers[customer] ?? { color: "gray" }),
})

export const firstTalks: Talk[] = [
  {
    ...talkWith("Nora Finch", [
      {
        day: "Today",
        time: "09:48",
        text: "Hello! My e-bike makes a grinding noise when I push hard. Can you have a look at it this week?",
      },
    ]),
    wish: "Grinding noise on an e-bike",
    unread: true,
  },
  {
    ...talkWith("Mara Ellison", [
      {
        day: "Monday",
        time: "16:02",
        text: "Hi, when I pedal hard there is a click from the middle of the bike. Could it be the bottom bracket?",
      },
      {
        from: priya,
        day: "Monday",
        time: "16:20",
        text: "Very likely. We ordered a new one for you, so Wednesday should work.",
      },
      { day: "Today", time: "09:05", text: "Good morning, is it ready? I need the bike for a trip on Saturday." },
    ]),
    unread: true,
  },
  talkWith("Halden Couriers", [
    { day: "Yesterday", time: "15:10", text: "How far are our bikes? We need both of them on Saturday." },
    {
      from: ines,
      day: "Yesterday",
      time: "15:32",
      text: "The service is done on Friday, and the battery of the cargo bike is next on the bench.",
    },
    { day: "Yesterday", time: "15:40", text: "Perfect, thank you." },
  ]),
  talkWith("Riverside School", [
    { day: "Yesterday", time: "11:05", text: "The children miss their bikes. Can your van come on Friday?" },
    {
      from: priya,
      day: "Yesterday",
      time: "11:20",
      text: "Yes, at nine. The brakes are done, and we ride every bike once more before that.",
    },
  ]),
  talkWith("Oskar Brandt", [
    { day: "Tuesday", time: "17:30", text: "The wheel runs like new. When will the fork be ready?" },
    { from: ines, day: "Tuesday", time: "17:45", text: "On Thursday. I will call you after the test ride." },
  ]),
]

/** What customers write back, once. */
export const replies: Record<string, string> = {
  "Mara Ellison": "That is great news. See you then!",
  "Nora Finch": "Perfect, I will bring it in then. Thank you!",
  "Halden Couriers": "Thank you. Somebody will pick them up on Friday at four.",
  "Riverside School": "Wonderful, the children will be happy.",
}

export const first = (name: string) => name.split(" ")[0]
export const greeting = ({ customer, company }: Pick<Talk, "customer" | "company">) =>
  company ? customer : first(customer)
export const few = (count: number, one = "order") =>
  `${["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"][count] ?? count} ${one}${count === 1 ? "" : "s"}`
export const isOpen = ({ stage }: Order) => stage !== "done"
export const isLate = (job: Order) => isOpen(job) && job.due < today

/** The orders of a view: "all", "mine", "late", "week", the `id` of a person or the name of a customer. */
export const inView = (view: string) => (job: Job) =>
  view === "all" ||
  (view === "mine" && job.person.id === me.id) ||
  (view === "late" && isLate(job)) ||
  (view === "week" && isOpen(job) && job.due < "2026-09-21") ||
  job.person.id === view ||
  job.customer === view
export const viewName = (view: string) =>
  view === "week" ? "Due this week" : (people.find(({ id }) => id === view)?.name ?? view)

const two = (value: number) => String(value).padStart(2, "0")
/** "2026-09-18", the way a day is written in an order. */
export const iso = (date: Date) => `2026-09-${two(date.getDate())}`
export const clock = (date: Date) => `${two(date.getHours())}:${two(date.getMinutes())}`
export const hourOf = (date: Date) => date.getHours() + date.getMinutes() / 60
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
/** "Today", "Tomorrow", "Mon 21". */
export const dayOf = (moment: Date) => {
  const date = moment.getDate()
  return date === 17 ? "Today" : date === 18 ? "Tomorrow" : `${weekdays[moment.getDay()]} ${date}`
}
/** "Today, 14:00", "Mon 21, 09:00". */
export const moment = ({ start }: Span) => `${dayOf(start)}, ${clock(start)}`
export const until = ({ start, end }: Span) => `${moment({ start, end })} to ${clock(end)}`
/** The same inside a sentence: "today at 14:00", "Mon 21 at 09:00". */
export const at = (span: Span) => moment(span).replace(",", " at").replace(/^T/, "t")

/** How a change is told in the history of an order. */
export function told(change: Partial<Job>): Pick<Note, "did" | "value"> | undefined {
  if (change.person) return { did: "gave it to", value: first(change.person.name) }
  if (change.planned) return { did: "planned it for", value: moment(change.planned) }
  if (change.stage) return { did: "moved it to", value: stages[change.stage].label }
  if (change.due) return { did: "changed the day to", value: day(change.due) }
  if (change.customer) return { did: "changed the customer to", value: change.customer }
}

/** Who works on bikes. Priya is at the front desk. */
export const benches = people.filter(({ id }) => id !== "priya")
const busy = (jobs: Job[], person: Person, { start, end }: Span) =>
  jobs.some((job) => job.person.id === person.id && job.planned && job.planned.start < end && job.planned.end > start)

/** How many hours somebody still has on a day. Everybody eats at one. */
export function freeHours(jobs: Job[], person: Person, date: number) {
  let hours = 0
  for (let from = 9; from < 18; from += 0.5) {
    const span = { start: on(date, from), end: on(date, from + 0.5) }
    if (span.start > now && Math.floor(from) !== 13 && !busy(jobs, person, span)) hours += 0.5
  }
  return hours
}

/** The next hours in which somebody has nothing to do, `after` a moment or from this afternoon on, while the shop is open. */
export function freeFor(jobs: Job[], person: Person, hours: number, after?: Date): Span {
  for (const date of [17, 18, 21, 22, 23, 24, 25]) {
    for (let from = date === 17 ? 14 : 9; from + hours <= 18; from += 0.5) {
      const span = { start: on(date, from), end: on(date, from + hours) }
      if (!busy(jobs, person, span) && !(from < 14 && from + hours > 13) && !(after && span.start <= after)) return span
    }
  }
  return { start: on(28, 9), end: on(28, 9 + hours) }
}
