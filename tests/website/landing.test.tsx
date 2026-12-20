import { expect, test } from "vitest"
import { page } from "vitest/browser"

import { ThemeProvider } from "@/components/theme-provider"
import { prompt } from "@/gallery/agents"
import { Landing } from "@/landing/landing"

import { problems } from "../support/axe"
import { complaints, settled, show } from "../support/browser"

const open = () =>
  show(
    <ThemeProvider>
      <Landing />
    </ThemeProvider>
  )
const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches
const films = () => document.getAnimations().filter((one) => (one as CSSAnimation).animationName?.startsWith("film"))
const running = () => films().some((one) => one.playState === "running")

test("it can be read, nothing sticks out, and its links lead somewhere", async () => {
  const { container } = await open()
  await settled()
  expect(await problems(container)).toEqual([])
  expect(document.documentElement.scrollWidth).toBe(document.documentElement.clientWidth)
  const links = [...container.querySelectorAll("a")].map((link) => link.getAttribute("href"))
  expect(links).toContain("/docs")
  expect(links.filter((href) => !href || href === "#")).toEqual([])
  expect(complaints()).toEqual([])
})

test.skipIf(quiet)("the film can be stopped, and stops by itself when nobody can see it", async () => {
  await open()
  await expect.poll(running).toBe(true)
  await page.getByRole("button", { name: "Stop the film" }).click()
  await expect.poll(running).toBe(false)
  await page.getByRole("button", { name: "Play the film" }).click()
  await expect.poll(running).toBe(true)
  scrollTo(0, document.documentElement.scrollHeight)
  await expect.poll(running).toBe(false)
})

test.runIf(quiet)("for people who want less motion there is one still picture", async () => {
  const { container } = await open()
  expect(films()).toEqual([])
  await expect.element(page.getByRole("button", { name: /the film/ })).not.toBeInTheDocument()
  const scenes = [...container.querySelectorAll(".film-scene")]
  expect(scenes.filter((scene) => scene.checkVisibility({ visibilityProperty: true }))).toHaveLength(1)
})

test("the pages below it are the real thing and come when they are needed", async () => {
  await open()
  const shown = (slot: string) => document.querySelector(`[data-slot=${slot}]`) !== null
  expect(shown("app-shell")).toBe(false)
  const views = page.getByRole("radiogroup", { name: "Page" })
  views.element().scrollIntoView({ behavior: "instant" })
  await expect.poll(() => shown("app-shell")).toBe(true)
  await views.getByRole("radio", { name: "Calendar" }).click()
  await expect.poll(() => shown("event-calendar")).toBe(true)
})

test("the prompt is copied, and every app gets the same one", async () => {
  await open()
  await page.getByRole("button", { name: "Copy prompt" }).click()
  await expect.element(page.getByText(/^Copied\./)).toBeInTheDocument()
  expect(await navigator.clipboard.readText()).toBe(prompt)
  const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-slot=agent-card] a")]
  expect(links.map((link) => link.textContent)).toEqual(["Claude Code", "Codex", "Grok Build", "Copilot"])
  for (const { href } of links) {
    // The link for Copilot holds another address, which holds the prompt.
    const text = decodeURIComponent(href)
    expect(text.endsWith(prompt) || decodeURIComponent(text).endsWith(prompt), href).toBe(true)
  }
})
