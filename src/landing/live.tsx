"use client"

import * as React from "react"

/** It only comes when somebody gets near it. */
const Workshop = React.lazy(() => import("./workshop/workshop"))

/** True from the moment the element is about to come into view. */
function useNear(ref: React.RefObject<HTMLElement | null>) {
  const [near, setNear] = React.useState(false)
  React.useEffect(() => {
    // A busy browser reports several changes at once.
    const observer = new IntersectionObserver((changes) => changes.some((one) => one.isIntersecting) && setNear(true), {
      rootMargin: "600px",
    })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [ref])
  return near
}

const empty = <div className="h-full rounded-3xl border bg-desk" />

/** A small program made of the components. Everything in it works, and its own sidebar leads to its pages. */
export function Live() {
  /** A new number puts everything back to how it was. */
  const [round, setRound] = React.useState(0)
  const frame = React.useRef<HTMLDivElement>(null)
  const near = useNear(frame)
  return (
    <div ref={frame} className="-mx-3 h-170 lg:mx-0">
      {near ? (
        <React.Suspense fallback={empty}>
          <Workshop key={round} onReset={() => setRound(round + 1)} />
        </React.Suspense>
      ) : (
        empty
      )}
    </div>
  )
}
