import { afterEach, beforeEach, expect, test } from "vitest"
import { page } from "vitest/browser"

import { ThemeProvider } from "@/components/theme-provider"
import { Gallery, prepare } from "@/gallery/gallery"
import { go } from "@/gallery/route"
import { menu } from "@/gallery/source"

import { problems } from "../support/axe"
import { press, settled, show, texts } from "../support/browser"

// On a phone the menu is a sheet. Samples on the page can have a sidebar of their own.
const phone = innerWidth < 768
const sidebar = page.getByRole(phone ? "dialog" : "navigation", { name: "Documentation" })
const list = () => sidebar.element().querySelector<HTMLElement>("[data-slot=sidebar-content]")!
const current = () => list().querySelector<HTMLElement>("[aria-current=page]")!

/** How far a row is inside the list, from the edge that is closer. The last 40 pixels fade out. */
function inside(element: Element = current()) {
  const [row, box] = [element.getBoundingClientRect(), list().getBoundingClientRect()]
  return Math.round(Math.min(row.top - box.top, box.bottom - row.bottom))
}

async function open(address: string) {
  await go(address)
  await expect.poll(() => current().getAttribute("href")).toBe(address)
  await settled()
}

const before = location.href
beforeEach(async () => {
  history.replaceState(null, "", "/docs/popover")
  await prepare("/docs/popover")
  await show(
    <ThemeProvider>
      <Gallery />
    </ThemeProvider>
  )
  if (phone) await page.getByRole("button", { name: "Toggle sidebar" }).click()
  await expect.element(page.getByRole("link", { name: "Popover", exact: true })).toBeVisible()
  await settled()
})
afterEach(() => history.replaceState(null, "", before))

test("it opens at the page that is shown and follows it, also to both ends", async () => {
  expect(current().textContent).toBe("Popover")
  const middle = (list().clientHeight - current().offsetHeight) / 2
  expect(Math.abs(inside() - middle)).toBeLessThanOrEqual(1)
  // What can be seen already stays where it is.
  const before = list().scrollTop
  await open("/docs/sheet")
  expect(list().scrollTop).toBe(before)
  // At its two ends the list does not fade. Above the first row there is only its heading, below the last one 16px.
  const ends = new Map([
    [menu[0].entries[0].address, 32],
    [menu.at(-1)!.entries.at(-1)!.address, 16],
  ])
  for (const { entries } of menu)
    for (const { address } of [entries[0], entries.at(-1)!]) {
      await open(address)
      expect(inside(), address).toBeGreaterThanOrEqual(ends.get(address) ?? 40)
    }
})

test("a row at the edge comes out of the fade and no further", async () => {
  const before = list().scrollTop
  const edge = list().getBoundingClientRect().bottom
  const rows = [...list().querySelectorAll<HTMLElement>("a")]
  const last = rows.findLast((row) => row.getBoundingClientRect().bottom <= edge)!
  await open(last.getAttribute("href")!)
  expect(inside()).toBeGreaterThanOrEqual(40)
  expect(list().scrollTop - before).toBeLessThanOrEqual(40)
})

test("the keyboard never gets into the fade", async () => {
  current().focus()
  for (let i = 0; i < 30; i++) {
    await press("Tab")
    // The browser rounds, so it can be one pixel less.
    expect(inside(document.activeElement!), document.activeElement!.textContent!).toBeGreaterThanOrEqual(39)
  }
})

test("screen readers get one landmark with a named list for every section", async () => {
  expect(await problems(sidebar.element())).toEqual([])
  for (const { title, entries } of menu) {
    const section = sidebar.getByRole("list", { name: title, exact: true })
    await expect.element(section).toBeInTheDocument()
    expect(texts("a", section.element())).toEqual(entries.map((entry) => entry.title))
  }
})

test("the name on top, the search, the headings and the rows start on one line", async () => {
  const rtl = document.documentElement.dir === "rtl"
  const { left, right } = list().getBoundingClientRect()
  const starts = [
    ...sidebar.element().querySelectorAll("[data-slot=sidebar-menu-button], [data-slot=sidebar-group-label]"),
  ].map((element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    const box = range.getBoundingClientRect()
    return Math.round(rtl ? right - box.right : box.left - left)
  })
  expect(new Set(starts)).toEqual(new Set([20]))
})
