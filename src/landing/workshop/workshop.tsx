"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { AppShell, AppShellAside } from "@/components/ui/app-shell"
import { Page } from "@/components/ui/page"
import { Toaster } from "@/components/ui/sonner"
import { useFrame } from "@/hooks/use-frame"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

import { Finder } from "./finder"
import { NewOrder } from "./new-order"
import { Record } from "./record"
import { Shop, useLast, useShop, type PageName } from "./shop"
import { Side } from "./side"

const files = {
  orders: () => import("./orders"),
  board: () => import("./board"),
  calendar: () => import("./calendar"),
  inbox: () => import("./inbox"),
  assistant: () => import("./assistant"),
}
const views: Record<PageName, React.ComponentType> = {
  orders: React.lazy(files.orders),
  board: React.lazy(files.board),
  calendar: React.lazy(files.calendar),
  inbox: React.lazy(files.inbox),
  assistant: React.lazy(files.assistant),
}

/**
 * Messages stand in the one corner of the frame that has no buttons, on a phone at the top. When this edge of the frame is
 * out of view, they come with the part that is not.
 */
function Messages() {
  const layer = useFrame()
  const isMobile = useIsMobile()
  if (!layer) return null
  return createPortal(
    <div className={cn("pointer-events-none absolute inset-0 z-60 vstack", !isMobile && "justify-end")}>
      <div className="pointer-events-auto sticky top-18 bottom-0 transform-gpu">
        <Toaster position={isMobile ? "top-center" : "bottom-left"} />
      </div>
    </div>,
    layer
  )
}

function Window({ onReset }: { onReset: () => void }) {
  const { page, open, setOpen, job, draft, finding, setFinding } = useShop()
  const shown = job(useLast(open))
  const frame = React.useRef<HTMLDivElement>(null)
  const View = views[page]

  // Once the first page is there, the others come in the background, so that none of them has to be waited for.
  React.useEffect(() => void Object.values(files).forEach((load) => load()), [])

  // ⌘K belongs to the workshop while people look at it.
  React.useEffect(() => {
    const find = (event: KeyboardEvent) => {
      const { top, bottom } = frame.current!.getBoundingClientRect()
      const middle = (top + bottom) / 2
      if (event.key !== "k" || !(event.metaKey || event.ctrlKey) || middle < 0 || middle > innerHeight) return
      event.preventDefault()
      setFinding(true)
    }
    window.addEventListener("keydown", find)
    return () => window.removeEventListener("keydown", find)
  }, [setFinding])

  // Windows open 48px below the edge of the frame, or below the header of the page if the edge is out of view.
  const inFront = draft !== null || finding
  React.useLayoutEffect(() => {
    if (!inFront) return
    const { top, height } = frame.current!.getBoundingClientRect()
    frame.current!.style.setProperty("--window-top", `${Math.min(Math.max(48, 96 - top), height - 336)}px`)
  }, [inFront])

  return (
    <AppShell framed ref={frame} shortcut={null} className="rounded-3xl border" sidebar={<Side onReset={onReset} />}>
      <React.Suspense fallback={<Page />}>
        <View />
      </React.Suspense>
      <AppShellAside
        resizable
        open={open !== undefined}
        onOpenChange={() => setOpen()}
        defaultWidth={320}
        minWidth={288}
        // Some pages need more room than a list. The sidebar makes it for them.
        pageMinWidth={{ calendar: 832, inbox: 672, orders: 480, board: 480, assistant: 480 }[page]}
        aria-label={shown?.id}
      >
        {shown && <Record key={shown.id} job={shown} />}
      </AppShellAside>
      <Finder />
      <NewOrder />
      <Messages />
    </AppShell>
  )
}

/**
 * Fernhill Cycles, a workshop that does not exist, with everything in it working: five pages on the same orders. What one
 * page changes shows on all the others.
 */
export default function Workshop({
  page,
  onPageChange,
  onReset,
}: {
  page: PageName
  onPageChange: (page: PageName) => void
  onReset: () => void
}) {
  return (
    <Shop page={page} onPageChange={onPageChange}>
      <Window onReset={onReset} />
    </Shop>
  )
}
