import { describe, expect, test } from "vitest"

import { weekNumber } from "@/lib/dates"
import { layBlocks, layLanes, outsideHours, pieceOf } from "@/lib/event-layout"

const at = (day: number, hour = 0, minute = 0) => new Date(2026, 8, day, hour, minute)
const entry = (id: string, start: Date, end: Date, allDay = false) => ({ id, start, end, allDay })
const hours = (piece: { start: Date; end: Date } | null) =>
  piece && [piece.start, piece.end].map((date) => `${date.getDate()} ${date.getHours()}:${date.getMinutes()}`)

describe("entries in the column of a day", () => {
  test("the ones that overlap start further in, and all end at the same edge", () => {
    const blocks = layBlocks(
      [
        entry("long", at(17, 9), at(17, 12)),
        entry("short", at(17, 10), at(17, 11)),
        entry("late", at(17, 13), at(17, 14)),
      ],
      at(17)
    )
    expect(blocks.map(({ event, left, width, depth }) => [event.id, left, width.toFixed(2), depth])).toEqual([
      ["long", 0, "0.95", 0],
      ["short", 0.13, "0.82", 1],
      ["late", 0, "0.95", 0],
    ])
  })

  test("however many there are, the last one stays wide enough to read", () => {
    const many = Array.from({ length: 9 }, (_, index) => entry(`${index}`, at(17, 9, index * 5), at(17, 12)))
    expect(Math.max(...layBlocks(many, at(17)).map(({ left }) => left))).toBe(0.57)
  })

  test("the same hours make a pile", () => {
    const blocks = layBlocks(
      [1, 2, 3].map((id) => entry(`${id}`, at(17, 9), at(17, 10))),
      at(17)
    )
    expect(blocks).toHaveLength(1)
    expect(blocks[0].pile.map(({ id }) => id)).toEqual(["1", "2", "3"])
  })

  test("hours on several days come back every day, a night is cut at midnight", () => {
    const course = entry("course", at(14, 16), at(16, 17, 30))
    expect(hours(pieceOf(course, at(15)))).toEqual(["15 16:0", "15 17:30"])
    expect(pieceOf(course, at(15))).toMatchObject({ day: 2, days: 3 })
    const night = entry("night", at(17, 22), at(18, 2))
    expect(hours(pieceOf(night, at(17)))).toEqual(["17 22:0", "18 0:0"])
    expect(hours(pieceOf(night, at(18)))).toEqual(["18 0:0", "18 2:0"])
    expect(pieceOf(night, at(19))).toBeNull()
  })

  test("what a view with fewer hours cannot show goes above or below it", () => {
    const events = [
      entry("early", at(17, 6), at(17, 8)),
      entry("across", at(17, 7), at(17, 9)),
      entry("late", at(17, 18), at(17, 19)),
    ]
    const { before, after } = outsideHours(events, at(17), [8, 18])
    expect([before, after].map((list) => list.map(({ id }) => id))).toEqual([["early"], ["late"]])
    expect(layBlocks(events, at(17), [8, 18]).map(({ event }) => event.id)).toEqual(["across"])
  })
})

describe("bars across days", () => {
  test("keep their row on all days, and the last day belongs to them", () => {
    const lanes = layLanes(
      [entry("a", at(14), at(16), true), entry("b", at(16), at(18), true), entry("c", at(17), at(17), true)],
      at(14),
      7
    )
    expect(lanes.map(({ event, from, to, lane }) => [event.id, from, to, lane])).toEqual([
      ["a", 0, 2, 0],
      ["b", 2, 4, 1],
      ["c", 3, 3, 0],
    ])
  })

  test("are cut at the ends of the week", () => {
    const [bar] = layLanes([entry("a", at(10), at(30), true)], at(14), 7)
    expect([bar.from, bar.to]).toEqual([0, 6])
  })
})

test("week numbers follow ISO from Monday on, and 1 January from Sunday on", () => {
  expect(weekNumber(at(17))).toBe(38)
  expect(weekNumber(new Date(2027, 0, 1))).toBe(53)
  expect(weekNumber(new Date(2027, 0, 4))).toBe(1)
  expect(weekNumber(new Date(2027, 0, 1), 0)).toBe(1)
  expect(weekNumber(new Date(2026, 11, 31), 0)).toBe(1)
})
