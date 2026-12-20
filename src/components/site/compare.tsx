"use client"

import * as React from "react"
import { Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

type Orientation = "vertical" | "horizontal" | "responsive"

/** How the divider cuts and travels. `responsive` goes up and down on a phone and left and right from 640px on. */
const directions = {
  vertical: {
    before: "[clip-path:inset(0_0_calc(100%-var(--at))_0)]",
    after: "[clip-path:inset(calc(var(--at)-1px)_0_0_0)]",
    handle: "start-0 top-(--at) h-10 w-full -translate-y-1/2 touch-none",
    line: "inset-x-0 h-px",
    grip: "h-1 w-10",
  },
  horizontal: {
    before: "[clip-path:inset(0_calc(100%-var(--at))_0_0)] rtl:[clip-path:inset(0_0_0_calc(100%-var(--at)))]",
    after: "[clip-path:inset(0_0_0_calc(var(--at)-1px))] rtl:[clip-path:inset(0_calc(var(--at)-1px)_0_0)]",
    handle: "start-(--at) top-0 h-full w-10 -translate-x-1/2 touch-pan-y rtl:translate-x-1/2",
    line: "inset-y-0 w-px",
    grip: "h-10 w-1",
  },
  responsive: {
    before:
      "[clip-path:inset(0_0_calc(100%-var(--at))_0)] sm:[clip-path:inset(0_calc(100%-var(--at))_0_0)] sm:rtl:[clip-path:inset(0_0_0_calc(100%-var(--at)))]",
    after:
      "[clip-path:inset(calc(var(--at)-1px)_0_0_0)] sm:[clip-path:inset(0_0_0_calc(var(--at)-1px))] sm:rtl:[clip-path:inset(0_calc(var(--at)-1px)_0_0)]",
    handle:
      "start-0 top-(--at) h-10 w-full -translate-y-1/2 touch-none sm:start-(--at) sm:top-0 sm:h-full sm:w-10 sm:-translate-x-1/2 sm:translate-y-0 sm:touch-pan-y sm:rtl:translate-x-1/2",
    line: "inset-x-0 h-px sm:inset-x-auto sm:inset-y-0 sm:h-auto sm:w-px",
    grip: "h-1 w-10 sm:h-10 sm:w-1",
  },
} satisfies Record<Orientation, Record<string, string>>

/** Where the name of a side sits: at the edge where its side begins. The wash behind it fades towards the middle. */
const legends = {
  top: { row: "border-b", wash: "start-0 ltr:mask-r-from-0% rtl:mask-l-from-0%" },
  bottom: { row: "order-last border-t", wash: "start-0 ltr:mask-r-from-0% rtl:mask-l-from-0%" },
  end: { row: "justify-end border-b", wash: "end-0 ltr:mask-l-from-0% rtl:mask-r-from-0%" },
  responsive: {
    row: "max-sm:order-last max-sm:border-t sm:justify-end sm:border-b",
    wash: "max-sm:start-0 sm:end-0 max-sm:ltr:mask-r-from-0% sm:ltr:mask-l-from-0% max-sm:rtl:mask-l-from-0% sm:rtl:mask-r-from-0%",
  },
}

const OrientationContext = React.createContext<Orientation>("vertical")
const SideContext = React.createContext<"before" | "after">("before")

const ease = (t: number) => t * t * t * (t * (6 * t - 15) + 10)
/** Half as far again as it has to go, then back. */
const swing = (t: number) => (t < 0.57 ? 1.47 * ease(t / 0.57) : 1.47 - 0.47 * ease((t - 0.57) / 0.43))

/**
 * Two layers, one divider. Drag it, click next to it, or use the arrow keys. `before` is above it or comes first.
 * The frame is 16:9 and 16:7 on wide screens. With `fit="content"` it is at least as tall as what is inside.
 */
function SiteCompare({
  className,
  before,
  after,
  beforeLabel,
  afterLabel,
  label = `${beforeLabel} or ${afterLabel}`,
  orientation = "vertical",
  fit = "frame",
  hint = false,
  defaultValue = hint ? 38 : 50,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  before: React.ReactNode
  after: React.ReactNode
  /** The name of the first side for screen readers. */
  beforeLabel: string
  /** The name of the second side for screen readers. */
  afterLabel: string
  /** The name of the divider for screen readers. */
  label?: string
  /** The way the divider travels: up and down, left and right, or by the width of the window. */
  orientation?: Orientation
  fit?: "frame" | "content"
  /** Moves the divider once when half of it is in view, so that people see that it moves. */
  hint?: boolean
  defaultValue?: number
}) {
  const [value, setValue] = React.useState(hint ? 100 - defaultValue : defaultValue)
  const frame = React.useRef<HTMLDivElement>(null)
  const stopHint = React.useRef<() => void>(undefined)
  const look = directions[orientation]

  React.useEffect(() => {
    const element = frame.current
    if (!hint || !element) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let request = 0
    const observer = new IntersectionObserver(
      // A busy browser reports several changes at once.
      (changes) => {
        if (!changes.some((one) => one.isIntersecting)) return
        observer.disconnect()
        const start = performance.now()
        const step = (now: number) => {
          const t = still ? 1 : Math.max(0, Math.min(1, (now - start) / 2400))
          setValue(100 - defaultValue + (2 * defaultValue - 100) * swing(t))
          if (t < 1) request = requestAnimationFrame(step)
        }
        request = requestAnimationFrame(step)
      },
      { threshold: 0.5 }
    )
    observer.observe(element)
    stopHint.current = () => {
      observer.disconnect()
      cancelAnimationFrame(request)
    }
    return stopHint.current
  }, [hint, defaultValue])

  const isVertical = () =>
    orientation === "vertical" || (orientation === "responsive" && !window.matchMedia("(min-width: 40rem)").matches)
  const set = (next: number) => {
    stopHint.current?.()
    setValue(Math.max(0, Math.min(100, next)))
  }
  const move = (event: React.PointerEvent) => {
    const box = frame.current!.getBoundingClientRect()
    if (isVertical()) return set(((event.clientY - box.top) / box.height) * 100)
    const across = ((event.clientX - box.left) / box.width) * 100
    set(getComputedStyle(frame.current!).direction === "rtl" ? 100 - across : across)
  }
  const layer = fit === "content" ? "relative min-w-0 [grid-area:1/1]" : "absolute inset-0"
  return (
    <OrientationContext value={orientation}>
      <div data-slot="site-compare" className={cn("site-plate rounded-4xl bg-muted p-2", className)} {...props}>
        <div
          ref={frame}
          data-orientation={orientation}
          style={{ "--at": `${value}%` } as React.CSSProperties}
          onPointerDown={(event) => {
            // A finger anywhere else scrolls the page.
            const onHandle = (event.target as Element).closest("[data-slot=site-compare-handle]")
            if (event.button !== 0 || (event.pointerType !== "mouse" && !onHandle)) return
            event.currentTarget.setPointerCapture(event.pointerId)
            move(event)
          }}
          onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && move(event)}
          className={cn(
            "relative isolate w-full cursor-grab overflow-hidden rounded-3xl select-none active:cursor-grabbing has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/30",
            fit === "content"
              ? "grid min-h-110 grid-cols-[minmax(0,1fr)] before:[grid-area:1/1] sm:min-h-120 lg:min-h-0 lg:before:aspect-16/7"
              : "aspect-16/9 lg:aspect-16/7"
          )}
        >
          {/* Both sides end at the divider. One over the other would show through at the rounded corners. */}
          <div className={cn(layer, look.after)}>{after}</div>
          <div className={cn(layer, look.before)}>{before}</div>
          <input
            type="range"
            className="sr-only"
            min={0}
            max={100}
            value={value}
            aria-label={label}
            aria-valuetext={`${Math.round(value)}% ${beforeLabel}`}
            onChange={(event) => set(event.target.valueAsNumber)}
            onKeyDown={(event) => {
              // The divider goes where the arrow points, also when that is down.
              const step = isVertical() && { ArrowDown: 1, ArrowUp: -1 }[event.key]
              if (!step) return
              event.preventDefault()
              set(value + step)
            }}
          />
          <div aria-hidden data-slot="site-compare-handle" className={cn("absolute z-50 centered", look.handle)}>
            <span className={cn("absolute bg-white/80", look.line)} />
            <span className={cn("relative rounded-full bg-white shadow-raised", look.grip)} />
          </div>
        </div>
      </div>
    </OrientationContext>
  )
}

/**
 * One side of a comparison: its name, then up to four cards on a picture or a colour. The side before is greyed out.
 * If the divider goes up and down, the name of the side after sits at the bottom, where that side begins.
 */
function SiteCompareSide({
  className,
  side,
  name,
  icon,
  media,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  side: "before" | "after"
  name: React.ReactNode
  icon?: React.ReactNode
  media?: React.ReactNode
}) {
  const id = React.useId()
  const orientation = React.use(OrientationContext)
  const after = side === "after"
  const legend =
    legends[!after ? "top" : orientation === "vertical" ? "bottom" : orientation === "horizontal" ? "end" : orientation]
  return (
    <SideContext value={side}>
      <div
        role="group"
        aria-labelledby={id}
        data-slot="site-compare-side"
        data-side={side}
        className={cn("relative isolate vstack size-full bg-contrast text-white", className)}
        {...props}
      >
        {media && (
          <div
            className={cn(
              "absolute inset-0 -z-10 *:size-full *:object-cover after:absolute after:inset-0 after:bg-contrast/30",
              !after && "*:brightness-90 *:contrast-75 *:grayscale"
            )}
          >
            {media}
          </div>
        )}
        <div data-slot="site-compare-legend" className={cn("flex border-contrast-border", legend.row)}>
          <div className="relative">
            <span
              aria-hidden
              data-slot="site-compare-wash"
              className={cn("absolute inset-y-0 w-56 surface-media lg:w-80", legend.wash)}
            />
            <span id={id} className="relative hstack icons-20 gap-2 px-6 py-3 text-lg/7 lg:px-10 lg:py-5">
              {icon}
              {name}
            </span>
          </div>
        </div>
        <ul className="grid w-full flex-1 auto-rows-min content-center gap-3 p-6 max-sm:*:nth-[n+5]:hidden sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:p-10">
          {children}
        </ul>
      </div>
    </SideContext>
  )
}

/** A frosted card with an icon and a mark: a cross on the side before, a tick on the side after. */
function SiteCompareCard({
  className,
  icon,
  title,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & { icon: React.ReactNode; title: React.ReactNode }) {
  const after = React.use(SideContext) === "after"
  return (
    <li
      data-slot="site-compare-card"
      className={cn("flex min-w-0 items-start gap-3 rounded-3xl border surface-media p-3", className)}
      {...props}
    >
      <span aria-hidden className="relative shrink-0">
        <span
          className={cn(
            "centered icons-16 size-8 rounded-lg",
            after
              ? "bg-contrast-foreground/25 text-contrast-foreground"
              : "bg-contrast-foreground/15 text-contrast-foreground/80"
          )}
        >
          {icon}
        </span>
        <span
          className={cn(
            "absolute -end-1.5 -top-1.5 centered icons-10 size-4 rounded-2xs [--icon-stroke:3px]",
            after ? "bg-interactive text-white" : "bg-destructive text-destructive-foreground"
          )}
        >
          <Icon icon={after ? Tick02Icon : Cancel01Icon} />
        </span>
      </span>
      <span className="take-rest">
        <span className="block text-lg/7 font-medium">{title}</span>
        {children && <span className="block min-h-[2lh] text-md/6 text-contrast-subtle-foreground">{children}</span>}
      </span>
    </li>
  )
}

export { SiteCompare, SiteCompareCard, SiteCompareSide }
