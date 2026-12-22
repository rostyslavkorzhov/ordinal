import * as React from "react"

import { widthOf } from "@/hooks/use-fit"

const firstOf = (count: number) => Array.from({ length: count }, (_, index) => index)

/** The tabs that stay when so many have room: the first ones, and the active one in place of the last of them. */
const keep = (size: number, active: number) => (active < size ? firstOf(size) : [...firstOf(size - 1), active])

/**
 * Which tabs stay in a row and which move into a menu. The active one always stays, and at least two move or none:
 * a menu with a single entry helps nobody.
 *
 * Put `measure` on an invisible copy of the row: the tabs, then the button that opens the menu, then the buttons that
 * are only there while no tab has moved. Its parent is the space there is. With `hug` that parent also gets the width
 * it would like to have, so it does not grow past its tabs.
 *
 * A button that comes and goes with the folding has to be inside that parent. Next to it, it would change the space
 * there is, and the row would fold and unfold without end.
 */
export function useFold(
  count: number,
  active: number,
  { limit = Infinity, hug = false }: { limit?: number; hug?: boolean } = {}
) {
  const measure = React.useRef<HTMLDivElement>(null)
  // Only how many have room is remembered. Which ones that are is worked out anew every time: a list from before would
  // still name a tab that has been removed since.
  const [fit, setFit] = React.useState(count)
  const at = active < count ? active : -1
  React.useLayoutEffect(() => {
    const copy = measure.current
    const row = copy?.parentElement
    if (!copy || !row) return
    const update = () => {
      const widths = Array.from(copy.children, widthOf)
      // Hidden, it has no widths. It stays as it is and is measured when it shows up.
      if (widths.some(Number.isNaN)) return
      const gap = parseFloat(getComputedStyle(copy).columnGap) || 0
      const needs = (tabs: number[]) => {
        const buttons = tabs.length < count ? [widths[count]] : widths.slice(count + 1)
        return [...tabs.map((tab) => widths[tab]), ...buttons].reduce((sum, width) => sum + width + gap, -gap)
      }
      const most = count > limit + 1 ? limit : count
      const pick = (room: number) => {
        if (most === count && needs(firstOf(count)) <= room) return count
        let size = Math.max(1, Math.min(most, count - 2))
        while (size > 1 && needs(keep(size, at)) > room) size -= 1
        return size
      }
      if (hug) row.style.width = `${Math.ceil(needs(keep(pick(Infinity), at)))}px`
      setFit(pick(widthOf(row)))
    }
    update()
    let frame = 0
    const observer = new ResizeObserver((changes) => {
      cancelAnimationFrame(frame)
      // The words changed, or their font has arrived. Then the row gets another width, and the browser reports a mistake
      // when that happens while it is still telling everybody about the last one.
      if (changes.some(({ target }) => target === copy.firstElementChild)) frame = requestAnimationFrame(update)
      else update()
    })
    observer.observe(row)
    if (copy.firstElementChild) observer.observe(copy.firstElementChild)
    if (row.parentElement) observer.observe(row.parentElement)
    // Another name, another order or one more button: then the row would like another width, too.
    const redrawn = new MutationObserver(update)
    redrawn.observe(copy, { childList: true, characterData: true, subtree: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      redrawn.disconnect()
    }
  }, [count, at, limit, hug])
  return { measure, shown: keep(Math.min(fit, count), at) }
}
