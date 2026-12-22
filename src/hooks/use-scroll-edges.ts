import * as React from "react"

/**
 * Put the result on a list as its `ref`. It gets `data-overflow-y-start` while there is more above and
 * `data-overflow-y-end` while there is more below, so the edges can fade. Pass on the `ref` you were given, if there is
 * one.
 */
export function useScrollEdges(given?: React.Ref<HTMLElement>) {
  const ref = React.useRef<HTMLElement>(null)
  React.useImperativeHandle(given, () => ref.current!, [])
  return React.useCallback((list: HTMLElement | null) => {
    ref.current = list
    if (!list) return
    const read = () => {
      const above = list.scrollTop
      list.toggleAttribute("data-overflow-y-start", above > 1)
      list.toggleAttribute("data-overflow-y-end", list.scrollHeight - list.clientHeight - above > 1)
    }
    read()
    list.addEventListener("scroll", read, { passive: true })
    const resize = new ResizeObserver(read)
    resize.observe(list)
    const mutation = new MutationObserver(read)
    mutation.observe(list, { childList: true, subtree: true, characterData: true })
    return () => {
      list.removeEventListener("scroll", read)
      resize.disconnect()
      mutation.disconnect()
    }
  }, [])
}
