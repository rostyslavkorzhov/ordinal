"use client"

import { Add01Icon, KanbanIcon, LeftToRightListDashIcon, SlidersHorizontalIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { PageHeader, PageHeaderTitle } from "@/components/ui/page"
import { Segment, SegmentItem } from "@/components/ui/segment"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Tabs, TabsCount, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { isLate, viewName } from "./data"
import { useShop, type Display, type PageName } from "./shop"

/** The list and the board have the same one: which orders, how they are shown, and a new one. */
export function OrdersHeader() {
  const { page, go, view, setView, display, setDisplay, setDraft, jobs } = useShop()
  const late = jobs.filter(isLate).length
  const own = ["all", "mine", "late"].includes(view)
  return (
    <PageHeader
      actions={
        <>
          <Segment
            size="sm"
            variant="outline"
            aria-label="Show as"
            value={page}
            onValueChange={(next) => go(next as PageName)}
            className="max-md:hidden"
          >
            <SegmentItem value="orders" aria-label="List">
              <Icon icon={LeftToRightListDashIcon} />
            </SegmentItem>
            <SegmentItem value="board" aria-label="Board">
              <Icon icon={KanbanIcon} />
            </SegmentItem>
          </Segment>
          {page === "orders" && (
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="muted" size="sm" className="@max-2xl/header:hidden" />}>
                <Icon data-icon="inline-start" icon={SlidersHorizontalIcon} /> Display
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Group by</DropdownMenuLabel>
                  <DropdownMenuRadioGroup
                    value={display.by}
                    onValueChange={(by: Display["by"]) => setDisplay({ ...display, by })}
                  >
                    <DropdownMenuRadioItem value="stage">Stage</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="person">Mechanic</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="customer">Customer</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={display.ready}
                  onCheckedChange={(ready) => setDisplay({ ...display, ready })}
                >
                  Show ready orders
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <Button size="sm" className="max-md:aspect-square max-md:p-0!" onClick={() => setDraft({})}>
            <Icon data-icon="inline-start" icon={Add01Icon} />
            <span className="max-md:sr-only">New order</span>
          </Button>
        </>
      }
    >
      <SidebarTrigger className="md:hidden" />
      <PageHeaderTitle>{own ? "Orders" : viewName(view)}</PageHeaderTitle>
      {own && (
        <Tabs value={view} onValueChange={setView}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="mine">Mine</TabsTrigger>
            <TabsTrigger value="late">Late {late > 0 && <TabsCount>{late}</TabsCount>}</TabsTrigger>
          </TabsList>
        </Tabs>
      )}
    </PageHeader>
  )
}
