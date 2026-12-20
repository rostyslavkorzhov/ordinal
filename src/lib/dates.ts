/** Small date helpers for the calendar and the schedules. They work on local days, so summer time never shifts a bar. */

const DAY = 86_400_000

export const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days, date.getHours(), date.getMinutes())

export const addMinutes = (date: Date, minutes: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes() + minutes)

/** Whole days from one date to another. Rounding absorbs the hour that summer time adds or removes. */
export const daysBetween = (from: Date, to: Date) =>
  Math.round((startOfDay(to).getTime() - startOfDay(from).getTime()) / DAY)

export const sameDay = (one: Date, other: Date) => daysBetween(one, other) === 0

/** 0 is Sunday, 1 is Monday. */
export const startOfWeek = (date: Date, weekStartsOn = 1) =>
  addDays(startOfDay(date), -((date.getDay() - weekStartsOn + 7) % 7))

export const daysFrom = (start: Date, count: number) =>
  Array.from({ length: count }, (_, index) => addDays(start, index))

/** Minutes after midnight. */
export const minutesOf = (date: Date) => date.getHours() * 60 + date.getMinutes()

/** Minutes after the midnight a day begins with. The next midnight is 1440. */
export const minutesInto = (day: Date, moment: Date) => daysBetween(day, moment) * 1440 + minutesOf(moment)

/** The number of a week. From Monday on it is the ISO week, otherwise week 1 is the one with 1 January. */
export function weekNumber(date: Date, weekStartsOn = 1) {
  const start = startOfWeek(date, weekStartsOn)
  // A week belongs to the year of its fourth day, or of its last one where 1 January decides.
  const year = addDays(start, weekStartsOn === 1 ? 3 : 6).getFullYear()
  const first = startOfWeek(new Date(year, 0, weekStartsOn === 1 ? 4 : 1), weekStartsOn)
  return daysBetween(first, start) / 7 + 1
}
