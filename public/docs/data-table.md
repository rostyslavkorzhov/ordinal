# Data table

Records in rows: sort, select, edit in place, group and pin, with the keyboard or the mouse.

```tsx
import { DataTable, DataTablePagination, DataTableTextEditor } from "ordinalui/data-table"
```

## Do

- Use it for records people sort, select, edit or compare.
- Set the numbers to `align="end"` and give every column a width that fits its values.
- Show values people can change as pills. Enter opens them, like every other editor.
- Pass the record that is open beside it as `current`, so that people see which one it is.
- A click stands on a cell, a double click or Enter opens the record. Where one click should open it, put a `Button` with `variant="link"` into the first column, or take a `data-list`.
- Where the page itself does not scroll, set `className="min-h-0"`. The rows then scroll under their titles.

## Avoid

- A short list to read. That is a `table`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `↑` `↓` `←` `→` | Moves between the cells. |
| `Space` | Selects the row. With Shift, all rows up to it. |
| `Enter` `F2` | Edits the cell, or opens the record. |
| `Esc` | Leaves the editor without saving, then clears the selection. |
| `Page Up` `Page Down` | One screen up or down. |
| `Home` `End` | Start and end of the row. With Cmd or Ctrl, of the table. |
| `Cmd A` `Ctrl A` | Selects everything. |
| `Cmd C` `Ctrl C` | Copies the cell, or the selected rows. |
| `Alt ←` `Alt →` | Changes the width of the column, from its title. |
| `Alt ↑` `Alt ↓` | Moves the row, when rows can be moved. |

## Accessibility

- The table is one tab stop. Set `label`; it is read out when the focus enters.
- Cells that show only an icon or a picture need `text`, so they can be read and copied.

## Parts

- `DataTable`: Records in rows, each on a soft ground with round corners. The arrow keys move between cells, Space selects the row, Shift extends the selection, Enter edits or opens, Escape backs out.
- `DataTablePagination`: "Page 2 of 14" with the two buttons. Pages count from 1. Takes everything `<nav>` takes.
- `DataTableTextEditor`: A text editor for one cell. Enter or leaving the field saves, Escape keeps the old value.

### DataTable

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Says what the table lists. Read out when it gets the focus. |
| `columns` (required) | `DataTableColumn<Row>[]` |  |  |
| `rows` | `Row[]` |  | Rows, or groups of rows. |
| `groups` | `DataTableGroup<Row>[]` |  |  |
| `rowId` (required) | `(row: Row) => string` |  | What tells the rows apart. Keep it stable, or rows lose their state. |
| `variant` | `"default" \| "outline"` | `"default"` | `outline` puts a frame around it, 4px from the rows. For a table that stands alone and scrolls. |
| `density` | `"compact" \| "default"` | `"default"` | Rows of 36px, or of 32px to get more of them on the page. |
| `current` | `string \| null` |  | The row whose record is open beside the table, by `id`. It is a little darker. |
| `selected` | `ReadonlySet<string>` |  | Leave out to hide the checkboxes. |
| `onSelectedChange` | `(selected: Set<string>) => void` |  |  |
| `sort` | `DataTableSort` | `null` | The column and the direction. Columns with `compare` sort themselves; otherwise sort the rows yourself. |
| `onSortChange` | `(sort: DataTableSort) => void` |  |  |
| `collapsed` | `ReadonlySet<string>` |  | The groups that are folded, by `id`. |
| `onCollapsedChange` | `(collapsed: Set<string>) => void` |  |  |
| `onOpen` | `(row: Row) => void` |  | Enter or a double click on a cell that has no editor. |
| `tree` | `DataTableTree<Row>` |  | Rows with rows under them. |
| `rowState` | `(row: Row) => DataTableRowState \| undefined` |  | Such as "will leave this view once you save it". |
| `menu` | `(row: Row, column?: string) => React.ReactNode` |  | Dropdown menu items for a row. They open from the button at its end and with a right click. |
| `onColumnResize` | `(column: string, width: number) => void` |  | Makes the columns resizable: drag the line between two headings, or press Alt with an arrow key. |
| `onMove` | `(id: string, to: { before: string \| null; group?: string }) => void` |  | Makes the rows movable while nothing is sorted: drag the handle, or press Alt with an arrow key. |
| `onCreate` | `() => void` |  | Adds a line at the end for a new record. |
| `loading` | `boolean` | `false` | Pale rows at the end: eight while there is nothing yet, three while more are on their way. |
| `onMore` | `() => void` |  | Asks for more rows when the end of the list comes near. Set `loading` until they are there. |
| `empty` | `React.ReactNode` |  | Shown instead of rows when there are none. |
| `labels` | `Partial<{ selectAll, number, selectRow, expand, collapse, options, move, create, nothing, loading, copied, omitted }>` |  | The words inside, for other languages. |

### DataTablePagination

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `page` (required) | `number` |  |  |
| `pageCount` (required) | `number` |  |  |
| `onPageChange` (required) | `(page: number) => void` |  |  |
| `labels` | `Partial<{ page, previous, next }>` | `{ page: (page, count) => `Page ${page} of ${count}`, previous: "Previous", next: "Next" }` | The words inside, for other languages. |

### DataTableTextEditor

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `string` |  |  |
| `label` (required) | `string` |  |  |
| `onSave` (required) | `(value: string) => void` |  |  |
| `done` (required) | `() => void` |  | Closes the editor. Comes from the `edit` function of the column. |
| `align` | `"start" \| "end"` |  | Keep the side of the column. |

## Types

### DataTableColumn<Row>

| Field | Type |  |
| --- | --- | --- |
| `id` (required) | `string` |  |
| `header` (required) | `string` |  |
| `icon` | `React.ReactNode` |  |
| `width` | `number` | Pixels. 180 when left out. The last column takes the space that is left. |
| `align` | `"start" \| "end"` |  |
| `pinned` | `boolean` | Stays in view while the others scroll, as long as that leaves half of the table for them. Put pinned columns first. |
| `from` | `number` | Leaves the column out while the table is narrower than this many pixels. A line below says what is missing. |
| `compare` | `(a: Row, b: Row) => number` | Gives two rows and gets their order, as in `Array.sort`. Leave it out and the column cannot be sorted. |
| `cell` (required) | `(row: Row) => React.ReactNode` |  |
| `actions` | `(row: Row) => React.ReactNode` | Buttons at the end of the cell, shown on hover and while the cell has the focus. |
| `edit` | `(row: Row, done: () => void) => React.ReactNode` | Replaces the cell while it is edited. Call `done` to go back. |
| `text` | `(row: Row) => string` | The cell in words. ⌘C copies it, and screen readers say it. Needed for cells that hold a pill or another control. Left out, it is the text in the cell. Selected rows copy the columns that have it. |
| `footer` | `React.ReactNode` |  |

### DataTableGroup<Row>

| Field | Type |  |
| --- | --- | --- |
| `id` (required) | `string` |  |
| `label` (required) | `React.ReactNode` |  |
| `aside` | `React.ReactNode` | Sits at the end of the group's row, for one short figure. |
| `totals` | `Record<string, React.ReactNode>` | A line under the group's rows with one sum per column, by column id. |
| `rows` (required) | `Row[]` |  |

`DataTableSort` is `{ column: string; direction: "asc" | "desc" } | null`.

### DataTableTree<Row>

| Field | Type |  |
| --- | --- | --- |
| `childrenOf` (required) | `(row: Row) => Row[] \| undefined` |  |
| `expanded` (required) | `ReadonlySet<string>` |  |
| `onExpandedChange` (required) | `(expanded: Set<string>) => void` |  |

### DataTableRowState

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `string` |  |
| `tone` | `"interactive" \| "warning" \| "busy"` |  |

`DataTableLabels` is `typeof english`.

## Samples

### Records

Try the arrow keys, Space, Shift, Enter. Headers sort, the title can be edited, and a pill opens its list.

```tsx
"use client"

import * as React from "react"
import { DataTable, type DataTableSort } from "ordinalui/data-table"
import { orderColumns, useOrders } from "ordinalui/samples/order-columns"

export function DataTableRecordsExample() {
  const [rows, change] = useOrders()
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["WO-1041"]))
  const [sort, setSort] = React.useState<DataTableSort>(null)
  const columns = React.useMemo(() => orderColumns(change), [change])
  return (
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
  )
}
```

### Groups

Each one folds and carries its own subtotal.

```tsx
"use client"

import * as React from "react"
import { DataTable } from "ordinalui/data-table"
import { money, stages } from "ordinalui/samples/data"
import { orderColumns, useOrders } from "ordinalui/samples/order-columns"
import { StageMark } from "ordinalui/samples/order-pills"

export function DataTableGroupsExample() {
  const [all, change] = useOrders()
  const [collapsed, setCollapsed] = React.useState<Set<string>>(new Set())
  const columns = React.useMemo(() => orderColumns(change).filter((column) => column.id !== "stage"), [change])
  const groups = React.useMemo(
    () =>
      (["waiting", "progress", "review"] as const).map((stage) => {
        const rows = all.filter((order) => order.stage === stage)
        return {
          id: stage,
          label: (
            <span className="inline-flex items-center gap-2">
              <StageMark stage={stage} /> {stages[stage].label}
            </span>
          ),
          rows,
          aside: money(rows.reduce((sum, order) => sum + order.total, 0)),
        }
      }),
    [all]
  )
  return (
    <DataTable
      label="Orders by stage"
      columns={columns}
      groups={groups}
      rowId={(order) => order.id}
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
    />
  )
}
```

### Long lists, in a frame

Ten thousand rows; only the ones on screen exist.

```tsx
"use client"

import * as React from "react"
import { DataTable, type DataTableColumn } from "ordinalui/data-table"

export function DataTableLongExample() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const rows = React.useMemo(
    () =>
      Array.from({ length: 10000 }, (_, i) => ({
        id: String(i),
        part: `Part ${String(i + 1).padStart(5, "0")}`,
        shelf: `${"ABCDEF"[i % 6]}${(i % 24) + 1}`,
        stock: (i * 7) % 96,
      })),
    []
  )
  const columns = React.useMemo<DataTableColumn<(typeof rows)[number]>[]>(
    () => [
      {
        id: "part",
        header: "Part",
        width: 240,
        cell: (row) => <span className="font-medium text-foreground">{row.part}</span>,
      },
      { id: "shelf", header: "Shelf", width: 160, cell: (row) => row.shelf },
      { id: "stock", header: "In stock", width: 120, align: "end", cell: (row) => row.stock },
    ],
    []
  )
  return (
    <DataTable
      variant="outline"
      className="max-h-72"
      label="Parts"
      columns={columns}
      rows={rows}
      rowId={(row) => row.id}
      selected={selected}
      onSelectedChange={setSelected}
    />
  )
}
```

### Rows inside rows

A bike, its parts and their parts. Arrow keys on the name open and close a level.

```tsx
"use client"

import * as React from "react"
import { DataTable, type DataTableColumn } from "ordinalui/data-table"
import { money } from "ordinalui/samples/data"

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

export function DataTableNestedExample() {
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
```

### Sums per group

Every group ends with a line of totals, and the table with the sum of them.

```tsx
"use client"

import * as React from "react"
import { DataTable, type DataTableGroup } from "ordinalui/data-table"
import { money, people, type Order } from "ordinalui/samples/data"
import { Face } from "ordinalui/samples/order-pills"
import { orderColumns, useOrders } from "ordinalui/samples/order-columns"

const [ines, tomasz, amara, jonas] = people

export function DataTableTotalsExample() {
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
```

### A table people work in

Drag rows and column edges, right-click a row, edit a name, add a line.

```tsx
"use client"

import * as React from "react"
import {
  Archive02Icon,
  Copy01Icon,
  Delete02Icon,
  PencilEdit02Icon,
} from "@hugeicons/core-free-icons"
import { DataTable } from "ordinalui/data-table"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "ordinalui/dropdown-menu"
import { Icon } from "ordinalui/icon"
import { orders } from "ordinalui/samples/data"
import { orderColumns, useOrders } from "ordinalui/samples/order-columns"

export function DataTableEditingExample() {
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
```

### Pages

For records that come from a server a page at a time.

```tsx
"use client"

import * as React from "react"
import { DataTable, DataTablePagination, type DataTableSort } from "ordinalui/data-table"
import { orderColumns, useOrders } from "ordinalui/samples/order-columns"

export function DataTablePagesExample() {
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
```

### Close together

Rows of 32px with checkboxes, for people who look through records all day. The open one is darker.

```tsx
"use client"

import * as React from "react"
import { DataTable } from "ordinalui/data-table"
import { orderColumns, useOrders } from "ordinalui/samples/order-columns"

export function DataTableCompactExample() {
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
```

### Little room

Columns step aside as the table gets narrower, and a line says which ones are missing.

```tsx
"use client"

import * as React from "react"
import { DataTable } from "ordinalui/data-table"
import { orderColumns, useOrders } from "ordinalui/samples/order-columns"

export function DataTableNarrowExample() {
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
```

### No rows

Either nothing exists yet or the filter hides it. Say which of the two, and offer a way on.

```tsx
"use client"

import * as React from "react"
import { Button } from "ordinalui/button"
import { DataTable } from "ordinalui/data-table"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "ordinalui/empty"
import { orderColumns, useOrders } from "ordinalui/samples/order-columns"

export function DataTableEmptyExample() {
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
```

### Loading

Pale rows keep the place. Once there are rows, three more at the end say that others are on their way.

```tsx
"use client"

import * as React from "react"
import { DataTable, type DataTableColumn } from "ordinalui/data-table"
import { money, orders, type Order } from "ordinalui/samples/data"

const columns: DataTableColumn<Order>[] = [
  {
    id: "title",
    header: "Order",
    width: 280,
    cell: (order) => <span className="truncate font-medium">{order.title}</span>,
    text: (order) => order.title,
  },
  {
    id: "customer",
    header: "Customer",
    width: 180,
    cell: (order) => <span className="truncate">{order.customer}</span>,
    text: (order) => order.customer,
  },
  {
    id: "total",
    header: "Total",
    width: 110,
    align: "end",
    cell: (order) => money(order.total),
    text: (order) => String(order.total),
  },
]

export function DataTableLoadingExample() {
  const [count, setCount] = React.useState(0)
  const [loading, setLoading] = React.useState(true)
  const rows = Array.from({ length: count }, (_, i) => ({ ...orders[i % orders.length], id: `WO-${1042 - i}` }))
  const more = () => count < 60 && setLoading(true)
  React.useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => {
      setCount((count) => count + 20)
      setLoading(false)
    }, 1200)
    return () => clearTimeout(timer)
  }, [loading])
  return (
    <DataTable
      label="Orders, loaded in steps"
      className="max-h-72"
      columns={columns}
      rows={rows}
      rowId={(order) => order.id}
      loading={loading}
      onMore={more}
    />
  )
}
```

### Saving and copying

A row turns a small wheel while it is saved. ⌘C copies the cell, or the selected rows.

```tsx
"use client"

import * as React from "react"
import { DataTable, type DataTableColumn } from "ordinalui/data-table"
import { money, orders, type Order } from "ordinalui/samples/data"

const columns: DataTableColumn<Order>[] = [
  {
    id: "title",
    header: "Order",
    width: 280,
    cell: (order) => <span className="truncate font-medium">{order.title}</span>,
    text: (order) => order.title,
  },
  {
    id: "customer",
    header: "Customer",
    width: 180,
    cell: (order) => <span className="truncate">{order.customer}</span>,
    text: (order) => order.customer,
  },
  {
    id: "total",
    header: "Total",
    width: 110,
    align: "end",
    cell: (order) => money(order.total),
    text: (order) => String(order.total),
  },
]

export function DataTableSavingExample() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["WO-1041", "WO-1040"]))
  return (
    <DataTable
      label="Orders being saved"
      columns={columns}
      rows={orders.slice(0, 4)}
      rowId={(order) => order.id}
      selected={selected}
      onSelectedChange={setSelected}
      rowState={(order) => (order.id === "WO-1042" ? { label: "Saving", tone: "busy" } : undefined)}
    />
  )
}
```
