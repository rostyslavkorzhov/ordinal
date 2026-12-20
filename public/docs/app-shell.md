# App shell

The frame of an app: sidebar, pages side by side and a place for floating bars.

```tsx
import { AppShell, AppShellAside, AppShellCorner } from "ordinalui/app-shell"
```

## Do

- Build every screen from it: the sidebar, one `Page`, and an `AppShellAside` for the record that is open.
- Let it fill the window. It is that high by itself.
- Set `framed` when it stands in a frame on a page, like the samples here. The sidebar, menus and dialogs then open in the frame, and the page around it can still scroll.
- Begin every `PageHeader` with a `SidebarTrigger`. On a phone it is the only way to the sidebar.
- Keep the panel for everything people work in. `layout="page"` is for screens they mostly read, such as a report or the settings.

## Avoid

- A third panel next to the aside. Open the record on its own page.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Cmd B` `Ctrl B` | Folds the sidebar. |
| `Esc` | Closes the aside. |

## Accessibility

- The focus moves into the aside when it covers the page, and back when it closes.

## Parts

- `AppShell`: The whole window: pass the sidebar, then one or two pages as children. The work lies on a panel with round corners, and the sidebar lies on the desk around it. Takes everything `SidebarProvider` takes.
- `AppShellAside`: A second page beside the first, for a record opened from a list or for an assistant. If the page would get narrower than `pageMinWidth`, the sidebar folds. If that is not enough, the aside lies over the page and takes the focus. Leave it mounted and change `open`, so that it can slide in and out. Escape closes it and the focus goes back to where it was. `resizable` adds a handle. Takes everything `<aside>` takes.
- `AppShellCorner`: Docks floating things to the bottom of a page in three cells, so an action bar in the middle never covers toasts or a help button in the corners. Takes everything `<div>` takes.

### AppShell

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `framed` | `boolean` | `false` | For an app in a frame on a page. The sidebar, menus and dialogs stay in the frame, and the page can still scroll. |
| `layout` | `"panel" \| "page"` | `"panel"` | `page` has no panel. The page reaches the edges of the window, for screens people mostly read. |
| `sidebar` (required) | `React.ReactNode` |  | A `Sidebar`, or `null` for a screen without one. |

### AppShellAside

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `open` | `boolean` | `true` |  |
| `onOpenChange` | `(open: boolean) => void` |  |  |
| `resizable` | `boolean` | `false` |  |
| `defaultWidth` | `number` | `472` | Its width in pixels until somebody drags the edge. |
| `minWidth` | `number` | `320` |  |
| `maxWidth` | `number` | `720` |  |
| `pageMinWidth` | `number` | `480` | The narrowest the page next to it may get. |
| `resizeLabel` | `string` | `"Width of the side page"` | The name of the edge for screen readers. |

### AppShellCorner

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `start` | `React.ReactNode` |  |  |
| `end` | `React.ReactNode` |  |  |

## Samples

### A list and the record beside it, under one header

Drag the edge of the record: the sidebar folds first, then the record lies over the list. `Esc` closes it and the focus goes back to the row.

```tsx
"use client"

import * as React from "react"
import { Add01Icon, FilterHorizontalIcon, SlidersHorizontalIcon } from "@hugeicons/core-free-icons"
import {
  ActionBar,
  ActionBarFold,
  ActionBarLayer,
  ActionBarSelection,
  ActionBarSeparator,
} from "ordinalui/action-bar"
import { AppShell, AppShellAside } from "ordinalui/app-shell"
import { Button } from "ordinalui/button"
import { Checkbox } from "ordinalui/checkbox"
import { DataList, DataListRow } from "ordinalui/data-list"
import { Icon } from "ordinalui/icon"
import { Page, PageBody, PageColumns, PageHeader, PageHeaderTitle } from "ordinalui/page"
import { Tabs, TabsList, TabsTrigger } from "ordinalui/tabs"
import { money, stages, type Order } from "ordinalui/samples/data"
import { useIsMobile } from "ordinalui/hooks/use-mobile"
import { useOrders } from "ordinalui/samples/order-columns"
import { CustomerPill, DuePill, PersonPill, StageMark } from "ordinalui/samples/order-pills"
import { OrderRecord } from "ordinalui/samples/order-record"
import { WorkshopSidebar } from "ordinalui/samples/workshop-sidebar"
import { cn } from "ordinalui/lib/utils"

const frame = "rounded-3xl border"

const tools = (
  <>
    <Button variant="muted" size="sm" className="max-lg:hidden">
      <Icon data-icon="inline-start" icon={FilterHorizontalIcon} />
      Filter
    </Button>
    <Button variant="muted" size="sm" className="max-lg:hidden">
      <Icon data-icon="inline-start" icon={SlidersHorizontalIcon} />
      Display
    </Button>
    <Button size="sm">
      <Icon data-icon="inline-start" icon={Add01Icon} />
      New order
    </Button>
  </>
)

const views = (
  <Tabs defaultValue="all">
    <TabsList>
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="mine">Mine</TabsTrigger>
      <TabsTrigger value="late">Late</TabsTrigger>
    </TabsList>
  </Tabs>
)

export function AppShellAsideExample() {
  const isMobile = useIsMobile()
  const [rows, change] = useOrders()
  const [open, setOpen] = React.useState(!isMobile)
  const [current, setCurrent] = React.useState("WO-1042")
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["WO-1041"]))
  const [folded, setFolded] = React.useState<Set<string>>(new Set())
  return (
    <AppShell framed shortcut={null} className={cn(frame, "h-165")} sidebar={<WorkshopSidebar collapsible="icon" />}>
      <Page>
        <PageHeader actions={tools}>
          <PageHeaderTitle>Orders</PageHeaderTitle>
          {views}
        </PageHeader>
        <PageColumns>
          <Page>
            <PageBody layout="list" className="@container">
              <DataList
                label="Orders"
                level={2}
                rowHeight={36}
                rowId={(order) => order.id}
                collapsed={folded}
                onCollapsedChange={setFolded}
                groups={(["progress", "review", "waiting", "done"] as const).map((stage) => ({
                  id: stage,
                  label: stages[stage].label,
                  icon: <StageMark stage={stage} />,
                  actions: (
                    <Button variant="muted" size="icon-xs" aria-label={`New order, ${stages[stage].label}`}>
                      <Icon icon={Add01Icon} />
                    </Button>
                  ),
                  rows: rows.filter((order) => order.stage === stage),
                }))}
                renderRow={(order) => {
                  const pill = { order, onChange: (patch: Partial<Order>) => change(order.id, patch) }
                  return (
                    <DataListRow
                      density="compact"
                      current={open && order.id === current}
                      selected={selected.has(order.id)}
                      onOpen={() => {
                        setCurrent(order.id)
                        setOpen(true)
                      }}
                      media={
                        <>
                          <Checkbox
                            size="sm"
                            aria-label={`Select ${order.title}`}
                            checked={selected.has(order.id)}
                            onCheckedChange={(on) =>
                              setSelected(
                                (ids) => new Set(on ? [...ids, order.id] : [...ids].filter((id) => id !== order.id))
                              )
                            }
                          />
                          <span className="w-15.5 shrink-0 small-print whitespace-nowrap @max-md:hidden">
                            {order.id}
                          </span>
                        </>
                      }
                      title={order.title}
                    >
                      <span className="w-32 @max-2xl:hidden">
                        <CustomerPill {...pill} />
                      </span>
                      <span className="w-26">
                        <DuePill {...pill} />
                      </span>
                      <span className="w-8.5 text-end text-xs text-strong-foreground @max-md:hidden">
                        {money(order.total)}
                      </span>
                      <PersonPill {...pill} compact />
                    </DataListRow>
                  )
                }}
              />
            </PageBody>
            <ActionBarLayer>
              <ActionBar open={selected.size > 0} label="Selected orders" onEscape={() => setSelected(new Set())}>
                <ActionBarSelection count={selected.size} onClear={() => setSelected(new Set())} />
                <ActionBarSeparator />
                <ActionBarFold
                  actions={[
                    { label: "Assign", shortcut: "A" },
                    { label: "Move", shortcut: "M" },
                    { label: "Delete", shortcut: "⌫" },
                  ]}
                />
              </ActionBar>
            </ActionBarLayer>
          </Page>
          <AppShellAside
            resizable
            open={open}
            onOpenChange={setOpen}
            defaultWidth={296}
            minWidth={264}
            pageMinWidth={400}
            aria-label={current}
          >
            <OrderRecord
              key={current}
              order={rows.find((order) => order.id === current)!}
              onChange={(patch) => change(current, patch)}
              onClose={() => setOpen(false)}
            />
          </AppShellAside>
        </PageColumns>
      </Page>
    </AppShell>
  )
}
```

### A table that fills the panel

The page stays still, the table scrolls, and the header of its columns stays in view.

```tsx
"use client"

import * as React from "react"
import {
  Add01Icon,
  Calendar03Icon,
  Delete02Icon,
  Download04Icon,
  FilterHorizontalIcon,
  SlidersHorizontalIcon,
} from "@hugeicons/core-free-icons"
import {
  ActionBar,
  ActionBarGroup,
  ActionBarSelection,
  ActionBarSeparator,
} from "ordinalui/action-bar"
import { AppShell, AppShellCorner } from "ordinalui/app-shell"
import { Button } from "ordinalui/button"
import { DataTable, type DataTableSort } from "ordinalui/data-table"
import { Icon } from "ordinalui/icon"
import { Page, PageBody, PageHeader, PageHeaderTitle } from "ordinalui/page"
import { Tabs, TabsList, TabsTrigger } from "ordinalui/tabs"
import { orderColumns, useOrders } from "ordinalui/samples/order-columns"
import { WorkshopSidebar } from "ordinalui/samples/workshop-sidebar"
import { cn } from "ordinalui/lib/utils"

const frame = "rounded-3xl border"

const tools = (
  <>
    <Button variant="muted" size="sm" className="max-lg:hidden">
      <Icon data-icon="inline-start" icon={FilterHorizontalIcon} />
      Filter
    </Button>
    <Button variant="muted" size="sm" className="max-lg:hidden">
      <Icon data-icon="inline-start" icon={SlidersHorizontalIcon} />
      Display
    </Button>
    <Button size="sm">
      <Icon data-icon="inline-start" icon={Add01Icon} />
      New order
    </Button>
  </>
)

const views = (
  <Tabs defaultValue="all">
    <TabsList>
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="mine">Mine</TabsTrigger>
      <TabsTrigger value="late">Late</TabsTrigger>
    </TabsList>
  </Tabs>
)

export function AppShellRecordsExample() {
  const [rows, change] = useOrders()
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["WO-1041", "WO-1038"]))
  const [sort, setSort] = React.useState<DataTableSort>(null)
  const columns = React.useMemo(() => orderColumns(change), [change])
  return (
    <AppShell
      framed
      shortcut={null}
      className={cn(frame, "h-144")}
      sidebar={<WorkshopSidebar collapsible="none" className="max-md:hidden" />}
    >
      <Page>
        <PageHeader actions={tools}>
          <PageHeaderTitle>Orders</PageHeaderTitle>
          {views}
        </PageHeader>
        <PageBody layout="bounded">
          <DataTable
            label="Orders"
            columns={columns}
            rows={rows}
            rowId={(order) => order.id}
            selected={selected}
            onSelectedChange={setSelected}
            sort={sort}
            onSortChange={setSort}
          />
        </PageBody>
        <AppShellCorner>
          <ActionBar open={selected.size > 0} label="Selected orders" onEscape={() => setSelected(new Set())}>
            <ActionBarSelection count={selected.size} onClear={() => setSelected(new Set())} />
            <ActionBarSeparator />
            <ActionBarGroup>
              <Button variant="ghost" size="icon" aria-label="Move the date">
                <Icon icon={Calendar03Icon} />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Download">
                <Icon icon={Download04Icon} />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Delete">
                <Icon icon={Delete02Icon} />
              </Button>
            </ActionBarGroup>
          </ActionBar>
        </AppShellCorner>
      </Page>
    </AppShell>
  )
}
```

### Without a panel

For screens that people mostly read: a large title, its views below it, and more air at the sides.

```tsx
"use client"

import { Add01Icon, FilterHorizontalIcon, SlidersHorizontalIcon } from "@hugeicons/core-free-icons"
import { AppShell } from "ordinalui/app-shell"
import { Button } from "ordinalui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "ordinalui/breadcrumb"
import { Icon } from "ordinalui/icon"
import { Page, PageBody, PageHeader, PageTitle } from "ordinalui/page"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "ordinalui/table"
import { Tabs, TabsList, TabsTrigger } from "ordinalui/tabs"
import { TruncatedText } from "ordinalui/tooltip"
import { ViewToolbar, ViewToolbarActions, ViewToolbarLeading } from "ordinalui/view-toolbar"
import { type Order } from "ordinalui/samples/data"
import { useOrders } from "ordinalui/samples/order-columns"
import { CustomerPill, DuePill, StagePill } from "ordinalui/samples/order-pills"
import { WorkshopSidebar } from "ordinalui/samples/workshop-sidebar"
import { cn } from "ordinalui/lib/utils"

const frame = "rounded-3xl border"

const tools = (
  <>
    <Button variant="muted" size="sm" className="max-lg:hidden">
      <Icon data-icon="inline-start" icon={FilterHorizontalIcon} />
      Filter
    </Button>
    <Button variant="muted" size="sm" className="max-lg:hidden">
      <Icon data-icon="inline-start" icon={SlidersHorizontalIcon} />
      Display
    </Button>
    <Button size="sm">
      <Icon data-icon="inline-start" icon={Add01Icon} />
      New order
    </Button>
  </>
)

const views = (
  <Tabs defaultValue="all">
    <TabsList>
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="mine">Mine</TabsTrigger>
      <TabsTrigger value="late">Late</TabsTrigger>
    </TabsList>
  </Tabs>
)

export function AppShellPageExample() {
  const [rows, change] = useOrders(7)
  return (
    <AppShell
      framed
      layout="page"
      shortcut={null}
      className={cn(frame, "h-120")}
      sidebar={<WorkshopSidebar collapsible="none" className="max-md:hidden" />}
    >
      <Page>
        <PageHeader>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#AppShell">Workshop</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Orders</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </PageHeader>
        <PageBody className="gap-3 pt-1">
          <PageTitle>Orders</PageTitle>
          <ViewToolbar>
            <ViewToolbarLeading>{views}</ViewToolbarLeading>
            <ViewToolbarActions>{tools}</ViewToolbarActions>
          </ViewToolbar>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead width="fill">Order</TableHead>
                <TableHead fold="xl">Customer</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead fold="sm">Due</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((order) => {
                const pill = { order, onChange: (patch: Partial<Order>) => change(order.id, patch) }
                return (
                  <TableRow key={order.id}>
                    <TableCell width="fill">
                      <TruncatedText>{order.title}</TruncatedText>
                    </TableCell>
                    <TableCell fold="xl">
                      <CustomerPill {...pill} />
                    </TableCell>
                    <TableCell>
                      <StagePill {...pill} />
                    </TableCell>
                    <TableCell fold="sm">
                      <DuePill {...pill} />
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </PageBody>
      </Page>
    </AppShell>
  )
}
```
