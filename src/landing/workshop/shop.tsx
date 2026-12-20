"use client"

import * as React from "react"

import { toast } from "@/components/ui/sonner"
import type { Order } from "@/components/samples/data"
import { useIsMobile } from "@/hooks/use-mobile"

import { answerTo, letterTo, type Answer, type Card, type Move } from "./answers"
import {
  at,
  few,
  first,
  firstDates,
  firstJobs,
  firstTalks,
  freeFor,
  greeting,
  isOpen,
  me,
  replies,
  talkWith,
  told,
  type Job,
  type Letter,
  type Note,
  type Talk,
} from "./data"

export const pages = ["orders", "board", "calendar", "inbox", "assistant"] as const
export type PageName = (typeof pages)[number]

/** One question and its answer. The steps come one by one, then the words, then what can be decided. */
export type Turn = {
  id: number
  ask: string
  about: string[]
  answer: Answer
  /** How many steps are done. */
  step: number
  state: "working" | "writing" | "done" | "stopped"
  /** How much of the answer was there when somebody stopped it. */
  said?: number
  /** What somebody has decided about the card, and the way back. */
  settled?: "yes" | "no"
  undo?: () => void
}

/** What the window for a new order starts with. */
export type Draft = Partial<Pick<Job, "title" | "customer" | "person" | "stage" | "due" | "planned">>

/** How the list is sorted into groups, and whether it shows what is finished. */
export type Display = { by: "stage" | "person" | "customer"; ready: boolean }

const replaced = (all: Job[], some: Job[]) => all.map((job) => some.find(({ id }) => id === job.id) ?? job)

/**
 * Everything the pages of the workshop share. An order that one page changes is another one on all of them, and whatever
 * changes is written into its history.
 */
function useWorkshop(page: PageName, setPage: (page: PageName) => void) {
  const isMobile = useIsMobile()
  const [jobs, setJobs] = React.useState(firstJobs)
  const [talks, setTalks] = React.useState(firstTalks)
  const [turns, setTurns] = React.useState<Turn[]>([])
  const [draft, setDraft] = React.useState<Draft | null>(null)
  const [finding, setFinding] = React.useState(false)
  const [display, setDisplay] = React.useState<Display>({ by: "stage", ready: true })
  /** See `inView`. */
  const [view, setView] = React.useState("all")
  const [talk, setTalk] = React.useState<string | null>(isMobile ? null : "Nora Finch")
  // Every page remembers the order that is open beside it. At first there is one where it does not cover the list.
  const [beside, setBeside] = React.useState<Partial<Record<PageName, string>>>(() =>
    matchMedia("(min-width: 1100px)").matches ? { orders: "WO-1042" } : {}
  )
  const open = jobs.some(({ id }) => id === beside[page]) ? beside[page] : undefined
  const setOpen = (id?: string) => setBeside((all) => ({ ...all, [page]: id }))

  // What happens a little later: somebody answers. It stops when the workshop closes.
  const timers = React.useRef(new Set<ReturnType<typeof setTimeout>>())
  React.useEffect(() => {
    const running = timers.current
    return () => running.forEach(clearTimeout)
  }, [])
  const later = (wait: number, run: () => void) => void timers.current.add(setTimeout(run, wait))
  // What people look at by then.
  const seen = React.useRef({ page, talk })
  React.useEffect(() => void (seen.current = { page, talk }), [page, talk])

  // Above the frame somebody can choose another page at any time. The window of the last one closes.
  const [last, setLast] = React.useState(page)
  if (page !== last) {
    setLast(page)
    setDraft(null)
    setFinding(false)
  }

  const go = (next: PageName, to: { order?: string; customer?: string; view?: string } = {}) => {
    setPage(next)
    if (to.order) setBeside((all) => ({ ...all, [next]: to.order }))
    if (to.customer) read(to.customer)
    if (to.view) setView(to.view)
  }

  const change = (ids: string[], patch: Partial<Job>, message?: string) => {
    const before = jobs.filter(({ id }) => ids.includes(id))
    const line = told(patch)
    const note: Note[] = line ? [{ person: me, time: "now", ...line }] : []
    setJobs((all) =>
      all.map((job) =>
        ids.includes(job.id)
          ? {
              ...job,
              ...patch,
              work:
                patch.stage === "done" ? job.work.map((step) => ({ ...step, done: true })) : (patch.work ?? job.work),
              notes: [...(patch.notes ?? job.notes), ...note],
            }
          : job
      )
    )
    const undo = { label: "Undo", onClick: () => setJobs((all) => replaced(all, before)) }
    const finished = patch.stage === "done" && before.length === 1 && isOpen(before[0]) ? before[0] : undefined
    if (finished) {
      const { id, customer } = finished
      const letter = letterTo(talkOf(customer), [{ ...finished, stage: "done" }])
      toast.success(`${id} is ready`, {
        cancel: undo,
        action: { label: `Tell ${first(customer)}`, onClick: () => write(customer, letter.Friendly) },
      })
    } else if (message) toast(message, { action: undo })
  }

  /** Gives several orders to others at once, and returns the way back. */
  const handOver = (moves: Move[]) => {
    const before = jobs.filter(({ id }) => moves.some((move) => move.id === id))
    moves.forEach(({ id, to, planned }) => change([id], planned ? { person: to, planned } : { person: to }))
    return () => setJobs((all) => replaced(all, before))
  }

  /** Puts a card into a column of the board, in front of another one or at the end. */
  const move = (id: string, stage: Order["stage"], beforeId: string | null) => {
    const job = jobs.find((one) => one.id === id)!
    setJobs((all) => {
      const rest = all.filter((one) => one.id !== id)
      const at = beforeId ? rest.findIndex((one) => one.id === beforeId) : rest.length
      return rest.toSpliced(
        at,
        0,
        all.find((one) => one.id === id)!
      )
    })
    if (job.stage !== stage) change([id], { stage })
  }

  const add = (order: Omit<Draft, "title"> & { title: string }) => {
    const id = `WO-${Math.max(...jobs.map((job) => Number(job.id.slice(3)))) + 1}`
    const hours = order.planned ? (order.planned.end.getTime() - order.planned.start.getTime()) / 36e5 : 1
    const job: Job = {
      id,
      thing: "your bike",
      customer: "Nora Finch",
      person: me,
      stage: "waiting",
      due: "2026-09-18",
      hours,
      total: Math.round(hours * 52),
      work: ["Look at it together", "Do the work", "Test ride"].map((name) => ({ name, done: false })),
      notes: [{ person: me, time: "now", did: "created the order" }],
      ...order,
    }
    setJobs((all) => [job, ...all])
    toast.success(`${id} created`)
    return job
  }

  const remove = (ids: string[]) => {
    const before = jobs
    setJobs((all) => all.filter(({ id }) => !ids.includes(id)))
    toast(`${few(ids.length)} deleted`, {
      action: {
        label: "Undo",
        onClick: () =>
          setJobs((all) => [
            ...all.filter(({ id }) => !before.some((job) => job.id === id)),
            ...before.map((job) => all.find(({ id }) => id === job.id) ?? job),
          ]),
      },
    })
  }

  /** Finds the next free hours of the person who has the order. */
  const plan = (job: Job) => {
    const others = jobs.filter(({ id }) => id !== job.id)
    const planned = freeFor(others, job.person, job.hours)
    change([job.id], { planned }, `Planned for ${at(planned)}`)
  }

  /** Writes a comment under an order. Whoever has the order answers once. */
  const comment = (job: Job, wrote: string) => {
    const note = (one: Note) =>
      setJobs((all) => all.map((other) => (other.id === job.id ? { ...other, notes: [...other.notes, one] } : other)))
    note({ person: me, time: "now", wrote })
    if (job.person.id === me.id || job.notes.some(({ person, wrote }) => person.id === me.id && wrote)) return
    later(2600, () => note({ person: job.person, time: "now", wrote: "Will do. I will write it down here." }))
  }

  const talkOf = (customer: string) => talks.find((one) => one.customer === customer) ?? talkWith(customer)
  const patchTalk = (customer: string, patch: (talk: Talk) => Partial<Talk>) =>
    setTalks((all) => all.map((one) => (one.customer === customer ? { ...one, ...patch(one) } : one)))
  const read = (customer: string) => {
    setTalk(customer)
    setTalks((all) =>
      all.some((one) => one.customer === customer)
        ? all.map((one) => (one.customer === customer ? { ...one, unread: false, put: undefined } : one))
        : [talkWith(customer), ...all]
    )
  }
  /** Opens the letters of a customer with these words in the field. */
  const write = (customer: string, words = "") => {
    go("inbox", { customer })
    if (words) patchTalk(customer, () => ({ draft: words }))
  }
  const send = (customer: string, text: string) => {
    const letter = (one: Omit<Letter, "day" | "time">) => ({ ...one, day: "Today", time: "now" })
    const known = talkOf(customer)
    setTalks((all) => [
      { ...known, draft: "", unread: false, put: undefined, letters: [...known.letters, letter({ from: me, text })] },
      ...all.filter((one) => one.customer !== customer),
    ])
    if (known.letters.some(({ from, time }) => from?.id === me.id && time === "now")) return
    later(1400, () => patchTalk(customer, () => ({ typing: true })))
    later(4200, () => {
      const there = seen.current.page === "inbox" && seen.current.talk === customer
      patchTalk(customer, ({ letters }) => ({
        typing: false,
        unread: !there,
        letters: [...letters, letter({ text: replies[customer] ?? "Thank you for the quick answer!" })],
      }))
      if (!there)
        toast(`${greeting(known)} answered`, {
          action: { label: "Read", onClick: () => go("inbox", { customer }) },
        })
    })
  }
  const putAway = (customer: string) => {
    const left = talks.filter((one) => one.customer !== customer && !one.put)
    patchTalk(customer, () => ({ put: "away", unread: false }))
    setTalk(isMobile ? null : (left[0]?.customer ?? null))
    toast(`Letters from ${greeting(talkOf(customer))} put away`, {
      action: { label: "Undo", onClick: () => read(customer) },
    })
  }

  const ask = (text: string, about: string[] = []) => {
    const answer = answerTo(text, about, jobs, talks)
    setTurns((all) => [
      ...all.map((turn): Turn => (turn.state === "done" ? turn : { ...turn, state: "stopped" })),
      { id: all.length + 1, ask: text, about, answer, step: 0, state: answer.steps.length ? "working" : "writing" },
    ])
    setPage("assistant")
  }
  const patchTurn = (id: number, patch: Partial<Turn>) =>
    setTurns((all) => all.map((turn) => (turn.id === id ? { ...turn, ...patch } : turn)))
  /** Something on the card of an answer has been changed. */
  const patchCard = (turn: Turn, card: Card) => patchTurn(turn.id, { answer: { ...turn.answer, card } })
  /** Asks the same once more. What has changed since then changes the answer. */
  const again = ({ id, ask, about }: Turn) => {
    const answer = answerTo(ask, about, jobs, talks)
    patchTurn(id, { answer, step: 0, state: answer.steps.length ? "working" : "writing", settled: undefined })
  }
  // The steps go on while somebody looks at another page.
  const working = turns.at(-1)
  React.useEffect(() => {
    if (working?.state !== "working") return
    const { id, step, answer } = working
    const timer = setTimeout(
      () => patchTurn(id, step < answer.steps.length ? { step: step + 1 } : { state: "writing" }),
      step === answer.steps.length ? 400 : 750
    )
    return () => clearTimeout(timer)
  }, [working])

  return {
    page,
    go,
    jobs,
    change,
    move,
    add,
    remove,
    plan,
    comment,
    dates: firstDates,
    open,
    setOpen,
    view,
    setView,
    display,
    setDisplay,
    finding,
    setFinding,
    draft,
    setDraft,
    talks,
    talk,
    setTalk,
    read,
    write,
    send,
    putAway,
    keepDraft: (customer: string, words: string) => patchTalk(customer, () => ({ draft: words })),
    turns,
    ask,
    again,
    patchTurn,
    patchCard,
    handOver,
    forget: () => setTurns([]),
    job: (id?: string) => jobs.find((one) => one.id === id),
    talkOf,
  }
}

const ShopContext = React.createContext<ReturnType<typeof useWorkshop> | null>(null)

export function Shop({
  page,
  onPageChange,
  children,
}: {
  page: PageName
  onPageChange: (page: PageName) => void
  children: React.ReactNode
}) {
  return <ShopContext value={useWorkshop(page, onPageChange)}>{children}</ShopContext>
}

export function useShop() {
  const shop = React.use(ShopContext)
  if (!shop) throw new Error("useShop needs a Shop around it.")
  return shop
}

/** The value, or the last one there was, for something that still shows it while it slides out. */
export function useLast<Value>(value: Value | null | undefined) {
  const [last, setLast] = React.useState(value ?? undefined)
  if (value != null && value !== last) setLast(value)
  return value ?? last
}
