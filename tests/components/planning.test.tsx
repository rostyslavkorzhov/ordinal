import { afterEach, describe, expect, test } from "vitest"
import { commands, page, userEvent } from "vitest/browser"
import { de, enUS } from "react-day-picker/locale"

import { Calendar } from "@/components/ui/calendar"
import { Gantt } from "@/components/ui/gantt"
import { Gantt_Week, Kanban_Board } from "@/gallery/demos/patterns"
import { Calendar_Modes } from "@/gallery/demos/forms"
import {
  EventCalendar_Agenda,
  EventCalendar_Day,
  EventCalendar_Month,
  EventCalendar_Week,
  EventCalendar_WholeDays,
  EventCalendar_Year,
} from "@/gallery/demos/planning"

import { drag, focusIsOn, press, settled, show, texts } from "../support/browser"

describe("the event calendar", () => {
  // The first one is in the calendar. After a while a card with the details may show a second one.
  const entry = (name: string) => page.getByRole("button", { name: new RegExp(`^${name}`) }).first()

  test("Alt with the arrow keys moves an entry by 15 minutes or a day, with Shift only its end", async () => {
    await show(<EventCalendar_Week />)
    await expect.element(entry("Full service")).toHaveAccessibleName(/Thursday 17 September, 10:00 to 13:30/)
    entry("Full service").element().focus()
    await press("Alt+ArrowDown")
    await expect.element(entry("Full service")).toHaveAccessibleName(/Thursday 17 September, 10:15 to 13:45/)
    await press("Alt+ArrowRight")
    await expect.element(entry("Full service")).toHaveAccessibleName(/Friday 18 September, 10:15 to 13:45/)
    await press("Alt+Shift+ArrowUp")
    await expect.element(entry("Full service")).toHaveAccessibleName(/Friday 18 September, 10:15 to 13:30/)
    await focusIsOn(/^Full service/)
    expect(texts("[role=status]").join(" ")).toMatch(/Full service/)
  })

  test("an entry can be dragged to another hour and day", async () => {
    await show(<EventCalendar_Week />)
    const days = [...document.querySelectorAll("[data-slot=calendar-day-heading]")].map((one) =>
      one.getBoundingClientRect()
    )
    await drag(entry("Brake bleed").element(), [days[1].x - days[0].x, 0])
    await expect.element(entry("Brake bleed")).toHaveAccessibleName(/Wednesday 16 September, 09:00 to 10:30/)
  })

  test("its lower edge can be dragged", async () => {
    await show(<EventCalendar_Week />)
    const edge = entry("Full service").element().closest("[class*=absolute]")!.querySelector("[data-edge=end]")!
    await drag(edge, [0, 64])
    await expect.element(entry("Full service")).toHaveAccessibleName(/Thursday 17 September, 10:00 to 14:30/)
  })

  test("shows a month, and goes to the next one", async () => {
    await show(<EventCalendar_Week />)
    await userEvent.click(page.getByRole("button", { name: "View: Week" }))
    await userEvent.click(page.getByRole("menuitem", { name: /Month/ }))
    await settled()
    await expect.element(entry("Pay the invoices")).toBeVisible()
    await userEvent.click(page.getByRole("button", { name: "Next" }))
    await expect.element(page.getByRole("heading", { name: "October 2026" })).toBeVisible()
    await userEvent.click(page.getByRole("button", { name: "Today" }))
    await expect.element(page.getByRole("heading", { name: "September 2026" })).toBeVisible()
  })

  test("drawing over free hours adds an entry, on a quarter of an hour", async () => {
    await show(<EventCalendar_Week />)
    const day = document.querySelectorAll("[data-slot=calendar-day]")[2]
    const hour = document.querySelector("[data-hour='14']")!
    const [x, y] = [day.getBoundingClientRect().x + 30, hour.getBoundingClientRect().y + 2]
    await commands.drag([x, y], [x, y + 80])
    await expect.element(entry("New entry ?,")).toHaveAccessibleName(/Wednesday 16 September, 14:00 to 15:30/)
  })

  test("Escape gives up a drag, and the click that follows opens nothing", async () => {
    await show(<EventCalendar_Week />)
    const item = entry("Brake bleed").element()
    const box = item.getBoundingClientRect()
    const [x, y] = [box.x + 12, box.y + 12]
    const point = (type: string, dy = 0) =>
      item.dispatchEvent(new PointerEvent(type, { bubbles: true, button: 0, clientX: x, clientY: y + dy }))
    point("pointerdown")
    point("pointermove", 64)
    await expect.element(entry("Brake bleed")).toHaveAccessibleName(/10:00 to 11:30/)
    await press("Escape")
    await expect.element(entry("Brake bleed")).toHaveAccessibleName(/09:00 to 10:30/)
    point("pointerup", 64)
    item.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await settled()
    expect(entry("Brake bleed").element().dataset.selected).toBeUndefined()
  })

  test("what comes from elsewhere can be read but not moved or opened", async () => {
    await show(<EventCalendar_Week />)
    const locked = entry("Parents’ evening")
    await expect.element(locked).toHaveAccessibleName(/Thursday 17 September, 15:00 to 16:30, Locked/)
    await expect.element(locked).toHaveAttribute("aria-disabled", "true")
    locked.element().focus()
    await press("Alt+ArrowRight", "Enter")
    await expect.element(locked).toHaveAccessibleName(/Thursday 17 September/)
    expect(locked.element().dataset.selected).toBeUndefined()
  })

  test("entries with the same hours are a pile with a list behind it", async () => {
    await show(<EventCalendar_Week />)
    await userEvent.click(page.getByRole("button", { name: /^3 events, Wednesday 16 September/ }))
    const list = page.getByRole("dialog", { name: "Wednesday 16 September" })
    await expect.element(list).toBeVisible()
    expect(texts("li", list.element())).toHaveLength(3)
    await userEvent.click(list.getByRole("button", { name: /Fleet bike 2/ }))
  })

  test("the letters change the view while the focus is inside", async () => {
    await show(<EventCalendar_Week />)
    const view = () => document.querySelector<HTMLElement>("[data-slot=event-calendar]")!.dataset.view
    await press("m")
    expect(view()).toBe("week")
    page.getByRole("button", { name: "Today" }).element().focus()
    for (const [letter, name] of Object.entries({ m: "month", a: "agenda", y: "year", d: "day", w: "week" })) {
      await press(letter)
      await expect.poll(view).toBe(name)
    }
  })

  test("a day with working hours lists the rest above and below", async () => {
    await show(<EventCalendar_Day />)
    const band = (side: string) => texts(`[data-slot=out-of-window-band-${side}] button`).join()
    expect(band("before")).toMatch(/Open the gate/)
    expect(band("after")).toMatch(/Evening of the cycling club/)
    expect(document.querySelectorAll("[data-hour]")).toHaveLength(10)
  })

  test("many entries for whole days fold up", async () => {
    await show(<EventCalendar_WholeDays />)
    const bars = () => document.querySelectorAll("[data-slot=all-day-lanes] [data-slot=event-item]").length
    expect(bars()).toBe(2)
    await userEvent.click(page.getByRole("button", { name: "Show all entries that take the whole day" }))
    await expect.poll(bars).toBeGreaterThan(5)
    await userEvent.click(page.getByRole("button", { name: "Show fewer entries that take the whole day" }))
    await expect.poll(bars).toBe(2)
  })

  test("a number in the month opens its day", async () => {
    await show(<EventCalendar_Month />)
    await userEvent.click(page.getByRole("button", { name: /^Friday 18 September/ }).first())
    await expect.element(page.getByRole("heading", { level: 2 })).toMatchTextContent(/18 Sept/)
    expect(document.querySelector("[data-slot=day-view]")).not.toBeNull()
  })

  test("Escape closes the list of a full day at once and gives the focus back", async () => {
    await show(<EventCalendar_Month />)
    const more = page.getByRole("button", { name: /more$/ }).first()
    ;(more.element() as HTMLElement).focus()
    await press("Enter")
    await expect.element(page.getByRole("dialog")).toBeVisible()
    await settled()
    await press("Escape")
    await expect.element(page.getByRole("dialog")).not.toBeInTheDocument()
    expect(document.activeElement).toBe(more.element())
  })

  describe("on a phone", () => {
    afterEach(() => page.viewport(1280, 900))

    test("the week opens with today in sight", async () => {
      await page.viewport(375, 700)
      await show(<EventCalendar_Week />)
      await settled()
      const today = document.querySelector("[data-slot=calendar-day-heading]:has([data-today])")!
      const { left, right } = today.getBoundingClientRect()
      expect(left).toBeGreaterThanOrEqual(0)
      expect(right).toBeLessThanOrEqual(375)
      expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(375)
    })
  })

  test("the year counts, and the agenda leaves out empty days", async () => {
    const year = await show(<EventCalendar_Year />)
    await expect.element(page.getByRole("region", { name: "September 2026" })).toBeVisible()
    expect(document.querySelector("[aria-current=date]")!.textContent).toMatch(/17 September, 4 events/)
    await year.unmount()
    await show(<EventCalendar_Agenda />)
    expect(texts("[data-slot=agenda-view] h3")).toEqual([
      "Thursday 17 Sept",
      "Friday 18 Sept",
      "Saturday 19 Sept",
      "Sunday 20 Sept",
      "Thursday 24 Sept",
      "Friday 25 Sept",
      "Wednesday 30 Sept",
    ])
  })
})

describe("the timeline", () => {
  const bar = (name: string) => page.getByRole("button", { name: new RegExp(`^${name}`) })

  test("Alt with the arrow keys moves a bar by a day, with Shift only its end", async () => {
    await show(<Gantt_Week />)
    bar("School visit").element().focus()
    await press("Alt+ArrowRight")
    await expect.element(bar("School visit")).toHaveAccessibleName(/18 September to 22 September/)
    await press("Alt+Shift+ArrowLeft")
    await expect.element(bar("School visit")).toHaveAccessibleName(/18 September to 21 September/)
  })

  test("a bar can be dragged", async () => {
    await show(<Gantt_Week />)
    await drag(bar("School visit").element(), [-160, 0])
    await expect.element(bar("School visit")).not.toHaveAccessibleName(/17 September to 21 September/)
  })

  test.each([
    [40, "September 2026"],
    [26, "Sep 2026"],
    [15, "Sep"],
  ])("with days of %i pixels a month is called %s", async (dayWidth, name) => {
    await show(
      <Gantt tasks={[]} from={new Date(2026, 8, 27)} to={new Date(2026, 9, 31)} dayWidth={dayWidth} locale="en" />
    )
    const month = document.querySelector("[data-slot=gantt-month] .truncate")!
    await expect.poll(() => month.textContent).toBe(name)
    expect(month.scrollWidth).toBeLessThanOrEqual(month.clientWidth + 1)
  })
})

describe("the board", () => {
  const column = (name: string) => texts(`[aria-label="${name}"] h4`)

  test("Space lifts a card, the arrow keys carry it, Space puts it down", async () => {
    await show(<Kanban_Board />)
    page.getByRole("group", { name: "Child seat fitting" }).element().focus()
    await press(" ", "ArrowRight", " ")
    await expect.poll(() => column("In progress")).toContain("Child seat fitting")
    expect(column("Waiting")).toEqual(["Replace the bottom bracket"])
    await focusIsOn("Child seat fitting")
  })

  test("Escape puts it back", async () => {
    await show(<Kanban_Board />)
    page.getByRole("group", { name: "Child seat fitting" }).element().focus()
    await press(" ", "ArrowRight", "Escape")
    await settled()
    expect(column("Waiting")).toContain("Child seat fitting")
  })

  test("a card can be dragged", async () => {
    await show(<Kanban_Board />)
    const from = page.getByRole("group", { name: "Child seat fitting" }).element()
    const to = document.querySelector("[aria-label='In progress']")!
    const distance =
      to.getBoundingClientRect().x - document.querySelector("[aria-label='Waiting']")!.getBoundingClientRect().x
    await drag(from, [distance, 0])
    await expect.poll(() => column("In progress")).toContain("Child seat fitting")
  })
})

test("a week starts on Monday, unless the language or `weekStartsOn` says otherwise", async () => {
  await show(
    <>
      <Calendar />
      <Calendar locale={de} />
      <Calendar locale={enUS} />
      <Calendar weekStartsOn={6} />
    </>
  )
  expect(texts("thead th:first-child")).toEqual(["Monday", "Montag", "Sunday", "Saturday"])
})

test("a date is found with the arrow keys and Page Down", async () => {
  await show(<Calendar_Modes />)
  document.querySelector<HTMLElement>("td button[tabindex='0']")!.focus()
  await focusIsOn("Friday, September 18, 2026, selected")
  await press("ArrowRight")
  await focusIsOn("Saturday, September 19, 2026")
  await press("ArrowDown")
  await focusIsOn("Saturday, September 26, 2026")
  await press("PageDown")
  await focusIsOn("Monday, October 26, 2026")
  await press("Enter")
  await focusIsOn("Monday, October 26, 2026, selected")
})
