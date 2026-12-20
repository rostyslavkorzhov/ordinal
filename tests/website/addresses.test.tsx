import { afterEach, beforeEach, expect, test } from "vitest"
import { page } from "vitest/browser"

import { ThemeProvider } from "@/components/theme-provider"
import { Gallery, prepare } from "@/gallery/gallery"
import { go } from "@/gallery/route"
import { pages } from "@/gallery/source"

import { complaints, show } from "../support/browser"

// Samples of a website have a heading of their own.
const title = page.getByRole("heading", { level: 1 }).first()
const body = () => document.querySelector<HTMLElement>("[data-slot=page-body]")!
const start = location.href

async function open(address: string) {
  history.replaceState(null, "", address)
  await prepare(address.replace(/\/$/, ""))
  await show(
    <ThemeProvider>
      <Gallery />
    </ThemeProvider>
  )
}

beforeEach(() => {
  expect(new Set(pages.map((one) => one.address)).size).toBe(pages.length)
})
afterEach(() => history.replaceState(null, "", start))

test("a link changes the page, and the way back leads to the same place", async () => {
  await open("/docs/button")
  await expect.element(title).toHaveTextContent("Button")
  // The last link stands at the end of a long page.
  let place = 0
  document.addEventListener("click", () => (place = body().scrollTop), { capture: true, once: true })
  await page.getByRole("navigation", { name: "Pages" }).getByRole("link").last().click()
  await expect.element(title).not.toHaveTextContent("Button")
  expect(location.pathname).not.toBe("/docs/button")
  expect(body().scrollTop).toBe(0)
  expect(place).toBeGreaterThan(300)
  history.back()
  await expect.element(title).toHaveTextContent("Button")
  await expect.poll(() => body().scrollTop).toBe(place)
  expect(complaints()).toEqual([])
})

test("a slash at the end is the same page", async () => {
  await open("/docs/button/")
  await expect.element(title).toHaveTextContent("Button")
})

test("a page that does not exist says so and shows where to go", async () => {
  await open("/docs/button")
  await go("/docs/nothing")
  await expect.element(page.getByText("There is no such page")).toBeVisible()
  await page.getByRole("link", { name: "See all components" }).click()
  await expect.element(title).toHaveTextContent("All components")
})

test("a part of a website fills a page of its own, and there is a way back", async () => {
  await open("/docs/site/hero")
  const full = page.getByRole("link", { name: "Full size" }).first()
  expect(new URL((full.element() as HTMLAnchorElement).href).pathname).toMatch(/^\/docs\/site\/hero\/[a-z-]+$/)
  await full.click()
  await expect.element(page.getByRole("navigation", { name: "Documentation" })).not.toBeInTheDocument()
  await page.getByRole("link", { name: "Back" }).click()
  await expect.element(title).toHaveTextContent("Hero")
})
