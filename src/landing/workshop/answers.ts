import {
  Calendar03Icon,
  CalendarSearchIcon,
  ChartIncreaseIcon,
  Coins01Icon,
  MailOpen01Icon,
  Note01Icon,
  QuillWrite01Icon,
  UserTime01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { due, money, people, stages, type Person } from "@/components/samples/data"
import type { IconSvgElement } from "@/components/ui/icon"

import {
  at,
  benches,
  dayOf,
  few,
  first,
  freeFor,
  freeHours,
  greeting,
  isLate,
  isOpen,
  now,
  on,
  talkWith,
  today,
  type Job,
  type Span,
  type Talk,
} from "./data"

/*
 * What the assistant knows. There is no model behind it: it reads the orders, the calendar and the letters as they are at
 * this moment, so its answers stay true after somebody has changed something.
 */

/** What it looked at, and what it found there. */
export type Step = { icon: IconSvgElement; title: string; detail: string }
export type Move = { id: string; to: Person; planned?: Span; skip?: boolean }
export const tones = ["Friendly", "Short", "Formal"] as const
export type Tone = (typeof tones)[number]
/** What lies under the words, and what somebody can decide there. */
export type Card =
  | { kind: "handover"; from: Person; moves: Move[] }
  | { kind: "plan"; id: string; planned: Span }
  | { kind: "day"; date: Date; person: Person; planned: Span }
  | { kind: "letter"; customer: string; tone: Tone; texts: Record<Tone, string> }
  | { kind: "month" }
  | { kind: "orders"; ids: string[] }
export type Answer = {
  /** What it says while it works, and what is left of it afterwards. */
  working: string
  worked: string
  steps: Step[]
  /** Between two stars it is strong, and a number such as WO-1042 opens the order. */
  text: string
  card?: Card
  /** What people could ask after it. */
  next: string[]
}

export const asks = {
  ill: "Tomasz is ill. Who can take over?",
  late: "What is late, and what can we do?",
  write: "Tell Halden Couriers how far we are",
  month: "How is September going?",
  today: "What is due today?",
  free: "Who is free tomorrow?",
}

/** The ways to start, on the empty page. */
export const starters: { icon: IconSvgElement; text: string; hint: string }[] = [
  { icon: UserTime01Icon, text: asks.ill, hint: "Finds free hands for every order" },
  { icon: Calendar03Icon, text: asks.late, hint: "Finds the free hours and plans it" },
  { icon: QuillWrite01Icon, text: asks.write, hint: "Writes the letter, and you send it" },
  { icon: ChartIncreaseIcon, text: asks.month, hint: "Sales by day, and what is still to come" },
]

const numbers = "none one two three four five six seven eight nine ten eleven twelve".split(" ")
export const word = (count: number) => numbers[count] ?? String(count)
const Word = (count: number) => word(count)[0].toUpperCase() + word(count).slice(1)
const sum = (jobs: Job[], of: "hours" | "total") => jobs.reduce((all, job) => all + job[of], 0)
const byDue = (a: Job, b: Job) => a.due.localeCompare(b.due)
/** "today", "tomorrow", "on 22 Sept". */
const when = (job: Pick<Job, "due" | "stage">) => {
  const { text } = due(job)
  return /^To/.test(text) ? text.toLowerCase() : `on ${text.replace(", late", "")}`
}
const lastNote = (job: Job) => job.notes.findLast(({ wrote }) => wrote)

function takeOver(jobs: Job[], from: Person): Answer {
  const name = first(from.name)
  const left = jobs.filter((job) => job.person.id === from.id && isOpen(job)).sort(byDue)
  const look = { icon: Wrench01Icon, title: `Orders of ${name}`, detail: word(left.length) }
  const about = { working: "Looking for somebody with time", worked: "Looked at the benches and the calendar" }
  if (left.length === 0)
    return {
      ...about,
      steps: [look],
      text: `**Nothing has to be handed on.** ${name} has no open orders at the moment.`,
      next: [asks.late, asks.month],
    }
  // Four days until Tuesday, with three and a half hours at the bench on each of them.
  const free = (person: Person) =>
    Math.max(
      0,
      14 -
        sum(
          jobs.filter((job) => job.person.id === person.id && isOpen(job)),
          "hours"
        )
    )
  const [to, second] = people
    .slice(0, 3)
    .filter(({ id }) => id !== from.id)
    .sort((a, b) => free(b) - free(a))
  const [work, rides] = [left.filter(({ stage }) => stage !== "review"), left.filter(({ stage }) => stage === "review")]
  let plan = jobs.filter(({ person }) => person.id !== from.id)
  const moves: Move[] = work.map((job) => {
    const planned = freeFor(plan, to, job.hours)
    plan = [...plan, { ...job, person: to, planned }]
    return { id: job.id, to, planned }
  })
  moves.push(...rides.map(({ id }) => ({ id, to: second })))
  const [helper, rider] = [first(to.name), first(second.name)]
  const all = work.length === 1 ? "it" : work.length === 2 ? "both" : `all ${word(work.length)}`
  return {
    ...about,
    steps: [
      look,
      {
        icon: UserTime01Icon,
        title: "Time until Tuesday",
        detail: `${helper} ${free(to)} h, ${rider} ${free(second)} h`,
      },
      ...(moves[0].planned
        ? [{ icon: CalendarSearchIcon, title: `First free hours of ${first(to.name)}`, detail: at(moves[0].planned) }]
        : []),
    ],
    text: work.length
      ? `**${helper} can take ${rides.length ? word(work.length) : all}${rides.length ? `, and ${rider} does the test ride${rides.length > 1 ? "s" : ""}` : ""}.** That is ${sum(work, "hours")} hours of work, and ${helper} has ${free(to)} free until Tuesday. ${work[0].id} comes first: ${work[0].customer} need${/s$/.test(work[0].customer) ? "" : "s"} it ${when(work[0])}.`
      : `**Only ${rides.length === 1 ? "a test ride is" : "test rides are"} left, and ${rider} can do ${rides.length === 1 ? "it" : "them"}.**`,
    card: { kind: "handover", from, moves },
    next: [`Write to ${(work[0] ?? rides[0]).customer}`, asks.late],
  }
}

function whatIsLate(jobs: Job[]): Answer {
  const open = jobs.filter(isOpen)
  const late = open.filter(isLate).sort(byDue)
  const about = { working: "Going through the open orders", worked: "Read the open orders and the calendar" }
  const steps = [
    { icon: Wrench01Icon, title: "Open orders", detail: word(open.length) },
    {
      icon: Calendar03Icon,
      title: "Promised days",
      detail: late.length ? `${word(late.length)} late` : "all on time",
    },
  ]
  if (late.length === 0) {
    const ids = open.filter((job) => job.due === today).map(({ id }) => id)
    return {
      ...about,
      steps,
      text: `**Nothing is late.** ${ids.length ? `${few(ids.length)} ${ids.length === 1 ? "is" : "are"} due today.` : "Nothing more is due today either."}`,
      card: ids.length ? { kind: "orders", ids } : undefined,
      next: [asks.month, asks.ill],
    }
  }
  const [job] = late
  const name = first(job.person.name)
  const planned = freeFor(
    jobs.filter(({ id }) => id !== job.id),
    job.person,
    job.hours
  )
  const note = lastNote(job)
  return {
    ...about,
    steps: [
      ...steps,
      ...(note ? [{ icon: Note01Icon, title: "Notes", detail: `${first(note.person.name)}, ${note.time}` }] : []),
      { icon: CalendarSearchIcon, title: `Free hours of ${name}`, detail: at(planned) },
    ],
    text: `**${few(late.length)} ${late.length === 1 ? "is" : "are"} late.** ${job.id} for ${job.customer} was promised ${when(job)}. ${note ? `${first(note.person.name)} wrote: “${note.wrote}” ` : ""}${name} could do it ${at(planned)}.`,
    card: { kind: "plan", id: job.id, planned },
    next: [`Write to ${job.customer}`, asks.today],
  }
}

const capital = (words: string) => words[0].toUpperCase() + words.slice(1)
/** When the work on it begins or goes on. Nothing if it is finished, or if nobody has planned it. */
const turn = ({ stage, planned }: Job) =>
  ["waiting", "progress"].includes(stage) && planned && planned.start > now ? planned : undefined

/** One sentence about an order, for somebody who waits for it. */
function sentence(job: Job) {
  const thing = capital(job.thing)
  const planned = turn(job)
  if (job.stage === "done") return `${thing} is ready, and you can pick it up until six.`
  if (job.stage === "review") return `${thing} is finished and only needs a test ride.`
  if (isLate(job))
    return `We are sorry, ${job.thing} is late. It ${planned ? `has its turn ${at(planned)}` : "is the next one on the bench"}.`
  if (planned) return `${thing} ${job.stage === "progress" ? "is next," : "has its turn"} ${at(planned)}.`
  if (job.stage === "progress") return `${thing} is on the bench and will be ready ${when(job)}.`
  return `We start with ${job.thing} as soon as a bench is free.`
}

/** The same about several orders. Those with a time come last, one after the other. */
function sentences(jobs: Job[]) {
  const [rest, inTurn] = [false, true].map((later) =>
    jobs.filter((job) => later === Boolean(turn(job) && !isLate(job)))
  )
  inTurn.sort((a, b) => turn(a)!.start.getTime() - turn(b)!.start.getTime())
  return [
    ...rest.sort(byDue).map(sentence),
    ...inTurn.map((job, index) => (index ? `${capital(job.thing)} follows ${at(turn(job)!)}.` : sentence(job))),
  ].join(" ")
}

/** A letter about these orders in three tones. Without an order it is the answer to somebody who asks for help. */
export function letterTo(talk: Talk, about: Job[]): Record<Tone, string> {
  const { customer, wish, letters } = talk
  // Somebody has asked for something for the first time. The bike is not here yet.
  const visit = about.length === 0 || (wish && letters.length === 1 && about.every(isOpen))
  const time = about[0]?.planned ? at(about[0].planned) : "tomorrow at nine"
  const news = visit ? `Of course. Bring the bike in ${time}, and we will look at it together.` : sentences(about)
  const ready = visit || about.every((job) => !isOpen(job))
  return {
    Friendly: `Hello ${greeting(talk)},\n\n${news}${ready ? "" : " We will call you when you can come by."}\n\nSee you soon\nInes`,
    Short: news,
    Formal: `Dear ${customer},\n\n${news} Please let us know if this does not suit you.\n\nKind regards\nInes Moreau, Fernhill Cycles`,
  }
}

/** The orders a letter to somebody is about: the open ones. If all are ready and nobody waits for an answer, the last one. */
export function matters(customer: string, jobs: Job[], talks: Talk[]) {
  const own = jobs.filter((job) => job.customer === customer)
  const open = own.filter(isOpen)
  const last = talks.find((talk) => talk.customer === customer)?.letters.at(-1)
  return open.length || (last && !last.from) ? open : own.toSorted(byDue).slice(-1)
}

function write(jobs: Job[], talks: Talk[], customer: string): Answer {
  const own = jobs.filter((job) => job.customer === customer && isOpen(job))
  const last = talks.find((talk) => talk.customer === customer)?.letters.at(-1)
  const next = own.find(({ planned }) => planned)?.planned
  return {
    working: "Reading what you wrote before",
    worked: "Read the letters and the orders",
    steps: [
      {
        icon: Wrench01Icon,
        title: `Orders of ${customer}`,
        detail: own.length ? `${word(own.length)} open` : "all ready",
      },
      ...(last
        ? [
            {
              icon: MailOpen01Icon,
              title: "Last letter",
              detail: `${last.day.toLowerCase()}, ${last.time}`,
            },
          ]
        : []),
      ...(next ? [{ icon: Calendar03Icon, title: "Calendar", detail: at(next) }] : []),
    ],
    text: `**Here is a letter to ${customer}.** Nothing is sent before you say so.`,
    card: {
      kind: "letter",
      customer,
      tone: "Friendly",
      texts: letterTo(
        talks.find((talk) => talk.customer === customer) ?? talkWith(customer),
        matters(customer, jobs, talks)
      ),
    },
    next: [asks.today, asks.month],
  }
}

/** Sales on each day of September, in euros. The shop is closed on Sundays. */
export const sales = [410, 380, 290, 520, 610, 0, 340, 420, 380, 450, 560, 640, 0, 300, 480, 420, 220]
export const salesSoFar = sales.reduce((all, one) => all + one, 0)

function month(jobs: Job[]): Answer {
  const open = jobs.filter(isOpen)
  return {
    working: "Adding up September",
    worked: "Added up September and compared it with August",
    steps: [
      { icon: Coins01Icon, title: "Finished orders", detail: "61" },
      { icon: ChartIncreaseIcon, title: "Compared with August", detail: "+12%" },
      { icon: Wrench01Icon, title: "Still open", detail: word(open.length) },
    ],
    text: `**${money(salesSoFar)} so far, 12% more than on this day in August.** A little more than half of it comes from repairs. The open orders bring another ${money(sum(open, "total"))} when they are done.`,
    card: { kind: "month" },
    next: [asks.late, asks.today],
  }
}

function dueToday(jobs: Job[]): Answer {
  const open = jobs.filter(isOpen)
  const list = open.filter((job) => job.due <= today).sort(byDue)
  const late = list.filter(isLate).length
  const rides = list.filter(({ stage }) => stage === "review").length
  const onTime = list.length - late
  const all = rides > 1 && rides === list.length
  return {
    working: "Sorting the orders by day",
    worked: "Sorted the orders by day",
    steps: [
      { icon: Wrench01Icon, title: "Open orders", detail: word(open.length) },
      { icon: Calendar03Icon, title: "Due today", detail: word(onTime) },
    ],
    text: `**${few(onTime)} ${onTime === 1 ? "is" : "are"} due today${late ? `, and ${word(late)} ${late === 1 ? "is" : "are"} late` : ""}.** ${rides ? `${all ? "All of them" : few(rides, "bike")} only need${rides === 1 ? "s" : ""} a test ride.` : ""}`,
    card: list.length ? { kind: "orders", ids: list.map(({ id }) => id) } : undefined,
    next: late ? [asks.late, asks.free] : [asks.month, asks.free],
  }
}

function howFar(job: Job): Answer {
  const done = job.work.filter((step) => step.done).length
  const next = job.work.find((step) => !step.done)
  const note = lastNote(job)
  const name = first(job.person.name)
  const started = done
    ? `${Word(done)} of ${word(job.work.length)} steps ${done === 1 ? "is" : "are"} done.`
    : "Nobody has started with it yet."
  return {
    working: `Reading ${job.id}`,
    worked: `Read ${job.id} and its notes`,
    steps: [
      { icon: Wrench01Icon, title: job.title, detail: stages[job.stage].label.toLowerCase() },
      ...(note ? [{ icon: Note01Icon, title: "Notes", detail: `${first(note.person.name)}, ${note.time}` }] : []),
      ...(job.planned ? [{ icon: Calendar03Icon, title: "Calendar", detail: at(job.planned) }] : []),
    ],
    text: isOpen(job)
      ? `**${started}** ${next ? `“${next.name}” comes next. ` : ""}${name} has the order, and it is due ${when(job)}.${note ? ` ${first(note.person.name)} wrote: “${note.wrote}”` : ""}`
      : `**It is ready.** ${name} has finished all the work, and ${job.customer} can pick it up until six.`,
    card: { kind: "orders", ids: [job.id] },
    next: [`Write to ${job.customer}`, asks.today],
  }
}

/** "Ines", "Ines and Amara", "Ines, Amara and Jonas". */
const together = (parts: string[]) =>
  parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : (parts[0] ?? "")

/** The days somebody can name. This Thursday is today, so "Thursday" is the next one. */
const days = { today: 17, tomorrow: 18, friday: 18, monday: 21, tuesday: 22, wednesday: 23, thursday: 24 }

function whoIsFree(jobs: Job[], asked: string): Answer {
  const [, date] = Object.entries(days).find(([name]) => asked.includes(name)) ?? ["today", 17]
  const all = benches
    .map((person) => ({ person, name: first(person.name), free: freeHours(jobs, person, date) }))
    .sort((a, b) => b.free - a.free)
  const [{ person, free }] = all
  const [most, others] = [true, false].map((top) => all.filter((one) => top === (one.free === free)))
  const day = date === 17 ? "the rest of the day" : "the whole day"
  // "Ines has 7 hours, Jonas 7 and Tomasz nothing"
  const rest = others.map(({ name, free }, index) =>
    index ? `${name} ${free || "nothing"}` : `${name} has ${free ? `${free} hours` : "nothing"}`
  )
  return {
    working: "Looking at the benches",
    worked: "Looked at the benches and the calendar",
    steps: [
      { icon: UserTime01Icon, title: "Benches", detail: word(benches.length) },
      { icon: Calendar03Icon, title: "Calendar", detail: dayOf(on(date)).replace(/^T/, "t") },
    ],
    text: `**${together(most.map(({ name }) => name))} ${most.length > 1 ? "have" : "has"} ${free === freeHours([], person, date) ? day : `${free || "no"} hours`}.**${rest.length ? ` ${together(rest)}.` : ""}`,
    card: {
      kind: "day",
      date: on(date),
      person,
      planned: freeFor(jobs, person, 1, date === 17 ? undefined : on(date, 8)),
    },
    next: [asks.ill, asks.late],
  }
}

function bench(jobs: Job[], person: Person): Answer {
  const name = first(person.name)
  const own = jobs.filter((job) => job.person.id === person.id && isOpen(job)).sort(byDue)
  const about = {
    working: `Reading the orders of ${name}`,
    worked: `Read the orders of ${name}`,
    steps: [{ icon: Wrench01Icon, title: `Orders of ${name}`, detail: own.length ? word(own.length) : "none" }],
  }
  if (own.length === 0)
    return { ...about, text: `**${name} has no open orders at the moment.**`, next: [asks.free, asks.today] }
  const hours = sum(own, "hours")
  return {
    ...about,
    text: `**${name} has ${word(own.length)} open order${own.length === 1 ? "" : "s"}.** That is ${hours} hour${hours === 1 ? "" : "s"} of work. ${own[0].id} ${isLate(own[0]) ? "is late" : `comes first, it is due ${when(own[0])}`}.`,
    card: { kind: "orders", ids: own.map(({ id }) => id) },
    next: [`${name} is ill. Who can take over?`, asks.free],
  }
}

const unknown: Answer = {
  working: "",
  worked: "",
  steps: [],
  text: "**In here I only know the workshop.** This is a demonstration without a real model behind it. Ask me about people, days, customers or money, or name an order such as WO-1042.",
  next: [asks.ill, asks.free, asks.late, asks.month],
}

/** Finds out what somebody wants to know, and answers it from the orders, the calendar and the letters. */
export function answerTo(text: string, about: string[], jobs: Job[], talks: Talk[]): Answer {
  const asked = text.toLowerCase()
  const says = (...words: string[]) => new RegExp(`\\b(${words.join("|")})`).test(asked)
  const calls = (name: string) => says(`${first(name).toLowerCase()}\\b`)
  const ids = [...about, ...(text.toUpperCase().match(/WO-\d{4}/g) ?? [])]
  const named = jobs.find(({ id }) => ids.includes(id))
  const customer = named?.customer ?? [...talks, ...jobs].map((one) => one.customer).find(calls)
  const person = people.find(({ name }) => calls(name))

  if (says("ill\\b", "sick", "away\\b", "take over", "hand over", "instead")) return takeOver(jobs, person ?? people[1])
  if (says("write", "tell", "letter", "message", "answer", "reply", "inform"))
    return write(jobs, talks, customer ?? "Halden Couriers")
  if (named) return howFar(named)
  if (says("free\\b", "has time", "have time", "available", "busy")) return whoIsFree(jobs, asked)
  if (says("late\\b", "overdue", "behind")) return whatIsLate(jobs)
  if (says("september", "month", "sales", "money", "turnover", "euro", "earn")) return month(jobs)
  if (person) return bench(jobs, person)
  if (says("today", "due", "next", "now")) return dueToday(jobs)
  const job = jobs.find(
    (one) =>
      one.customer === customer ||
      one.title
        .toLowerCase()
        .split(/\W+/)
        .some((part) => part.length > 4 && says(part))
  )
  return job ? howFar(job) : unknown
}
