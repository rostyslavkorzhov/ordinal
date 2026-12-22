"use client"

import * as React from "react"
import { Popover as Base } from "@base-ui/react/popover"
import { ArrowLeft01Icon, Cancel01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { useFrame } from "@/hooks/use-frame"
import { useIsDrawer } from "@/hooks/use-mobile"
import { drawerMotion, overlayMotion, popupMotion } from "@/lib/motion"
import {
  drawerPositioner,
  drawerSurface,
  formInside,
  menuItem,
  menuLabel,
  popupScope,
  popupSurface,
  scrim,
} from "@/lib/styles"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

const OpenerContext = React.createContext<string | undefined>(undefined)

/** Content in a small window next to its button. For a list of actions use DropdownMenu. */
function Popover({ onOpenChange, ...props }: Base.Root.Props) {
  const [opener, setOpener] = React.useState<string>()
  return (
    <OpenerContext value={opener}>
      <Base.Root
        onOpenChange={(open, details) => {
          if (open) setOpener(details.trigger?.id)
          onOpenChange?.(open, details)
        }}
        {...props}
      />
    </OpenerContext>
  )
}

function PopoverTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger data-slot="popover-trigger" {...props} />
}

/**
 * 288px wide with 10px of padding. `variant="flush"` drops the padding for popovers
 * made of a bar, a scrolling body and a footer. `presentation="responsive"` brings it up from
 * the bottom edge on a phone. Without a PopoverTitle it is called like the button that opened it.
 */
function PopoverContent({
  variant = "default",
  presentation = "popover",
  backdrop = false,
  side,
  sideOffset = 4,
  align,
  alignOffset,
  anchor,
  className,
  ...props
}: Base.Popup.Props &
  Pick<Base.Positioner.Props, "align" | "alignOffset" | "anchor" | "side" | "sideOffset"> & {
    variant?: "default" | "flush"
    /** Dims the page. Use it with `modal` when the popover is a task of its own. */
    backdrop?: boolean
    presentation?: "popover" | "drawer" | "responsive"
  }) {
  const drawer = useIsDrawer(presentation)
  const opener = React.use(OpenerContext)
  return (
    <Base.Portal container={useFrame()}>
      {(backdrop || drawer) && <Base.Backdrop className={cn(scrim, overlayMotion)} />}
      <Base.Positioner
        {...{ side, sideOffset, align, alignOffset, anchor }}
        collisionPadding={8}
        className={drawer ? drawerPositioner : "z-50"}
      >
        <Base.Popup
          render={(popup) => (
            <div {...popup} aria-labelledby={popup["aria-labelledby"] ?? (popup["aria-label"] ? undefined : opener)} />
          )}
          data-slot="popover-content"
          data-variant={variant}
          data-presentation={drawer ? "drawer" : "popover"}
          className={cn(
            drawer ? [popupScope, drawerMotion] : [popupSurface, popupMotion, "w-72 max-w-(--available-width)"],
            formInside,
            "vstack gap-2.5 p-(--popover-padding) text-sm [--popover-padding:--spacing(2.5)]",
            // While a subview is open it is the only thing in the popover.
            "[&>:not([data-slot=popover-subview]):has(~[data-slot=popover-subview])]:hidden [&>[data-slot=popover-subview]~:not([data-slot=popover-subview])]:hidden",
            variant === "flush" && "max-h-(--available-height) gap-0 overflow-hidden [--popover-padding:0px]",
            className,
            drawer && [drawerSurface, "pb-[calc(var(--popover-padding)+env(safe-area-inset-bottom))]"]
          )}
          {...props}
        />
      </Base.Positioner>
    </Base.Portal>
  )
}

/** The title and one sentence about it. */
function PopoverHeader({ className, ...props }: React.ComponentProps<"header">) {
  return <header data-slot="popover-header" className={cn("space-y-0.5", className)} {...props} />
}

function PopoverTitle({ className, ...props }: Base.Title.Props) {
  return <Base.Title data-slot="popover-title" className={cn("font-semibold", className)} {...props} />
}

function PopoverDescription({ className, ...props }: Base.Description.Props) {
  return (
    <Base.Description data-slot="popover-description" className={cn("text-muted-foreground", className)} {...props} />
  )
}

function PopoverClose({ className, children, ...props }: Base.Close.Props) {
  return (
    <Base.Close
      data-slot="popover-close"
      aria-label={children ? undefined : "Close"}
      render={children ? undefined : <Button variant="muted" size="icon-sm" />}
      className={className}
      {...props}
    >
      {children ?? <Icon icon={Cancel01Icon} />}
    </Base.Close>
  )
}

/** A 40px bar with a title and actions at the top of a flush popover. */
function PopoverBar({ className, ...props }: Div) {
  return (
    <div
      data-slot="popover-bar"
      className={cn(
        "hstack h-10 min-w-0 shrink-0 gap-1 border-b border-popover-border ps-3 pe-1.5 has-[>[data-slot=popover-bar-back]]:ps-1.5 [&>[data-slot=popover-title]]:min-w-0 [&>[data-slot=popover-title]]:flex-1 [&>[data-slot=popover-title]]:truncate [&>[data-slot=popover-title]]:text-sm",
        className
      )}
      {...props}
    />
  )
}

function PopoverBarActions({ className, ...props }: Div) {
  return <div data-slot="popover-bar-actions" className={cn("ms-auto hstack shrink-0 gap-0.5", className)} {...props} />
}

/** Returns to the previous view of a popover that has several. */
function PopoverBarBack({ "aria-label": label = "Back", ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button data-slot="popover-bar-back" variant="ghost" size="icon-sm" aria-label={label} {...props}>
      <Icon flip icon={ArrowLeft01Icon} />
    </Button>
  )
}

function PopoverBody({ className, ...props }: Div) {
  return (
    <div
      data-slot="popover-body"
      className={cn(
        "max-h-[min(20rem,var(--available-height)-10rem)] min-h-0 flex-1 overflow-y-auto overscroll-contain p-1",
        className
      )}
      {...props}
    />
  )
}

/** Bleeds to the edges of the popover and sits on a thin line. */
function PopoverFooter({ className, ...props }: Div) {
  return (
    <div
      data-slot="popover-footer"
      className={cn(
        "-mx-(--popover-padding) -mb-(--popover-padding) hstack shrink-0 flex-wrap gap-1 border-t border-popover-border p-2.5",
        className
      )}
      {...props}
    />
  )
}

function PopoverGroup({ className, ...props }: Div) {
  return (
    <div
      data-slot="popover-group"
      role="group"
      className={cn("vstack empty:hidden [&>[data-slot=popover-separator]]:-mx-1", className)}
      {...props}
    />
  )
}

function PopoverLabel({ className, ...props }: Div) {
  return <div data-slot="popover-label" className={cn(menuLabel, className)} {...props} />
}

/** A row that looks and highlights like a menu item. */
function PopoverItem({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="popover-item"
      className={cn(
        menuItem,
        "w-full text-start disabled:pointer-events-none disabled:opacity-50 data-current:bg-accent data-current:text-accent-foreground lit:bg-accent lit:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

const focusable =
  "input:not([type=hidden], [aria-hidden=true], :disabled), textarea:not(:disabled), select:not(:disabled), button:not(:disabled), [href], [contenteditable=true], [tabindex]:not([tabindex='-1'])"
const chosen = ":is([data-current], [aria-current=true], [aria-checked=true]):not(:disabled)"

/**
 * A nested view. Put it next to the first view while it is open: it takes over, so there is nothing to unmount.
 * Focus goes to the chosen row, or to the first one, and back to where it came from. The arrow key towards the start
 * calls `onBack`.
 */
function PopoverSubview({ ref: given, className, onBack, onKeyDown, ...props }: Div & { onBack?: () => void }) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(given, () => ref.current!, [])
  const opener = React.useRef<HTMLElement>(null)
  // Before the browser paints: after that the hidden opener has lost the focus and nobody knows who had it.
  React.useLayoutEffect(() => {
    const view = ref.current!
    const popover = view.parentElement!
    const from = document.activeElement
    if (from instanceof HTMLElement && popover.contains(from) && !view.contains(from)) opener.current = from
    const body = view.querySelector("[data-slot=popover-subview-body]") ?? view
    const target =
      view.querySelector<HTMLElement>("[data-autofocus]") ??
      body.querySelector<HTMLElement>(chosen) ??
      body.querySelector<HTMLElement>(focusable) ??
      view
    target.focus({ preventScroll: true })
    return () =>
      queueMicrotask(() => {
        if (view.isConnected || !popover.isConnected) return
        const back = opener.current?.isConnected
          ? opener.current
          : (popover.querySelector<HTMLElement>(chosen) ?? popover.querySelector<HTMLElement>(focusable))
        back?.focus({ preventScroll: true })
      })
  }, [])
  return (
    <div
      ref={ref}
      tabIndex={-1}
      data-slot="popover-subview"
      className={cn("vstack min-h-0 min-w-0 outline-none", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        const back = getComputedStyle(event.currentTarget).direction === "rtl" ? "ArrowRight" : "ArrowLeft"
        const typing = (event.target as HTMLElement).closest("input, textarea, [contenteditable=true], [role=slider]")
        if (event.key === back && onBack && !typing && !event.defaultPrevented) {
          event.preventDefault()
          onBack()
        }
      }}
      {...props}
    />
  )
}

/** The scrolling part of a subview, up to 448px. */
function PopoverSubviewBody({ className, ...props }: Div) {
  return (
    <div
      data-slot="popover-subview-body"
      className={cn("vstack max-h-112 min-h-0 overflow-y-auto p-1", className)}
      {...props}
    />
  )
}

function PopoverSeparator({ className, ...props }: Div) {
  return (
    <div
      data-slot="popover-separator"
      role="separator"
      className={cn("my-1 h-px shrink-0 bg-popover-border", className)}
      {...props}
    />
  )
}

export {
  Popover,
  PopoverBar,
  PopoverBarActions,
  PopoverBarBack,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverGroup,
  PopoverHeader,
  PopoverItem,
  PopoverLabel,
  PopoverSeparator,
  PopoverSubview,
  PopoverSubviewBody,
  PopoverTitle,
  PopoverTrigger,
}
