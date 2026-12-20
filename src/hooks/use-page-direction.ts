import * as React from "react"

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ["dir"] })
  return () => observer.disconnect()
}

/**
 * The reading direction of the page, taken from `<html dir>`. It changes only after the page has turned around,
 * so it is the moment to measure something again. For arrow keys and popups use `useDirection` from Base UI.
 */
export function usePageDirection() {
  return React.useSyncExternalStore<"ltr" | "rtl">(
    subscribe,
    () => (document.documentElement.dir === "rtl" ? "rtl" : "ltr"),
    () => "ltr"
  )
}
