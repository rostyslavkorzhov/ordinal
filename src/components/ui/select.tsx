"use client"

import * as React from "react"
import { Select as Base } from "@base-ui/react/select"
import { ArrowDown01Icon, ArrowUp01Icon, Cancel01Icon, Tick02Icon, UnfoldMoreIcon } from "@hugeicons/core-free-icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Icon } from "@/components/ui/icon"
import { TruncatedText } from "@/components/ui/tooltip"
import { useFrame } from "@/hooks/use-frame"
import { popupMotion } from "@/lib/motion"
import {
  actionSurface,
  controlSize,
  fieldOff,
  fieldSurface,
  focusRing,
  invalidRing,
  menuItem,
  menuLabel,
  menuScroll,
  menuSeparator,
  pillSurface,
  popupSurface,
} from "@/lib/styles"
import { shorten } from "@/lib/shorten"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const Select = Base.Root

function SelectGroup({ className, ...props }: Base.Group.Props) {
  return <Base.Group data-slot="select-group" className={cn("scroll-my-1", className)} {...props} />
}

/** What is chosen, or what the function between the tags makes of it. */
function SelectValue({ className, children, ...props }: Base.Value.Props) {
  return (
    <Base.Value
      data-slot="select-value"
      // With an icon or a face in it, only the words follow their own direction. `shorten` sees to that.
      dir={typeof children === "function" ? undefined : "auto"}
      className={cn(
        "block take-rest truncate text-match-parent has-[>*]:flex has-[>*]:items-center has-[>*]:gap-1.5",
        className
      )}
      {...props}
    >
      {typeof children === "function" ? (value) => shorten(children(value)) : children}
    </Base.Value>
  )
}

const selectTriggerVariants = cva(
  [
    "group/select-trigger ends w-fit border border-transparent text-start whitespace-nowrap text-foreground data-placeholder:text-subtle-foreground",
    "cursor-pointer transition-colors select-none disabled:cursor-not-allowed disabled:opacity-50",
    focusRing,
    invalidRing,
  ],
  {
    variants: {
      variant: {
        outline: [actionSurface.outline, fieldOff],
        base: [fieldSurface.base, fieldOff],
        subtle: [fieldSurface.subtle, fieldOff],
        ghost: actionSurface.ghost,
        glass: "surface-media",
        inline: [fieldSurface.inline, "h-auto px-0"],
        /** A value in a table, a list or a record. No arrows: the round shape says that it can be changed. */
        pill: [pillSurface.default, "max-w-full min-w-0 rounded-full font-book"],
      },
      colored: { true: "", false: "" },
      /** For a pill: only the ring or the face, and no ground until the pointer is on it. Screen readers still get the words. */
      compact: { true: "", false: "" },
      size: {
        xs: [
          controlSize.xs,
          "gap-1 ps-2 pe-1.5 has-[>[data-slot=select-value]>[data-icon=inline-start]:first-child]:ps-0.5",
        ],
        sm: [
          controlSize.sm,
          "gap-1 ps-2.5 pe-2 has-[>[data-slot=select-value]>[data-icon=inline-start]:first-child]:ps-1",
        ],
        default: [
          controlSize.default,
          "gap-1.5 ps-2.5 pe-2 has-[>[data-slot=select-value]>[data-icon=inline-start]:first-child]:ps-1.5",
        ],
        lg: [controlSize.lg, "gap-1.5 ps-2.5 pe-2"],
      },
    },
    compoundVariants: [
      { variant: "pill", colored: true, class: pillSurface.colored },
      {
        variant: "pill",
        class: "icons-14 rounded-full *:data-[slot=select-value]:has-[>*]:gap-1.25",
      },
      {
        variant: "pill",
        size: "xs",
        class:
          "px-2 has-[>[data-slot=select-value]>[data-icon=inline-start]:first-child]:ps-1.25 has-[>[data-slot=select-value]>[data-slot=avatar]:first-child]:ps-0.5",
      },
      {
        variant: "pill",
        size: "sm",
        class:
          "px-2.5 has-[>[data-slot=select-value]>[data-icon=inline-start]:first-child]:ps-1.75 has-[>[data-slot=select-value]>[data-slot=avatar]:first-child]:ps-1",
      },
      {
        variant: "pill",
        size: ["default", "lg"],
        class:
          "px-3 has-[>[data-slot=select-value]>[data-icon=inline-start]:first-child]:ps-2 has-[>[data-slot=select-value]>[data-slot=avatar]:first-child]:ps-1.5",
      },
      {
        variant: "pill",
        compact: true,
        class:
          "aspect-square justify-center bg-transparent p-0! [--tint:transparent] *:data-[slot=select-value]:flex-none [&_[data-slot=select-value]>.truncate]:sr-only",
      },
    ],
    defaultVariants: { variant: "outline", size: "default", colored: false, compact: false },
  }
)

/** With `onClear`, a filled select has a cross instead of the arrows. Backspace and Delete empty it, too. */
function SelectTrigger({
  className,
  variant = "outline",
  size = variant === "pill" ? "xs" : "default",
  color,
  compact = false,
  showIcon = variant !== "pill",
  loading = false,
  onClear,
  clearLabel = "Clear",
  onKeyDown,
  children,
  ...props
}: Omit<Base.Trigger.Props, "color"> &
  Omit<VariantProps<typeof selectTriggerVariants>, "colored" | "compact"> & {
    /** The colour of the value, for a pill. */
    color?: Hue
    /** A pill that shows only the ring or the face. The words stay for screen readers. */
    compact?: boolean
    /** The arrows at the end. A pill has none. */
    showIcon?: boolean
    loading?: boolean
    /** Pass it whether there is a value or not. The cross comes and goes by itself. */
    onClear?: () => void
    /** The name of the cross. */
    clearLabel?: string
  }) {
  const trigger = (
    <Base.Trigger
      data-slot="select-trigger"
      data-variant={variant}
      data-size={size}
      aria-busy={loading || undefined}
      aria-keyshortcuts={onClear ? "Backspace Delete" : undefined}
      className={cn(
        selectTriggerVariants({ variant, size, compact, colored: color !== undefined && color !== "gray" }),
        color && `hue-${color}`,
        loading && "shimmer",
        onClear && "peer/select-trigger",
        className
      )}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (!onClear || event.defaultPrevented || (event.key !== "Backspace" && event.key !== "Delete")) return
        event.preventDefault()
        onClear()
      }}
      {...props}
    >
      {children}
      {showIcon && (
        <Base.Icon
          render={
            <Icon
              icon={UnfoldMoreIcon}
              className={cn(
                "pointer-events-none size-4 text-muted-foreground",
                onClear && "group-not-data-placeholder/select-trigger:invisible"
              )}
            />
          }
        />
      )}
    </Base.Trigger>
  )
  if (!onClear) return trigger
  return (
    <span data-slot="select-clearable" className="relative inline-hstack min-w-0">
      {trigger}
      <button
        type="button"
        data-slot="select-clear"
        aria-label={clearLabel}
        disabled={props.disabled}
        onClick={(event) => {
          // The cross is about to go. The field keeps the focus.
          const field = event.currentTarget.previousElementSibling
          if (field instanceof HTMLElement) field.focus()
          onClear()
        }}
        className={cn(
          "absolute centered icons-16 size-6 cursor-pointer rounded-sm text-muted-foreground focus-glow transition-colors peer-data-placeholder/select-trigger:hidden hover:text-foreground disabled:hidden",
          size === "xs" ? "end-0.75" : "end-1.25"
        )}
      >
        <Icon icon={Cancel01Icon} />
      </button>
    </span>
  )
}

/**
 * As wide as its trigger, or wider where an option needs it. `width="content"` takes the width of the longest option.
 * `aside` floats next to the list for a preview of the highlighted option; touch screens do not show it.
 */
function SelectContent({
  className,
  children,
  width = "anchor",
  variant = "default",
  aside,
  side,
  sideOffset = 4,
  align = "start",
  alignOffset,
  alignItemWithTrigger = false,
  ...props
}: Base.Popup.Props &
  Pick<Base.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"> & {
    width?: "anchor" | "content"
    /** `glass` is see-through, for lists over pictures and maps. */
    variant?: "default" | "glass"
    aside?: React.ReactNode
  }) {
  return (
    <Base.Portal container={useFrame()}>
      <Base.Positioner
        {...{ side, sideOffset, align, alignOffset, alignItemWithTrigger }}
        collisionPadding={8}
        className="z-50"
      >
        <Base.Popup
          data-slot="select-content"
          data-width={width}
          className={cn(
            popupSurface,
            menuScroll,
            popupMotion,
            "group/select-content relative isolate",
            width === "anchor"
              ? "w-max max-w-[min(max(--spacing(80),var(--anchor-width)),var(--available-width))] min-w-[max(--spacing(36),var(--anchor-width))]"
              : "w-max max-w-(--available-width) min-w-0",
            variant === "glass" && "border surface-media border-transparent ring-0",
            className
          )}
          {...props}
        >
          <SelectScrollButton direction="up" />
          <Base.List className="p-1">{children}</Base.List>
          <SelectScrollButton direction="down" />
        </Base.Popup>
        {aside && (
          <div
            data-slot="select-aside"
            className="pointer-events-none absolute end-[calc(100%+0.5rem)] top-0 not-pointer-fine:hidden"
          >
            {aside}
          </div>
        )}
      </Base.Positioner>
    </Base.Portal>
  )
}

function SelectLabel({ className, ...props }: Base.GroupLabel.Props) {
  return <Base.GroupLabel data-slot="select-label" className={cn(menuLabel, className)} {...props} />
}

const mediaSizes = {
  default: "size-4",
  wide: "h-5 w-8",
  thumbnail: "h-10 w-14 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover",
} as const

/**
 * `description` adds a second line; the trigger still shows only the label.
 * `media` sits in front of both lines: an icon, a flag, a logo or a small picture.
 */
function SelectItem({
  className,
  children,
  description,
  media,
  mediaSize = "default",
  ...props
}: Base.Item.Props & {
  description?: React.ReactNode
  /** Stays in the list: the closed select shows only the name. An icon that should come along goes in the children. */
  media?: React.ReactNode
  /** 16px, 32 × 20px or 56 × 40px. */
  mediaSize?: keyof typeof mediaSizes
}) {
  return (
    <Base.Item
      data-slot="select-item"
      className={cn(
        menuItem,
        "group/select-item grid w-full gap-x-2",
        media ? "grid-cols-[auto_minmax(0,1fr)_1rem]" : "grid-cols-[minmax(0,1fr)_1rem]",
        description && !media && "items-start",
        className
      )}
      {...props}
    >
      {media && (
        <span
          aria-hidden
          data-slot="select-item-media"
          className={cn("row-span-full centered shrink-0", mediaSizes[mediaSize])}
        >
          {media}
        </span>
      )}
      <span className="vstack min-w-0 gap-0.5 text-start">
        <Base.ItemText className="hstack min-w-0 gap-2 overflow-hidden whitespace-nowrap" render={<span />}>
          {shorten(children, TruncatedText)}
        </Base.ItemText>
        {description && (
          <span
            data-slot="select-item-description"
            // In a list as wide as its trigger the second line wraps, and only the names can make it wider.
            className="small-print font-normal wrap-break-word group-data-[width=anchor]/select-content:w-0 group-data-[width=anchor]/select-content:min-w-full"
          >
            {description}
          </span>
        )}
      </span>
      <Base.ItemIndicator
        data-slot="select-item-indicator"
        className={cn(
          "pointer-events-none centered size-4",
          media ? "col-start-3" : "col-start-2",
          description && !media && "h-5"
        )}
        render={<span />}
      >
        <Icon icon={Tick02Icon} />
      </Base.ItemIndicator>
    </Base.Item>
  )
}

function SelectSeparator({ className, ...props }: Base.Separator.Props) {
  return <Base.Separator data-slot="select-separator" className={cn(menuSeparator, className)} {...props} />
}

function SelectScrollButton({ direction }: { direction: "up" | "down" }) {
  const Arrow = direction === "up" ? Base.ScrollUpArrow : Base.ScrollDownArrow
  return (
    <Arrow
      data-slot={`select-scroll-${direction}-button`}
      className={cn(
        "z-10 centered w-full cursor-default bg-popover py-1 text-muted-foreground",
        direction === "up" ? "top-0" : "bottom-0"
      )}
    >
      <Icon icon={direction === "up" ? ArrowUp01Icon : ArrowDown01Icon} />
    </Arrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  selectTriggerVariants,
}
