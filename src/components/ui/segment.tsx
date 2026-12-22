"use client"

import * as React from "react"
import { Radio as Base } from "@base-ui/react/radio"
import { RadioGroup as BaseGroup } from "@base-ui/react/radio-group"
import { cva, type VariantProps } from "class-variance-authority"

import { usePageDirection } from "@/hooks/use-page-direction"
import { shorten } from "@/lib/shorten"
import { segmentThumb, segmentTrack } from "@/lib/styles"
import { cn } from "@/lib/utils"

const segmentVariants = cva(
  ["group/segment relative isolate flex w-fit shrink-0 gap-px data-[orientation=vertical]:flex-col", segmentTrack],
  {
    variants: {
      variant: {
        /** Words on a soft track. */
        plain: "",
        /** Icons, with a thin line around them. */
        outline: "border border-border",
        /** As wide as the other fields in a form or an inspector. */
        field: "w-full min-w-0",
      },
      /** As high as the buttons and fields of the same size: 24, 28, 32, 36 and 40px. */
      size: {
        xs: "rounded-sm text-2xs [--segment-item:--spacing(5)]",
        sm: "rounded-md text-xs [--segment-item:--spacing(6)]",
        default: "rounded-lg text-sm [--segment-item:--spacing(7)]",
        lg: "rounded-lg text-sm [--segment-item:--spacing(8)]",
        xl: "rounded-xl text-base [--segment-item:--spacing(9)]",
      },
      /** Fills the row and shares it evenly. */
      fullWidth: { true: "w-full", false: "" },
    },
    compoundVariants: [
      // The thin line is part of the height.
      { variant: "outline", size: "xs", class: "[--segment-item:--spacing(4.5)]" },
      { variant: "outline", size: "sm", class: "[--segment-item:--spacing(5.5)]" },
      { variant: "outline", size: "default", class: "[--segment-item:--spacing(6.5)]" },
      { variant: "outline", size: "lg", class: "[--segment-item:--spacing(7.5)]" },
      { variant: "outline", size: "xl", class: "[--segment-item:--spacing(8.5)]" },
    ],
    defaultVariants: { variant: "plain", size: "default", fullWidth: false },
  }
)

export interface SegmentProps<Value> extends BaseGroup.Props<Value>, VariantProps<typeof segmentVariants> {
  orientation?: "horizontal" | "vertical"
  /** `interactive` colours the raised choice with the accent. For icons that switch something on. */
  tone?: "default" | "interactive"
  /** A thin line between two choices when neither of them is the raised one. */
  separators?: boolean
}

/**
 * How far a choice is from the edge where the row starts, in whole pixels. In a row from right to left the other edge
 * moves with every word that changes, and measured from there the raised part would slide away and back.
 */
function startOf(item: HTMLElement, row: HTMLElement, rtl: boolean) {
  if (!rtl) return item.offsetLeft
  const rough = row.clientWidth - item.offsetLeft - item.offsetWidth
  const { width, borderRightWidth } = getComputedStyle(row)
  const [outer, inner] = [row, item].map((one) => one.getBoundingClientRect())
  // With its fractions, and without the scale of a surface that is just opening.
  const exact = ((outer.right - inner.right) * parseFloat(width)) / outer.width - parseFloat(borderRightWidth)
  // In a row that is tilted the boxes say something else, and in one that grows from nothing they say nothing yet.
  return Math.abs(exact - rough) < 2 ? Math.round(exact) : rough
}

/** Two to five choices, all visible, one raised. Use it for a setting; use Tabs to switch what is on the page. */
function Segment<Value>({
  ref: given,
  className,
  variant = "plain",
  size = "default",
  fullWidth,
  orientation = "horizontal",
  tone = "default",
  separators = false,
  children,
  ...props
}: SegmentProps<Value>) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(given, () => ref.current!, [])
  const thumb = React.useRef<HTMLSpanElement>(null)
  const direction = usePageDirection()

  // The thumb follows the checked item. It is measured, so labels of any length work.
  React.useLayoutEffect(() => {
    const root = ref.current
    const mark = thumb.current
    if (!root || !mark) return
    // Most rows run like the page, but a part of it can run the other way.
    const rtl = getComputedStyle(root).direction === "rtl"
    mark.style.left = rtl ? "auto" : ""
    mark.style.right = rtl ? "0" : ""
    // The first position is set without a transition, and so is the first one after the row was hidden. Otherwise the
    // thumb would slide in from the corner.
    let placed = false
    const place = () => {
      const active = root.querySelector<HTMLElement>("[data-slot=segment-item][data-checked]")
      mark.style.opacity = active ? "1" : "0"
      if (!active) return
      // Hidden, nothing has a size. It is measured when it shows up.
      if (!active.offsetWidth) {
        placed = false
        return
      }
      if (!placed) mark.style.transitionDuration = "0s"
      const start = startOf(active, root, rtl)
      mark.style.width = `${active.offsetWidth}px`
      mark.style.height = `${active.offsetHeight}px`
      mark.style.transform = `translate(${rtl ? -start : start}px, ${active.offsetTop}px)`
      if (placed) return
      void mark.offsetWidth
      mark.style.transitionDuration = ""
      placed = true
    }
    place()
    const resize = new ResizeObserver(place)
    resize.observe(root)
    root.querySelectorAll("[data-slot=segment-item]").forEach((item) => resize.observe(item))
    const mutation = new MutationObserver(place)
    mutation.observe(root, { attributes: true, subtree: true, attributeFilter: ["data-checked"] })
    return () => {
      resize.disconnect()
      mutation.disconnect()
    }
  }, [direction])

  return (
    <BaseGroup
      ref={ref}
      data-slot="segment"
      data-variant={variant}
      data-size={size}
      data-tone={tone}
      data-orientation={orientation}
      data-separators={separators}
      className={cn(segmentVariants({ variant, size, fullWidth }), className)}
      {...props}
    >
      <span
        ref={thumb}
        aria-hidden
        data-slot="segment-thumb"
        className={cn(
          "pointer-events-none absolute top-0 left-0 -z-1 opacity-0 transition-[transform,width,height] duration-fast ease-smooth-out motion-reduce:transition-none",
          segmentThumb,
          itemShape
        )}
      />
      {children}
    </BaseGroup>
  )
}

/** The raised choice and the focus ring have the same corners: 2px inside those of the track. */
const itemShape =
  "rounded-md group-data-[size=sm]/segment:rounded-sm group-data-[size=xl]/segment:rounded-lg group-data-[size=xs]/segment:rounded-2xs"

/** One of the choices: a word, an icon, or an icon and a word. Give icon-only items an `aria-label`. */
function SegmentItem({ className, children, ...props }: Base.Root.Props) {
  return (
    <Base.Root
      data-slot="segment-item"
      className={cn(
        "relative inline-centered icons-16 h-(--segment-item) flex-1 cursor-pointer gap-1.5 px-3 font-medium whitespace-nowrap text-muted-foreground focus-glow transition-colors duration-fast ease-smooth-out select-none hover:text-foreground focus-visible:z-20 data-checked:text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "group-data-[orientation=vertical]/segment:flex-none group-data-[size=lg]/segment:px-4 group-data-[size=sm]/segment:icons-14 group-data-[size=sm]/segment:px-2.5 group-data-[size=xl]/segment:px-4 group-data-[size=xs]/segment:icons-12 group-data-[size=xs]/segment:px-2 group-data-[variant=field]/segment:min-w-0 group-data-[variant=field]/segment:px-0",
        "group-data-[tone=interactive]/segment:data-checked:text-interactive-foreground",
        itemShape,
        // A choice that is only an icon is a square. CSS does not count bare words, so `shorten` gives them an element.
        "has-[>svg:only-child]:w-(--segment-item) has-[>svg:only-child]:px-0 group-data-[variant=outline]/segment:has-[>svg:only-child]:flex-none",
        // The thin line in front of every choice but the first, hidden on both sides of the raised one.
        // Base UI renders a hidden input after each item, hence the `+input+`.
        "before:pointer-events-none before:absolute before:hidden before:bg-foreground/10 before:transition-opacity before:duration-fast before:ease-smooth-out group-data-[orientation=horizontal]/segment:before:inset-y-1.5 group-data-[orientation=horizontal]/segment:before:-start-px group-data-[orientation=horizontal]/segment:before:w-px group-data-[orientation=vertical]/segment:before:inset-x-1.5 group-data-[orientation=vertical]/segment:before:-top-px group-data-[orientation=vertical]/segment:before:h-px group-data-[separators=true]/segment:before:block data-checked:before:opacity-0 [[data-checked]+input+&]:before:opacity-0 [[data-slot=segment-thumb]+&]:before:hidden!",
        className
      )}
      {...props}
    >
      {shorten(children)}
    </Base.Root>
  )
}

export { Segment, SegmentItem, segmentVariants }
