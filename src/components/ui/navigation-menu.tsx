"use client"

import { NavigationMenu as Base } from "@base-ui/react/navigation-menu"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { useFrame } from "@/hooks/use-frame"
import { cn } from "@/lib/utils"

/** The bar. All panels open in one surface under it, which moves and changes its size from one to the next. */
function NavigationMenu({
  align = "start",
  className,
  children,
  ...props
}: Base.Root.Props & Pick<Base.Positioner.Props, "align">) {
  return (
    <Base.Root data-slot="navigation-menu" className={cn("relative flex w-fit", className)} {...props}>
      {children}
      <Base.Portal container={useFrame()}>
        <Base.Positioner
          align={align}
          sideOffset={8}
          className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,right,bottom,left] duration-medium ease-smooth-out data-instant:transition-none"
        >
          <Base.Popup
            className={cn(
              "h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-xl ground-popover text-popover-foreground shadow-floating ring-1 ring-popover-border outline-none",
              "transition-[width,height,opacity,scale] duration-medium ease-smooth-out data-ending-style:duration-150 data-ending-style:ease-[ease]",
              "data-ending-style:scale-90 data-ending-style:opacity-0 data-starting-style:scale-90 data-starting-style:opacity-0"
            )}
          >
            <Base.Viewport className="relative size-full overflow-hidden" />
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}

function NavigationMenuList({ className, ...props }: React.ComponentPropsWithRef<typeof Base.List>) {
  return <Base.List data-slot="navigation-menu-list" className={cn("hstack", className)} {...props} />
}

function NavigationMenuItem({ className, ...props }: React.ComponentPropsWithRef<typeof Base.Item>) {
  return <Base.Item data-slot="navigation-menu-item" className={cn("relative", className)} {...props} />
}

/** An entry of the bar itself, whether it opens a panel or goes somewhere. */
const barItem =
  "inline-hstack h-8 w-max cursor-pointer rounded-lg px-3 text-xs text-foreground/80 transition-colors duration-quick focus-glow hover:text-foreground disabled:pointer-events-none disabled:opacity-50 data-popup-open:text-foreground"

function NavigationMenuTrigger({ className, children, ...props }: Base.Trigger.Props) {
  return (
    <Base.Trigger data-slot="navigation-menu-trigger" className={cn(barItem, className)} {...props}>
      {children}
      <Base.Icon className="relative top-px ms-1 transition duration-300 data-popup-open:rotate-180">
        <Icon icon={ArrowDown01Icon} className="size-3" />
      </Base.Icon>
    </Base.Trigger>
  )
}

/** A panel. It slides in from the side of the entry the pointer has come from, and the last one leaves to the other. */
function NavigationMenuContent({ className, ...props }: Base.Content.Props) {
  return (
    <Base.Content
      data-slot="navigation-menu-content"
      className={cn(
        "h-full p-1 transition-[opacity,translate] duration-fast ease-smooth-out data-ending-style:opacity-0 data-starting-style:opacity-0",
        "data-[activation-direction=left]:data-ending-style:translate-x-1/2 data-[activation-direction=left]:data-starting-style:-translate-x-1/2",
        "data-[activation-direction=right]:data-ending-style:-translate-x-1/2 data-[activation-direction=right]:data-starting-style:translate-x-1/2",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuLink({
  inBar = false,
  className,
  ...props
}: Base.Link.Props & {
  /** For a link in the bar itself. It looks like its neighbours that open a panel. */
  inBar?: boolean
}) {
  return (
    <Base.Link
      data-slot="navigation-menu-link"
      className={cn(
        inBar
          ? cn(barItem, "hover:bg-muted focus-visible:bg-muted")
          : "hstack icons-16 gap-2 rounded-md p-2 text-sm focus-glow transition-colors hover:bg-muted focus-visible:bg-muted data-active:not-hover:not-focus-visible:bg-muted/50",
        className
      )}
      {...props}
    />
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
}
