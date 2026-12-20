# Data list

The records of a table one under the other, for phones and narrow panels.

```tsx
import { DataList, DataListRow } from "ordinalui/data-list"
```

## Do

- Take it instead of the `data-table` below 640px, with the same `rowId` and groups.
- Put it into something that scrolls, such as `PageBody`. It does not scroll by itself.
- Use `density="compact"` next to an open record, with `rowHeight={36}` on the list.
- Mark the record that is open with `current`, and the ones that are ticked with `selected`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` | Runs it. |

## Parts

- `DataList`: The same records as a DataTable, one under the other: for phones, narrow panels and lists that read like an inbox. In a long list the browser skips the rows that are out of view, so a few thousand of them are fine. Takes everything `<div>` takes.
- `DataListRow`: One record on its own ground: a mark, the title with a quiet line below it, and up to two values at the end. With `density="compact"` everything stands in one line of 36px, and the pills at the end go in as children. Takes everything `<div>` takes.

### DataList

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | What the list shows, for screen readers. |
| `rows` | `Row[]` |  |  |
| `groups` | `DataListGroup<Row>[]` |  |  |
| `rowId` (required) | `(row: Row) => string` |  | What tells the rows apart. Keep it stable, or rows lose their state. |
| `renderRow` (required) | `(row: Row) => React.ReactNode` |  | Return a DataListRow. |
| `rowHeight` | `number` | `44` | The height of a row in pixels. All rows are the same, so long lists only draw what is visible. |
| `collapsed` | `ReadonlySet<string>` |  | The groups that are folded, by `id`. |
| `onCollapsedChange` | `(collapsed: Set<string>) => void` |  |  |
| `level` | `2 \| 3 \| 4 \| 5 \| 6` |  | The level of the headings of the groups, for the outline of the page. Right under the title of a page it is 2. |
| `empty` | `React.ReactNode` | `"Nothing here yet"` | What stands there when no row is left. |

### DataListRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `density` | `"default" \| "compact"` | `"default"` | `compact` is one line of 36px. The title is the strongest thing in it. Pass `rowHeight={36}` to the list, too. |
| `media` | `React.ReactNode` |  | What stands before the title: a face, a checkbox, a number. |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `value` | `React.ReactNode` |  |  |
| `note` | `React.ReactNode` |  |  |
| `unread` | `boolean` | `false` | A dot and a stronger title. |
| `current` | `boolean` | `false` | The row whose record is open. It is a little darker. |
| `selected` | `boolean` | `false` | A row that is ticked. It is blue. |
| `onOpen` | `() => void` |  | Runs on a click and on Enter. |

## Types

### DataListGroup<Row>

| Field | Type |  |
| --- | --- | --- |
| `id` (required) | `string` |  |
| `label` (required) | `React.ReactNode` |  |
| `icon` | `React.ReactNode` |  |
| `aside` | `React.ReactNode` | Small words at the end of the band: a sum, a date. |
| `actions` | `React.ReactNode` | Small buttons at the end of the band. |
| `rows` (required) | `Row[]` |  |

## Samples

### A long list of records

The same groups as a table, with one or two lines per record instead of columns.

```tsx
"use client"

import * as React from "react"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { DataList, DataListRow } from "ordinalui/data-list"
import { day, money, orders, stages } from "ordinalui/samples/data"
import { StageMark } from "ordinalui/samples/order-pills"

export function DataListGroupsExample() {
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
```
