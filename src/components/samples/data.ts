import type { Hue } from "@/lib/tokens"

/* An invented bicycle workshop. None of these people, places or orders exist. */

export type Person = { id: string; name: string; initials: string; role: string; color: Hue }

export const people: Person[] = [
  { id: "ines", name: "Ines Moreau", initials: "IM", role: "Workshop lead", color: "teal" },
  { id: "tomasz", name: "Tomasz Reid", initials: "TR", role: "Mechanic", color: "emerald" },
  { id: "amara", name: "Amara Okafor", initials: "AO", role: "Mechanic", color: "amber" },
  { id: "jonas", name: "Jonas Lind", initials: "JL", role: "Parts and stock", color: "violet" },
  { id: "priya", name: "Priya Nair", initials: "PN", role: "Front desk", color: "rose" },
]

export type Stage = "waiting" | "progress" | "review" | "done"

/** Blue belongs to what people do: choose, focus, change. So no stage is blue, and nobody's face either. */
export const stages: Record<Stage, { label: string; color: Hue; at: number }> = {
  waiting: { label: "Waiting", color: "gray", at: 0 },
  progress: { label: "In progress", color: "amber", at: 1 },
  review: { label: "Test ride", color: "violet", at: 2 },
  done: { label: "Ready", color: "emerald", at: 3 },
}
export const steps = Object.keys(stages) as Stage[]

export type Order = {
  id: string
  title: string
  customer: string
  person: Person
  stage: Stage
  due: string
  hours: number
  total: number
}

const [ines, tomasz, amara, jonas, priya] = people

export const orders: Order[] = [
  {
    id: "WO-1042",
    title: "Full service before touring season",
    customer: "Halden Couriers",
    person: tomasz,
    stage: "progress",
    due: "2026-09-18",
    hours: 3.5,
    total: 248,
  },
  {
    id: "WO-1041",
    title: "Replace the bottom bracket",
    customer: "Mara Ellison",
    person: amara,
    stage: "waiting",
    due: "2026-09-16",
    hours: 1.25,
    total: 96,
  },
  {
    id: "WO-1040",
    title: "Hydraulic brake bleed, front and rear",
    customer: "Riverside School",
    person: tomasz,
    stage: "review",
    due: "2026-09-17",
    hours: 1,
    total: 72,
  },
  {
    id: "WO-1039",
    title: "Wheel truing after a pothole",
    customer: "Oskar Brandt",
    person: ines,
    stage: "done",
    due: "2026-09-16",
    hours: 0.75,
    total: 38,
  },
  {
    id: "WO-1038",
    title: "Battery diagnosis on a cargo bike",
    customer: "Halden Couriers",
    person: jonas,
    stage: "progress",
    due: "2026-09-19",
    hours: 2,
    total: 140,
  },
  {
    id: "WO-1037",
    title: "Child seat fitting",
    customer: "Leila Haddad",
    person: amara,
    stage: "waiting",
    due: "2026-09-21",
    hours: 0.5,
    total: 25,
  },
  {
    id: "WO-1036",
    title: "New drivetrain, 11 speed",
    customer: "Ben Castell",
    person: tomasz,
    stage: "progress",
    due: "2026-09-22",
    hours: 4,
    total: 412,
  },
  {
    id: "WO-1035",
    title: "Puncture and new rim tape",
    customer: "Nora Finch",
    person: priya,
    stage: "done",
    due: "2026-09-15",
    hours: 0.5,
    total: 19,
  },
  {
    id: "WO-1034",
    title: "Suspension fork rebuild",
    customer: "Oskar Brandt",
    person: ines,
    stage: "review",
    due: "2026-09-17",
    hours: 3,
    total: 185,
  },
  {
    id: "WO-1033",
    title: "Frame inspection for insurance",
    customer: "Mara Ellison",
    person: ines,
    stage: "done",
    due: "2026-09-14",
    hours: 1.5,
    total: 90,
  },
]

export const money = (value: number) =>
  value.toLocaleString("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })
const months = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"]
/** `17 Sept`. Written by hand: Safari shortens September to "Sep", and then the page does not match the one of a server. */
export const day = (value: string) => {
  const [, month, date] = value.split("-").map(Number)
  return `${date} ${months[month - 1]}`
}

/** Today in the workshop is Thursday, 17 September. Near dates are words, and late is the only one with a colour. */
export function due(order: Pick<Order, "due" | "stage">) {
  const days = Math.round((Date.parse(order.due) - Date.parse("2026-09-17")) / 864e5)
  const late = days < 0 && order.stage !== "done"
  const text = days === 0 ? "Today" : days === 1 ? "Tomorrow" : day(order.due) + (late ? ", late" : "")
  return { text, late }
}
