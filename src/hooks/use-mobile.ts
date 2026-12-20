import * as React from "react"

const query = "(max-width: 767px)"

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

/** True below 768px. A server renders the wide layout; the browser corrects it before the first paint. */
export function useIsMobile() {
  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  )
}

/** True if an overlay with this `presentation` comes up from the bottom edge. `responsive` does so below 768px. */
export function useIsDrawer(presentation: string) {
  const isMobile = useIsMobile()
  return presentation === "drawer" || (presentation === "responsive" && isMobile)
}
