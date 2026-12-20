import { expect, test } from "vitest"
import { userEvent } from "vitest/browser"

import { load } from "@/gallery/source"

import { problems } from "../support/axe"
import { complaints, settled, show } from "../support/browser"
import { pages } from "../support/pages"

const triggers = "button[aria-haspopup]:not([aria-haspopup=false]), [role=combobox]:not([cmdk-input])"
const popups = "[role=menu], [role=listbox], [role=dialog], [role=alertdialog], [data-slot=combobox-content]"
const open = () => [...document.querySelectorAll<HTMLElement>(popups)].filter((popup) => popup.checkVisibility())
const name = (element: HTMLElement) => (element.ariaLabel || element.innerText || element.id).trim().slice(0, 40)

// Opens everything that opens, with the keyboard: what comes up can be read, fits on the screen, closes with Escape
// and gives the focus back.
test.each(pages)("$title", async (page) => {
  await load(page)
  const found: string[] = []
  for (const { id, Component } of page.demos) {
    const screen = await show(<Component />)
    const all = [...screen.container.querySelectorAll<HTMLElement>(triggers)]
    for (const trigger of all.slice(0, 12)) {
      if (
        !trigger.isConnected ||
        !trigger.checkVisibility() ||
        trigger.matches(":disabled, [aria-disabled=true], [tabindex='-1'], [inert] *")
      )
        continue
      const where = `${id} · ${name(trigger)}`
      const before = new Set(open())
      trigger.focus()
      const list = trigger.getAttribute("aria-haspopup") === "menu" || trigger.tagName === "INPUT"
      await userEvent.keyboard(list ? "{ArrowDown}" : "{Enter}")
      await settled()
      const popup = open().find((one) => !before.has(one))
      if (!popup) {
        found.push(`${where} · did not open`)
        continue
      }
      for (const problem of await problems(popup)) found.push(`${where} · ${problem}`)
      const { left, right, top, bottom } = popup.getBoundingClientRect()
      if (left < -1 || top < -1 || right > innerWidth + 1 || bottom > innerHeight + 1)
        found.push(`${where} · is outside of the screen: ${[left, top, right, bottom].map(Math.round)}`)
      await userEvent.keyboard("{Escape}")
      await settled()
      if (open().some((one) => !before.has(one))) found.push(`${where} · Escape does not close it`)
      else if (trigger.isConnected && document.activeElement !== trigger)
        found.push(
          `${where} · the focus went to ${document.activeElement?.tagName} ${name(document.activeElement as HTMLElement)}`
        )
    }
    await screen.unmount()
  }
  expect(found).toEqual([])
  expect(complaints()).toEqual([])
})
