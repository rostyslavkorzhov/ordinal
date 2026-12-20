import { afterEach, expect, test } from "vitest"
import { page, userEvent } from "vitest/browser"

import { SiteFaq_Questions, SiteHeader_Bar, SiteSwitcher_Topics } from "@/gallery/demos/website"
import { SiteGallery_Pictures } from "@/gallery/demos/site"

import { focusIsOn, press, settled, show } from "../support/browser"

afterEach(() => page.viewport(1280, 900))

test("questions open and close, and say so", async () => {
  await show(<SiteFaq_Questions />)
  const question = page.getByRole("button").first()
  const before = question.element().getAttribute("aria-expanded")
  await userEvent.click(question)
  await expect.element(question).toHaveAttribute("aria-expanded", before === "true" ? "false" : "true")
  await press(" ")
  await expect.element(question).toHaveAttribute("aria-expanded", before!)
})

test("topics change with the arrow keys", async () => {
  await show(<SiteSwitcher_Topics />)
  const topics = page.getByRole("tab")
  topics.first().element().focus()
  await press("ArrowDown")
  await settled()
  await expect.element(topics.nth(1)).toHaveAttribute("aria-selected", "true")
  await expect.element(topics.nth(1)).toHaveFocus()
})

test("pictures that pass by can be stopped", async () => {
  await show(<SiteGallery_Pictures />)
  const moving = () => document.getAnimations().some((animation) => animation.playState === "running")
  await expect.poll(moving).toBe(true)
  await userEvent.click(page.getByRole("button", { name: "Pause" }))
  await userEvent.unhover(page.getByRole("button", { name: "Play" }))
  ;(document.activeElement as HTMLElement).blur()
  await expect.poll(moving).toBe(false)
})

test("on a phone the menu covers the page, and Escape closes it", async () => {
  await page.viewport(375, 700)
  await show(<SiteHeader_Bar />)
  const menu = page.getByRole("button", { name: /menu/i })
  await userEvent.click(menu)
  await settled()
  await expect.element(page.getByRole("dialog")).toBeVisible()
  await press("Escape")
  await settled()
  await expect.element(page.getByRole("dialog")).not.toBeInTheDocument()
  await focusIsOn(/menu/i)
})
