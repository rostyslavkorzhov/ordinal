import { addDays, addMinutes, daysBetween, minutesInto, minutesOf, sameDay, startOfDay } from "@/lib/dates"

/** Where the entries of a calendar go. Nothing here draws, so a test can check it without a page. */

export interface Span {
  start: Date
  end: Date
}

interface Entry extends Span {
  id: string
  allDay?: boolean
}

/** The last day an entry touches. One that ends at midnight does not reach into the next day. */
export const lastDay = (entry: Omit<Entry, "id">) =>
  startOfDay(entry.allDay || entry.end <= entry.start ? entry.end : new Date(entry.end.getTime() - 1))

/** Takes whole days, or more than one. */
export const isLong = (entry: Omit<Entry, "id">) => entry.allDay || !sameDay(entry.start, lastDay(entry))

/** Whether an entry touches a day. */
export const touches = (entry: Omit<Entry, "id">, day: Date) =>
  daysBetween(entry.start, day) >= 0 && daysBetween(day, lastDay(entry)) >= 0

export interface Lane<T> {
  event: T
  /** The first and the last day it takes, counted from the first one shown. */
  from: number
  to: number
  lane: number
}

/** Rows of bars. Every entry keeps its row on all its days, and no two share a place. Longer ones go first. */
export function layLanes<T extends Entry>(events: T[], start: Date, count: number): Lane<T>[] {
  const lanes: Lane<T>[][] = []
  return events
    .map((event) => ({ event, from: daysBetween(start, event.start), to: daysBetween(start, lastDay(event)) }))
    .filter(({ from, to }) => from < count && to >= 0)
    .sort(
      (a, b) =>
        Math.max(0, a.from) - Math.max(0, b.from) ||
        b.to - b.from - (a.to - a.from) ||
        Number(isLong(b.event)) - Number(isLong(a.event)) ||
        a.event.start.getTime() - b.event.start.getTime()
    )
    .map(({ event, from, to }) => {
      let lane = 0
      while (lanes[lane]?.some((other) => Math.max(0, from) <= other.to && to >= other.from)) lane++
      const placed = { event, from: Math.max(0, from), to: Math.min(count - 1, to), lane }
      ;(lanes[lane] ??= []).push(placed)
      return placed
    })
}

/** What an entry takes of one day. */
export interface Piece<T> extends Span {
  event: T
  /** The second of three days, for an entry that comes back every day. */
  day?: number
  days?: number
}

/**
 * The hours an entry takes on a day. From Monday 9:00 to Wednesday 17:00 means nine to five on three days. One that
 * ends earlier in the day than it starts runs through the night.
 */
export function pieceOf<T extends Entry>(event: T, day: Date): Piece<T> | null {
  if (event.allDay || !touches(event, day)) return null
  if (!isLong(event)) return { event, start: event.start, end: event.end }
  const midnight = startOfDay(day)
  const at = (moment: Date) => addMinutes(midnight, minutesOf(moment))
  const days = daysBetween(event.start, lastDay(event)) + 1
  const count = { day: daysBetween(event.start, day) + 1, days }
  if (minutesOf(event.end) > minutesOf(event.start))
    return { event, start: at(event.start), end: at(event.end), ...count }
  return {
    event,
    start: sameDay(event.start, day) ? event.start : midnight,
    end: sameDay(event.end, day) ? event.end : addDays(midnight, 1),
    ...count,
  }
}

/** A block in the column of a day. `left` and `width` are shares of the column. */
export interface Block<T> extends Piece<T> {
  /** All entries with the very same hours, this one first. They become one pile. */
  pile: T[]
  left: number
  width: number
  depth: number
}

const STEP = 0.13
const FURTHEST = 0.57
const WIDTH = 0.95

/** Before, within or after the hours that a view shows. */
function sideOf(piece: Span, day: Date, [from, to]: [number, number]) {
  if (minutesInto(day, piece.start) >= to * 60) return "after"
  // An entry without a length belongs to the hour it is at.
  return minutesInto(day, piece.end) <= from * 60 && minutesInto(day, piece.start) < from * 60 ? "before" : "within"
}

/** The entries of a day that a view with fewer hours cannot show. */
export function outsideHours<T extends Entry>(events: T[], day: Date, hours: [number, number]) {
  const pieces = events
    .flatMap((event) => pieceOf(event, day) ?? [])
    .sort((a, b) => a.start.getTime() - b.start.getTime())
  const on = (side: string) => pieces.filter((piece) => sideOf(piece, day, hours) === side).map(({ event }) => event)
  return { before: on("before"), after: on("after") }
}

/**
 * Entries at the same time lie on each other like cards: each starts 13% further in than the one below and ends at the
 * same edge. The earlier and longer ones lie below. Entries with the same hours become a pile with a number on it.
 */
export function layBlocks<T extends Entry>(events: T[], day: Date, hours: [number, number] = [0, 24]): Block<T>[] {
  const open = events
    .flatMap((event) => pieceOf(event, day) ?? [])
    .filter((piece) => sideOf(piece, day, hours) === "within")
    .sort((a, b) => a.start.getTime() - b.start.getTime() || b.end.getTime() - a.end.getTime())
  const blocks: Block<T>[] = []
  while (open.length > 0) {
    // The earliest one, with all that begin while it lasts.
    const [first] = open
    const meets = (piece: Piece<T>) => piece === first || (piece.start < first.end && piece.end > first.start)
    const group = open.filter(meets)
    open.splice(0, open.length, ...open.filter((piece) => !meets(piece)))
    const piles: Piece<T>[][] = []
    for (const piece of group) {
      const same = piles.find(([one]) => +one.start === +piece.start && +one.end === +piece.end)
      if (same) same.push(piece)
      else piles.push([piece])
    }
    piles.forEach((pieces, depth) => {
      const left = Math.min(STEP * depth, FURTHEST)
      blocks.push({ ...pieces[0], pile: pieces.map((piece) => piece.event), left, width: WIDTH - left, depth })
    })
  }
  return blocks
}
