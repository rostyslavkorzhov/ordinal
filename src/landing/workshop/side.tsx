"use client"

import type * as React from "react"
import {
  AiMagicIcon,
  ArrowTurnBackwardIcon,
  Calendar03Icon,
  InboxIcon,
  Search01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
  useSidebar,
} from "@/components/ui/sidebar"
import { people } from "@/components/samples/data"
import { Face } from "@/components/samples/order-pills"
import { ShopTile } from "@/components/samples/workshop-sidebar"

import { inView, isOpen, me } from "./data"
import { useShop } from "./shop"

/** Where everybody goes in the workshop, with real numbers. A name or a saved view shows its orders. */
export function Side({ onReset }: { onReset: () => void }) {
  const { page, view, go, jobs, talks, setFinding } = useShop()
  const { sheet } = useSidebar()
  const orders = page === "orders" || page === "board"
  const own = orders && ["all", "mine", "late"].includes(view)
  const unread = talks.filter((talk) => talk.unread).length

  const row = (name: string, icon: React.ReactNode, active: boolean, run: () => void, end?: React.ReactNode) => (
    <SidebarMenuItem key={name}>
      <SidebarMenuButton
        active={active}
        tooltip={name}
        onClick={() => {
          run()
          sheet?.setOpen(false)
        }}
      >
        {icon && <SidebarMenuIcon>{icon}</SidebarMenuIcon>}
        <span>{name}</span>
        {end}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
  const orderView = (name: string, which: string, icon?: React.ReactNode) => {
    const count = jobs.filter((job) => isOpen(job) && inView(which)(job)).length
    return row(
      name,
      icon,
      orders && view === which,
      () => go("orders", { view: which }),
      count > 0 && <SidebarMenuBadge>{count}</SidebarMenuBadge>
    )
  }

  return (
    <Sidebar label="Workshop" collapsible="icon" className="h-full">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger render={<SidebarMenuButton variant="title" tooltip="Fernhill Cycles" />}>
                <ShopTile />
                <span>Fernhill Cycles</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Signed in as {me.name}</DropdownMenuLabel>
                  <DropdownMenuItem onClick={onReset}>
                    <Icon icon={ArrowTurnBackwardIcon} /> Put everything back
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {row(
              "Search",
              <Icon icon={Search01Icon} />,
              false,
              () => setFinding(true),
              <Kbd variant="ghost" className="ms-auto rail:hidden">
                ⌘K
              </Kbd>
            )}
            {row("Assistant", <Icon icon={AiMagicIcon} />, page === "assistant", () => go("assistant"))}
            {row(
              "Inbox",
              <Icon icon={InboxIcon} />,
              page === "inbox",
              () => go("inbox"),
              unread > 0 && <SidebarMenuBadge>{unread}</SidebarMenuBadge>
            )}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSection label="Workshop">
          <SidebarMenu>
            {row("Orders", <Icon icon={Wrench01Icon} />, own, () => go("orders", { view: "all" }))}
            {row("Calendar", <Icon icon={Calendar03Icon} />, page === "calendar", () => go("calendar"))}
          </SidebarMenu>
        </SidebarSection>
        <SidebarSection label="Saved views" className="rail:hidden">
          <SidebarMenu>
            {orderView("Due this week", "week")}
            {orderView("Halden Couriers", "Halden Couriers")}
          </SidebarMenu>
        </SidebarSection>
        <SidebarSection label="People" className="rail:hidden">
          <SidebarMenu>
            {people.map((person) =>
              orderView(person.name, person.id, <Face aria-hidden data-icon={undefined} person={person} />)
            )}
          </SidebarMenu>
        </SidebarSection>
      </SidebarContent>
    </Sidebar>
  )
}
