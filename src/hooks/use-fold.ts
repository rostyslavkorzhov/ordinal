import * as React from "react"

const firstOf = (count: number) => Array.from({ length: count }, (_, index) => index)

/**
 * Which tabs stay in a row and which move into a menu. The active one always stays, and at least two move or none:
 * a menu with a single entry helps nobody.
 *
 * Put `measure` on an invisible copy of the row whose last child is the button that opens the menu. Its parent is the
 * space there is. With `hug` that parent also gets the width it would like to have, so it does not grow past its tabs.
 */
export function useFold(
  count: number,
  active: number,
  { limit = Infinity, hug = false }: { limit?: number; hug?: boolean } = {}
) {
  const measure = React.useRef<HTMLDivElement>(null)
  const [shown, setShown] = React.useState(() => firstOf(count))
  React.useLayoutEffect(() => {
    const copy = measure.current
    const row = copy?.parentElement
    if (!copy || !row) return
    const update = () => {
      const widths = Array.from(copy.children, (child) => (child as HTMLElement).getBoundingClientRect().width)
      const gap = parseFloat(getComputedStyle(copy).columnGap) || 0
      const widthOf = (tabs: number[]) =>
        tabs.reduce((sum, tab) => sum + widths[tab] + gap, 0) + (tabs.length < count ? widths[count] : -gap)
      const most = count > limit + 1 ? limit : count
      const pick = (room: number) => {
        if (most === count && widthOf(firstOf(count)) <= room) return firstOf(count)
        const keep = (size: number) => (active < size ? firstOf(size) : [...firstOf(size - 1), active])
        let size = Math.max(1, Math.min(most, count - 2))
        while (size > 1 && widthOf(keep(size)) > room) size -= 1
        return keep(size)
      }
      if (hug) row.style.width = `${Math.ceil(widthOf(pick(Infinity)))}px`
      const next = pick(row.getBoundingClientRect().width)
      setShown((now) => (now.join() === next.join() ? now : next))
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
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [count, active, limit, hug])
  return { measure, shown }
}
