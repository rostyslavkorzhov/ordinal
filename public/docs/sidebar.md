# Sidebar

The main navigation. It folds, shrinks to icons and becomes a sheet on phones.

```tsx
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSection,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuToggle,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarSeparator,
} from "ordinalui/sidebar"
```

## Do

- A row that leads to a page is a link: `render={<a href="/orders" />}` on the `SidebarMenuButton`, or the `Link` of your router.
- Keep the first level to seven entries or so. The rest belongs to a `SidebarSection`.
- Show counts only for what waits for this person.
- Give a page that has pages below it a `SidebarMenuToggle`. A row that only folds needs none.
- Give every row of a group an icon, or none of them, so that all names start on one line.

## Avoid

- Actions between the pages. Put them on the page.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Cmd B` `Ctrl B` | Folds it. |

## Accessibility

- It is a landmark; set `label`. `active` marks the open page for screen readers, too.

## Parts

- `SidebarProvider`: Holds the open state and the ⌘B shortcut. Store `open` yourself if it should survive a reload. Takes everything `<div>` takes.
- `Sidebar`: `collapsible="icon"` leaves a 54px rail, `offcanvas` slides away, `none` is a fixed column you can nest anywhere. `variant="floating"` lifts it off the page as a card, `inset` sets the page into it as a panel. Its ground tells it from the page, so there is no line between them. Takes everything `<div>` takes.
- `SidebarTrigger`: Opens and closes it. Put it into the header of the page, where it stays when the sidebar is gone. Takes everything `Button` takes.
- `SidebarInset`: The page next to the sidebar. Beside an `inset` sidebar it is a panel with 8px around it. Takes everything `<main>` takes.
- `SidebarHeader`: A 46px row that lines up with the page header, also when that one lies on a panel. Takes everything `<div>` takes.
- `SidebarContent`: The middle. When there are more rows than fit, it scrolls without a bar and fades out where it goes on. A row that gets the focus stays out of the fade. Takes everything `<div>` takes.
- `SidebarFooter`: What stays at the bottom: the account, the help. Takes everything `<div>` takes.
- `SidebarGroup`: Rows that belong together, 10px below the ones before. `divided` closes them with a thin line. Use it once, under the fixed entries at the top. Takes everything `<div>` takes.
- `SidebarGroupLabel`: The name of a group that is always open. Takes everything `<div>` takes.
- `SidebarSection`: A titled group that folds. The chevron and the actions appear on hover. While it is folded, the chevron stays. Takes everything `Base UI Collapsible.Root` takes.
- `SidebarMenu`: The rows of a group, as a list. Takes everything `<ul>` takes.
- `SidebarMenuItem`: One row: the button, and behind it what else belongs to the row. Takes everything `<li>` takes.
- `SidebarMenuButton`: A 28px row: 14px icon, 8px gap, 13px text. The current one has a grey ground and its words in full black. They keep their weight, so nothing moves when somebody opens a page. Takes everything `<button>` takes.
- `SidebarMenuIcon`: The 14px slot at the start of a row, for icons, avatars and fold arrows. It makes room for a `SidebarMenuToggle`. Takes everything `<span>` takes.
- `SidebarMenuToggle`: Shows and hides the pages below a row that is a page itself. It takes the place of the icon while the pointer or the focus is on the row; on touch screens it is always there. Put it after the button, and give it an `aria-label`. Takes everything `Button` takes.
- `SidebarMenuAction`: A small button at the end of a row. Put it after the button of the row. Takes everything `Button` takes.
- `SidebarMenuBadge`: A number at the end of a row: how many are new. It is plain text, so that the current row stays the loudest. Takes everything `<span>` takes.
- `SidebarMenuSub`: Nested rows with a guide line down the left. The first one stands as far below its parent as rows do elsewhere. Takes everything `<ul>` takes.
- `SidebarSeparator`: A thin line between two groups. Takes everything `<div>` takes.

### SidebarProvider

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `open` | `boolean` |  |  |
| `defaultOpen` | `boolean` | `true` | Whether it starts open. |
| `onOpenChange` | `(open: boolean) => void` |  |  |
| `shortcut` | `string \| null` | `"b"` | The letter that opens and closes it together with ⌘ or Ctrl. `null` turns it off. |
| `width` | `string` | `"13.5rem"` | Any CSS length. |
| `iconWidth` | `string` | `"3.375rem"` | The width when only the icons are left. With 54px they stay exactly where they are. |

### Sidebar

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `side` | `"inline-start" \| "inline-end" \| "left" \| "right"` | `"inline-start"` | `inline-start` is left in English and right in Arabic. `left` and `right` never change. |
| `variant` | `"sidebar" \| "floating" \| "inset"` | `"sidebar"` |  |
| `collapsible` | `"offcanvas" \| "icon" \| "none"` | `"offcanvas"` |  |
| `label` | `string` | `"Main navigation"` | What screen readers call it: the landmark on a wide screen, and the sheet on a phone. |

### SidebarGroup

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `divided` | `boolean` |  |  |

### SidebarSection

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `true` | Whether it starts open. |
| `label` (required) | `React.ReactNode` |  |  |
| `actions` | `React.ReactNode` |  |  |

### SidebarMenuButton

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "title" \| "outline"` | `"default"` | `title`: The name of the app or the workspace at the top, behind a mark of 20px. `outline`: A raised row, 32px high. For the search, or for the one thing everybody starts with. |
| `size` | `"default" \| "lg"` | `"default"` | `lg` is 48px high and holds a picture with two lines. |
| `surface` | `"sidebar" \| "panel"` | `"sidebar"` | `panel` is for a list of pages inside a page, on the normal background. Its rows are 32px high. |
| `active` | `boolean` | `false` |  |
| `depth` | `number` | `0` | Each level moves the row 22px to the right. |
| `tooltip` | `string` |  | Shown when the sidebar is collapsed to icons. |

### SidebarMenuToggle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  |  |
| `depth` | `number` | `0` | The level of the row, the same as in its button. |

### SidebarMenuAction

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `showOnHover` | `boolean` | `true` | Waits for the pointer or the keyboard. Always visible on touch screens. |

### SidebarMenuSub

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `depth` | `number` | `1` | The level of the rows inside, from 1. |

## Samples

### Navigation of an app

It lies on the grey of the window. 28px rows, groups that fold, numbers only where someone has to act.

```tsx
"use client"

import * as React from "react"
import {
  Calendar03Icon,
  InboxIcon,
  Package01Icon,
  Search01Icon,
  Settings01Icon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { ShopTile } from "ordinalui/samples/workshop-sidebar"
import { Icon } from "ordinalui/icon"
import { Kbd } from "ordinalui/kbd"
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
} from "ordinalui/sidebar"

export function SidebarBasicExample() {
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
```

### Rows

48px with a picture and two lines, 32px for the one thing everybody starts with, 28px for the rest. A list of pages inside a page has 32px.

```tsx
import { Add01Icon, InboxIcon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Icon } from "ordinalui/icon"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "ordinalui/sidebar"

export function SidebarRowsExample() {
  return (
    <SidebarProvider shortcut={null} className="min-h-0">
      <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
        <SidebarMenu className="rounded-lg bg-sidebar p-2">
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <Avatar size="default" shape="square">
                <AvatarFallback variant="inverse">F</AvatarFallback>
              </Avatar>
              <span className="grid leading-tight">
                <span className="truncate">Fernhill Cycles</span>
                <span className="truncate text-xs font-normal text-muted-foreground">Mill Lane</span>
              </span>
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
              <Icon icon={InboxIcon} />
              <span>Inbox</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {["Business", "People", "Locations"].map((page, i) => (
            <SidebarMenuItem key={page}>
              <SidebarMenuButton surface="panel" active={i === 0}>
                <span>{page}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </div>
    </SidebarProvider>
  )
}
```

### Pages in pages

A row opens its page. Under the pointer its icon turns into an arrow that shows what is below.

```tsx
"use client"

import * as React from "react"
import { File01Icon, Folder01Icon, Package01Icon } from "@hugeicons/core-free-icons"
import { Icon, type IconSvgElement } from "ordinalui/icon"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuToggle,
  SidebarProvider,
} from "ordinalui/sidebar"

export function SidebarPagesExample() {
  const [page, setPage] = React.useState("brakes")
  const [open, setOpen] = React.useState(["handbook"])
  const row = (id: string, name: string, icon: IconSvgElement, depth: number, below?: React.ReactNode) => (
    <SidebarMenuItem>
      <SidebarMenuButton depth={depth} active={page === id} onClick={() => setPage(id)}>
        <SidebarMenuIcon>
          <Icon icon={icon} />
        </SidebarMenuIcon>
        <span>{name}</span>
      </SidebarMenuButton>
      {below && (
        <SidebarMenuToggle
          aria-label={`Pages in ${name}`}
          depth={depth}
          open={open.includes(id)}
          onClick={() => setOpen(open.includes(id) ? open.filter((other) => other !== id) : [...open, id])}
        />
      )}
      {below && open.includes(id) && <SidebarMenuSub depth={depth + 1}>{below}</SidebarMenuSub>}
    </SidebarMenuItem>
  )
  return (
    <SidebarProvider shortcut={null} className="min-h-0">
      <SidebarMenu className="w-64 rounded-lg bg-sidebar p-2">
        {row(
          "handbook",
          "Handbook",
          Folder01Icon,
          0,
          <>
            {row("first", "The first ten minutes", File01Icon, 1)}
            {row(
              "brakes",
              "Brakes",
              File01Icon,
              1,
              <>
                {row("pads", "Pads", File01Icon, 2)}
                {row("cables", "Cables", File01Icon, 2)}
              </>
            )}
          </>
        )}
        {row("prices", "Price lists", Package01Icon, 0)}
      </SidebarMenu>
    </SidebarProvider>
  )
}
```

### A workspace

Rows can fold open, carry a button that shows on hover, and end in a footer that stays.

```tsx
"use client"

import * as React from "react"
import {
  Add01Icon,
  ArrowRight01Icon,
  InboxIcon,
  MoreHorizontalIcon,
  Package01Icon,
  Search01Icon,
  Settings01Icon,
  UserAdd01Icon,
} from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { PageBody, PageHeader, PageHeaderTitle } from "ordinalui/page"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarProvider,
  SidebarSeparator,
} from "ordinalui/sidebar"
import { Text } from "ordinalui/typography"
import { cn } from "ordinalui/lib/utils"

export function SidebarWorkspaceExample() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="h-112 w-full overflow-hidden rounded-3xl border">
      <SidebarProvider shortcut={null} className="h-full min-h-0">
        <Sidebar collapsible="none" label="Workspace example" className="max-sm:hidden">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SidebarMenuIcon>
                    <Icon icon={Search01Icon} />
                  </SidebarMenuIcon>
                  <span>Search</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SidebarMenuIcon>
                    <Icon icon={InboxIcon} />
                  </SidebarMenuIcon>
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Documents</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton aria-expanded={open} onClick={() => setOpen((on) => !on)}>
                    <SidebarMenuIcon>
                      <Icon
                        icon={ArrowRight01Icon}
                        className={cn(
                          "transition-transform duration-fast rtl:rotate-180",
                          open && "rotate-90 rtl:rotate-90"
                        )}
                      />
                    </SidebarMenuIcon>
                    <span>Contracts</span>
                  </SidebarMenuButton>
                  <SidebarMenuAction aria-label="Add to Contracts">
                    <Icon icon={Add01Icon} />
                  </SidebarMenuAction>
                  {open && (
                    <SidebarMenuSub>
                      {["Riverside School", "Halden Couriers"].map((name) => (
                        <SidebarMenuItem key={name}>
                          <SidebarMenuButton depth={1} active={name === "Halden Couriers"}>
                            <span>{name}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <SidebarMenuIcon>
                      <Icon icon={Package01Icon} />
                    </SidebarMenuIcon>
                    <span>Price lists</span>
                  </SidebarMenuButton>
                  <SidebarMenuAction aria-label="More for Price lists">
                    <Icon icon={MoreHorizontalIcon} />
                  </SidebarMenuAction>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarSeparator />
          <SidebarFooter className="pt-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SidebarMenuIcon>
                    <Icon icon={UserAdd01Icon} />
                  </SidebarMenuIcon>
                  <span>Invite people</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SidebarMenuIcon>
                    <Icon icon={Settings01Icon} />
                  </SidebarMenuIcon>
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <PageHeader>
            <PageHeaderTitle>Halden Couriers</PageHeaderTitle>
          </PageHeader>
          <PageBody>
            <Text tone="muted">The page sits next to the sidebar and takes the rest of the width.</Text>
          </PageBody>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
```

### Floating

The sidebar is a card on the page. Folded, it leaves a rail of icons with their names as tooltips.

```tsx
import {
  InboxIcon,
  Package01Icon,
  Settings01Icon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { PageHeader, PageHeaderTitle } from "ordinalui/page"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "ordinalui/sidebar"
import { ShopTile } from "ordinalui/samples/workshop-sidebar"

const places = [
  ["Inbox", InboxIcon],
  ["Orders", Wrench01Icon],
  ["Customers", UserMultiple02Icon],
  ["Parts", Package01Icon],
  ["Settings", Settings01Icon],
] as const

const menu = (
  <>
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
          {places.map(([name, icon]) => (
            <SidebarMenuItem key={name}>
              <SidebarMenuButton active={name === "Orders"} tooltip={name}>
                <SidebarMenuIcon>
                  <Icon icon={icon} />
                </SidebarMenuIcon>
                <span>{name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  </>
)

export function SidebarFloatingExample() {
  return (
    <div className="h-96 transform-gpu overflow-hidden rounded-3xl border">
      <SidebarProvider shortcut={null} className="h-full min-h-0">
        <Sidebar variant="floating" collapsible="icon" label="Floating example" className="h-full">
          {menu}
        </Sidebar>
        <SidebarInset>
          <PageHeader>
            <SidebarTrigger />
            <PageHeaderTitle>Orders</PageHeaderTitle>
          </PageHeader>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
```

### Inset

The page is the card, and the sidebar is the ground it lies on.

```tsx
import {
  InboxIcon,
  Package01Icon,
  Settings01Icon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { PageHeader, PageHeaderTitle } from "ordinalui/page"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "ordinalui/sidebar"
import { ShopTile } from "ordinalui/samples/workshop-sidebar"

const places = [
  ["Inbox", InboxIcon],
  ["Orders", Wrench01Icon],
  ["Customers", UserMultiple02Icon],
  ["Parts", Package01Icon],
  ["Settings", Settings01Icon],
] as const

const menu = (
  <>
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
          {places.map(([name, icon]) => (
            <SidebarMenuItem key={name}>
              <SidebarMenuButton active={name === "Orders"} tooltip={name}>
                <SidebarMenuIcon>
                  <Icon icon={icon} />
                </SidebarMenuIcon>
                <span>{name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  </>
)

export function SidebarInsetExample() {
  return (
    <div className="h-96 transform-gpu overflow-hidden rounded-3xl border">
      <SidebarProvider shortcut={null} className="h-full min-h-0">
        <Sidebar variant="inset" label="Inset example" className="h-full">
          {menu}
        </Sidebar>
        <SidebarInset>
          <PageHeader>
            <SidebarTrigger />
            <PageHeaderTitle>Orders</PageHeaderTitle>
          </PageHeader>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
```
