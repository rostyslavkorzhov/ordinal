import { expect, test } from "vitest"

import { load } from "@/gallery/source"

import { press, settled, show } from "../support/browser"
import { pages } from "../support/pages"

const stops = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable=true]"

/** Places that take the focus and show it in another way, or only for a moment. */
const others = [
  // Recharts moves the tooltip, not the focus, and its marks take it from the pointer only.
  ".recharts-wrapper *",
  // The box of the digit that comes next has the ring.
  "[data-slot=input-otp]",
].join()

/** Lines, rings and grounds of an element, of what is in it and of the five elements around it. */
function look(element: HTMLElement) {
  const around: Element[] = []
  for (let one: Element | null = element; one && around.length < 5; one = one.parentElement) around.push(one)
  const label = element.id && document.querySelector(`label[for="${CSS.escape(element.id)}"]`)
  return [...around, ...element.querySelectorAll("*"), ...(label ? [label] : [])]
    .flatMap((one) =>
      ["", "::before", "::after"].map((part) => {
        const style = getComputedStyle(one, part)
        if (part && style.content === "none") return ""
        const { boxShadow, outlineStyle, outlineWidth, outlineColor, borderTopColor, backgroundColor, opacity } = style
        return [boxShadow, outlineStyle, outlineWidth, outlineColor, borderTopColor, backgroundColor, opacity].join()
      })
    )
    .join("\n")
}

/** Colours and rings come slowly. Here only the end counts. */
const finish = () => {
  for (const animation of document.getAnimations())
    if (animation.timeline === document.timeline && Number.isFinite(animation.effect?.getComputedTiming().endTime))
      animation.finish()
}

// People who use the keyboard have to see where they are, on everything that can take the focus.
test.each(pages)("$title", { timeout: 120_000 }, async (page) => {
  await load(page)
  const { container } = await show(
    page.demos.map(({ id, Component }) => (
      <section key={id} data-demo={id}>
        <Component />
      </section>
    ))
  )
  await settled()
  // From now on the browser takes the focus for one that came from the keyboard.
  await press("Tab")
  const silent: string[] = []
  for (const element of container.querySelectorAll<HTMLElement>(stops)) {
    if (element.matches(":disabled, [inert] *, [aria-hidden=true]") || element.matches(others)) continue
    if (!element.isConnected || !element.checkVisibility({ visibilityProperty: true })) continue
    ;(document.activeElement as HTMLElement | null)?.blur()
    finish()
    const before = look(element)
    element.focus({ preventScroll: true })
    if (document.activeElement !== element) continue
    finish()
    if (look(element) === before)
      silent.push(`${element.closest<HTMLElement>("[data-demo]")!.dataset.demo} · ${element.outerHTML.slice(0, 160)}`)
  }
  expect(silent).toEqual([])
})
