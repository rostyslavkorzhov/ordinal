"use client"

import * as React from "react"
import { NavigationMenu as Base } from "@base-ui/react/navigation-menu"
import { Menu01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

/**
 * The 72px bar. Over a hero it is see-through; once the page has scrolled past `solidAfter` pixels it
 * gets the page colour and a thin line. Give it the `dark` class while it sits on a dark hero.
 */
function SiteHeader({
  className,
  logo,
  nav,
  actions,
  menu,
  menuLabel = "Menu",
  solidAfter = 8,
  position = "fixed",
  ...props
}: Omit<React.ComponentProps<"header">, "children"> & {
  logo: React.ReactNode
  nav?: React.ReactNode
  actions?: React.ReactNode
  /** What the menu button shows on a phone. Usually the same links as `nav`. */
  menu?: React.ReactNode
  /** The name of the menu button and of what it opens. */
  menuLabel?: string
  solidAfter?: number
  /** `static` scrolls away with the page. */
  position?: "fixed" | "sticky" | "static"
}) {
  const [solid, setSolid] = React.useState(false)
  React.useEffect(() => {
    const read = () => setSolid(window.scrollY > solidAfter)
    read()
    window.addEventListener("scroll", read, { passive: true })
    return () => window.removeEventListener("scroll", read)
  }, [solidAfter])
  return (
    <header
      data-slot="site-header"
      data-solid={solid || undefined}
      className={cn(
        "group/site-header z-40 h-18 border-b border-transparent text-foreground transition-[background-color,border-color] duration-quick [--nav-fill:color-mix(in_oklab,var(--foreground)_10%,transparent)] data-solid:border-border data-solid:bg-background data-solid:[--nav-fill:var(--muted)]",
        position === "fixed" && "fixed inset-x-0 top-0",
        position === "sticky" && "sticky top-0",
        className
      )}
      {...props}
    >
      <div className="h-full px-(--site-gutter)">
        <div className="mx-auto ends h-full w-full max-w-site gap-4 lg:px-6">
          {logo}
          <div className="hstack gap-2 lg:gap-4">
            {nav && (
              <>
                <div className="hidden lg:block">{nav}</div>
                {actions && <span aria-hidden className="hidden h-5 w-px bg-foreground/20 lg:block" />}
              </>
            )}
            <div data-slot="site-header-actions" className="hstack gap-2">
              {actions}
              {menu && (
                <Sheet>
                  <SheetTrigger
                    render={<Button variant="ghost" size="icon" aria-label={menuLabel} className="lg:hidden" />}
                  >
                    <Icon icon={Menu01Icon} />
                  </SheetTrigger>
                  <SheetContent>
                    <SheetTitle className="sr-only">{menuLabel}</SheetTitle>
                    <nav className="-mx-2 mt-8 vstack gap-1 text-base">{menu}</nav>
                  </SheetContent>
                </Sheet>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

const navItem =
  "pill-behind inline-centered h-8 w-max cursor-pointer rounded-lg px-3 text-xs font-normal text-foreground/80 transition-colors duration-quick focus-glow [--pill:var(--nav-fill)] hover:text-foreground data-popup-open:text-foreground"

/** Put SiteNavLink and SiteNavMenu inside. */
function SiteNav({ className, children, ...props }: React.ComponentProps<typeof NavigationMenu>) {
  return (
    <NavigationMenu data-slot="site-nav" className={className} {...props}>
      <NavigationMenuList className="gap-0.5">{children}</NavigationMenuList>
    </NavigationMenu>
  )
}

function SiteNavLink({ className, children, ...props }: React.ComponentProps<typeof NavigationMenuLink>) {
  return (
    <NavigationMenuItem>
      <Base.Link data-slot="site-nav-link" className={cn(navItem, className)} {...props}>
        {children}
      </Base.Link>
    </NavigationMenuItem>
  )
}

function SiteNavMenu({
  label,
  children,
}: {
  /** The name of the menu on the bar. */
  label: string
  children: React.ReactNode
}) {
  return (
    <NavigationMenuItem>
      <Base.Trigger data-slot="site-nav-trigger" className={navItem}>
        {label}
      </Base.Trigger>
      <Base.Content className="w-full p-2 sm:w-auto">{children}</Base.Content>
    </NavigationMenuItem>
  )
}

export { SiteHeader, SiteNav, SiteNavLink, SiteNavMenu }
