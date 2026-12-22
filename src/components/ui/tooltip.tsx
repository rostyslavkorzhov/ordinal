"use client"

import * as React from "react"
import { Tooltip as Base } from "@base-ui/react/tooltip"

import { useFrame } from "@/hooks/use-frame"
import { tooltipMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

/** Put one near the root. After the first tooltip opens, its neighbours open without a delay. */
function TooltipProvider({ delay = 300, ...props }: Base.Provider.Props) {
  return <Base.Provider delay={delay} {...props} />
}

/** A few words next to a control while the pointer or the focus is on it. */
function Tooltip(props: Base.Root.Props) {
  return <Base.Root {...props} />
}

function TooltipTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger data-slot="tooltip-trigger" {...props} />
}

/** Names a control or shows its shortcut. Never the only place for information people need. */
function TooltipContent({
  arrow = false,
  side = "top",
  sideOffset = arrow ? 8 : 6,
  align,
  alignOffset,
  anchor,
  className,
  children,
  ...props
}: Base.Popup.Props &
  Pick<Base.Positioner.Props, "align" | "alignOffset" | "anchor" | "side" | "sideOffset"> & {
    /** Points at the trigger. */
    arrow?: boolean
  }) {
  return (
    <Base.Portal container={useFrame()}>
      <Base.Positioner {...{ side, sideOffset, align, alignOffset, anchor }} collisionPadding={8} className="z-50">
        <Base.Popup
          data-slot="tooltip-content"
          className={cn(
            "inline-hstack icons-14 max-w-xs gap-1.5 rounded-lg bg-popover px-2.5 py-1.5 text-xs wrap-anywhere text-popover-foreground shadow-floating ring-1 ring-popover-border has-data-[slot=kbd]:pe-1.5 **:data-[slot=kbd]:rounded-sm",
            tooltipMotion,
            "data-instant:animate-none",
            className
          )}
          {...props}
        >
          {children}
          {arrow && (
            <Base.Arrow
              data-slot="tooltip-arrow"
              className="size-2.5 rotate-45 rounded-[2px] bg-popover data-[side=bottom]:-top-1 data-[side=inline-end]:-start-1 data-[side=inline-start]:-end-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1"
            />
          )}
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  )
}

type Axis = "horizontal" | "vertical" | "both"

/** Whether part of the text is cut off right now, or all of it is hidden. */
function isCutOff(element: HTMLElement | null, axis: Axis) {
  if (!element) return false
  const wide = element.scrollWidth > element.clientWidth
  // Letters may reach a pixel out of a tight line without being cut.
  const high = element.scrollHeight > element.clientHeight + 1
  return !element.getClientRects().length || (axis !== "vertical" && wide) || (axis !== "horizontal" && high)
}

/**
 * A tooltip for text that can run out of space. It opens only while the text in `targetRef` is cut off or hidden, so
 * nothing is said twice.
 */
function TruncationTooltip({
  targetRef,
  axis = "horizontal",
  onOpenChange,
  ...props
}: Base.Root.Props & {
  /** The element with the text. It can be smaller than the trigger. */
  targetRef: React.RefObject<HTMLElement | null>
  /** `vertical` and `both` are for text on several lines. */
  axis?: Axis
}) {
  return (
    <Tooltip
      onOpenChange={(open, details) => {
        if (open && !isCutOff(targetRef.current, axis)) details.cancel()
        else onOpenChange?.(open, details)
      }}
      {...props}
    />
  )
}

/** One line of text. Where it does not fit, the pointer brings up all of it. */
function TruncatedText({
  ref: given,
  className,
  children,
  delay,
  ...props
}: React.ComponentProps<"span"> & {
  /** Milliseconds until it opens. Make it short where people run down a list. */
  delay?: number
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useImperativeHandle(given, () => ref.current!, [])
  return (
    <TruncationTooltip targetRef={ref}>
      <TooltipTrigger
        delay={delay}
        render={
          <span
            ref={ref}
            dir="auto"
            data-slot="truncated-text"
            className={cn("block min-w-0 truncate text-match-parent", className)}
            {...props}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent dir="auto">{children}</TooltipContent>
    </TruncationTooltip>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, TruncatedText, TruncationTooltip }
