"use client"

import * as React from "react"

import { ResizeGrip } from "@/components/ui/grip"
import { SidebarContext, SidebarProvider } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

/*
 * What the parts inside have to know about the window. Variables, because the window closest to them counts.
 *
 * --shell-top is how far the panel starts below the edge of the window, --page-line the line under the header of a page,
 * --page-inset the space at both sides of the words.
 */
const layouts = {
  panel: "[--page-inset:initial] [--page-line:initial] [--shell-top:0px] md:[--shell-top:calc(--spacing(2)+1px)]",
  page: "[--page-inset:--spacing(4)] [--page-line:transparent] [--shell-top:0px] [--sidebar:var(--subtle)] md:[--page-inset:--spacing(7)]",
}

/**
 * The whole window: pass the sidebar, then one or two pages as children. The work lies on a panel with round corners, and
 * the sidebar lies on the desk around it.
 */
function AppShell({
  className,
  framed = false,
  layout = "panel",
  sidebar,
  children,
  ...props
}: React.ComponentProps<typeof SidebarProvider> & {
  /** For an app in a frame on a page. The sidebar, menus and dialogs stay in the frame, and the page can still scroll. */
  framed?: boolean
  /** `page` has no panel. The page reaches the edges of the window, for screens people mostly read. */
  layout?: "panel" | "page"
  /** A `Sidebar`, or `null` for a screen without one. */
  sidebar: React.ReactNode
}) {
  return (
    <SidebarProvider
      data-slot="app-shell"
      data-layout={layout}
      framed={framed}
      className={cn("bg-desk", !framed && "h-svh min-h-0 overflow-hidden", layouts[layout], className)}
      {...props}
    >
      {sidebar}
      <main
        data-slot="app-shell-main"
        className={cn(
          "relative flex take-rest bg-background",
          // On a phone there is no room for a desk. Without a sidebar beside it, the panel keeps its 8px on that side, too.
          layout === "panel" &&
            "overflow-clip transition-[margin] duration-200 ease-linear motion-reduce:transition-none md:m-2 md:ms-0 md:rounded-xl md:border md:peer-data-[collapsible=offcanvas]:ms-2 md:first:ms-2"
        )}
      >
        {children}
      </main>
    </SidebarProvider>
  )
}

/** The width that is left for the pages, next to the open sidebar and next to the folded one. Both are known at once. */
function roomIn(shell: HTMLElement) {
  const styles = getComputedStyle(shell)
  const length = (name: string) => {
    const value = styles.getPropertyValue(name)
    return (
      parseFloat(value) * (value.endsWith("rem") ? parseFloat(getComputedStyle(document.documentElement).fontSize) : 1)
    )
  }
  const sidebar = shell.querySelector<HTMLElement>(":scope > [data-slot=sidebar]")
  const all = shell.clientWidth
  if (!sidebar) return { open: all, folded: all }
  // One that cannot fold keeps the width it has.
  if (!sidebar.dataset.collapses) return { open: all - sidebar.offsetWidth, folded: all - sidebar.offsetWidth }
  const rail = sidebar.dataset.collapses === "icon" ? length("--sidebar-width-icon") : 0
  return { open: all - length("--sidebar-width"), folded: all - rail }
}

/**
 * A second page beside the first, for a record opened from a list or for an assistant. If the page would get narrower
 * than `pageMinWidth`, the sidebar folds. If that is not enough, the aside lies over the page and takes the focus.
 *
 * Leave it mounted and change `open`, so that it can slide in and out. Escape closes it and the focus goes back to
 * where it was. `resizable` adds a handle.
 */
function AppShellAside({
  className,
  open = true,
  onOpenChange,
  resizable = false,
  defaultWidth = 472,
  minWidth = 320,
  maxWidth = 720,
  pageMinWidth = 480,
  resizeLabel = "Width of the side page",
  onFocus,
  children,
  ref,
  ...props
}: React.ComponentProps<"aside"> & {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  resizable?: boolean
  /** Its width in pixels until somebody drags the edge. */
  defaultWidth?: number
  minWidth?: number
  maxWidth?: number
  /** The narrowest the page next to it may get. */
  pageMinWidth?: number
  /** The name of the edge for screen readers. */
  resizeLabel?: string
}) {
  const setFolded = React.use(SidebarContext)?.setFolded
  const region = React.useRef<HTMLDivElement>(null)
  const surface = React.useRef<HTMLElement>(null)
  React.useImperativeHandle(ref, () => surface.current!, [])
  const [width, setWidth] = React.useState(defaultWidth)
  const [resizing, setResizing] = React.useState(false)
  const [room, setRoom] = React.useState(Infinity)
  const over = room - width < pageMinWidth

  React.useLayoutEffect(() => {
    const shell = region.current?.closest<HTMLElement>("[data-slot=app-shell]")
    if (!shell) return
    const update = () => {
      const left = roomIn(shell)
      setRoom(left.folded)
      setFolded?.(open && left.open - width < pageMinWidth)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(shell)
    return () => observer.disconnect()
  }, [open, width, pageMinWidth, setFolded])
  React.useEffect(() => () => setFolded?.(false), [setFolded])

  const cameFrom = React.useRef<HTMLElement>(null)
  const wasOpen = React.useRef(open)
  React.useLayoutEffect(() => {
    const changed = open !== wasOpen.current
    wasOpen.current = open
    if (!changed) return
    const focused = document.activeElement
    const inside = surface.current?.contains(focused)
    if (open && over && !inside) surface.current?.focus({ preventScroll: true })
    if (!open && (inside || focused === document.body)) cameFrom.current?.focus()
  }, [open, over])

  const onKeyDown = React.useEffectEvent((event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.repeat || event.isComposing || event.defaultPrevented) return
    // A menu or a dialog in front closes first.
    if (document.querySelector("[data-base-ui-portal] [data-open]")) return
    if (!over && !surface.current?.contains(document.activeElement)) return
    event.preventDefault()
    onOpenChange?.(false)
  })
  const closable = open && onOpenChange !== undefined
  React.useEffect(() => {
    if (!closable) return
    const listen = (event: KeyboardEvent) => onKeyDown(event)
    document.addEventListener("keydown", listen)
    return () => document.removeEventListener("keydown", listen)
  }, [closable])

  return (
    <div
      ref={region}
      data-slot="app-shell-aside"
      data-state={open ? "open" : "closed"}
      data-placement={over ? "over" : "beside"}
      inert={!open}
      style={{ "--aside-width": `${Math.min(width, room)}px` } as React.CSSProperties}
      className={cn(
        // It has to be visible from the first moment on, or it could not take the focus.
        "w-(--aside-width) shrink-0 self-stretch transition-[width] duration-slow ease-smooth-out data-[state=closed]:invisible data-[state=closed]:w-0 data-[state=closed]:transition-[width,visibility] data-[state=closed]:duration-medium motion-reduce:transition-none",
        over ? "absolute inset-y-0 end-0 z-20" : "relative",
        resizing && "transition-none"
      )}
    >
      <aside
        ref={surface}
        tabIndex={-1}
        data-slot="app-shell-aside-surface"
        onFocus={(event) => {
          onFocus?.(event)
          const from = event.relatedTarget
          if (from instanceof HTMLElement && !event.currentTarget.contains(from)) cameFrom.current = from
        }}
        className={cn(
          "absolute inset-y-0 start-0 vstack w-(--aside-width) min-w-0 border-s bg-background outline-none",
          over && "shadow-floating",
          className
        )}
        {...props}
      >
        {resizable && (
          <ResizeGrip
            data-slot="app-shell-resize-handle"
            aria-label={resizeLabel}
            inverted
            value={width}
            min={minWidth}
            max={maxWidth}
            resetTo={defaultWidth}
            onValueChange={setWidth}
            onPointerDown={() => setResizing(true)}
            onLostPointerCapture={() => setResizing(false)}
            className="absolute inset-y-0 -start-1 z-10"
          />
        )}
        {children}
      </aside>
    </div>
  )
}

/**
 * Docks floating things to the bottom of a page in three cells, so an action bar in the middle
 * never covers toasts or a help button in the corners.
 */
function AppShellCorner({
  className,
  start,
  children,
  end,
  ...props
}: React.ComponentProps<"div"> & { start?: React.ReactNode; end?: React.ReactNode }) {
  return (
    <div
      data-slot="app-shell-corner"
      className={cn(
        "pointer-events-none absolute inset-4 top-auto z-40 grid grid-cols-[minmax(0,auto)_minmax(0,1fr)_minmax(0,auto)] items-end gap-3 *:*:pointer-events-auto print:hidden",
        className
      )}
      {...props}
    >
      <div data-slot="app-shell-corner-stack" className="vstack items-start gap-2">
        {start}
      </div>
      <div data-slot="app-shell-corner-bar" className="@container flex min-w-0 justify-center">
        {children}
      </div>
      <div data-slot="app-shell-corner-stack" className="vstack items-end gap-2">
        {end}
      </div>
    </div>
  )
}

export { AppShell, AppShellAside, AppShellCorner }
