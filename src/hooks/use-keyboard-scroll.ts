import * as React from "react"

const focusable = "a[href], button, input, select, textarea, [contenteditable=true], [tabindex]:not([tabindex='-1'])"

/**
 * Makes a scrolling box a stop for the Tab key while there is something to scroll and nothing inside that takes the
 * focus, so it can be read without a mouse. Chrome and Firefox do this by themselves, Safari does not.
 * Spread the result on the box. Pass on the `ref` you were given, if there is one.
 */
export function useKeyboardScroll<T extends HTMLElement>(given?: React.Ref<T>) {
  const ref = React.useRef<T>(null)
  const [stop, setStop] = React.useState(false)
  React.useImperativeHandle(given, () => ref.current!, [])
  // After every render, because the content may have changed without changing the size of the box.
  React.useEffect(() => {
    const box = ref.current!
    const observer = new ResizeObserver(() => {
      const { overflowX, overflowY } = getComputedStyle(box)
      const scrolls =
        (overflowY !== "hidden" && box.scrollHeight > box.clientHeight) ||
        (overflowX !== "hidden" && box.scrollWidth > box.clientWidth)
      const reachable = [...box.querySelectorAll(focusable)].some((one) => one.checkVisibility())
      setStop(scrolls && !reachable)
    })
    observer.observe(box)
    return () => observer.disconnect()
  })
  return { ref, tabIndex: stop ? 0 : undefined }
}
