import { expect, test } from "vitest"

import { load } from "@/gallery/source"

import { problems } from "../support/axe"
import { complaints, settled, show, wait } from "../support/browser"
import { pages } from "../support/pages"

/** Elements that stick out to the side of a sample, unless something around them scrolls or cuts them off. */
function sticking(sample: HTMLElement) {
  const { left, right } = sample.getBoundingClientRect()
  return [...sample.querySelectorAll<HTMLElement>("*")].filter((element) => {
    const box = element.getBoundingClientRect()
    if (!box.width || !box.height || (box.left >= left - 1 && box.right <= right + 1)) return false
    for (let parent: HTMLElement | null = element; parent && parent !== sample; parent = parent.parentElement) {
      const { overflowX, position, clipPath, opacity } = getComputedStyle(parent)
      if (parent !== element && overflowX !== "visible") return false
      if (position === "fixed" || clipPath !== "none" || opacity === "0") return false
    }
    return true
  })
}

/** Elements that move without end. With "less motion" switched on only a spinner may, because that is all it says. */
const restless = (sample: HTMLElement) =>
  document
    .getAnimations()
    .filter((animation) => animation.effect?.getComputedTiming().iterations === Infinity)
    .map((animation) => (animation.effect as KeyframeEffect).target)
    .filter((element): element is HTMLElement => sample.contains(element) && !!element?.checkVisibility())
    .filter((element) => !element.matches("[data-slot$=spinner], [data-slot$=spinner] *"))

/**
 * Rows that would cut their words in the middle of a letter. Only an element can end in "…", bare words in a flex row
 * cannot. Initials and badges are never longer than their room.
 */
const hardCut = (sample: HTMLElement) =>
  [...sample.querySelectorAll<HTMLElement>("*")].filter((element) => {
    const { display, overflowX } = getComputedStyle(element)
    return (
      /flex|grid/.test(display) &&
      /hidden|clip/.test(overflowX) &&
      [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim().length > 1) &&
      !element.matches("[data-slot^=avatar], [data-slot=badge]")
    )
  })

// Every sample of every page: it renders, nothing complains, nothing sticks out, no word is cut in half, and a screen
// reader can make sense of it.
test.each(pages)("$title", async (page) => {
  await load(page)
  const padding = innerWidth < 500 ? 16 : 24
  // The first time somebody comes, the font arrives after the words.
  document.body.style.fontFamily = "Georgia"
  const { container } = await show(
    page.demos.map(({ id, Component }) => (
      <section key={id} data-demo={id} style={{ padding }}>
        <Component />
      </section>
    ))
  )
  await settled()
  document.body.style.fontFamily = ""
  await settled()
  // A chart draws itself when it knows its size, and then it grows.
  if (container.querySelector(".recharts-responsive-container")) await wait(200)
  const found: string[] = []
  const { scrollWidth, clientWidth } = document.documentElement
  if (scrollWidth > clientWidth) found.push(`the page scrolls sideways: ${scrollWidth} in ${clientWidth}`)
  for (const sample of container.querySelectorAll<HTMLElement>("[data-demo]")) {
    const where = sample.dataset.demo
    for (const problem of await problems(sample)) found.push(`${where} · ${problem}`)
    const [first] = sticking(sample)
    if (first)
      found.push(`${where} · sticks out: ${first.dataset.slot ?? first.tagName} — ${first.outerHTML.slice(0, 200)}`)
    for (const element of hardCut(sample))
      found.push(`${where} · cuts its words without "…": ${element.outerHTML.slice(0, 200)}`)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      for (const element of restless(sample)) found.push(`${where} · still moves: ${element.outerHTML.slice(0, 200)}`)
    if (sample.clientHeight < 2 * padding + 10) found.push(`${where} · is empty`)
  }
  expect(found).toEqual([])
  expect(complaints()).toEqual([])
})
