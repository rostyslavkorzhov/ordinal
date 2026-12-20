"use client"

import * as React from "react"
import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { useKeyboardScroll } from "@/hooks/use-keyboard-scroll"
import { cn } from "@/lib/utils"

/**
 * Pictures that pass by slowly, edge to edge. They stop while someone looks at one, with the button,
 * and for people who ask for less motion; then the row scrolls by hand.
 */
function SiteGallery({
  className,
  children,
  label,
  seconds = 60,
  pauseLabel = "Pause",
  playLabel = "Play",
  ref,
  ...props
}: React.ComponentProps<"section"> & {
  /** What the pictures show, for screen readers. */
  label: string
  /** Time for one full round. */
  seconds?: number
  /** The name of the button while the pictures move. */
  pauseLabel?: string
  /** The name of the button while they stand still. */
  playLabel?: string
}) {
  const [playing, setPlaying] = React.useState(true)
  const items = React.Children.toArray(children)
  const row = "flex shrink-0 gap-3 pe-3 lg:gap-4 lg:pe-4"
  return (
    <section
      data-slot="site-gallery"
      aria-label={label}
      className={cn(
        "group/gallery focus-over relative w-full overflow-hidden motion-reduce:overflow-x-auto",
        className
      )}
      {...useKeyboardScroll(ref)}
      {...props}
    >
      <div
        data-playing={playing || undefined}
        className="flex w-max animate-site-marquee [animation-play-state:paused] group-focus-within/gallery:[animation-play-state:paused] group-hover/gallery:[animation-play-state:paused] data-playing:[animation-play-state:running] motion-reduce:animate-none"
        style={{ "--marquee-duration": `${seconds}s` } as React.CSSProperties}
      >
        <ul className={row}>{items}</ul>
        <ul aria-hidden inert className={cn(row, "motion-reduce:hidden")}>
          {items}
        </ul>
      </div>
      <Button
        variant="glass"
        size="icon"
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute end-4 bottom-4 [--surface-media-fill:rgb(0_0_0/0.35)] motion-reduce:hidden"
        onClick={() => setPlaying(!playing)}
      >
        <Icon icon={playing ? PauseIcon : PlayIcon} />
      </Button>
    </section>
  )
}

/** `ratio` is width divided by height. All pictures share one height, so portraits and landscapes mix. */
function SiteGalleryItem({
  className,
  ratio = 4 / 3,
  caption,
  children,
  style,
  ...props
}: React.ComponentProps<"li"> & { ratio?: number; caption?: React.ReactNode }) {
  return (
    <li
      data-slot="site-gallery-item"
      className={cn("relative h-64 shrink-0 overflow-hidden rounded-3xl bg-muted sm:h-80 lg:h-105", className)}
      style={{ aspectRatio: ratio, ...style }}
      {...props}
    >
      {children}
      {caption && (
        <span className="absolute start-3 bottom-3 rounded-md border surface-media px-2.5 py-1 text-xs [--surface-media-fill:rgb(0_0_0/0.3)]">
          {caption}
        </span>
      )}
    </li>
  )
}

export { SiteGallery, SiteGalleryItem }
