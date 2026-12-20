"use client"

import * as React from "react"

/** Counts to the new value over 500ms. People who ask for less motion see the new value at once. */
function AnimatedNumber({
  value,
  format = (n) => n.toLocaleString("en"),
  duration = 500,
  className,
}: {
  value: number
  format?: (value: number) => string
  /** How long the digits roll, in milliseconds. */
  duration?: number
  className?: string
}) {
  const [shown, setShown] = React.useState(value)
  const from = React.useRef(value)

  React.useEffect(() => {
    const start = from.current
    if (start === value) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const began = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const t = still ? 1 : Math.min(1, (now - began) / duration)
      const next = start + (value - start) * (1 - (1 - t) ** 4)
      from.current = next
      setShown(t === 1 ? value : next)
      if (t < 1) frame = requestAnimationFrame(step)
      else from.current = value
    })
    return () => cancelAnimationFrame(frame)
  }, [value, duration])

  const whole = Number.isInteger(value)
  return (
    <span data-slot="animated-number" className={className}>
      <span aria-hidden>{format(whole ? Math.round(shown) : shown)}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  )
}

export { AnimatedNumber }
