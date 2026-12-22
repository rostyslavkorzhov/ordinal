import * as React from "react"
import { flushSync } from "react-dom"

import { widthOf } from "@/hooks/use-fit"

const firstOf = (count: number) => Array.from({ length: count }, (_, index) => index)

/** The tabs that stay when so many have room: the first ones, and the active one in place of the last of them. */
const keep = (size: number, active: number) => (active < size ? firstOf(size) : [...firstOf(size - 1), active])

/**
 * What a row does when it shows up. One observer watches all rows, and it is as old as this file, so it is told before
 * the others: a drawing at once also draws what those have asked for by then, and the browser reports a mistake when
 * something gets another size while it is still telling everybody about the last one.
 */
const arrivals = new WeakMap<Element, () => void>()
const watch =
  typeof ResizeObserver === "undefined"
    ? undefined
    : new ResizeObserver((changes) => changes.forEach(({ target }) => arrivals.get(target)?.()))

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
  // Whether the row has found its form since it was added or hidden. Until then nobody has seen it.
  const settled = React.useRef(false)
  const at = active < count ? active : -1
  const most = count > limit + 1 ? limit : count
  // Only how many have room is remembered. Which ones that are is worked out anew every time: a list from before would
  // still name a tab that has been removed since.
  const [fit, setFit] = React.useState(most)
  const [, redraw] = React.useReducer((times: number) => times + 1, 0)
  React.useLayoutEffect(() => {
    const copy = measure.current
    const row = copy?.parentElement
    if (!copy || !row) return
    /** Gives the row its width and says how many have room. */
    const look = () => {
      const widths = Array.from(copy.children, widthOf)
      // Hidden, it has no widths. It is measured when it shows up, and has all of its tabs until then.
      if (widths.some(Number.isNaN)) {
        settled.current = false
        return Infinity
      }
      const gap = parseFloat(getComputedStyle(copy).columnGap) || 0
      const needs = (tabs: number[]) => {
        const buttons = tabs.length < count ? [widths[count]] : widths.slice(count + 1)
        return [...tabs.map((tab) => widths[tab]), ...buttons].reduce((sum, width) => sum + width + gap, -gap)
      }
      const pick = (room: number) => {
        if (most === count && needs(firstOf(count)) <= room) return count
        let size = Math.max(1, Math.min(most, count - 2))
        while (size > 1 && needs(keep(size, at)) > room) size -= 1
        return size
      }
      if (hug) row.style.width = `${Math.ceil(needs(keep(pick(Infinity), at)))}px`
      return pick(widthOf(row))
    }
    let frame = 0
    const update = () => {
      frame = 0
      setFit(look())
    }
    /** It is new or was hidden. What has no room leaves before anybody sees it, and nothing slides to its place. */
    const appear = () => {
      if (settled.current) return
      const before = row.style.width
      const next = look()
      if (next === Infinity) return
      settled.current = true
      // With room for all it looks right as it is, and gets its width in the next frame, for the reason below.
      if (next === most) row.style.width = before
      frame = requestAnimationFrame(update)
      // Twice, because the ground behind the active tab looks for its place while the others are still there.
      for (const draw of [() => setFit(next), redraw]) {
        flushSync(draw)
        for (const one of row.getAnimations({ subtree: true })) if (one instanceof CSSTransition) one.finish()
      }
    }
    // Other tabs, another name, another order or one more button: then the row would like another width, too.
    const change = () => {
      if (hug) row.style.width = ""
      const next = look()
      // With room for all, a new row is right as it has just been drawn.
      if (next === most) settled.current = true
      setFit(next)
    }
    change()
    const observer = new ResizeObserver((changes) => {
      // Then everything is measured in the next frame anyway.
      if (frame) return
      // The words changed, or their font has arrived. Then the row gets another width, and the browser reports a mistake
      // when that happens while it is still telling everybody about the last one.
      if (changes.some(({ target }) => target === copy.firstElementChild)) frame = requestAnimationFrame(update)
      else update()
    })
    arrivals.set(row, appear)
    watch?.observe(row)
    observer.observe(row)
    if (copy.firstElementChild) observer.observe(copy.firstElementChild)
    if (row.parentElement) observer.observe(row.parentElement)
    const redrawn = new MutationObserver(change)
    redrawn.observe(copy, { childList: true, characterData: true, subtree: true })
    return () => {
      cancelAnimationFrame(frame)
      watch?.unobserve(row)
      observer.disconnect()
      redrawn.disconnect()
    }
  }, [count, most, at, hug])
  return { measure, shown: keep(Math.min(fit, most), at) }
}
