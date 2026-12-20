# Sortable

A list people put in order by dragging, or with the keyboard.

```tsx
import { Sortable, SortableItem, SortableHandle } from "ordinalui/sortable"
```

## Do

- Use it for short lists with an order of their own.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Space` | Lifts the row and puts it down. |
| `↑` `↓` | Moves it. |
| `Esc` | Puts it back. |

## Accessibility

- Every row needs a `label`. Moves are read out.

## Parts

- `Sortable`: A list people put in order, by dragging the handle or with the keyboard. `items` are the ids in their current order; `onReorder` gets the new order once the item is dropped. A grey field shows where it will land. Takes everything `<ul>` takes.
- `SortableItem`: One item, with the looks of a menu row. `label` is what the handle is called for screen readers. Takes everything `<li>` takes.
- `SortableHandle`: The grip: a short bar. It shows while the pointer is over the item; with `always` it stays visible. Takes everything `<button>` takes.

### Sortable

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `items` (required) | `string[]` |  |  |
| `onReorder` (required) | `(items: string[]) => void` |  |  |
| `layout` | `"vertical" \| "horizontal"` | `"vertical"` | `horizontal` is a single row, such as the columns of a board. |
| `disabled` | `boolean` | `false` |  |
| `labels` | `Partial<{ instructions, lifted, moved, dropped, cancelled }>` |  | The words inside, for other languages. |

### SortableItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `string` |  |  |
| `label` | `string` |  |  |
| `disabled` | `boolean` | `false` | It cannot be picked up. The others still move around it. |

### SortableHandle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `always` | `boolean` | `false` |  |

## Samples

### Put them in order

Drag the handle, or pick a line up with Space and move it with the arrow keys.

```tsx
"use client"

import * as React from "react"
import { Sortable, SortableHandle, SortableItem } from "ordinalui/sortable"

export function SortableListExample() {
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
```

### In a row

The same for what stands side by side, such as the columns of a board. The arrow keys follow the row.

```tsx
"use client"

import * as React from "react"
import { Sortable, SortableHandle, SortableItem } from "ordinalui/sortable"
import { stages } from "ordinalui/samples/data"
import { StageMark } from "ordinalui/samples/order-pills"

export function SortableRowExample() {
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
```
