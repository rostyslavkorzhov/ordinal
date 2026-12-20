"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"
import useEmbla, { type UseEmblaCarouselType } from "embla-carousel-react"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** The object of Embla that moves the slides. Not there until the carousel is on the page. */
export type CarouselApi = UseEmblaCarouselType[1]

interface Track {
  viewport: UseEmblaCarouselType[0]
  api: CarouselApi
  vertical: boolean
}
const TrackContext = React.createContext<Track | null>(null)

/** Whether there is a slide before and after this one, and the way there. For buttons and counters of your own. */
function useCarousel() {
  const track = React.use(TrackContext)
  if (!track) throw new Error("This part belongs inside a <Carousel>.")
  const { api } = track

  // Embla keeps the place. React only asks again when it has changed, or when slides were added.
  const listen = React.useCallback(
    (changed: () => void) => {
      const events = ["select", "reInit"] as const
      events.forEach((name) => api?.on(name, changed))
      return () => events.forEach((name) => api?.off(name, changed))
    },
    [api]
  )
  const look = (there: () => boolean | undefined) => [listen, () => there() ?? false, () => false] as const

  return {
    ...track,
    hasPrevious: React.useSyncExternalStore(...look(() => api?.canScrollPrev())),
    hasNext: React.useSyncExternalStore(...look(() => api?.canScrollNext())),
    previous: () => api?.scrollPrev(),
    next: () => api?.scrollNext(),
  }
}

/** Slides in a row that can be pushed with a finger, the mouse, the arrow keys or two buttons. */
function Carousel({
  orientation = "horizontal",
  options,
  plugins,
  onReady,
  className,
  onKeyDown,
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical"
  /** The options of Embla, such as `{ align: "start", loop: true }`. */
  options?: Parameters<typeof useEmbla>[0]
  /** Plugins of Embla, such as autoplay. */
  plugins?: Parameters<typeof useEmbla>[1]
  /** Hands you the Embla object to steer the carousel from outside. */
  onReady?: (api: NonNullable<CarouselApi>) => void
}) {
  const vertical = orientation === "vertical"
  const direction = useDirection()
  const [viewport, api] = useEmbla({ direction, ...options, axis: vertical ? "y" : "x" }, plugins)
  const track = React.useMemo(() => ({ viewport, api, vertical }), [viewport, api, vertical])

  const ready = React.useEffectEvent((found: NonNullable<CarouselApi>) => onReady?.(found))
  React.useEffect(() => {
    if (api) ready(api)
  }, [api])

  return (
    <TrackContext value={track}>
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        className={cn("relative", className)}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          // In a text field the arrows move the caret.
          if (event.defaultPrevented || (event.target as Element).closest("input, textarea, [contenteditable]")) return
          const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
          if (!step || !api) return
          event.preventDefault()
          const ahead = direction === "rtl" ? step < 0 : step > 0
          if (ahead) api.scrollNext()
          else api.scrollPrev()
        }}
        {...props}
      />
    </TrackContext>
  )
}

/** The window the slides move behind. The slides bring 16px of room with them, and the row takes the first of it back. */
function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { viewport, vertical } = useCarousel()
  return (
    <div ref={viewport} data-slot="carousel-content" className="overflow-hidden">
      <div className={cn("flex", vertical ? "-mt-4 flex-col" : "-ms-4", className)} {...props} />
    </div>
  )
}

/** One slide, as wide as the window. `basis-1/3` shows three at once. */
function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { vertical } = useCarousel()
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn("min-w-0 shrink-0 basis-full", vertical ? "pt-4" : "ps-4", className)}
      {...props}
    />
  )
}

/** Both buttons stand 16px outside, in the middle of their side. */
function Step({ to, className, ...props }: React.ComponentProps<typeof Button> & { to: "previous" | "next" }) {
  const { vertical, hasPrevious, hasNext, previous, next } = useCarousel()
  const back = to === "previous"
  return (
    <Button
      data-slot={`carousel-${to}`}
      variant="outline"
      size="icon-sm"
      disabled={!(back ? hasPrevious : hasNext)}
      onClick={back ? previous : next}
      className={cn(
        "absolute touch-manipulation",
        vertical
          ? ["inset-x-0 mx-auto rotate-90", back ? "-top-12" : "-bottom-12"]
          : ["inset-y-0 my-auto", back ? "-start-12" : "-end-12"],
        className
      )}
      {...props}
    >
      <Icon flip={!vertical} icon={back ? ArrowLeft01Icon : ArrowRight01Icon} />
    </Button>
  )
}

function CarouselPrevious(props: React.ComponentProps<typeof Button>) {
  return <Step to="previous" aria-label="Previous slide" {...props} />
}

function CarouselNext(props: React.ComponentProps<typeof Button>) {
  return <Step to="next" aria-label="Next slide" {...props} />
}

export { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, useCarousel }
