"use client"

import * as React from "react"
import { Dialog as Base } from "@base-ui/react/dialog"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { useIsDrawer } from "@/hooks/use-mobile"
import { dialogMotion, drawerMotion, overlayMotion } from "@/lib/motion"
import { formInside, layer, linksInside, scrim } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** A task on top of the page. Until it is done or left, the page behind it waits. */
function Dialog(props: Base.Root.Props) {
  return <Base.Root {...props} />
}

function DialogTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogClose(props: Base.Close.Props) {
  return <Base.Close data-slot="dialog-close" {...props} />
}

const sizes = {
  default: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  "3xl": "max-w-3xl",
  full: "vstack h-dvh max-h-none w-screen max-w-none gap-0 rounded-none p-0 ring-0",
} as const

const places = {
  /** In the middle, 16px away from every edge. */
  center:
    "top-1/2 left-1/2 grid max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 grid-cols-[minmax(0,1fr)] rounded-3xl shadow-raised ring-1 ring-popover-border",
  top: "top-12 max-h-[calc(100%-6rem)] translate-y-0",
  bottom:
    "inset-0 top-auto vstack max-h-[80%] w-full rounded-t-3xl border-t pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]",
}

/**
 * 384px wide unless `size` says otherwise. `placement="top"` hangs it 48px from the top, so a
 * growing list never moves the title. `presentation="drawer"` turns it into a sheet at the bottom,
 * `responsive` does so on phones only.
 */
function DialogContent({
  size = "default",
  placement = "center",
  presentation = "dialog",
  showCloseButton = true,
  closeLabel = "Close",
  container,
  className,
  children,
  ...props
}: Base.Popup.Props & {
  size?: keyof typeof sizes
  placement?: "center" | "top"
  presentation?: "dialog" | "drawer" | "responsive"
  /** The cross in the corner. Escape and a click outside close the dialog in any case. */
  showCloseButton?: boolean
  /** The name of the cross. */
  closeLabel?: string
  /** Where it is put in the page, for dialogs inside a frame. */
  container?: Base.Portal.Props["container"]
}) {
  const drawer = useIsDrawer(presentation)
  const floats = !drawer && size !== "full"
  return (
    <Base.Portal container={container}>
      <Base.Backdrop data-slot="dialog-overlay" className={cn(scrim, overlayMotion)} />
      <Base.Popup
        data-slot="dialog-content"
        data-size={size}
        data-placement={floats ? placement : undefined}
        data-presentation={drawer ? "drawer" : "dialog"}
        className={cn(
          layer,
          formInside,
          "group/dialog gap-4 overflow-y-auto ground-popover p-4 text-sm text-foreground",
          drawer
            ? [places.bottom, drawerMotion]
            : [places.center, dialogMotion, sizes[size], floats && placement === "top" && places.top],
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogClose
            aria-label={closeLabel}
            render={<Button variant="ghost" size="icon-sm" className="absolute end-2.5 top-3.5" />}
          >
            <Icon icon={Cancel01Icon} />
          </DialogClose>
        )}
      </Base.Popup>
    </Base.Portal>
  )
}

/** The title and what it is about. Not printed: on paper there is no dialog. */
function DialogHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header data-slot="dialog-header" className={cn("grid content-start gap-1 print:hidden", className)} {...props} />
  )
}

function DialogTitle({ className, ...props }: Base.Title.Props) {
  return (
    <Base.Title
      data-slot="dialog-title"
      className={cn("text-base font-semibold group-has-[>[data-slot=dialog-close]]/dialog:pe-8", className)}
      {...props}
    />
  )
}

function DialogDescription({ className, ...props }: Base.Description.Props) {
  return (
    <Base.Description
      data-slot="dialog-description"
      className={cn("text-muted-foreground", linksInside, className)}
      {...props}
    />
  )
}

/** The buttons, the main one last. On a phone they stand one below the other, and the main one comes first. */
function DialogFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      data-slot="dialog-footer"
      className={cn("flex gap-2 pt-1 max-sm:flex-col-reverse sm:justify-end", className)}
      {...props}
    />
  )
}

export { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger }
