# Table

A plain table for short lists. For records, use the data table.

```tsx
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  TableNewEntryBadge,
} from "ordinalui/table"
```

## Do

- Use it for short lists people read.
- Choose `density` by what is in it: `compact` for numbers, `roomy` for two lines or a picture.
- Frame a table that stands alone with `variant="outline"`. On a page or a card it needs no frame.
- `numeric` sets numbers to the end in figures of equal width.
- `fold` hides a column that is not needed on small screens.
- Start a row that adds a record with `TableNewEntryBadge`.

## Avoid

- Records people sort or edit. That is the `data-table`.

## Parts

- `Table`: A plain table for settings pages, documents and short lists. For records with selection and editing, use DataTable. There are no lines in it: every row has a soft ground with round corners and stands 1px from the next one. Takes everything `<table>` takes.
- `TableHeader`: The names of the columns, small and grey. They have no ground. Takes everything `<thead>` takes.
- `TableBody`: Takes everything `<tbody>` takes.
- `TableFooter`: Counts and totals. They have no ground either, so nobody takes them for one more record. Takes everything `<tfoot>` takes.
- `TableRow`: Takes everything `<tr>` takes.
- `TableHead`: Takes everything `<th>` takes.
- `TableCell`: Takes everything `<td>` takes.
- `TableCaption`: What the table shows, in a grey line under it. Screen readers read it first. Takes everything `<caption>` takes.
- `TableNewEntryBadge`: The plus at the start of the row that adds a record. Takes everything `<span>` takes.

### Table

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline"` | `"default"` | `outline` puts a frame around it, 4px from the rows. |
| `density` | `"compact" \| "default" \| "roomy"` | `"default"` | Rows of 32, 38 or 48px. They grow with what is in them. `compact`: 32px, to get as many rows as possible on the page. `default`: 38px. `roomy`: 48px, for settings and for rows with a control. |

### TableRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "ghost"` | `"default"` | `ghost` has no ground until the pointer is on it, for the row that adds a record. |

### TableHead

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `width` | `"fit" \| "fill" \| "date" \| "status" \| "amount"` |  | `fit` is as narrow as its content, `fill` takes the rest. A `date` is at least 112px wide, `status` and `amount` 128px. `fit`: As narrow as its content. For checkboxes, icons and menus. `fill`: Takes what is left, and long text breaks into lines. For the name, which is also a little stronger. |
| `fold` | `"sm" \| "md" \| "lg" \| "xl" \| "2xl" \| "3xl"` |  | Leaves the column out while the table is narrower than this. Set it on the head and on every cell. |
| `numeric` | `boolean` |  | Right-aligned, with digits of equal width. |

### TableCell

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `width` | `"fit" \| "fill" \| "date" \| "status" \| "amount"` |  | `fit` is as narrow as its content, `fill` takes the rest. A `date` is at least 112px wide, `status` and `amount` 128px. `fit`: As narrow as its content. For checkboxes, icons and menus. `fill`: Takes what is left, and long text breaks into lines. For the name, which is also a little stronger. |
| `fold` | `"sm" \| "md" \| "lg" \| "xl" \| "2xl" \| "3xl"` |  | Leaves the column out while the table is narrower than this. Set it on the head and on every cell. |
| `numeric` | `boolean` |  | Right-aligned, with digits of equal width. |
| `muted` | `boolean` |  | Grey, for what is read second. |

## Samples

### Plain

For settings and short lists, without selection or editing.

```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "ordinalui/table"
import { orders, people } from "ordinalui/samples/data"

export function TablePlainExample() {
  return (
    <Table className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Person</TableHead>
          <TableHead width="status">Role</TableHead>
          <TableHead width="amount" numeric>
            Orders
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map((person) => (
          <TableRow key={person.id}>
            <TableCell width="fill">{person.name}</TableCell>
            <TableCell muted>{person.role}</TableCell>
            <TableCell numeric>{orders.filter((order) => order.person === person).length}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```

### With a sum and a caption

The caption says what the numbers are about, also to people who cannot see the page.

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "ordinalui/table"
import { money, orders } from "ordinalui/samples/data"

export function TableTotalsExample() {
  const rows = orders.slice(0, 4)
  return (
    <Table className="max-w-xl">
      <TableCaption>Orders due this week, before tax</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Order</TableHead>
          <TableHead width="status">Customer</TableHead>
          <TableHead width="amount" numeric>
            Total
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((order) => (
          <TableRow key={order.id}>
            <TableCell width="fill">{order.title}</TableCell>
            <TableCell muted>{order.customer}</TableCell>
            <TableCell numeric>{money(order.total)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell numeric>{money(rows.reduce((sum, order) => sum + order.total, 0))}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
```

### In a frame

For a table that stands alone, such as a list of prices. The rows keep 4px to it.

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "ordinalui/table"
import { money } from "ordinalui/samples/data"

export function TableFrameExample() {
  const rows = [
    ["Standard", "2 days", 89],
    ["Express", "Same day", 129],
    ["Fleet", "By contract", 64],
  ] as const
  return (
    <Table variant="outline">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Service</TableHead>
          <TableHead width="status">Ready</TableHead>
          <TableHead width="amount" numeric>
            Price
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(([name, ready, price]) => (
          <TableRow key={name}>
            <TableCell width="fill">{name}</TableCell>
            <TableCell muted>{ready}</TableCell>
            <TableCell numeric>{money(price)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Average</TableCell>
          <TableCell numeric>{money(94)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
```

### In a narrow place

Columns that matter less leave first. The name takes what is left and breaks into lines.

```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "ordinalui/table"
import { money, orders } from "ordinalui/samples/data"
import { DuePill, StagePill } from "ordinalui/samples/order-pills"

export function TableFoldExample() {
  return (
    <div className="max-w-full resize-x overflow-auto" style={{ width: "26rem" }}>
      <Table variant="outline">
        <TableHeader>
          <TableRow>
            <TableHead width="fill">Order</TableHead>
            <TableHead numeric>Total</TableHead>
            <TableHead width="status" fold="md">
              Stage
            </TableHead>
            <TableHead width="date" fold="lg">
              Due
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.slice(0, 4).map((order) => (
            <TableRow key={order.id}>
              <TableCell width="fill">{order.title}</TableCell>
              <TableCell numeric>{money(order.total)}</TableCell>
              <TableCell fold="md">
                <StagePill order={order} />
              </TableCell>
              <TableCell fold="lg">
                <DuePill order={order} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
```

### Open and selected

The row whose record is open is a little darker. Rows that are ticked are blue.

```tsx
"use client"

import * as React from "react"
import { Checkbox } from "ordinalui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "ordinalui/table"
import { orders } from "ordinalui/samples/data"
import { PersonPill, StagePill } from "ordinalui/samples/order-pills"

export function TableSelectionExample() {
  const [open, setOpen] = React.useState("WO-1042")
  const [picked, setPicked] = React.useState(["WO-1040", "WO-1039"])
  return (
    <Table className="max-w-2xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fit">
            <span className="sr-only">Select</span>
          </TableHead>
          <TableHead width="fill">Order</TableHead>
          <TableHead>Mechanic</TableHead>
          <TableHead>Stage</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.slice(0, 5).map((order) => {
          const on = picked.includes(order.id)
          return (
            <TableRow
              key={order.id}
              aria-current={order.id === open || undefined}
              data-state={on ? "selected" : undefined}
            >
              <TableCell width="fit">
                <Checkbox
                  size="sm"
                  checked={on}
                  onCheckedChange={() => setPicked(on ? picked.filter((id) => id !== order.id) : [...picked, order.id])}
                  aria-label={order.title}
                />
              </TableCell>
              <TableCell width="fill">
                <button
                  type="button"
                  onClick={() => setOpen(order.id)}
                  className="cursor-pointer rounded-xs text-start font-medium focus-glow"
                >
                  {order.title}
                </button>
              </TableCell>
              <TableCell>
                <PersonPill order={order} />
              </TableCell>
              <TableCell>
                <StagePill order={order} />
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
```

### With a row that adds one

It has no ground of its own, so nobody takes it for a record.

```tsx
"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableNewEntryBadge,
  TableRow,
} from "ordinalui/table"

export function TableAddingExample() {
  const [prices, setPrices] = React.useState([
    ["Puncture, front wheel", "€18"],
    ["Puncture, rear wheel", "€24"],
    ["New brake pads", "€32"],
  ])
  return (
    <Table className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Work</TableHead>
          <TableHead numeric>Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {prices.map(([work, price], index) => (
          <TableRow key={index}>
            <TableCell width="fill">{work}</TableCell>
            <TableCell numeric>{price}</TableCell>
          </TableRow>
        ))}
        <TableRow variant="ghost">
          <TableCell colSpan={2} className="p-0! text-muted-foreground">
            <button
              type="button"
              onClick={() => setPrices([...prices, ["New price", "€0"]])}
              className="flex h-9.5 w-full cursor-pointer items-center gap-2 rounded-lg px-3 focus-line"
            >
              <TableNewEntryBadge />
              Add a price
            </button>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
```

### Close together

32px rows, for numbers that people compare from top to bottom.

```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "ordinalui/table"
import { money } from "ordinalui/samples/data"

export function TableCompactExample() {
  return (
    <Table density="compact" className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Part</TableHead>
          <TableHead numeric>In stock</TableHead>
          <TableHead numeric>Used a week</TableHead>
          <TableHead numeric>Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {(
          [
            ["Brake pads", 42, 11, 32],
            ["Chain, 11 speed", 9, 4, 48],
            ["Inner tube, 28 inch", 118, 26, 8],
            ["Rim tape", 64, 13, 5],
          ] as const
        ).map(([name, stock, used, price]) => (
          <TableRow key={name}>
            <TableCell width="fill">{name}</TableCell>
            <TableCell numeric>{stock}</TableCell>
            <TableCell numeric>{used}</TableCell>
            <TableCell numeric>{money(price)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```

### With room

48px rows, for a page of settings with a control in every row.

```tsx
import { Switch } from "ordinalui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "ordinalui/table"

export function TableRoomyExample() {
  return (
    <Table density="roomy" className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Message</TableHead>
          <TableHead>Sent</TableHead>
          <TableHead width="fit">On</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          ["Your bike is ready", "When the order is done"],
          ["Reminder", "Two days before"],
          ["Yearly service", "Eleven months later"],
        ].map(([name, when], i) => (
          <TableRow key={name}>
            <TableCell width="fill">{name}</TableCell>
            <TableCell muted>{when}</TableCell>
            <TableCell width="fit">
              <Switch size="sm" defaultChecked={i < 2} aria-label={name} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```
