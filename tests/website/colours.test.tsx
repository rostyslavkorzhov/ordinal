import { expect, test } from "vitest"

import { load, pages } from "@/gallery/source"

import { settled, show } from "../support/browser"

const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!

/** Red, green and blue of a colour as it is written, without how much of it can be seen through. */
function parts(colour: string) {
  canvas.fillStyle = colour.replace(/ \/ [\d.e-]+\)/, ")").replace(/^rgba\((.+), [\d.]+\)$/, "rgb($1)")
  canvas.fillRect(0, 0, 1, 1)
  return canvas.getImageData(0, 0, 1, 1).data.slice(0, 3)
}

const seen = new Map<string, boolean>()
/** A grey with a trace of another colour in it. A pale blue, which means that something is chosen, is much stronger. */
const tinted = (colour: string) => {
  if (!seen.has(colour)) {
    const [red, green, blue] = parts(colour)
    const trace = Math.max(red, green, blue) - Math.min(red, green, blue)
    // One step is what rounding leaves of a pure grey.
    seen.set(colour, trace > 1 && trace < 10 && !/[ ,/] ?0\)$/.test(colour))
  }
  return seen.get(colour)!
}

/** Words and icons that are pale because of one thing around them, and once more because of another. Nobody can read them. */
const weakened = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>("*")].flatMap((element) => {
    const says = element.matches("svg, input, textarea") || [...element.childNodes].some((node) => node.nodeType === 3)
    if (!says || !element.checkVisibility()) return []
    const pale: string[] = []
    for (let around: HTMLElement | null = element; around && around !== container; around = around.parentElement) {
      const strength = Number(getComputedStyle(around).opacity)
      if (strength > 0 && strength < 1) pale.push(around.dataset.slot ?? around.tagName)
    }
    return pale.length > 1
      ? [`${element.closest<HTMLElement>("[data-demo]")!.dataset.demo} · ${pale.join(" in ")}`]
      : []
  })

const properties = ["backgroundColor", "backgroundImage", "borderTopColor", "boxShadow", "color"] as const

// The greys of a page are pure. With a little blue in them, all of it would look like a pale version of what is chosen.
test.skipIf(matchMedia("(forced-colors: active)").matches).each(pages)("$title", async (page) => {
  await load(page)
  const { container } = await show(
    page.demos.map(({ id, Component }) => (
      <section key={id} data-demo={id}>
        <Component />
      </section>
    ))
  )
  await settled()
  const found = new Set<string>()
  for (const element of container.querySelectorAll<HTMLElement>("*"))
    for (const part of ["", "::before", "::after"]) {
      const style = getComputedStyle(element, part)
      if (part && style.content === "none") continue
      for (const property of properties)
        for (const colour of style[property].match(/(?:oklch|oklab|rgba?|color)\([^()]*\)/g) ?? [])
          if (tinted(colour))
            found.add(
              `${element.closest<HTMLElement>("[data-demo]")!.dataset.demo} · ${property} ${colour} of ${element.dataset.slot ?? element.tagName}${part}`
            )
    }
  expect([...found]).toEqual([])
  expect(weakened(container)).toEqual([])
})
