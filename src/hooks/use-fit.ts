import * as React from "react"

/** The width as it is laid out: with its fractions, and without the scale of a surface that is just opening. */
export const widthOf = (element: Element) => parseFloat(getComputedStyle(element).width)

/**
 * How many children of a row fit into the space around it.
 * Put `measure` on an invisible copy of the row, so nothing jumps while it is being measured.
 * `reserve` keeps room for the button that holds the rest.
 */
export function useFit(count: number, reserve = 36) {
  const measure = React.useRef<HTMLDivElement>(null)
  const [fit, setFit] = React.useState(count)
  React.useLayoutEffect(() => {
    const row = measure.current
    const box = row?.parentElement
    if (!row || !box) return
    const update = () => {
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0
      const widths = Array.from(row.children, (child) => widthOf(child) + gap)
      // A box that is as wide as its content may lose a hundredth of a pixel on the way.
      const room = widthOf(box) + gap + 0.1
      if (widths.reduce((sum, width) => sum + width, 0) <= room) return setFit(widths.length)
      let used = reserve
      setFit(widths.findIndex((width) => (used += width) > room))
    }
    const observer = new ResizeObserver(update)
    observer.observe(box)
    update()
    return () => observer.disconnect()
  }, [count, reserve])
  return { fit: Math.min(fit, count), measure }
}
