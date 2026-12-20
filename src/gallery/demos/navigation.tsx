import * as React from "react"
import {
  Calendar03Icon,
  Folder01Icon,
  Home03Icon,
  InboxIcon,
  KanbanIcon,
  MoreHorizontalIcon,
  Package01Icon,
  Search01Icon,
  Settings01Icon,
  Share08Icon,
  Table01Icon,
  TextIcon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { ShopTile } from "@/components/samples/workshop-sidebar"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { Kbd } from "@/components/ui/kbd"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Page, PageBody, PageHeader, PageSaveStatus, PageTitle } from "@/components/ui/page"
import {
  Pagination,
  PaginationEllipsis,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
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
  SidebarProvider,
  SidebarSection,
} from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsCount, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tree, type TreeNode } from "@/components/ui/tree"

/**
 * Looks. Soft buttons for the views of a page. A segment for one thing that can be shown in two to four ways. Never a line
 * under a word.
 */
export function Tabs_Looks() {
  return (
    <div className="flex flex-col items-start gap-6">
      <Tabs defaultValue="open">
        <TabsList aria-label="Orders">
          <TabsTrigger value="open">
            Open <TabsCount>24</TabsCount>
          </TabsTrigger>
          <TabsTrigger value="mine">Mine</TabsTrigger>
          <TabsTrigger value="late">Late</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="table">
        <TabsList variant="segmented" aria-label="Show as">
          <TabsTrigger value="table">
            <Icon icon={Table01Icon} /> Table
          </TabsTrigger>
          <TabsTrigger value="board">
            <Icon icon={KanbanIcon} /> Board
          </TabsTrigger>
          <TabsTrigger value="calendar">
            <Icon icon={Calendar03Icon} /> Calendar
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}

/** With content. The panel is focusable, so the keyboard can go on reading. */
export function Tabs_Content() {
  return (
    <Tabs defaultValue="work" className="max-w-md">
      <TabsList>
        <TabsTrigger value="work">Work</TabsTrigger>
        <TabsTrigger value="parts">Parts</TabsTrigger>
      </TabsList>
      <TabsContent value="work" className="text-sm text-muted-foreground">
        Clean and grease the drivetrain, set the gears, replace the brake pads.
      </TabsContent>
      <TabsContent value="parts" className="text-sm text-muted-foreground">
        Chain, cassette, 2 pairs of brake pads.
      </TabsContent>
    </Tabs>
  )
}

/** Where you are. Every step but the last is a link. */
export function Breadcrumb_Path() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#Breadcrumb">
            <Icon icon={Wrench01Icon} />
            <span>Orders</span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="muted" size="icon-xs" aria-label="Levels in between" />}>
              <Icon icon={MoreHorizontalIcon} />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Harbour Street</DropdownMenuItem>
              <DropdownMenuItem>Halden Couriers</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>WO-1042</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

/** In a list of results, where the path only says which is which. The dots stand for what is left out. */
export function Breadcrumb_Short() {
  return (
    <ul className="flex flex-col gap-1">
      {[
        ["Harbour Street", "Full service"],
        ["Mill Lane", "Replace the bottom bracket"],
      ].map(([shop, title]) => (
        <li key={shop}>
          <Breadcrumb aria-label={`Path to ${title}`}>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#Breadcrumb">{shop}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage aria-current={undefined}>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </li>
      ))}
    </ul>
  )
}

/** For results that people leave and come back to. A list they work through should scroll instead. */
export function Pagination_Basic() {
  return (
    <Pagination className="mx-0 w-fit">
      <PaginationPrevious href="#Pagination" />
      <PaginationLink href="#Pagination">1</PaginationLink>
      <PaginationLink href="#Pagination" current>
        2
      </PaginationLink>
      <PaginationLink href="#Pagination">3</PaginationLink>
      <PaginationEllipsis />
      <PaginationNext href="#Pagination" />
    </Pagination>
  )
}

/** For a website header. Panels open under the bar and share one surface. */
export function NavigationMenu_Basic() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Services</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-80 gap-1">
              {[
                ["Full service", "Everything cleaned, set and checked"],
                ["Repairs", "Most are ready the same day"],
                ["Fitting", "Find the right size and position"],
              ].map(([title, text]) => (
                <li key={title}>
                  <NavigationMenuLink href="#NavigationMenu" className="flex-col items-start gap-0.5">
                    <span className="text-sm font-medium">{title}</span>
                    <span className="text-xs text-muted-foreground">{text}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#NavigationMenu" inBar>
            Prices
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

/** Navigation of an app. It lies on the grey of the window. 28px rows, groups that fold, numbers only where someone has to act. */
export function Sidebar_Basic() {
  const [active, setActive] = React.useState("Orders")
  const row = (label: string, icon: typeof InboxIcon, badge?: number) => (
    <SidebarMenuItem key={label}>
      <SidebarMenuButton active={active === label} onClick={() => setActive(label)}>
        <SidebarMenuIcon>
          <Icon icon={icon} />
        </SidebarMenuIcon>
        <span>{label}</span>
        {badge && <SidebarMenuBadge>{badge}</SidebarMenuBadge>}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
  return (
    <div className="h-112 w-54 overflow-hidden rounded-xl border">
      <SidebarProvider shortcut={null} className="h-full min-h-0">
        <Sidebar collapsible="none" label="Example">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton variant="title">
                  <ShopTile />
                  <span>Fernhill Cycles</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <SidebarMenuIcon>
                      <Icon icon={Search01Icon} />
                    </SidebarMenuIcon>
                    <span>Search</span>
                    <Kbd variant="ghost" className="ms-auto">
                      ⌘K
                    </Kbd>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                {row("Inbox", InboxIcon, 2)}
                {row("Calendar", Calendar03Icon)}
                {row("Settings", Settings01Icon)}
              </SidebarMenu>
            </SidebarGroup>
            <SidebarSection label="Workshop">
              <SidebarMenu>
                {row("Orders", Wrench01Icon)}
                {row("Customers", UserMultiple02Icon)}
              </SidebarMenu>
            </SidebarSection>
            <SidebarSection label="Stock">
              <SidebarMenu>{row("Parts", Package01Icon)}</SidebarMenu>
            </SidebarSection>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
    </div>
  )
}

/** A 46px header and a body that scrolls. Its line appears once something is under it. On a panel it is always there. */
export function Page_Header() {
  return (
    <div className="flex h-72 overflow-hidden rounded-3xl border [--page-line:transparent]">
      <Page>
        <PageHeader
          actions={
            <>
              <PageSaveStatus status="saved" />
              <Button variant="muted" size="icon-sm" aria-label="Share">
                <Icon icon={Share08Icon} />
              </Button>
              <Button variant="muted" size="icon-sm" aria-label="More">
                <Icon icon={MoreHorizontalIcon} />
              </Button>
            </>
          }
        >
          <Breadcrumb_Path />
        </PageHeader>
        <PageBody>
          <PageTitle
            actions={
              <Button size="sm" variant="outline">
                <Icon data-icon="inline-start" icon={Search01Icon} />
                Find
              </Button>
            }
          >
            Full service before touring season
          </PageTitle>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-16 shrink-0 rounded-lg bg-band" />
          ))}
        </PageBody>
      </Page>
    </div>
  )
}

const layers: TreeNode[] = [
  {
    id: "shop",
    label: "Workshop",
    icon: <Icon icon={Home03Icon} />,
    children: [
      {
        id: "manuals",
        label: "Manuals",
        icon: <Icon icon={Folder01Icon} />,
        children: [
          { id: "brakes", label: "Hydraulic brakes", icon: <Icon icon={TextIcon} /> },
          { id: "gears", label: "Indexing gears", icon: <Icon icon={TextIcon} /> },
        ],
      },
      { id: "prices", label: "Price list 2026", icon: <Icon icon={TextIcon} /> },
    ],
  },
]

/** Things inside things. Right opens, left closes, letters jump. */
export function Tree_Files() {
  const [selected, setSelected] = React.useState("gears")
  return (
    <Tree
      className="w-64"
      label="Files"
      nodes={layers}
      defaultExpanded={["shop", "manuals"]}
      selected={selected}
      onSelectedChange={setSelected}
    />
  )
}
