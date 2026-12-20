"use client"

import * as React from "react"
import { Drawer as Base } from "@base-ui/react/drawer"

import { useFrame, useModal } from "@/hooks/use-frame"
import { formInside } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** What the surface has to know from the root. */
const Settings = React.createContext({ grip: false, scrim: true, snaps: false, upright: true })

/** A sheet people can push away with a finger. `src/styles/drawer.css` works out where it is while it moves. */
function Drawer({
  grip = false,
  modal = true,
  snapPoints,
  swipeDirection = "down",
  ...props
}: Base.Root.Props & {
  /** The short bar that says: this can be dragged. */
  grip?: boolean
}) {
  const scrim = modal === true
  const snaps = Boolean(snapPoints?.length)
  const upright = swipeDirection === "down" || swipeDirection === "up"
  const settings = React.useMemo(() => ({ grip, scrim, snaps, upright }), [grip, scrim, snaps, upright])
  return (
    <Settings value={settings}>
      <Base.Root modal={useModal(modal)} snapPoints={snapPoints} swipeDirection={swipeDirection} {...props} />
    </Settings>
  )
}

function DrawerTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerClose(props: Base.Close.Props) {
  return <Base.Close data-slot="drawer-close" {...props} />
}

/** The surface with everything around it: the scrim, and the bar to drag it with. */
function DrawerContent({ className, children, ...props }: Base.Popup.Props) {
  const { grip, scrim, snaps, upright } = React.use(Settings)
  return (
    <Base.Portal container={useFrame()}>
      {scrim && (
        <Base.Backdrop
          data-slot="drawer-overlay"
          data-snaps={snaps || undefined}
          className="fixed inset-0 z-50 min-h-dvh bg-overlay backdrop-blur-xs select-none"
        />
      )}
      <Base.Viewport className={cn("fixed inset-0 z-50 select-none", !scrim && "pointer-events-none")}>
        <Base.Popup
          data-slot="drawer-content"
          data-snaps={snaps || undefined}
          className={cn(
            formInside,
            "pointer-events-auto absolute flex ground-popover text-sm text-foreground outline-none select-none",
            upright ? "flex-col" : "flex-row",
            className
          )}
          {...props}
        >
          {grip && (
            <div
              aria-hidden
              data-slot="drawer-handle"
              className={cn(
                "flex shrink-0 cursor-grab transition-opacity duration-200 active:cursor-grabbing",
                upright ? "h-3 flex-col items-center" : "w-3 flex-row items-center"
              )}
            >
              <span className={cn("rounded-full bg-muted", upright ? "h-1 w-25" : "h-24 w-1")} />
            </div>
          )}
          <Base.Content
            data-slot="drawer-body"
            className="vstack min-h-0 flex-1 overflow-hidden overscroll-contain rounded-inherit transition-opacity duration-300 ease-[cubic-bezier(0.45,1,0,1)] select-text"
          >
            {children}
          </Base.Content>
        </Base.Popup>
      </Base.Viewport>
    </Base.Portal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"header">) {
  const { upright } = React.use(Settings)
  return (
    <header
      data-slot="drawer-header"
      className={cn("shrink-0 space-y-0.5 p-4", upright && "text-center", className)}
      {...props}
    />
  )
}

function DrawerTitle({ className, ...props }: Base.Title.Props) {
  return <Base.Title data-slot="drawer-title" className={cn("text-base font-medium", className)} {...props} />
}

function DrawerDescription({ className, ...props }: Base.Description.Props) {
  return (
    <Base.Description
      data-slot="drawer-description"
      className={cn("text-balance text-muted-foreground", className)}
      {...props}
    />
  )
}

/** The buttons, one below the other across the whole width. They stay at the far end. */
function DrawerFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer data-slot="drawer-footer" className={cn("mt-auto grid shrink-0 gap-2 px-4 pb-4", className)} {...props} />
  )
}

export { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger }
