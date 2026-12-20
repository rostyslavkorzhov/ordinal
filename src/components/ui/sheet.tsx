"use client"

import * as React from "react"
import { Dialog as Base } from "@base-ui/react/dialog"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { useFrame, useModal } from "@/hooks/use-frame"
import { useKeyboardScroll } from "@/hooks/use-keyboard-scroll"
import { sheetMotion, sheetOverlayMotion } from "@/lib/motion"
import { formInside, layer, scrim } from "@/lib/styles"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** A dialog at the edge of the window, for more than fits into the middle. */
function Sheet({ modal, ...props }: Base.Root.Props) {
  return <Base.Root modal={useModal(modal)} {...props} />
}

function SheetTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose(props: Base.Close.Props) {
  return <Base.Close data-slot="sheet-close" {...props} />
}

/** Where it stands, and which of its edges gets a line. `--gap` is the distance to the window. */
const sides = {
  top: "inset-x-(--gap) top-(--gap) border-b",
  bottom: "inset-x-(--gap) bottom-(--gap) border-t",
  left: "inset-y-(--gap) left-(--gap) w-3/4 border-r sm:max-w-sm",
  right: "inset-y-(--gap) right-(--gap) w-3/4 border-l sm:max-w-sm",
  "inline-start": "inset-y-(--gap) start-(--gap) w-3/4 border-e sm:max-w-sm",
  "inline-end": "inset-y-(--gap) end-(--gap) w-3/4 border-s sm:max-w-sm",
} as const

/**
 * `inline-start` and `inline-end` follow the reading direction, `left` and `right` do not.
 * `variant="inset"` floats the sheet 16px away from the window's edges.
 */
function SheetContent({
  side = "inline-end",
  variant = "default",
  showCloseButton = true,
  closeLabel = "Close",
  className,
  children,
  ...props
}: Base.Popup.Props & {
  /** `inline-end` is right in English and left in Arabic. `left` and `right` never change. */
  side?: keyof typeof sides
  variant?: "default" | "inset"
  /** The cross in the corner. */
  showCloseButton?: boolean
  /** The name of the cross. */
  closeLabel?: string
}) {
  return (
    <Base.Portal container={useFrame()}>
      <Base.Backdrop data-slot="sheet-overlay" className={cn(scrim, sheetOverlayMotion)} />
      <Base.Popup
        data-slot="sheet-content"
        data-side={side}
        data-variant={variant}
        className={cn(
          layer,
          formInside,
          "vstack ground-popover bg-clip-padding p-6 text-sm text-foreground shadow-raised",
          sides[side],
          variant === "inset" ? "rounded-3xl border-0 ring-1 ring-popover-border [--gap:--spacing(4)]" : "[--gap:0px]",
          sheetMotion,
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetClose
            aria-label={closeLabel}
            render={<Button variant="ghost" size="icon-sm" className="absolute end-4.5 top-5.5" />}
          >
            <Icon icon={Cancel01Icon} />
          </SheetClose>
        )}
      </Base.Popup>
    </Base.Portal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"header">) {
  return <header data-slot="sheet-header" className={cn("mb-6 space-y-0.5", className)} {...props} />
}

function SheetTitle({ className, ...props }: Base.Title.Props) {
  return <Base.Title data-slot="sheet-title" className={cn("text-base font-semibold", className)} {...props} />
}

function SheetDescription({ className, ...props }: Base.Description.Props) {
  return (
    <Base.Description data-slot="sheet-description" className={cn("text-muted-foreground", className)} {...props} />
  )
}

/** Scrolls between the header and the footer, from edge to edge. */
function SheetBody({ className, ref, ...props }: Div) {
  const scroll = useKeyboardScroll(ref)
  return (
    <div
      {...scroll}
      data-slot="sheet-body"
      className={cn("-mx-6 min-h-0 flex-1 overflow-y-auto px-6", className)}
      {...props}
    />
  )
}

/** The buttons, always at the far end. */
function SheetFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer data-slot="sheet-footer" className={cn("mt-auto grid content-start gap-2 pt-6", className)} {...props} />
  )
}

export {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
}
