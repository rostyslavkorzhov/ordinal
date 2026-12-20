"use client"

import * as React from "react"

import { Segment, SegmentItem } from "@/components/ui/segment"

import type { PageName } from "./workshop/shop"

/** It only comes when somebody gets near it. */
const Workshop = React.lazy(() => import("./workshop/workshop"))

/** The pages of the workshop, and something to try on each of them. A phone shows the calendar as a list. */
const pages: { page: PageName; name: string; hint: string; onPhone?: string }[] = [
  { page: "orders", name: "Orders", hint: "Tick two orders and hand them to somebody." },
  { page: "board", name: "Board", hint: "Drag a card to Ready and tell the customer." },
  {
    page: "calendar",
    name: "Calendar",
    hint: "Move an order to another day, or draw a new one.",
    onPhone: "Open an order, and find another time for it.",
  },
  { page: "inbox", name: "Inbox", hint: "Turn Nora’s message into an order." },
  { page: "assistant", name: "Assistant", hint: "Tomasz is ill. Ask who can take over." },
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

const empty = <div className="h-full rounded-3xl border bg-desk" />

/** A small program made of the components, with five pages on the same orders. Everything in it works. */
export function Live() {
  const [page, setPage] = React.useState<PageName>("orders")
  /** A new number puts everything back to how it was. */
  const [round, setRound] = React.useState(0)
  const frame = React.useRef<HTMLDivElement>(null)
  const near = useNear(frame)
  const { hint, onPhone } = pages.find((one) => one.page === page)!
  return (
    <div className="vstack gap-4">
      <div className="ends flex-wrap gap-x-6 gap-y-3 lg:px-6">
        <Segment
          aria-label="Page"
          value={page}
          onValueChange={(next) => setPage(next as PageName)}
          className="max-sm:w-full"
        >
          {pages.map(({ page, name }) => (
            <SegmentItem key={page} value={page} className="max-sm:flex-auto max-sm:px-0">
              {name}
            </SegmentItem>
          ))}
        </Segment>
        <p className="text-sm text-muted-foreground">
          <span className={onPhone && "max-md:hidden"}>{hint}</span>
          {onPhone && <span className="md:hidden">{onPhone}</span>}
        </p>
      </div>
      <div ref={frame} className="-mx-3 h-170 lg:mx-0">
        {near ? (
          <React.Suspense fallback={empty}>
            <Workshop
              key={round}
              page={page}
              onPageChange={setPage}
              onReset={() => {
                setPage("orders")
                setRound(round + 1)
              }}
            />
          </React.Suspense>
        ) : (
          empty
        )}
      </div>
    </div>
  )
}
