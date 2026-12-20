import type * as React from "react"
import {
  Calendar03Icon,
  InboxIcon,
  Package01Icon,
  Search01Icon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Icon } from "@/components/ui/icon"
import { Kbd } from "@/components/ui/kbd"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarSection,
} from "@/components/ui/sidebar"

/** The dark tile of a workspace, 20px. */
export const ShopTile = () => (
  <Avatar shape="square" size="sm" className="size-shell-mark">
    <AvatarFallback variant="inverse">F</AvatarFallback>
  </Avatar>
)

/** The sidebar of the workshop. `current` is the page that is open. */
export function WorkshopSidebar({
  current = "Orders",
  ...props
}: { current?: string } & Omit<React.ComponentProps<typeof Sidebar>, "children">) {
  const row = (name: string, icon?: typeof InboxIcon, end?: React.ReactNode) => (
    <SidebarMenuItem key={name}>
      <SidebarMenuButton active={name === current} tooltip={name}>
        {icon && (
          <SidebarMenuIcon>
            <Icon icon={icon} />
          </SidebarMenuIcon>
        )}
        <span>{name}</span>
        {end}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
  return (
    <Sidebar label="Workshop" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton variant="title" tooltip="Fernhill Cycles">
              <ShopTile />
              <span>Fernhill Cycles</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {row(
              "Search",
              Search01Icon,
              <Kbd variant="ghost" className="ms-auto rail:hidden">
                ⌘K
              </Kbd>
            )}
            {row("Inbox", InboxIcon, <SidebarMenuBadge>2</SidebarMenuBadge>)}
            {row("Calendar", Calendar03Icon)}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSection label="Workshop">
          <SidebarMenu>
            {row("Orders", Wrench01Icon)}
            {row("Customers", UserMultiple02Icon)}
            {row("Parts", Package01Icon)}
          </SidebarMenu>
        </SidebarSection>
        <SidebarSection label="Saved views" className="rail:hidden">
          <SidebarMenu>
            {row("Due this week", undefined, <SidebarMenuBadge>7</SidebarMenuBadge>)}
            {row("Waiting for parts", undefined, <SidebarMenuBadge>2</SidebarMenuBadge>)}
          </SidebarMenu>
        </SidebarSection>
      </SidebarContent>
    </Sidebar>
  )
}
