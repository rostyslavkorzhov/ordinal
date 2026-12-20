import { Add01Icon, InboxIcon } from "@hugeicons/core-free-icons"
import * as React from "react"
import { expect, test } from "vitest"
import { page, userEvent } from "vitest/browser"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSection,
} from "@/components/ui/sidebar"
import { Sidebar_Pages } from "@/gallery/demos/details"
import { Sidebar_Basic } from "@/gallery/demos/navigation"
import { Sidebar_Floating } from "@/gallery/demos/options"

import { focusIsOn, press, settled, show } from "../support/browser"

/** A sidebar that is folded to its icons. */
const Rail = ({ children }: { children: React.ReactNode }) => (
  <SidebarProvider shortcut={null} open={false}>
    <Sidebar collapsible="icon">
      <SidebarContent>{children}</SidebarContent>
    </Sidebar>
  </SidebarProvider>
)
const Place = ({ name, children }: { name: string; children?: React.ReactNode }) => (
  <SidebarMenu>
    <SidebarMenuItem>
      <SidebarMenuButton>
        <SidebarMenuIcon>
          <Icon icon={InboxIcon} />
        </SidebarMenuIcon>
        <span>{name}</span>
        {children}
      </SidebarMenuButton>
    </SidebarMenuItem>
  </SidebarMenu>
)

const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)]

/** Where the content of a part starts and ends, measured from the edges of the sidebar. */
function reach(element: Element) {
  const range = document.createRange()
  range.selectNodeContents(element)
  const [inside, outside] = [range, element.closest("[data-slot=sidebar]")!].map((one) => one.getBoundingClientRect())
  return { start: Math.round(inside.left - outside.left), end: Math.round(outside.right - inside.right) }
}

test("pictures, titles and names start on one line, counts and keys end on one", async () => {
  await show(<Sidebar_Basic />)
  const parts = all("[data-slot=sidebar-menu-button], [data-slot=sidebar-group-label]")
  expect(parts.length).toBeGreaterThan(8)
  expect(new Set(parts.map((part) => reach(part).start))).toEqual(new Set([20]))
  const last = all("[data-slot=sidebar-menu-badge], [data-slot=sidebar-menu-button] [data-slot=kbd]")
  expect(last).toHaveLength(2)
  expect(new Set(last.map((part) => reach(part).end))).toEqual(new Set([20]))
})

test("rows stand 2px apart, also where a page has pages below it", async () => {
  await show(<Sidebar_Pages />)
  await userEvent.click(page.getByRole("button", { name: "Pages in Brakes" }))
  const rows = all("[data-slot=sidebar-menu-button]").map((row) => row.getBoundingClientRect())
  expect(rows).toHaveLength(6)
  expect(rows.map((row) => row.height)).toEqual(rows.map(() => 28))
  expect(rows.slice(1).map((row, i) => row.top - rows[i].bottom)).toEqual([2, 2, 2, 2, 2])
})

test("the words of a row keep their weight and their place when it is opened", async () => {
  await show(<Sidebar_Basic />)
  const row = page.getByRole("button", { name: "Customers" })
  const name = () => {
    const words = row.element().querySelector("span:last-child")!
    const { left, width } = words.getBoundingClientRect()
    return { weight: getComputedStyle(words).fontWeight, left, width }
  }
  const before = name()
  await userEvent.click(row)
  await expect.element(row).toHaveAttribute("aria-current", "page")
  expect(name()).toEqual(before)
})

test("the icons stay where they are when only they are left", async () => {
  await show(<Sidebar_Floating />)
  const middles = () =>
    all("[data-slot=sidebar-menu-icon]").map((icon) => {
      const { x, y, width, height } = icon.getBoundingClientRect()
      return [x + width / 2, y + height / 2]
    })
  const width = () => document.querySelector("[data-slot=sidebar-inner]")!.getBoundingClientRect().width
  const before = middles()
  expect(before).toHaveLength(5)
  await userEvent.click(page.getByRole("button", { name: "Toggle sidebar" }))
  await settled()
  expect(width()).toBe(54)
  expect(middles()).toEqual(before)
  // They are in the middle of what is left.
  const { x } = document.querySelector("[data-slot=sidebar-inner]")!.getBoundingClientRect()
  expect(new Set(middles().map(([at]) => at - x))).toEqual(new Set([27]))
})

test("every kind of row is in the middle of the rail", async () => {
  await show(
    <Rail>
      <SidebarGroup>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <Avatar size="default" shape="square">
                <AvatarFallback>F</AvatarFallback>
              </Avatar>
              <span>Fernhill Cycles</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton variant="outline">
              <Icon icon={Add01Icon} />
              <span>New order</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <SidebarMenuIcon>
                <Icon icon={InboxIcon} />
              </SidebarMenuIcon>
              <span>Inbox</span>
            </SidebarMenuButton>
            <SidebarMenuAction aria-label="More for Inbox">
              <Icon icon={Add01Icon} />
            </SidebarMenuAction>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </Rail>
  )
  await settled()
  const rail = document.querySelector("[data-slot=sidebar-content]")!.getBoundingClientRect()
  const middle = (element: Element) => {
    const { x, width } = element.getBoundingClientRect()
    return Math.abs(x + width / 2 - rail.x - rail.width / 2)
  }
  const rows = all("[data-slot=sidebar-menu-button]")
  expect(rows).toHaveLength(3)
  expect(rows.map((row) => [middle(row), middle(row.firstElementChild!)])).toEqual(rows.map(() => [0, 0]))
})

test("the title of a section and its button leave no gap in the rail and take no focus", async () => {
  await show(
    <Rail>
      <SidebarGroup>
        <Place name="Inbox" />
      </SidebarGroup>
      <SidebarSection label="Stock" actions={<Button size="icon-2xs" aria-label="Add a part" />}>
        <Place name="Parts" />
      </SidebarSection>
      <SidebarSection label="Views">
        <Place name="Late" />
      </SidebarSection>
    </Rail>
  )
  await settled()
  const tops = all("[data-slot=sidebar-menu-button]").map((row) => row.getBoundingClientRect().top)
  expect(tops.slice(1).map((top, i) => top - tops[i])).toEqual([40, 40])
  for (const name of ["Inbox", "Parts", "Late"]) {
    await press("Tab")
    await focusIsOn(name)
  }
})

test("a long name is cut and the count beside it stays", async () => {
  await show(
    <Sidebar>
      <SidebarGroup>
        <Place name="Waiting for parts from Halden Couriers">
          <SidebarMenuBadge>12</SidebarMenuBadge>
        </Place>
      </SidebarGroup>
    </Sidebar>
  )
  const name = page.getByText("Waiting for parts from Halden Couriers").element()
  expect(name.scrollWidth).toBeGreaterThan(name.clientWidth)
  expect(name.getBoundingClientRect().height).toBe(16)
  expect(reach(all("[data-slot=sidebar-menu-badge]")[0]).end).toBe(20)
})

test("the wheel moves the page when the sidebar under the pointer has no more rows", async () => {
  // All of the sidebar can be seen, so nothing but the wheel moves the page.
  await show(
    <div data-testid="page" className="h-120 overflow-y-auto">
      <Sidebar_Basic />
      <div className="h-96" />
    </div>
  )
  const top = () => page.getByTestId("page").element().scrollTop
  await userEvent.hover(all("[data-slot=sidebar-content]")[0])
  expect(top()).toBe(0)
  await userEvent.wheel(all("[data-slot=sidebar-content]")[0], { delta: { y: 80 } })
  await expect.poll(top).toBeGreaterThan(0)
})

test("the arrow of a group shows under the pointer, with the focus, and for as long as the group is folded", async () => {
  await show(<Sidebar_Basic />)
  const title = page.getByRole("button", { name: "Workshop" })
  const arrow = async () => {
    await settled()
    return getComputedStyle(title.element().querySelector("[data-slot=sidebar-group-chevron]")!).opacity
  }
  const away = () => userEvent.hover(page.getByRole("button", { name: "Calendar" }))
  await away()
  expect(await arrow()).toBe("0")
  await userEvent.hover(title)
  expect(await arrow()).toBe("1")
  await away()
  expect(await arrow()).toBe("0")
  page.getByRole("button", { name: "Settings" }).element().focus()
  await press("Tab")
  await expect.element(title).toHaveFocus()
  expect(await arrow()).toBe("1")
  await press("Enter", "Shift+Tab")
  await expect.element(title).toHaveAttribute("aria-expanded", "false")
  expect(await arrow()).toBe("1")
})
