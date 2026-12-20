"use client"

import * as React from "react"
import { ScrollArea as Base } from "@base-ui/react/scroll-area"
import { ArrowDown01Icon, ArrowLeft01Icon, ArrowRight01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

type Direction = "up" | "down" | "left" | "right"

const scrollLabels: Record<Direction, string> = {
  up: "Scroll up",
  down: "Scroll down",
  left: "Scroll left",
  right: "Scroll right",
}

const edges =
  "border-y border-transparent data-overflow-y-end:border-b-(--scroll-edge-color,var(--border)) data-overflow-y-start:border-t-(--scroll-edge-color,var(--border))"
const edgesInline =
  "border-x border-transparent data-overflow-x-end:border-e-(--scroll-edge-color,var(--border)) data-overflow-x-start:border-s-(--scroll-edge-color,var(--border))"

/**
 * `hint="fade"` dissolves the edge that still has content behind it, `hint="edge"` draws a thin line there.
 * `buttons` adds arrows that scroll while you hold them. `hideScrollbar` is for rows of tabs and cards.
 */
function ScrollArea({
  className,
  viewportClassName,
  children,
  orientation = "vertical",
  hint,
  hideScrollbar = false,
  buttons = false,
  labels,
  ...props
}: Base.Root.Props & {
  /** Classes for the part that scrolls, such as its height or inner margin. */
  viewportClassName?: string
  orientation?: "vertical" | "horizontal" | "both"
  hint?: "fade" | "edge"
  hideScrollbar?: boolean
  buttons?: boolean
  /** The names of the arrows. */
  labels?: Partial<typeof scrollLabels>
}) {
  const viewport = React.useRef<HTMLDivElement>(null)
  const across = orientation === "horizontal"
  const directions: Direction[] = !buttons ? [] : across ? ["left", "right"] : ["up", "down"]
  return (
    <Base.Root
      data-slot="scroll-area"
      className={cn(
        "group/scroll-area focus-over relative",
        hint === "edge" && (across ? edgesInline : edges),
        className
      )}
      {...props}
    >
      <Base.Viewport
        ref={viewport}
        data-slot="scroll-area-viewport"
        className={cn(
          // What lies on top of something in here never lies on top of the scroll bar.
          "isolate size-full rounded-inherit",
          hint === "fade" &&
            (across
              ? "edge-fade-x not-data-overflow-x-end:[--fade-end:0px]! not-data-overflow-x-start:[--fade-start:0px]!"
              : "edge-fade-y not-data-overflow-y-end:[--fade-end:0px]! not-data-overflow-y-start:[--fade-start:0px]!"),
          hideScrollbar && "no-scrollbar",
          viewportClassName
        )}
      >
        {children}
      </Base.Viewport>
      {!hideScrollbar && !across && <ScrollBar />}
      {!hideScrollbar && orientation !== "vertical" && <ScrollBar orientation="horizontal" />}
      {!hideScrollbar && orientation === "both" && <Base.Corner />}
      {directions.map((direction) => (
        <ScrollButton key={direction} direction={direction} viewport={viewport} label={labels?.[direction]} />
      ))}
    </Base.Root>
  )
}

const tracks = {
  vertical: "h-full w-2.5 ps-0.5 pe-px py-px",
  horizontal: "h-2.5 flex-col px-px pt-0.5 pb-px",
} as const

/** The thin bar. ScrollArea brings it along; take it only for an area you put together yourself. */
function ScrollBar({ orientation = "vertical", className, ...props }: Base.Scrollbar.Props) {
  return (
    <Base.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn("flex touch-none select-none", tracks[orientation], className)}
      {...props}
    >
      <Base.Thumb data-slot="scroll-area-thumb" className="grow rounded-full bg-(--scroll-thumb-color,var(--border))" />
    </Base.Scrollbar>
  )
}

const arrows = { up: ArrowUp01Icon, down: ArrowDown01Icon, left: ArrowLeft01Icon, right: ArrowRight01Icon }
const places: Record<Direction, string> = {
  up: "top-1 left-1/2 -translate-x-1/2 group-data-overflow-y-start/scroll-area:inline-flex",
  down: "bottom-1 left-1/2 -translate-x-1/2 group-data-overflow-y-end/scroll-area:inline-flex",
  left: "top-1/2 left-1 -translate-y-1/2 ltr:group-data-overflow-x-start/scroll-area:inline-flex rtl:group-data-overflow-x-end/scroll-area:inline-flex",
  right:
    "top-1/2 right-1 -translate-y-1/2 ltr:group-data-overflow-x-end/scroll-area:inline-flex rtl:group-data-overflow-x-start/scroll-area:inline-flex",
}

/** Scrolls for as long as it is held, and only shows while there is something left that way. */
function ScrollButton({
  direction,
  label = scrollLabels[direction],
  viewport,
}: {
  direction: Direction
  label?: string
  viewport: React.RefObject<HTMLDivElement | null>
}) {
  const timer = React.useRef<number | null>(null)
  const move = () => {
    const step = direction === "up" || direction === "left" ? -32 : 32
    viewport.current?.scrollBy(direction === "up" || direction === "down" ? { top: step } : { left: step })
  }
  const stop = () => {
    if (timer.current !== null) window.clearInterval(timer.current)
    timer.current = null
  }
  React.useEffect(() => stop, [])
  return (
    <Button
      data-slot="scroll-button"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      className={cn("absolute z-10 hidden text-muted-foreground", places[direction])}
      onClick={(event) => event.detail === 0 && move()}
      onPointerDown={() => {
        move()
        timer.current ??= window.setInterval(move, 50)
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
    >
      <Icon icon={arrows[direction]} />
    </Button>
  )
}

export { ScrollArea, ScrollBar }
