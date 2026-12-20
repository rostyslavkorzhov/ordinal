import type * as React from "react"

const controls = "a[href], button, input, select, textarea, [tabindex]"
const typing = "input:not([type=checkbox], [type=radio]), select, textarea, [contenteditable=true]"

/**
 * What a toolbar owes the keyboard: the arrow keys, Home and End move between its controls. Tab still stops at each of
 * them. Text fields keep their arrow keys, and so do groups that handle them already, such as tabs.
 */
export function moveWithArrows(event: React.KeyboardEvent<HTMLElement>) {
  const bar = event.currentTarget
  const from = event.target as HTMLElement
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  // Keys from a menu that was opened here arrive as well, although the menu is elsewhere on the page.
  if (!bar.contains(from) || from.matches(typing)) return
  const stops = [...bar.querySelectorAll<HTMLElement>(controls)].filter(
    (stop) => stop.tabIndex >= 0 && !stop.matches(":disabled") && stop.checkVisibility()
  )
  const at = stops.indexOf(from)
  const forward = getComputedStyle(bar).direction === "rtl" ? -1 : 1
  const to = { ArrowRight: at + forward, ArrowLeft: at - forward, Home: 0, End: stops.length - 1 }[event.key]
  if (to === undefined || at < 0) return
  event.preventDefault()
  stops[(to + stops.length) % stops.length].focus()
}
