import * as React from "react"

/** Put `ref` on a truncated line. `clipped` is true while part of it is cut off, so you can offer the rest. */
export function useClipped<T extends HTMLElement>() {
  const [clipped, setClipped] = React.useState(false)
  const ref = React.useCallback((node: T | null) => {
    if (!node) return
    const observer = new ResizeObserver(() => setClipped(node.scrollWidth > node.clientWidth + 1))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return { ref, clipped }
}
