"use client"

import * as React from "react"

import { Segment, SegmentItem } from "@/components/ui/segment"

/** The samples of the documentation, each in a file that only comes when it is wanted. */
const views: { name: string; Sample: React.ComponentType }[] = [
  {
    name: "Orders",
    Sample: React.lazy(() => import("@/gallery/demos/patterns").then((all) => ({ default: all.AppShell_Aside }))),
  },
  {
    name: "Board",
    Sample: React.lazy(() => import("@/gallery/demos/screens").then((all) => ({ default: all.Examples_Board }))),
  },
  {
    name: "Calendar",
    Sample: React.lazy(() => import("@/gallery/demos/planning").then((all) => ({ default: all.EventCalendar_Week }))),
  },
  {
    name: "Assistant",
    Sample: React.lazy(() => import("@/gallery/demos/screens").then((all) => ({ default: all.Examples_Assistant }))),
  },
]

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

const empty = <div className="rounded-3xl border bg-desk" />

/** Four pages of the invented workshop. Everything in them works. */
export function Live() {
  const [view, setView] = React.useState(views[0].name)
  const frame = React.useRef<HTMLDivElement>(null)
  const near = useNear(frame)
  const { Sample } = views.find(({ name }) => name === view)!
  return (
    <div className="vstack gap-4">
      <Segment aria-label="Page" value={view} onValueChange={(next) => setView(next as string)} className="lg:ms-6">
        {views.map(({ name }) => (
          <SegmentItem key={name} value={name}>
            {name}
          </SegmentItem>
        ))}
      </Segment>
      <div ref={frame} className="-mx-3 h-170 *:h-full! lg:mx-0">
        {near ? (
          <React.Suspense fallback={empty}>
            <Sample />
          </React.Suspense>
        ) : (
          empty
        )}
      </div>
    </div>
  )
}
