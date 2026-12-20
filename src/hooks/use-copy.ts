import * as React from "react"

/** Puts text on the clipboard. `copied` is true for two seconds after it has worked, long enough to say so. */
export function useCopy(time = 2000) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), time)
    return () => clearTimeout(timer)
  }, [copied, time])

  const copy = React.useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      return true
    } catch {
      // The browser or the person has said no. Then nothing claims that it worked.
      return false
    }
  }, [])

  return [copied, copy] as const
}
