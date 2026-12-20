"use client"

import * as React from "react"

import { AppShell, AppShellAside } from "@/components/ui/app-shell"
import { Page } from "@/components/ui/page"
import { Toaster } from "@/components/ui/sonner"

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

function Window({ onReset }: { onReset: () => void }) {
  const { page, open, setOpen, job, setFinding } = useShop()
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

  return (
    <AppShell
      ref={frame}
      shortcut={null}
      className="h-full transform-gpu rounded-3xl border"
      sidebar={<Side onReset={onReset} />}
    >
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
      <Toaster />
    </Shop>
  )
}
