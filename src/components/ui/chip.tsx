"use client"

import * as React from "react"
import { Button as Base } from "@base-ui/react/button"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ArrowUpRight01Icon, Cancel01Icon } from "@hugeicons/core-free-icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Icon } from "@/components/ui/icon"
import { Tooltip, TooltipContent, TooltipTrigger, TruncationTooltip } from "@/components/ui/tooltip"
import { focusRing, pillSurface } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const chipVariants = cva(
  [
    "group/chip centered w-fit max-w-full min-w-0 rounded-full border border-transparent font-book whitespace-nowrap off:pointer-events-none off:opacity-50 *:[svg]:shrink-0",
    focusRing,
  ],
  {
    variants: {
      variant: {
        /** A soft grey ground. On a row of a table or a list it is white. */
        default: pillSurface.default,
        /** Only a thin line, for a page full of other fills, or for a place that is still empty. */
        outline: "border-border bg-background text-foreground pill-lit:bg-muted",
        /** One step darker, for a chip on a grey ground. */
        secondary: "bg-secondary-strong text-secondary-foreground pill-lit:bg-secondary-strong/80",
        /** Only the words, until the pointer is on it. */
        ghost:
          "tinted text-muted-foreground [--tint:transparent] pill-lit:text-foreground pill-lit:[--tint:var(--pill)]",
        /** Sits in running text on the baseline and only shows its fill on hover. */
        inline:
          "relative isolate inline-flex items-baseline border-none font-medium text-strong-foreground before:pointer-events-none before:absolute before:inset-x-0 before:-z-1 before:hidden before:h-6 before:self-center before:rounded-inherit before:bg-pill-hover hover:before:block",
        solid: "bg-primary text-primary-foreground pill-lit:bg-primary-hover",
      },
      /** 20, 24, 28 and 32px high. */
      size: {
        sm: "icons-12 h-5 gap-1 text-2xs",
        default: "icons-14 h-6 gap-1.25 text-xs",
        md: "icons-14 h-7 gap-1.5 text-xs",
        lg: "icons-16 h-8 gap-1.5 text-sm",
      },
      colored: { true: "", false: "" },
      /** Only the icon, the ring or the face. */
      compact: { true: "", false: "" },
    },
    compoundVariants: [
      // The round end takes a word 9px from the edge. What is round itself moves closer: an icon to 6px, a face to 3px.
      {
        compact: false,
        variant: ["default", "outline", "secondary", "ghost", "solid"],
        size: "sm",
        class:
          "px-1.5 has-[>[data-icon=inline-end]]:pe-1 has-[>[data-icon=inline-start]]:ps-1 has-[>[data-slot=avatar]]:ps-0 has-[>[data-slot=chip-tile]]:ps-0.5",
      },
      {
        compact: false,
        variant: ["default", "outline", "secondary", "ghost", "solid"],
        size: "default",
        class:
          "px-2 has-[>[data-icon=inline-end]]:pe-1.25 has-[>[data-icon=inline-start]]:ps-1.25 has-[>[data-slot=avatar]]:ps-0.5 has-[>[data-slot=chip-tile]]:ps-0.75",
      },
      {
        compact: false,
        variant: ["default", "outline", "secondary", "ghost", "solid"],
        size: "md",
        class:
          "px-2.5 has-[>[data-icon=inline-end]]:pe-1.75 has-[>[data-icon=inline-start]]:ps-1.75 has-[>[data-slot=avatar]]:ps-1 has-[>[data-slot=chip-tile]]:ps-1.25",
      },
      {
        compact: false,
        variant: ["default", "outline", "secondary", "ghost", "solid"],
        size: "lg",
        class:
          "px-3 has-[>[data-icon=inline-end]]:pe-2 has-[>[data-icon=inline-start]]:ps-2 has-[>[data-slot=avatar]]:ps-1.5 has-[>[data-slot=avatar][data-size=sm]]:ps-0.75 has-[>[data-slot=chip-tile]]:ps-1.25",
      },
      { class: "has-[>[data-slot=chip-open-link]]:pe-px has-[>[data-slot=chip-remove]]:pe-px" },
      { size: "lg", class: "has-[>[data-slot=chip-open-link]]:pe-0.75 has-[>[data-slot=chip-remove]]:pe-0.75" },
      // Alone in it, the icon or the face stands in the middle of a circle.
      { compact: true, size: "sm", class: "min-w-5" },
      { compact: true, size: "default", class: "min-w-6" },
      { compact: true, size: "md", class: "min-w-7" },
      { compact: true, size: "lg", class: "min-w-8" },
      {
        variant: "inline",
        class: "h-auto px-1 has-[>[data-icon=inline-end]]:pe-1.25 has-[>[data-icon=inline-start]]:ps-1.25",
      },
      {
        colored: false,
        variant: ["default", "outline", "secondary"],
        class: "[&>[data-glyph]:not([class*='text-'])]:text-muted-foreground",
      },
      { colored: true, variant: "solid", class: "bg-hue-fill text-white pill-lit:bg-hue-solid-strong" },
      { colored: true, variant: ["default", "secondary"], class: [pillSurface.colored, "pill-lit:bg-background"] },
      {
        colored: true,
        variant: "outline",
        class: "border-hue-soft bg-transparent text-hue-soft-foreground pill-lit:bg-hue-soft",
      },
      {
        colored: true,
        variant: "ghost",
        class: "text-hue-soft-foreground pill-lit:text-hue-soft-foreground pill-lit:[--tint:var(--hue-soft)]",
      },
    ],
    defaultVariants: { variant: "default", size: "default", colored: false, compact: false },
  }
)

/**
 * A pill: a value that can be changed, such as a status, a person, a date or a filter. With `render={<button />}` it opens
 * what the value could be instead. What nobody can change is plain text, and what only states something is a Badge.
 */
function Chip({
  className,
  variant = "default",
  size = "default",
  color,
  compact = false,
  render,
  ...props
}: Omit<useRender.ComponentProps<"span">, "color"> &
  Omit<VariantProps<typeof chipVariants>, "colored" | "compact"> & {
    color?: Hue
    /** For narrow places: only the icon, the dot or the face. The words move into a tooltip. */
    compact?: boolean
  }) {
  // Grey says nothing, so a grey pill looks like one without a colour.
  const colored = color !== undefined && color !== "gray"
  const chip = useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(chipVariants({ variant, size, colored, compact }), color && `hue-${color}`, className),
      },
      props
    ),
    render: compact ? <TooltipTrigger render={render ?? <span />} /> : render,
    state: { slot: "chip", variant, size, compact },
  })
  return compact ? <CompactChip>{chip}</CompactChip> : chip
}

/** Says in a tooltip what the hidden label of a compact chip says. */
function CompactChip({ children }: { children: React.ReactNode }) {
  const [words, setWords] = React.useState("")
  return (
    <Tooltip
      onOpenChange={(open, details) => {
        if (!open) return
        const label = details.trigger?.querySelector("[data-slot=chip-label]")?.textContent
        if (label) setWords(label)
        else details.cancel()
      }}
    >
      {children}
      <TooltipContent dir="auto">{words}</TooltipContent>
    </Tooltip>
  )
}

/**
 * The text. It gives way, but never below two characters, and the pointer brings up all of it then. With
 * `render={<a href="…" />}` only the words are the link, which leaves room for a button in the same chip.
 */
function ChipLabel({
  className,
  tooltip = true,
  render,
  ...props
}: useRender.ComponentProps<"span"> & {
  /** Turn it off where the whole chip has a tooltip of its own. */
  tooltip?: boolean
}) {
  const ref = React.useRef<HTMLElement>(null)
  const label = useRender({
    defaultTagName: "span",
    ref,
    props: mergeProps<"span">(
      {
        dir: "auto",
        className: cn(
          "min-w-[2ch] truncate outline-none group-data-compact/chip:sr-only supports-[min-width:calc-size(max-content,1px)]:min-w-[calc-size(max-content,min(size,2ch))] [a]:rounded-2xs [a]:underline-offset-2 [a]:focus-glow group-data-[variant=ghost]/chip:[a]:text-foreground group-data-[variant=ghost]/chip:[a]:underline group-data-[variant=ghost]/chip:[a]:decoration-current/20 [a]:hover:underline group-data-[variant=ghost]/chip:[a]:hover:decoration-current/70",
          className
        ),
      },
      props
    ),
    render: tooltip ? <TooltipTrigger render={render ?? <span />} /> : render,
    state: { slot: "chip-label" },
  })
  if (!tooltip) return label
  return (
    <TruncationTooltip targetRef={ref}>
      {label}
      <TooltipContent dir="auto">{props.children}</TooltipContent>
    </TruncationTooltip>
  )
}

/** A small filled square at the start for an object's icon or initial. Screen readers skip it. */
function ChipTile({ className, color, ...props }: Omit<React.ComponentProps<"span">, "color"> & { color?: Hue }) {
  return (
    <span
      aria-hidden
      data-slot="chip-tile"
      data-icon="inline-start"
      className={cn(
        "inline-centered icons-10 size-4 shrink-0 rounded-xs text-3xs leading-none font-semibold group-data-[size=lg]/chip:icons-12 group-data-[size=lg]/chip:size-5 group-data-[size=sm]/chip:size-3.5 [&>*]:pointer-events-none",
        color ? `hue-${color} bg-hue-soft text-hue-soft-foreground` : "bg-muted text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** A button at the end is a circle, 2px inside the round end of the chip. */
const chipButtonSizes =
  "group-data-[size=lg]/chip:icons-14 group-data-[size=lg]/chip:size-6 group-data-[size=md]/chip:size-6 group-data-[size=sm]/chip:icons-10 group-data-[size=sm]/chip:size-4"

/** The x at the end. It is faint until you point at it. */
function ChipRemove({ className, "aria-label": label = "Remove", ...props }: Base.Props) {
  return (
    <Base
      data-slot="chip-remove"
      aria-label={label}
      className={cn(
        "hit-area-1 -ms-0.5 inline-centered icons-12 size-5 shrink-0 cursor-pointer self-center rounded-full text-current opacity-50 focus-glow transition-opacity hover:bg-current/10 hover:opacity-100 focus-visible:opacity-100",
        chipButtonSizes,
        className
      )}
      {...props}
    >
      <Icon icon={Cancel01Icon} />
    </Base>
  )
}

/** Opens the record behind the chip. */
function ChipOpenLink({ className, "aria-label": label = "Open", ...props }: React.ComponentProps<"a">) {
  return (
    <a
      data-slot="chip-open-link"
      aria-label={label}
      className={cn(
        "-ms-0.5 inline-centered icons-12 size-5 shrink-0 cursor-pointer self-center rounded-full text-current focus-glow transition-colors hover:bg-current/10",
        chipButtonSizes,
        className
      )}
      {...props}
    >
      <Icon flip icon={ArrowUpRight01Icon} />
    </a>
  )
}

/**
 * Chips on one line, for a cell or a field. Where it gets narrow they slide under each other, and the last one stays
 * whole. With `max`, the rest collapses into "+3".
 */
function ChipStack({
  className,
  max,
  moreLabel,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  max?: number
  /** What screen readers hear after "+3". */
  moreLabel?: string
}) {
  const chips = React.Children.toArray(children)
  const shown = max === undefined ? chips : chips.slice(0, max)
  const hidden = chips.length - shown.length
  return (
    <span
      data-slot="chip-stack"
      className={cn(
        "grid min-w-0 auto-cols-[minmax(0,max-content)] grid-flow-col items-center justify-start gap-x-0.5 *:w-max *:max-w-none *:justify-self-start *:not-data-[slot=chip-overflow-count]:[background:linear-gradient(var(--tint,transparent)_0_0),linear-gradient(var(--on,transparent)_0_0),var(--ground)] [&>:last-child:not(:only-child)]:min-w-max [&>:only-child]:w-auto [&>:only-child]:justify-self-stretch",
        className
      )}
      {...props}
    >
      {shown}
      {hidden > 0 && <ChipOverflowCount value={hidden} moreLabel={moreLabel} />}
    </span>
  )
}

function ChipOverflowCount({
  className,
  value,
  moreLabel = "more",
  ...props
}: React.ComponentProps<"span"> & {
  value: number
  /** What screen readers hear after "+3". */
  moreLabel?: string
}) {
  return (
    <span
      data-slot="chip-overflow-count"
      className={cn("max-w-full shrink-0 truncate px-1 small-print", className)}
      {...props}
    >
      <bdi>+{value}</bdi>
      <span className="sr-only"> {moreLabel}</span>
    </span>
  )
}

/** "4 items" in place of the chips, for a cell that is too narrow to show any. */
function ChipCount({
  className,
  value,
  children = value === 1 ? "item" : "items",
  ...props
}: React.ComponentProps<"span"> & { value: number }) {
  return (
    <span data-slot="chip-cell-count" className={cn("truncate px-1 small-print leading-6", className)} {...props}>
      {value} {children}
    </span>
  )
}

/** Several values in one chip: up to three overlapping dots and a short text. Wrap it in a tooltip that lists them. */
function ChipDigest({
  className,
  colors,
  children,
  ...props
}: React.ComponentProps<typeof Chip> & {
  /** Up to three dots, one for every kind of thing inside. */
  colors: Hue[]
}) {
  return (
    <Chip data-slot="chip-digest" className={className} {...props}>
      {colors.length > 0 && (
        <span
          aria-hidden
          data-icon="inline-start"
          className="hstack -space-x-0.75 *:not-last:[mask-image:radial-gradient(circle_4px_at_9px_50%,transparent_98%,#000_100%)]"
        >
          {colors.slice(0, 3).map((color, index) => (
            <span key={index} className={cn(`hue-${color}`, "size-2 rounded-full bg-hue-solid")} />
          ))}
        </span>
      )}
      <ChipLabel tooltip={false}>{children}</ChipLabel>
    </Chip>
  )
}

export {
  Chip,
  ChipCount,
  ChipDigest,
  ChipLabel,
  ChipOpenLink,
  ChipOverflowCount,
  ChipRemove,
  ChipStack,
  ChipTile,
  chipVariants,
}
