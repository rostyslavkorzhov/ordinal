import * as React from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { expect, inject, vi } from "vitest"
import { commands, userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"

import { TooltipProvider } from "@/components/ui/tooltip"

/** Renders like an app does: in strict mode, with the direction the test runs in. */
export const show = (children: React.ReactNode) =>
  render(
    <React.StrictMode>
      <DirectionProvider direction={inject("dir") ?? "ltr"}>
        <TooltipProvider>{children}</TooltipProvider>
      </DirectionProvider>
    </React.StrictMode>
  )

export const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/** Lets React finish, jumps to the end of every transition and waits for the next picture. */
export async function settled() {
  await wait(30)
  for (const animation of document.getAnimations())
    if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish()
  await new Promise((done) => requestAnimationFrame(done))
}

/** What React and the libraries wrote to the console. */
export const complaints = () => vi.mocked(console.error).mock.calls.map((call) => String(call[0]).slice(0, 300))

/** Presses keys one after the other: `press("ArrowDown", "Shift+ArrowDown", "a")`. */
export async function press(...keys: string[]) {
  for (const key of keys) {
    const held = key.split("+").slice(0, -1)
    const last = key === "+" ? key : key.split("+").at(-1)
    await userEvent.keyboard(
      `${held.map((one) => `{${one}>}`).join("")}{${last}}${held.map((one) => `{/${one}}`).join("")}`
    )
  }
}

/** The words in an element that a screen reader says. Initials are a picture made of letters. */
export function wordsIn(element: Element | null) {
  const copy = element?.cloneNode(true) as HTMLElement | undefined
  copy?.querySelectorAll("[aria-hidden=true]").forEach((one) => one.remove())
  return (copy?.textContent ?? "").replace(/\s+/g, " ").trim()
}

/** The label of an element, or its words. */
const nameOf = (element: Element | null) => element?.getAttribute("aria-label")?.trim() || wordsIn(element)

/** Waits until the focus is on the element with this name. */
export const focusIsOn = (name: string | RegExp) =>
  expect
    .poll(() => nameOf(document.activeElement))
    .toEqual(typeof name === "string" ? name : expect.stringMatching(name))

/** The text of every element that matches, in the order of the page. */
export const texts = (selector: string, root: ParentNode = document) =>
  [...root.querySelectorAll<HTMLElement>(selector)].filter((one) => one.checkVisibility()).map(nameOf)

/** Drags from the middle of an element, by so many pixels. */
export async function drag(element: Element, [x, y]: [x: number, y: number]) {
  const box = element.getBoundingClientRect()
  const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  await commands.drag([from.x, from.y], [from.x + x, from.y + y])
  await wait(30)
}
