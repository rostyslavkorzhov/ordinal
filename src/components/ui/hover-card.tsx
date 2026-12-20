"use client"

import * as React from "react"
import { PreviewCard as Base } from "@base-ui/react/preview-card"

import { useFrame } from "@/hooks/use-frame"
import { popupMotion } from "@/lib/motion"
import { popupSurface } from "@/lib/styles"
import { cn } from "@/lib/utils"

function HoverCard(props: Base.Root.Props) {
  return <Base.Root {...props} />
}

/** A link. The card opens when the pointer rests on it, or when it has the focus. */
function HoverCardTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger data-slot="hover-card-trigger" {...props} />
}

/** A look at a record without leaving the page. Anything in it must also be reachable by opening the record. */
function HoverCardContent({
  className,
  side,
  align,
  sideOffset = 4,
  alignOffset = 4,
  ...props
}: Base.Popup.Props & Pick<Base.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset">) {
  return (
    <Base.Portal container={useFrame()}>
      <Base.Positioner {...{ side, align, sideOffset, alignOffset }} collisionPadding={8} className="z-50">
        <Base.Popup
          data-slot="hover-card-content"
          className={cn(
            "w-64 p-(--hovercard-padding) text-sm [--hovercard-padding:--spacing(2.5)]",
            popupSurface,
            popupMotion,
            className
          )}
          {...props}
        />
      </Base.Positioner>
    </Base.Portal>
  )
}

/** A line from edge to edge. Set the padding of the card with `--hovercard-padding`, so that the line follows it. */
function HoverCardSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="separator"
      data-slot="hover-card-separator"
      className={cn("-mx-(--hovercard-padding) h-px self-stretch bg-popover-border", className)}
      {...props}
    />
  )
}

export { HoverCard, HoverCardContent, HoverCardSeparator, HoverCardTrigger }
