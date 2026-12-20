"use client"

import * as React from "react"
import { Menu as Base } from "@base-ui/react/menu"
import { ArrowRight01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { useFrame } from "@/hooks/use-frame"
import { useIsDrawer } from "@/hooks/use-mobile"
import { drawerMotion, overlayMotion, popupMotion } from "@/lib/motion"
import {
  drawerPositioner,
  drawerSurface,
  menuCheck,
  menuItem,
  menuItemDestructive,
  menuLabel,
  menuScroll,
  menuSeparator,
  menuShortcut,
  popupSurface,
  scrim,
} from "@/lib/styles"
import { cn } from "@/lib/utils"

interface HoldValue {
  /** A trigger that opens on a long press turns this on: an ordinary press then keeps its own meaning. */
  setHold: (hold: boolean) => void
  open: () => void
}
const HoldContext = React.createContext<HoldValue | null>(null)

/** Whether the menu around it came up from the bottom edge. Its submenus follow. */
const DrawerContext = React.createContext(false)

/** Actions behind a button. For a choice that stays, take a select. */
function DropdownMenu({ open: given, defaultOpen = false, onOpenChange, ...props }: Base.Root.Props) {
  const [inner, setInner] = React.useState(defaultOpen)
  const [hold, setHold] = React.useState(false)
  const value = React.useMemo(() => ({ setHold, open: () => setInner(true) }), [])
  return (
    <HoldContext value={value}>
      <Base.Root
        open={given ?? inner}
        onOpenChange={(open, details) => {
          if (open && hold && details.reason === "trigger-press") return details.cancel()
          onOpenChange?.(open, details)
          if (!details.isCanceled) setInner(open)
        }}
        {...props}
      />
    </HoldContext>
  )
}

/**
 * `openOn="longPress"` is for a button whose press already does something: holding it for half a second opens the
 * menu instead. Arrow down does the same from the keyboard.
 */
function DropdownMenuTrigger({ openOn = "press", ...props }: Base.Trigger.Props & { openOn?: "press" | "longPress" }) {
  return openOn === "longPress" ? (
    <LongPressTrigger {...props} />
  ) : (
    <Base.Trigger data-slot="dropdown-menu-trigger" {...props} />
  )
}

function LongPressTrigger({ className, onClickCapture, onKeyDown, onPointerDown, ...props }: Base.Trigger.Props) {
  const menu = React.use(HoldContext)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const held = React.useRef(false)
  React.useEffect(() => {
    menu?.setHold(true)
    return () => {
      menu?.setHold(false)
      clearTimeout(timer.current)
    }
  }, [menu])

  return (
    <Base.Trigger
      data-slot="dropdown-menu-trigger"
      className={cn("select-none [-webkit-touch-callout:none]", typeof className === "string" && className)}
      onContextMenu={(event) => event.preventDefault()}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (event.button !== 0) return
        const { clientX, clientY } = event
        held.current = false
        const move = (next: PointerEvent) => {
          if (Math.hypot(next.clientX - clientX, next.clientY - clientY) > 10) release()
        }
        const release = () => {
          clearTimeout(timer.current)
          window.removeEventListener("pointermove", move)
          window.removeEventListener("pointerup", release)
          window.removeEventListener("pointercancel", release)
        }
        window.addEventListener("pointermove", move)
        window.addEventListener("pointerup", release)
        window.addEventListener("pointercancel", release)
        timer.current = setTimeout(() => {
          held.current = true
          menu?.open()
        }, 500)
      }}
      // The press that opened the menu must not also count as a click.
      onClickCapture={(event) => {
        if (held.current) {
          held.current = false
          event.preventDefault()
          event.stopPropagation()
        } else onClickCapture?.(event)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.key !== "ArrowDown") return
        event.preventDefault()
        menu?.open()
      }}
      {...props}
    />
  )
}

type ContentProps = Base.Popup.Props &
  Pick<Base.Positioner.Props, "align" | "alignOffset" | "anchor" | "side" | "sideOffset"> & {
    /** Follows the menu around it. */
    presentation?: "popover" | "drawer" | "responsive"
  }

/**
 * As wide as its longest row, at least 128px and at least as wide as the trigger.
 * `presentation="responsive"` brings it up from the bottom edge on a phone, where a thumb reaches it.
 */
function DropdownMenuContent({
  presentation = "popover",
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  anchor,
  className,
  ...props
}: ContentProps) {
  const inDrawer = React.use(DrawerContext)
  const drawer = useIsDrawer(presentation) || inDrawer
  return (
    <Base.Portal container={useFrame()}>
      {drawer && !inDrawer && <Base.Backdrop className={cn(scrim, overlayMotion)} />}
      <Base.Positioner
        {...{ side, sideOffset, align, alignOffset, anchor }}
        collisionPadding={8}
        className={drawer ? drawerPositioner : "z-50 outline-none"}
      >
        <DrawerContext value={drawer}>
          <Base.Popup
            data-slot="dropdown-menu-content"
            data-presentation={drawer ? "drawer" : "popover"}
            className={cn(
              drawer
                ? [drawerSurface, drawerMotion, "p-1 pb-[calc(--spacing(1)+env(safe-area-inset-bottom))]"]
                : [
                    popupSurface,
                    menuScroll,
                    popupMotion,
                    "w-max max-w-(--available-width) min-w-[max(8rem,var(--anchor-width))] p-1",
                  ],
              className
            )}
            {...props}
          />
        </DrawerContext>
      </Base.Positioner>
    </Base.Portal>
  )
}

interface Inset {
  /** Keeps room at the start, so that it lines up with items that have an icon. */
  inset?: boolean
}
const room = "ps-7"

function DropdownMenuGroup(props: Base.Group.Props) {
  return <Base.Group data-slot="dropdown-menu-group" {...props} />
}

/** The name of a group. It has to stand inside one. */
function DropdownMenuLabel({ inset, className, ...props }: Base.GroupLabel.Props & Inset) {
  return (
    <Base.GroupLabel data-slot="dropdown-menu-label" className={cn(menuLabel, inset && room, className)} {...props} />
  )
}

const marked = "bg-accent text-accent-foreground"

/** An action. The menu closes after it. */
function DropdownMenuItem({
  variant = "default",
  current,
  inset,
  className,
  ...props
}: Base.Item.Props &
  Inset & {
    /** Where people are right now, in a menu that leads to places. The row keeps its fill. */
    current?: boolean
    /** `destructive` for what deletes something. Put it last. */
    variant?: "default" | "destructive"
  }) {
  return (
    <Base.Item
      data-slot="dropdown-menu-item"
      data-variant={variant}
      data-current={current || undefined}
      aria-current={current || undefined}
      className={cn(menuItem, menuItemDestructive, current && marked, inset && room, className)}
      {...props}
    />
  )
}

/** On or off. The menu stays open, so that several can be changed at once. */
function DropdownMenuCheckboxItem({ className, children, ...props }: Base.CheckboxItem.Props) {
  return (
    <Base.CheckboxItem data-slot="dropdown-menu-checkbox-item" className={cn(menuItem, "pe-9", className)} {...props}>
      {children}
      <Base.CheckboxItemIndicator data-slot="dropdown-menu-checkbox-item-indicator" className={menuCheck}>
        <Icon icon={Tick02Icon} />
      </Base.CheckboxItemIndicator>
    </Base.CheckboxItem>
  )
}

function DropdownMenuRadioGroup(props: Base.RadioGroup.Props) {
  return <Base.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />
}

/** One of several. `variant="icon"` is a bare cell for a grid of icons or colours; its selected state is the fill. */
function DropdownMenuRadioItem({
  variant = "default",
  className,
  children,
  ...props
}: Base.RadioItem.Props & { variant?: "default" | "icon" }) {
  const cell = variant === "icon"
  return (
    <Base.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-variant={variant}
      className={cn(
        menuItem,
        cell ? "size-8 justify-center p-0 hover:bg-accent hover:text-accent-foreground data-checked:bg-accent" : "pe-9",
        className
      )}
      {...props}
    >
      {children}
      {!cell && (
        <Base.RadioItemIndicator data-slot="dropdown-menu-radio-item-indicator" className={menuCheck}>
          <Icon icon={Tick02Icon} />
        </Base.RadioItemIndicator>
      )}
    </Base.RadioItem>
  )
}

/** A menu behind a row. One level is enough, the second one nobody finds again. */
function DropdownMenuSub(props: Base.SubmenuRoot.Props) {
  return <Base.SubmenuRoot {...props} />
}

function DropdownMenuSubTrigger({ inset, className, children, ...props }: Base.SubmenuTrigger.Props & Inset) {
  return (
    <Base.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      className={cn(
        menuItem,
        "data-popup-open:bg-accent data-popup-open:text-accent-foreground",
        inset && room,
        className
      )}
      {...props}
    >
      {children}
      {/* A value or a shortcut in front of it already takes the free space. */}
      <Icon
        flip
        icon={ArrowRight01Icon}
        className="ms-auto -me-0.75 [[data-slot$=-shortcut]+&]:ms-0 [[data-slot$=-value]+&]:ms-0"
      />
    </Base.SubmenuTrigger>
  )
}

/** Opens at the side, with its first row level with the one it belongs to. */
function DropdownMenuSubContent({ className, ...props }: ContentProps) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      side="inline-end"
      sideOffset={0}
      alignOffset={-3}
      className={cn("min-w-32", className)}
      {...props}
    />
  )
}

function DropdownMenuSeparator({ className, ...props }: Base.Separator.Props) {
  return <Base.Separator data-slot="dropdown-menu-separator" className={cn(menuSeparator, className)} {...props} />
}

/** The keys that do the same. They are read from left to right everywhere. */
function DropdownMenuShortcut({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="dropdown-menu-shortcut" className={cn(menuShortcut, className)} {...props}>
      <bdo dir="ltr">{children}</bdo>
    </span>
  )
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
}
