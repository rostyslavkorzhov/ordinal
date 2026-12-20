import * as React from "react"
import {
  Archive02Icon,
  BicycleIcon,
  Building03Icon,
  Calendar03Icon,
  Copy01Icon,
  Delete02Icon,
  FilterIcon,
  InboxIcon,
  LayoutTable01Icon,
  Location01Icon,
  Package01Icon,
  PencilEdit02Icon,
  PlusSignIcon,
  SmileIcon,
  SquareLock02Icon,
  Tag01Icon,
  UserIcon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChipCount, ChipDigest } from "@/components/ui/chip"
import { DataList, DataListRow } from "@/components/ui/data-list"
import {
  DataTable,
  DataTablePagination,
  type DataTableColumn,
  type DataTableGroup,
  type DataTableSort,
} from "@/components/ui/data-table"
import {
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Excerpt, ExcerptProperties, ExcerptText, ExcerptTitle, Unavailable } from "@/components/ui/excerpt"
import { FileIcon, FilePreview, FileTile, FolderMark, type FileKind } from "@/components/ui/file-preview"
import { GhostChart, GhostFade, GhostRows } from "@/components/ui/ghost"
import { GroupBand } from "@/components/ui/group-band"
import { Icon } from "@/components/ui/icon"
import { IconPicker, type PickerIcon } from "@/components/ui/icon-picker"
import {
  Inspector,
  InspectorDrillPanel,
  InspectorDrillRow,
  InspectorIdentityHeader,
  InspectorReadOnly,
  InspectorRow,
  InspectorSection,
  InspectorStackedRow,
} from "@/components/ui/inspector"
import { Input } from "@/components/ui/input"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { NumberField } from "@/components/ui/number-field"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { QrCode } from "@/components/ui/qr-code"
import { Sortable, SortableHandle, SortableItem } from "@/components/ui/sortable"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { DisplayOptions, DisplayTrigger, ViewTabs, type DisplayOption, type SavedView } from "@/components/ui/view-menu"
import { day, money, orders, people, stages, type Order } from "@/components/samples/data"
import { DuePill, Face, StageMark } from "@/components/samples/order-pills"
import { orderColumns, useOrders } from "@/components/samples/order-columns"

const [ines, tomasz, amara, jonas] = people

type Part = { id: string; name: string; shelf: string; stock: number; price: number; parts?: Part[] }

const bikes: Part[] = [
  {
    id: "city",
    name: "City bike, dark green",
    shelf: "Yard",
    stock: 3,
    price: 890,
    parts: [
      {
        id: "wheel",
        name: "Wheel, rear",
        shelf: "B12",
        stock: 7,
        price: 124,
        parts: [
          { id: "rim", name: "Rim, 28″", shelf: "B12", stock: 22, price: 38 },
          { id: "hub", name: "Hub, 8 gears", shelf: "B14", stock: 5, price: 71 },
          { id: "spoke", name: "Spokes, 36 pieces", shelf: "A02", stock: 14, price: 15 },
        ],
      },
      { id: "brake", name: "Brake set", shelf: "A03", stock: 12, price: 84 },
    ],
  },
  {
    id: "cargo",
    name: "Cargo bike, long",
    shelf: "Yard",
    stock: 1,
    price: 3450,
    parts: [{ id: "battery", name: "Battery, 500 Wh", shelf: "C01", stock: 2, price: 620 }],
  },
  { id: "pump", name: "Floor pump", shelf: "A11", stock: 9, price: 34 },
]

/** Rows inside rows. A bike, its parts and their parts. Arrow keys on the name open and close a level. */
export function DataTable_Nested() {
  const [expanded, setExpanded] = React.useState<Set<string>>(new Set(["city", "wheel"]))
  const columns = React.useMemo<DataTableColumn<Part>[]>(
    () => [
      {
        id: "name",
        header: "Part",
        width: 320,
        pinned: true,
        cell: (part) => <span className="truncate font-medium text-foreground">{part.name}</span>,
      },
      { id: "shelf", header: "Shelf", width: 120, cell: (part) => part.shelf },
      { id: "stock", header: "In stock", width: 120, align: "end", cell: (part) => part.stock },
      { id: "price", header: "Price", width: 130, align: "end", cell: (part) => money(part.price) },
    ],
    []
  )
  return (
    <DataTable
      label="Bikes and their parts"
      columns={columns}
      rows={bikes}
      rowId={(part) => part.id}
      tree={{ childrenOf: (part) => part.parts ?? [], expanded, onExpandedChange: setExpanded }}
    />
  )
}

/** Sums per group. Every group ends with a line of totals, and the table with the sum of them. */
export function DataTable_Totals() {
  const [all, change] = useOrders()
  const [collapsed, setCollapsed] = React.useState<Set<string>>(new Set())
  const shown = React.useMemo(() => all.filter((order) => order.person !== jonas), [all])
  const columns = React.useMemo(
    () =>
      orderColumns(change)
        .filter((column) => !["stage", "person"].includes(column.id))
        .map((column) =>
          column.id === "title"
            ? { ...column, footer: `${shown.length} orders` }
            : column.id === "total"
              ? { ...column, footer: money(shown.reduce((sum, order) => sum + order.total, 0)) }
              : column
        ),
    [shown, change]
  )
  const groups = React.useMemo<DataTableGroup<Order>[]>(
    () =>
      [tomasz, amara, ines].map((person) => {
        const rows = all.filter((order) => order.person === person)
        return {
          id: person.id,
          label: (
            <span className="flex items-center gap-1.5">
              <Face person={person} /> {person.name}
            </span>
          ),
          rows,
          totals: { title: "Together", total: money(rows.reduce((sum, order) => sum + order.total, 0)) },
        }
      }),
    [all]
  )
  return (
    <DataTable
      label="Orders by mechanic"
      columns={columns}
      groups={groups}
      rowId={(order) => order.id}
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
    />
  )
}

/** A table people work in. Drag rows and column edges, right-click a row, edit a name, add a line. */
export function DataTable_Editing() {
  const [rows, change, setRows] = useOrders(5)
  const [widths, setWidths] = React.useState<Record<string, number>>({})
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [moved, setMoved] = React.useState<string | null>("WO-1039")
  const columns = React.useMemo(
    () =>
      orderColumns(change).map((column) => ({
        ...column,
        footer: undefined,
        actions: undefined,
        width: widths[column.id] ?? column.width,
      })),
    [widths, change]
  )
  return (
    <DataTable
      label="Orders of the week"
      columns={columns}
      rows={rows}
      rowId={(order) => order.id}
      selected={selected}
      onSelectedChange={setSelected}
      onColumnResize={(column, width) => setWidths((widths) => ({ ...widths, [column]: width }))}
      onMove={(id, { before }) => {
        const row = rows.find((order) => order.id === id)!
        const rest = rows.filter((order) => order.id !== id)
        const at = before === null ? rest.length : rest.findIndex((order) => order.id === before)
        setRows([...rest.slice(0, at), row, ...rest.slice(at)])
      }}
      onCreate={() =>
        setRows([
          ...rows,
          { ...orders[0], id: `WO-${1043 + rows.length}`, title: "New order", stage: "waiting", total: 0 },
        ])
      }
      rowState={(order) =>
        order.id === moved ? { label: "Leaves this view when you save it", tone: "warning" } : undefined
      }
      menu={(order) => (
        <>
          <DropdownMenuItem>
            <Icon icon={PencilEdit02Icon} /> Open <DropdownMenuShortcut>↵</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Icon icon={Copy01Icon} /> Copy the number
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setMoved(order.id)}>
            <Icon icon={Archive02Icon} /> Move to done
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => setRows(rows.filter((row) => row !== order))}>
            <Icon icon={Delete02Icon} /> Delete
          </DropdownMenuItem>
        </>
      )}
    />
  )
}

/** Pages. For records that come from a server a page at a time. */
export function DataTable_Pages() {
  const [rows, change] = useOrders()
  const [page, setPage] = React.useState(1)
  const [sort, setSort] = React.useState<DataTableSort>(null)
  const columns = React.useMemo(
    () => orderColumns(change).map((column) => ({ ...column, footer: undefined })),
    [change]
  )
  return (
    <div className="flex flex-col gap-3">
      <DataTable
        label="All orders"
        columns={columns}
        rows={rows.slice((page - 1) * 3, page * 3)}
        rowId={(order) => order.id}
        sort={sort}
        onSortChange={setSort}
      />
      <DataTablePagination page={page} pageCount={Math.ceil(rows.length / 3)} onPageChange={setPage} />
    </div>
  )
}

/** Close together. Rows of 32px with checkboxes, for people who look through records all day. The open one is darker. */
export function DataTable_Compact() {
  const [rows, change] = useOrders()
  const [current, setCurrent] = React.useState("WO-1040")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const columns = React.useMemo(
    () => orderColumns(change).map((column) => ({ ...column, edit: undefined, actions: undefined })),
    [change]
  )
  return (
    <DataTable
      label="Orders, close together"
      density="compact"
      columns={columns}
      rows={rows}
      rowId={(order) => order.id}
      current={current}
      onOpen={(order) => setCurrent(order.id)}
      selected={selected}
      onSelectedChange={setSelected}
    />
  )
}

/** Little room. Columns step aside as the table gets narrower, and a line says which ones are missing. */
export function DataTable_Narrow() {
  const [rows, change] = useOrders(4)
  const columns = React.useMemo(
    () =>
      orderColumns(change).map((column) => ({
        ...column,
        pinned: undefined,
        footer: undefined,
        width: column.id === "title" ? 200 : 120,
        from: { customer: 560, person: 720, stage: 480, due: 400 }[column.id],
      })),
    [change]
  )
  return (
    <div className="w-full max-w-md">
      <DataTable label="Orders, narrow" columns={columns} rows={rows} rowId={(order) => order.id} />
    </div>
  )
}

/** No rows. Either nothing exists yet or the filter hides it. Say which of the two, and offer a way on. */
export function DataTable_Empty() {
  const [, change] = useOrders(0)
  const columns = React.useMemo(
    () => orderColumns(change).map((column) => ({ ...column, footer: undefined })),
    [change]
  )
  return (
    <DataTable
      label="Orders, none"
      columns={columns}
      rows={[]}
      rowId={(order) => order.id}
      empty={
        <Empty variant="plain">
          <EmptyHeader>
            <EmptyTitle>No order matches the filter</EmptyTitle>
            <EmptyDescription>Eight orders are hidden by “Due before 1 September”.</EmptyDescription>
          </EmptyHeader>
          <Button variant="outline" size="sm">
            Clear the filter
          </Button>
        </Empty>
      }
    />
  )
}

/** Put them in order. Drag the handle, or pick a line up with Space and move it with the arrow keys. */
export function Sortable_List() {
  const steps = {
    look: "Look the bike over",
    wash: "Wash and dry it",
    set: "Set gears and brakes",
    ride: "Ride it for five minutes",
    note: "Write down what changed",
  }
  const [order, setOrder] = React.useState(Object.keys(steps))
  return (
    <Sortable items={order} onReorder={setOrder} aria-label="Steps of a service" className="w-full max-w-sm">
      {order.map((id, index) => (
        <SortableItem key={id} value={id} label={steps[id as keyof typeof steps]}>
          <SortableHandle />
          <span className="w-4 text-xs text-muted-foreground tabular-nums">{index + 1}</span>
          {steps[id as keyof typeof steps]}
        </SortableItem>
      ))}
    </Sortable>
  )
}

/** In a row. The same for what stands side by side, such as the columns of a board. The arrow keys follow the row. */
export function Sortable_Row() {
  const [order, setOrder] = React.useState(Object.keys(stages))
  return (
    <div className="max-w-full overflow-x-auto p-1">
      <Sortable layout="horizontal" items={order} onReorder={setOrder} aria-label="Columns of the board">
        {order.map((id) => (
          <SortableItem
            key={id}
            value={id}
            label={stages[id as keyof typeof stages].label}
            className="shrink-0 bg-background ring-1 ring-border ring-inset"
          >
            <SortableHandle always />
            <StageMark stage={id as keyof typeof stages} />
            {stages[id as keyof typeof stages].label}
          </SortableItem>
        ))}
      </Sortable>
    </div>
  )
}

const viewIcons: PickerIcon[] = [
  { name: "Inbox", icon: InboxIcon },
  { name: "Calendar", icon: Calendar03Icon, keywords: "date due" },
  { name: "Person", icon: UserIcon, keywords: "mine" },
  { name: "Team", icon: UserMultiple02Icon, keywords: "people" },
  { name: "Bicycle", icon: BicycleIcon, keywords: "bike" },
  { name: "Package", icon: Package01Icon, keywords: "parts" },
  { name: "Building", icon: Building03Icon, keywords: "school customer" },
  { name: "Archive", icon: Archive02Icon, keywords: "done" },
  { name: "Table", icon: LayoutTable01Icon },
  { name: "Place", icon: Location01Icon, keywords: "shelf" },
  { name: "Label", icon: Tag01Icon },
  { name: "Repair", icon: Wrench01Icon, keywords: "tool" },
]

/**
 * Saved views. Each one keeps its filter, order and columns. Click the open one, or the dots in the list, to rename it,
 * give it an icon or share it.
 */
export function ViewMenu_Tabs() {
  const [views, setViews] = React.useState<SavedView[]>([
    { value: "open", label: "Open", icon: <Icon icon={InboxIcon} />, count: 24 },
    { value: "today", label: "Due today", icon: <Icon icon={Calendar03Icon} />, count: 6 },
    {
      value: "mine",
      label: "Mine",
      icon: <Icon icon={UserIcon} />,
      scope: { icon: <Icon icon={SquareLock02Icon} />, label: "Only you" },
    },
    { value: "cargo", label: "Cargo bikes", icon: <Icon icon={BicycleIcon} /> },
    { value: "parts", label: "Waiting for parts", icon: <Icon icon={Package01Icon} />, count: 3 },
    { value: "school", label: "Riverside School", icon: <Icon icon={Building03Icon} /> },
    { value: "done", label: "Done this month", icon: <Icon icon={Archive02Icon} /> },
  ])
  const [view, setView] = React.useState("open")
  const change = (value: string, next: Partial<SavedView>) =>
    setViews((now) => now.map((one) => (one.value === value ? { ...one, ...next } : one)))
  const [columns, setColumns] = React.useState<DisplayOption[]>([
    { id: "title", label: "Order", icon: <Icon icon={Wrench01Icon} />, visible: true, locked: true },
    { id: "customer", label: "Customer", icon: <Icon icon={UserMultiple02Icon} />, visible: true },
    { id: "person", label: "Mechanic", icon: <Icon icon={UserIcon} />, visible: true },
    { id: "due", label: "Due", icon: <Icon icon={Calendar03Icon} />, visible: true },
    { id: "shelf", label: "Place", icon: <Icon icon={Location01Icon} />, visible: false },
    { id: "label", label: "Labels", icon: <Icon icon={Tag01Icon} />, visible: false },
  ])
  return (
    <div className="w-full max-w-2xl rounded-2xl border border-border p-2">
      <ViewTabs
        views={views}
        value={view}
        onValueChange={setView}
        onReorder={(values) => setViews(values.map((value) => views.find((one) => one.value === value)!))}
        onCreate={() => {
          setViews([
            ...views,
            { value: `view-${views.length}`, label: "New view", icon: <Icon icon={LayoutTable01Icon} /> },
          ])
          setView(`view-${views.length}`)
        }}
        onRename={(value, label) => change(value, { label })}
        menu={(one, show) => (
          <>
            <DropdownMenuItem
              onClick={() =>
                show(
                  <IconPicker
                    icons={viewIcons}
                    onValueChange={(name) => {
                      change(one.value, { icon: <Icon icon={viewIcons.find((item) => item.name === name)!.icon} /> })
                      show(null)
                    }}
                  />
                )
              }
            >
              <Icon icon={SmileIcon} />
              Change icon
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Icon icon={UserMultiple02Icon} />
                Who can see it
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuRadioGroup
                  value={one.scope ? "me" : "all"}
                  onValueChange={(who) =>
                    change(one.value, {
                      scope: who === "me" ? { icon: <Icon icon={SquareLock02Icon} />, label: "Only you" } : undefined,
                    })
                  }
                >
                  <DropdownMenuRadioItem value="me">Only you</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="all">Everyone in the workshop</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              disabled={views.length === 1}
              onClick={() => {
                const rest = views.filter((other) => other.value !== one.value)
                setViews(rest)
                if (view === one.value) setView(rest[0].value)
              }}
            >
              <Icon icon={Delete02Icon} />
              Delete view
            </DropdownMenuItem>
          </>
        )}
        actions={
          <>
            <Button variant="ghost" size="sm">
              <Icon icon={FilterIcon} /> <span className="max-sm:sr-only">Filter</span>
            </Button>
            <Popover>
              <PopoverTrigger
                render={<DisplayTrigger changed={columns.filter((column) => column.visible).length !== 4} />}
              />
              <PopoverContent align="end" variant="flush" className="w-80">
                <DisplayOptions options={columns} onChange={setColumns} />
              </PopoverContent>
            </Popover>
          </>
        }
      />
    </div>
  )
}

/** Columns. Drag to change the order, use the eye to hide one. The name always stays. */
export function ViewMenu_Display() {
  const [columns, setColumns] = React.useState<DisplayOption[]>([
    { id: "title", label: "Order", icon: <Icon icon={Wrench01Icon} />, visible: true, locked: true },
    { id: "customer", label: "Customer", icon: <Icon icon={UserMultiple02Icon} />, visible: true },
    { id: "due", label: "Due", icon: <Icon icon={Calendar03Icon} />, visible: true },
    { id: "shelf", label: "Place", icon: <Icon icon={Location01Icon} />, visible: false },
  ])
  return (
    <div className="w-full max-w-80 overflow-hidden rounded-lg border border-border">
      <DisplayOptions options={columns} onChange={setColumns} />
    </div>
  )
}

/** The head of a group. It stays in view while its rows scroll, and folds them away. */
export function GroupBand_Stages() {
  const [open, setOpen] = React.useState<Record<string, boolean>>({ progress: true, waiting: true })
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      {(["progress", "waiting"] as const).map((stage) => {
        const rows = orders.filter((order) => order.stage === stage)
        return (
          <div key={stage}>
            <GroupBand
              icon={<StageMark stage={stage} />}
              title={stages[stage].label}
              meta={rows.length}
              open={open[stage]}
              onOpenChange={(value) => setOpen({ ...open, [stage]: value })}
              actions={
                <Button variant="muted" size="icon-xs" aria-label={`New order, ${stages[stage].label}`}>
                  <Icon icon={PlusSignIcon} />
                </Button>
              }
            />
            {open[stage] && (
              <ul className="rows">
                {rows.map((order) => (
                  <li key={order.id} className="flex h-9 items-center gap-2.5 row-ground ps-2.5 pe-3 text-sm">
                    <span className="w-16 shrink-0 text-xs whitespace-nowrap text-muted-foreground">{order.id}</span>
                    <span className="min-w-0 flex-1 truncate font-medium">{order.title}</span>
                    <DuePill order={order} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** A long list of records. The same groups as a table, with one or two lines per record instead of columns. */
export function DataList_Groups() {
  const [collapsed, setCollapsed] = React.useState<Set<string>>(new Set())
  const [open, setOpen] = React.useState("WO-1042")
  const groups = (["progress", "waiting", "review"] as const).map((stage) => ({
    id: stage,
    label: stages[stage].label,
    icon: <StageMark stage={stage} />,
    rows: orders.filter((order) => order.stage === stage),
  }))
  return (
    <DataList
      className="max-h-80 w-full max-w-xl overflow-y-auto"
      label="Orders by stage"
      groups={groups}
      rowId={(order) => order.id}
      rowHeight={56}
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
      renderRow={(order) => (
        <DataListRow
          media={
            <Avatar size="sm" color={order.person.color} aria-label={order.person.name}>
              <AvatarFallback>{order.person.initials}</AvatarFallback>
            </Avatar>
          }
          title={order.title}
          description={order.customer}
          value={money(order.total)}
          note={day(order.due)}
          unread={order.id === "WO-1041"}
          current={order.id === open}
          onOpen={() => setOpen(order.id)}
        />
      )}
    />
  )
}

/** Open it on a phone. A code with a label and, when the number matters, the number below. */
export function QrCode_Sticker() {
  return (
    <div className="flex flex-wrap items-end gap-8">
      <QrCode value="https://example.com/orders/WO-1042" label="Opens order WO-1042" />
      <QrCode value="https://example.com/orders/WO-1042" label="Opens order WO-1042" size={132} caption="WO-1042" />
      <QrCode
        value="https://example.com/bikes/HX-8841-K"
        label="Opens the bike with frame number HX-8841-K"
        size={132}
        correction="H"
        caption="For stickers that get dirty"
      />
    </div>
  )
}

const kinds: [FileKind, string][] = [
  ["document", "School contract.docx"],
  ["sheet", "Price list 2027.xlsx"],
  ["pdf", "Frame certificate.pdf"],
  ["image", "Frame number.jpg"],
  ["video", "Noise in gear 4.mp4"],
  ["audio", "Message.m4a"],
  ["other", "September.zip"],
]

/** Files without a picture. The sheet shows what kind of file it is before anyone opens it. */
export function FilePreview_Kinds() {
  return (
    <ul className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
      {kinds.map(([kind, name]) => (
        <li key={kind} className="flex min-w-0 flex-col gap-2">
          <FilePreview kind={kind} name={name} />
          <span className="truncate text-xs">{name}</span>
        </li>
      ))}
    </ul>
  )
}

/** In a list. Tiles, small icons and folders with a colour of their own. */
export function FilePreview_Rows() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1 text-sm">
      {(
        [
          ["Contracts", "indigo"],
          ["Photos", "pink"],
        ] as const
      ).map(([name, color]) => (
        <div key={name} className="flex h-9 items-center gap-2.5 px-1">
          <FolderMark color={color} /> {name}
        </div>
      ))}
      {kinds.slice(0, 3).map(([kind, name]) => (
        <div key={kind} className="flex h-11 items-center gap-2.5 px-1">
          <FileTile kind={kind} name={name} />
          <span className="min-w-0 flex-1 truncate">{name}</span>
          <FileIcon kind={kind} className="size-3.5 text-muted-foreground" />
        </div>
      ))}
    </div>
  )
}

/** A look at a record. A few lines in a card or a hover card, so nobody has to leave the page. */
export function Excerpt_Order() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="w-full max-w-72 rounded-xl border bg-popover p-3">
        <Excerpt>
          <ExcerptTitle>
            <Icon icon={Wrench01Icon} /> Full service before touring season
          </ExcerptTitle>
          <ExcerptText>
            Chain and cassette are worn. The customer leaves on Saturday and wants the old parts back. Pads are fine for
            another season, the front tyre is not.
          </ExcerptText>
          <ExcerptProperties>
            <dt>Customer</dt>
            <dd>Halden Couriers</dd>
            <dt>Mechanic</dt>
            <dd>{tomasz.name}</dd>
            <dt>Total</dt>
            <dd>{money(248)}</dd>
          </ExcerptProperties>
        </Excerpt>
      </div>
      <div className="flex flex-col gap-3 text-sm">
        <Unavailable>This order was deleted or you may not see it.</Unavailable>
        <p>
          It belongs to <Unavailable inline>a deleted order</Unavailable> from last year.
        </p>
      </div>
    </div>
  )
}

/** Before there is data. A pale outline of what will be here, with one sentence and one button on top. */
export function Ghost_Table() {
  return (
    <div className="grid w-full gap-6 lg:grid-cols-2">
      <GhostFade ghost={<GhostRows />}>
        <Empty variant="plain">
          <EmptyHeader>
            <EmptyTitle>No orders yet</EmptyTitle>
            <EmptyDescription>The first one shows up here as soon as a bike comes in.</EmptyDescription>
          </EmptyHeader>
          <Button size="sm">New order</Button>
        </Empty>
      </GhostFade>
      <GhostFade ghost={<GhostChart />}>
        <Empty variant="plain">
          <EmptyHeader>
            <EmptyTitle>Nothing to draw</EmptyTitle>
            <EmptyDescription>A chart needs at least one week with orders.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </GhostFade>
    </div>
  )
}

/** Several in one. The colours of all values at a glance, or only how many there are when there is no room at all. */
export function Chip_Summary() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Tooltip>
        <TooltipTrigger render={<ChipDigest tabIndex={0} colors={["indigo", "pink", "yellow"]} />}>
          3 labels
        </TooltipTrigger>
        <TooltipContent>Brakes, Lights, Wheels</TooltipContent>
      </Tooltip>
      <ChipCount value={4} />
    </div>
  )
}

/**
 * One level deeper. The row looks like a field and says what is set inside. Its panel takes the place of the rows; the
 * arrow or Escape leads back to the row.
 */
export function Inspector_Drill() {
  const [panel, setPanel] = React.useState<"customer" | "reminder">()
  const back = { onBack: () => setPanel(undefined), backLabel: "Back to the order" }
  return (
    <div className="flex h-96 w-80 max-w-full flex-col overflow-hidden rounded-2xl border border-border">
      <Inspector className="min-h-0 flex-1">
        <InspectorIdentityHeader icon={<Icon icon={Wrench01Icon} />} eyebrow="Order" title="WO-1042" />
        <InspectorSection title="General">
          <InspectorStackedRow label="Title" htmlFor="drill-title" aside="Seen by the customer">
            <Input id="drill-title" defaultValue="Full service" />
          </InspectorStackedRow>
        </InspectorSection>
        <InspectorSection title="Settings">
          <InspectorDrillRow label="Customer" value="Halden Couriers" onClick={() => setPanel("customer")} />
          <InspectorDrillRow label="Reminder" value="One day before, by email" onClick={() => setPanel("reminder")} />
        </InspectorSection>
        {panel === "customer" && (
          <InspectorDrillPanel title="Customer" {...back}>
            <InspectorSection title="Contact">
              <InspectorRow label="Name">
                <InspectorReadOnly>Halden Couriers</InspectorReadOnly>
              </InspectorRow>
              <InspectorRow label="Phone">
                <InspectorReadOnly>+49 30 5550 142</InspectorReadOnly>
              </InspectorRow>
            </InspectorSection>
          </InspectorDrillPanel>
        )}
        {panel === "reminder" && (
          <InspectorDrillPanel title="Reminder" {...back}>
            <InspectorSection title="When and how">
              <InspectorRow label="Days before" htmlFor="drill-days">
                <NumberField id="drill-days" variant="base" size="sm" defaultValue={1} min={0} max={14} />
              </InspectorRow>
              <InspectorRow label="By email" htmlFor="drill-email">
                <Switch id="drill-email" size="sm" defaultChecked />
              </InspectorRow>
            </InspectorSection>
          </InspectorDrillPanel>
        )}
      </Inspector>
    </div>
  )
}

/** With a state on its own. One line, an icon and a short badge, for lists without columns. */
export function Item_Status() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      {(
        [
          ["Nordwheel", "Tyres and tubes", "Arrives today", "success"],
          ["Brakeworks", "Pads and cables", "Late by 2 days", "destructive"],
        ] as const
      ).map(([name, text, word, tone]) => (
        <Item key={name} variant="outline">
          <ItemMedia>
            <Avatar size="sm" color={jonas.color}>
              <AvatarFallback>{name[0]}</AvatarFallback>
            </Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{name}</ItemTitle>
            <ItemDescription>{text}</ItemDescription>
          </ItemContent>
          <Badge variant={tone}>{word}</Badge>
        </Item>
      ))}
    </div>
  )
}
