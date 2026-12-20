// The documentation is one app. Each of its pages has a real address, and going from one to the next only brings the
// samples of that page.
import * as React from "react"

const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/** Where the browser is, without a slash at the end. */
export const here = () => location.pathname.replace(/(.)\/+$/, "$1")

type Prepare = (address: string) => Promise<void>
let prepare: Prepare = async () => {}
/** The page people see. While the next one is on its way, that is still the one before. */
let shown: string | undefined
let latest = 0
async function follow() {
  const turn = ++latest
  try {
    await prepare(here())
  } catch {
    // After a new version of the website the files of the old one are gone. The server knows the page, so ask it.
    return location.reload()
  }
  if (turn !== latest) return
  shown = here()
  listeners.forEach((listener) => listener())
}

/** Whether people came here with the buttons of the browser. Then the page opens where they left it. */
let returned = false
export const hasReturned = () => returned

/** Goes to a page of the documentation, such as `/docs/button`. */
export function go(address: string) {
  returned = false
  history.pushState(null, "", address)
  return follow()
}

/** The address of the page to show. `onServer` is the page a script writes into a file. */
export function usePath(onServer: string, before: Prepare) {
  React.useEffect(() => {
    prepare = before
    const back = () => {
      returned = true
      void follow()
    }
    window.addEventListener("popstate", back)
    return () => {
      window.removeEventListener("popstate", back)
      shown = undefined
    }
  }, [before])
  return React.useSyncExternalStore(
    subscribe,
    () => (shown ??= here()),
    () => onServer
  )
}

/** Lets links to pages of the documentation change the page. All others, and every click with a key held, stay links. */
export function useLinks(isPage: (address: string) => boolean) {
  React.useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest("a")
      if (!link || event.defaultPrevented || event.button || link.target || link.origin !== location.origin) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!isPage(link.pathname) || (link.pathname === here() && link.hash)) return
      event.preventDefault()
      void go(link.pathname + link.hash)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [isPage])
}
