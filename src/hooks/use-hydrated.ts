import * as React from "react"

const never = () => () => {}

/**
 * False on a server and while its page wakes up, true from then on. For what only the browser knows: the time, the time
 * zone, whether it can do something. Without a server it is true from the start.
 */
export function useHydrated() {
  return React.useSyncExternalStore(
    never,
    () => true,
    () => false
  )
}
