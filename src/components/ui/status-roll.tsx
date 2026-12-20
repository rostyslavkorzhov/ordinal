"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A field that changes over time, read again and again: every new reading pushes the last one away.
 * It rests while the pointer or the focus is on it, and does not move at all for people who ask for less motion.
 */
function StatusRoll({
  className,
  children,
  label,
  playing = true,
  interval = 2600,
  ...props
}: React.ComponentProps<"div"> & {
  /** What the list shows, for screen readers. */
  label: string
  /** Turn it off to stop the list. It also rests under the pointer and with reduced motion. */
  playing?: boolean
  /** Milliseconds each reading stays. */
  interval?: number
}) {
  const items = React.Children.toArray(children)
  const track = React.useRef<HTMLDivElement>(null)
  const [at, setAt] = React.useState(0)
  const [rest, setRest] = React.useState(false)

  React.useEffect(() => {
    if (!playing || rest || items.length < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setTimeout(() => setAt((now) => now + 1), interval)
    return () => clearTimeout(timer)
  }, [at, playing, rest, interval, items.length])

  // The list is there twice. Once the copy of the first reading is on top, it jumps back without a transition.
  React.useLayoutEffect(() => {
    const list = track.current
    const card = list?.children[at] as HTMLElement | undefined
    if (!list || !card) return
    list.style.transform = `translateY(${-card.offsetTop}px)`
    if (at < items.length) return
    const reset = () => {
      list.style.transitionDuration = "0s"
      list.style.transform = "translateY(0)"
      void list.offsetHeight
      list.style.transitionDuration = ""
      setAt(0)
    }
    list.addEventListener("transitionend", reset, { once: true })
    return () => list.removeEventListener("transitionend", reset)
  }, [at, items.length])

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="status-roll"
      onPointerEnter={() => setRest(true)}
      onPointerLeave={() => setRest(false)}
      onFocus={() => setRest(true)}
      onBlur={() => setRest(false)}
      className={cn(
        "relative h-40 max-w-104 overflow-hidden rounded-xl fade-bottom [--fade-bottom-stop:calc(100%-1.5rem)]",
        className
      )}
      {...props}
    >
      <div ref={track} className="relative vstack gap-px transition-transform duration-slow ease-smooth-out">
        {items}
        {items.map((item, index) => (
          <div key={index} aria-hidden inert>
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

export { StatusRoll }
