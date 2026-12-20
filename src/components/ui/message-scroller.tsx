"use client"

import * as React from "react"
import { ArrowDown02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { useHydrated } from "@/hooks/use-hydrated"
import { enterMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

interface Settings {
  /** Where a conversation opens: at the newest message, at the last one with `scrollAnchor`, or at the beginning. */
  defaultPosition: "end" | "anchor" | "start"
  /** Stay with the newest words while they come in, as long as nobody scrolled up. */
  follow: boolean
  /** How much of the message before stays in view above a message that was scrolled to, in px. */
  peek: number
}

interface ScrollOptions {
  behavior?: ScrollBehavior
}

/** How close to an edge still counts as being there. */
const near = 8

/**
 * Everything that has to do with the scroll position, outside of React: a conversation scrolls and grows far too often to
 * render it each time. The parts listen to what they need.
 *
 * One rule holds it together: something stays where it is, either the end or one message. Whatever grows, arrives or is
 * drawn for the first time, the position follows. Only the reader, or a call such as `scrollToMessage`, changes what stays.
 */
function createScroller(settings: Settings) {
  let viewport: HTMLElement | null = null
  let content: HTMLElement | null = null
  let room: HTMLElement | null = null
  let stays: "end" | { element: HTMLElement; top: number } | undefined
  /** The message that was sent to the top. The room below it shrinks while the answer grows. */
  let anchor: HTMLElement | undefined
  /** On the way to what should stay. Until it is there, the position says nothing about the reader. */
  let travels = false
  /** The last position that was set here. Every other one comes from the reader. */
  let own = -1
  let frame = 0
  const listeners = new Set<() => void>()

  const items = () => [...(content?.querySelectorAll<HTMLElement>(":scope > [data-message]") ?? [])]
  const anchors = () => items().filter((one) => one.hasAttribute("data-scroll-anchor"))
  // From the layout and not from the picture, because messages move while they come in.
  const placeOf = (element: HTMLElement) => {
    let place = 0
    for (let one: Element | null = element; one instanceof HTMLElement && one !== viewport; one = one.offsetParent)
      place += one.offsetTop
    return place
  }
  const inView = () => {
    const from = viewport?.scrollTop ?? 0
    const to = from + (viewport?.clientHeight ?? 0)
    return items().filter((one) => placeOf(one) < to && placeOf(one) + one.offsetHeight > from)
  }
  // The room after the last message is no content.
  const end = () =>
    viewport && content ? Math.max(0, placeOf(content) + content.offsetHeight - viewport.clientHeight) : 0
  const below = () => end() - (viewport?.scrollTop ?? 0)

  const tell = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => listeners.forEach((listener) => listener()))
  }
  const hold = (element: HTMLElement | undefined) =>
    element && { element, top: placeOf(element) - (viewport?.scrollTop ?? 0) }
  /** Where the position has to be for that what stays to stay. */
  const wanted = () => {
    if (!viewport || !stays) return viewport?.scrollTop ?? 0
    const place = stays === "end" ? end() : placeOf(stays.element) - stays.top
    return Math.min(Math.max(0, place), viewport.scrollHeight - viewport.clientHeight)
  }
  const settle = () => {
    travels = false
    if (!viewport) return
    if (Math.abs(wanted() - viewport.scrollTop) >= 1) viewport.scrollTop = wanted()
    own = viewport.scrollTop
    if (stays === "end" && !settings.follow) stays = hold(items().at(-1))
  }
  const keep = (what: typeof stays, { behavior = "smooth" }: ScrollOptions = {}) => {
    if (!viewport) return false
    stays = what
    const way = wanted() - viewport.scrollTop
    if (behavior === "instant" || Math.abs(way) < 1 || matchMedia("(prefers-reduced-motion: reduce)").matches) settle()
    else {
      travels = true
      viewport.scrollBy({ top: way, behavior })
    }
    return true
  }

  const makeRoom = () => {
    if (!viewport || !content || !room) return
    const written = anchor ? placeOf(content) + content.offsetHeight - placeOf(anchor) : Infinity
    room.style.height = `${Math.max(0, viewport.clientHeight - settings.peek - written)}px`
  }
  const sendToTop = (element: HTMLElement, options?: ScrollOptions) => {
    anchor = element
    makeRoom()
    keep({ element, top: settings.peek }, options)
  }
  const open = () => {
    const last = settings.defaultPosition === "anchor" ? anchors().at(-1) : undefined
    if (last) sendToTop(last, { behavior: "instant" })
    else if (settings.defaultPosition !== "start") keep("end", { behavior: "instant" })
    else stays = hold(items()[0])
    tell()
  }

  const grown = () => {
    makeRoom()
    if (!travels) settle()
    tell()
  }
  const arrived = (records: MutationRecord[]) => {
    const all = items()
    const added = new Set(records.flatMap((record) => [...record.addedNodes]))
    if (all.every((one) => added.has(one))) return open()
    grown()
    const newest = anchors().at(-1)
    if (newest && all.slice(all.indexOf(newest)).every((one) => added.has(one))) sendToTop(newest)
  }
  const scrolled = () => {
    tell()
    if (!viewport) return
    if (travels) {
      if (Math.abs(wanted() - viewport.scrollTop) < 1) settle()
    } else if (own > viewport.scrollHeight - viewport.clientHeight + 1) {
      // Something has folded up, and the browser had to go back with it. That was not the reader.
      makeRoom()
      settle()
    } else if (Math.abs(viewport.scrollTop - own) >= 1) {
      stays = settings.follow && below() <= near ? "end" : hold(inView()[0])
      own = viewport.scrollTop
    }
  }
  const taken = () => {
    if (!travels) return
    travels = false
    own = -1
  }

  return {
    settings,
    listen(listener: () => void) {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
    hasMore: (direction: "start" | "end") => (direction === "start" ? (viewport?.scrollTop ?? 0) : below()) > near,
    visible: () => inView().flatMap((one) => one.dataset.message || []),
    toStart(options?: ScrollOptions) {
      const [first] = items()
      return first ? keep({ element: first, top: placeOf(first) }, options) : false
    },
    toEnd: (options?: ScrollOptions) => keep("end", options),
    toMessage(id: string, options?: ScrollOptions) {
      const element = items().find((one) => one.dataset.message === id)
      return element ? keep({ element, top: settings.peek }, options) : false
    },

    /** The `ref` of the scrolling box. */
    attach(box: HTMLElement | null) {
      if (!box) return
      viewport = box
      content = box.querySelector("[data-slot=message-scroller-content]")
      room = box.querySelector("[data-slot=message-scroller-room]")
      if (!content) return
      open()
      const sizes = new ResizeObserver(grown)
      sizes.observe(box)
      sizes.observe(content)
      const children = new MutationObserver(arrived)
      children.observe(content, { childList: true })
      const listening = new AbortController()
      const options = { passive: true, signal: listening.signal }
      box.addEventListener("scroll", scrolled, options)
      // Messages that were never drawn have a guessed height, so a long way can end beside its aim.
      box.addEventListener("scrollend", () => travels && settle(), options)
      for (const hand of ["wheel", "touchmove", "pointerdown", "keydown"]) box.addEventListener(hand, taken, options)
      return () => {
        cancelAnimationFrame(frame)
        sizes.disconnect()
        children.disconnect()
        listening.abort()
        viewport = content = room = null
      }
    },
  }
}

const ScrollerContext = React.createContext<ReturnType<typeof createScroller> | null>(null)

function useScroller() {
  const scroller = React.useContext(ScrollerContext)
  if (!scroller) throw new Error("This part belongs into a <MessageScrollerProvider>")
  return scroller
}

/** Moves the conversation from anywhere inside the provider. Each of them says whether there was something to move to. */
function useMessageScroller() {
  const { toStart, toEnd, toMessage } = useScroller()
  return { scrollToStart: toStart, scrollToEnd: toEnd, scrollToMessage: toMessage }
}

/** Whether there is more above and below. */
function useMessageScrollerScrollable() {
  const { listen, hasMore } = useScroller()
  const no = () => false
  return {
    start: React.useSyncExternalStore(listen, () => hasMore("start"), no),
    end: React.useSyncExternalStore(listen, () => hasMore("end"), no),
  }
}

/** The `messageId` of everything in view, from top to bottom. */
function useMessageScrollerVisible() {
  const { listen, visible } = useScroller()
  const ids = React.useSyncExternalStore(
    listen,
    () => JSON.stringify(visible()),
    () => "[]"
  )
  return React.useMemo(() => JSON.parse(ids) as string[], [ids])
}

/** Holds the place in the conversation. What scrolls it from outside, such as a list of topics, goes into it, too. */
function MessageScrollerProvider({
  defaultPosition = "end",
  follow = true,
  peek = 64,
  children,
}: Partial<Settings> & { children?: React.ReactNode }) {
  const [scroller] = React.useState(() => createScroller({ defaultPosition, follow, peek }))
  React.useEffect(() => void Object.assign(scroller.settings, { follow, peek }), [scroller, follow, peek])
  return <ScrollerContext.Provider value={scroller}>{children}</ScrollerContext.Provider>
}

function MessageScroller({ className, ...props }: Div) {
  return (
    <div
      data-slot="message-scroller"
      className={cn("focus-over relative vstack size-full min-h-0 overflow-hidden", className)}
      {...props}
    />
  )
}

/** The box that scrolls. People reach it with the Tab key and scroll it with the arrows. */
function MessageScrollerViewport({
  "aria-label": label = "Messages",
  className,
  children,
  ...props
}: Omit<Div, "ref">) {
  const { attach, settings } = useScroller()
  const ready = useHydrated()
  return (
    <div
      ref={attach}
      role="region"
      aria-label={label}
      tabIndex={0}
      data-slot="message-scroller-viewport"
      className={cn(
        "relative no-scrollbar size-full min-h-0 min-w-0 edge-fade-y overflow-y-auto overscroll-contain contain-content [overflow-anchor:none]",
        // A page from a server would show the beginning first and then jump.
        !ready && settings.defaultPosition !== "start" && "invisible",
        className
      )}
      {...props}
    >
      {children}
      <div aria-hidden data-slot="message-scroller-room" />
    </div>
  )
}

function MessageScrollerContent({ className, ...props }: Div) {
  return (
    <div
      role="log"
      data-slot="message-scroller-content"
      className={cn("vstack h-max min-h-full gap-6", className)}
      {...props}
    />
  )
}

/** One message. Long conversations stay fast, because the browser only draws what is in view. */
function MessageScrollerItem({
  messageId = "",
  scrollAnchor = false,
  className,
  ...props
}: Div & {
  /** For `scrollToMessage` and for knowing what is in view. */
  messageId?: string
  /** Goes to the top when it arrives, and the answer grows below it. For the messages of the reader. */
  scrollAnchor?: boolean
}) {
  return (
    <div
      data-slot="message-scroller-item"
      data-message={messageId}
      data-scroll-anchor={scrollAnchor || undefined}
      className={cn(
        "min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]",
        enterMotion,
        className
      )}
      {...props}
    />
  )
}

/** Leads back to the end, or with `direction="start"` to the beginning. It is only there while there is more. */
function MessageScrollerButton({
  direction = "end",
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<typeof Button> & { direction?: "start" | "end" }) {
  const { toStart, toEnd } = useScroller()
  const active = useMessageScrollerScrollable()[direction]
  return (
    <Button
      variant="outline"
      size="icon-sm"
      aria-label={children ? undefined : direction === "end" ? "Scroll to end" : "Scroll to start"}
      inert={!active}
      data-slot="message-scroller-button"
      data-active={active || undefined}
      data-direction={direction}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        // The button is about to go. The focus stays in the conversation.
        const box = event.currentTarget.closest("[data-slot=message-scroller]")
        box?.querySelector<HTMLElement>("[data-slot=message-scroller-viewport]")?.focus({ preventScroll: true })
        if (direction === "end") toEnd()
        else toStart()
      }}
      className={cn(
        "absolute inset-x-0 mx-auto bg-background shadow-floating transition-[translate,scale,opacity] duration-quick hover:bg-muted",
        direction === "end" ? "bottom-4" : "top-4",
        active
          ? "ease-smooth-out"
          : [
              "pointer-events-none scale-95 opacity-0 ease-in",
              direction === "end" ? "translate-y-full" : "-translate-y-full",
            ],
        className
      )}
      {...props}
    >
      {children ?? <Icon icon={ArrowDown02Icon} className={cn(direction === "start" && "rotate-180")} />}
    </Button>
  )
}

export {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisible,
}
