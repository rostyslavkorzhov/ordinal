import { expect, test } from "vitest"

import { load, pages } from "@/gallery/source"

import { settled, show } from "../support/browser"

const chosen =
  "[aria-selected=true], [aria-checked=true], [aria-pressed=true], [aria-current]:not([aria-current=false])"
const others = "[aria-selected=false], [aria-checked=false], [aria-pressed=false], a:not([aria-current])"

/** What people see of an element: its colours and lines, and the same of everything in it. */
const look = (element: Element): string =>
  [element, ...element.querySelectorAll("*")]
    .filter((one) => one.checkVisibility())
    .map((one) =>
      ["", "::before", "::after"]
        .map((part) => {
          const style = getComputedStyle(one, part)
          if (part && style.content === "none") return ""
          const line = (kind: "outline" | "border-bottom") =>
            style.getPropertyValue(`${kind}-style`) === "none"
              ? ""
              : style.getPropertyValue(`${kind}-color`) + style.getPropertyValue(`${kind}-width`)
          return [style.backgroundColor, line("outline"), line("border-bottom")].join()
        })
        .join()
    )
    .join("\n")

// In high contrast the system takes away all backgrounds and shadows. What is chosen must still look chosen.
test.runIf(matchMedia("(forced-colors: active)").matches).each(pages)("$title", async (page) => {
  await load(page)
  const found: string[] = []
  for (const { id, Component } of page.demos) {
    const screen = await show(<Component />)
    await settled()
    for (const element of screen.container.querySelectorAll(chosen)) {
      if (!element.checkVisibility()) continue
      const role = (one: Element) => `${one.tagName} ${one.getAttribute("role")} ${one.getAttribute("data-slot")}`
      let around = element.parentElement
      let other: Element | undefined
      while (around && around !== screen.container.parentElement && !other) {
        other = [...around.querySelectorAll(others)].find(
          (one) => role(one) === role(element) && one.checkVisibility() && !one.matches(chosen)
        )
        around = around.parentElement
      }
      if (other && look(element) === look(other)) found.push(`${id} · ${element.outerHTML.slice(0, 160)}`)
    }
    await screen.unmount()
  }
  expect(found).toEqual([])
})
