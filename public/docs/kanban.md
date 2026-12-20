# Board

Columns of cards, one column per stage.

```tsx
import {
  Board,
  KanbanColumn,
  KanbanColumnHeader,
  KanbanColumnContent,
  KanbanCard,
  KanbanCardHeader,
  KanbanCardTitle,
  KanbanCardFields,
  KanbanCardFooter,
  KanbanCardMedia,
  KanbanColumnEmpty,
  KanbanColumnGhosts,
} from "ordinalui/kanban"
```

## Do

- Use it when people move work through stages.
- Set `onMove` and give every card a `value`. The keyboard works then, too.
- Put the pills in the same order on every card, so that people compare them without reading.

## Avoid

- More than three fields on a card. The rest is in the record.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Space` | Lifts the card. |
| `←` `→` `↑` `↓` | Moves it. |
| `Space` `Enter` | Puts it down. |
| `Esc` | Puts it back. |
| `Enter` | Opens the card when it is not lifted. |

## Accessibility

- A card needs an `aria-label`. Every move is read out with the column and the place.

## Parts

- `Board`: A row of 320px columns that scrolls sideways. With `onMove`, cards that have a `value` can be moved between columns that have one: with the mouse, after a short hold on a touch screen, or with the keyboard. Takes everything `<div>` takes.
- `KanbanColumn`: `value` makes it a place cards can be moved to, named by its `aria-label`. If you move cards yourself, set `data-drop` while one is over the column. Takes everything `<section>` takes.
- `KanbanColumnHeader`: Takes everything `<header>` takes.
- `KanbanColumnContent`: Takes everything `<div>` takes.
- `KanbanCard`: With a `value` the card can be moved; its `aria-label` is how screen readers call it. `onOpen` runs on a click and on Enter, but not for the buttons inside. `size="md"` gives a card for a pipeline more air. Takes everything `Card` takes.
- `KanbanCardHeader`: The reference on the left, the owner on the right. Takes everything `<div>` takes.
- `KanbanCardTitle`: Up to two lines, or one with `lines={1}`. `actions` sit at the end, such as a menu. Takes everything `<div>` takes.
- `KanbanCardFields`: Values without labels. `stack` gives each its own 32px row, `row` wraps them as pills, 4px apart. Takes everything `<div>` takes.
- `KanbanCardFooter`: One small line at the end, for what is read last. Takes everything `<div>` takes.
- `KanbanCardMedia`: A picture or a map across the top of a card. Make it the first child. Takes everything `<div>` takes.
- `KanbanColumnEmpty`: The landing place in an empty column. It opens up while a card is over the column. Takes everything `<div>` takes.
- `KanbanColumnGhosts`: Placeholder cards for a board without any records. They settle into place while the pointer is over the board. Takes everything `<div>` takes.

### Board

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `onMove` | `(id: string, target: CardTarget) => void` |  |  |
| `labels` | `Partial<{ instructions, lifted, moved, dropped, cancelled, card }>` |  | The words inside, for other languages. |

### KanbanColumn

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` | `string` |  |  |

### KanbanColumnHeader

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `name` (required) | `string` |  |  |
| `count` | `number` |  |  |
| `actions` | `React.ReactNode` |  |  |

### KanbanCard

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "subtle" \| "outline" \| "dashed" \| "floating"` | `"default"` | `subtle`: A pale ground without a line. For cards that are less important than what is around them. `outline`: Only the line. `dashed`: A place that can be filled. The line is darker, because half of it is missing. `floating`: With a shadow. Only for cards that float over a canvas or a picture. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"sm"` | The inner margin, 10, 12 or 16px, and corners that belong to it. `xs` and `sm` are for boards and lists. |
| `value` | `string` |  |  |
| `onOpen` | `() => void` |  |  |

### KanbanCardHeader

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `reference` (required) | `React.ReactNode` |  |  |

### KanbanCardTitle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `leading` | `React.ReactNode` |  | An icon in front of the title, such as the stage. |
| `actions` | `React.ReactNode` |  |  |
| `lines` | `1 \| 2` | `2` |  |

### KanbanCardFields

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `layout` | `"row" \| "stack"` | `"row"` | `stack` gives every field a line. |

### KanbanColumnGhosts

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `cards` | `number[]` | `[2, 3, 2]` | How many lines each card has. |
| `column` | `number` | `0` | The position of the column, so the columns follow one another. |

## Types

### CardTarget

| Field | Type |  |
| --- | --- | --- |
| `column` (required) | `string` |  |
| `before` (required) | `string \| null` |  |

## Samples

### Columns

Cards say just enough to choose the next one, and what can be changed is a pill. Drag a card, or press space on it and use the arrow keys.

```tsx
"use client"

import * as React from "react"
import { Add01Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import {
  Board,
  type CardTarget,
  KanbanCard,
  KanbanCardFields,
  KanbanCardHeader,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnEmpty,
  KanbanColumnHeader,
} from "ordinalui/kanban"
import { orders, stages, type Order, type Stage } from "ordinalui/samples/data"
import { CustomerPill, DuePill, PersonPill, StageMark } from "ordinalui/samples/order-pills"

export function KanbanBoardExample() {
  const [list, setList] = React.useState(orders)
  const change = (id: string, patch: Partial<Order>) =>
    setList((list) => list.map((order) => (order.id === id ? { ...order, ...patch } : order)))
  const move = (id: string, { column, before }: CardTarget) =>
    setList((list) => {
      const card = { ...list.find((order) => order.id === id)!, stage: column as Stage }
      const rest = list.filter((order) => order.id !== id)
      const at = before ? rest.findIndex((order) => order.id === before) : rest.length
      return rest.toSpliced(at, 0, card)
    })
  return (
    <div className="h-128 overflow-hidden rounded-3xl border bg-background py-4">
      <Board onMove={move}>
        {(Object.keys(stages) as Stage[]).map((stage) => {
          const cards = list.filter((order) => order.stage === stage)
          return (
            <KanbanColumn key={stage} value={stage} aria-label={stages[stage].label}>
              <KanbanColumnHeader
                icon={<StageMark stage={stage} />}
                name={stages[stage].label}
                count={cards.length}
                actions={
                  <>
                    <Button variant="ghost" size="icon-sm" aria-label="More">
                      <Icon icon={MoreHorizontalIcon} />
                    </Button>
                    <Button variant="ghost" size="icon-sm" aria-label={`New in ${stages[stage].label}`}>
                      <Icon icon={Add01Icon} />
                    </Button>
                  </>
                }
              />
              <KanbanColumnContent>
                {cards.length === 0 && <KanbanColumnEmpty>Drop it here</KanbanColumnEmpty>}
                {cards.map((order) => (
                  <KanbanCard key={order.id} value={order.id} aria-label={order.title}>
                    <KanbanCardHeader reference={order.id}>
                      <PersonPill compact order={order} onChange={(patch) => change(order.id, patch)} />
                    </KanbanCardHeader>
                    <KanbanCardTitle>{order.title}</KanbanCardTitle>
                    <KanbanCardFields>
                      <CustomerPill order={order} onChange={(patch) => change(order.id, patch)} />
                      <DuePill order={order} onChange={(patch) => change(order.id, patch)} />
                    </KanbanCardFields>
                  </KanbanCard>
                ))}
              </KanbanColumnContent>
            </KanbanColumn>
          )
        })}
      </Board>
    </div>
  )
}
```

### Pictures, and a column without cards

A column lights up while a card is over it.

```tsx
import { Camera01Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Icon } from "ordinalui/icon"
import {
  Board,
  KanbanCard,
  KanbanCardFields,
  KanbanCardHeader,
  KanbanCardMedia,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnEmpty,
  KanbanColumnHeader,
} from "ordinalui/kanban"
import { orders, type Order } from "ordinalui/samples/data"
import { Hills } from "ordinalui/samples/hills"
import { CustomerPill } from "ordinalui/samples/order-pills"

const card = (order: Order) => (
  <>
    <KanbanCardHeader reference={order.id}>
      <Avatar size="xs" color={order.person.color} aria-label={order.person.name}>
        <AvatarFallback>{order.person.initials}</AvatarFallback>
      </Avatar>
    </KanbanCardHeader>
    <KanbanCardTitle>{order.title}</KanbanCardTitle>
    <KanbanCardFields>
      <CustomerPill order={order} />
    </KanbanCardFields>
  </>
)

export function KanbanPicturesExample() {
  return (
    <div className="h-96 overflow-hidden rounded-3xl border bg-background py-4">
      <Board>
        <KanbanColumn aria-label="Came in">
          <KanbanColumnHeader name="Came in" count={2} />
          <KanbanColumnContent>
            <KanbanCard>
              <KanbanCardMedia>
                <Hills seed={4} />
              </KanbanCardMedia>
              {card(orders[0])}
            </KanbanCard>
            <KanbanCard>
              <KanbanCardMedia>
                <Icon icon={Camera01Icon} />
              </KanbanCardMedia>
              {card(orders[1])}
            </KanbanCard>
          </KanbanColumnContent>
        </KanbanColumn>
        <KanbanColumn aria-label="Test ride" data-drop="">
          <KanbanColumnHeader name="Test ride" count={0} />
          <KanbanColumnContent>
            <KanbanColumnEmpty>Drop it here</KanbanColumnEmpty>
          </KanbanColumnContent>
        </KanbanColumn>
      </Board>
    </div>
  )
}
```

### A board without records

Pale cards show what it will look like and settle when the pointer comes near.

```tsx
import { Button } from "ordinalui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "ordinalui/empty"
import { Board, KanbanColumn, KanbanColumnGhosts, KanbanColumnHeader } from "ordinalui/kanban"

export function KanbanFirstUseExample() {
  return (
    <div className="group/ghost relative h-96 overflow-hidden rounded-3xl border bg-background py-4">
      <Board>
        {["Waiting", "In progress", "Ready"].map((name, i) => (
          <KanbanColumn key={name} aria-label={name}>
            <KanbanColumnHeader name={name} count={0} />
            <KanbanColumnGhosts
              column={i}
              cards={
                [
                  [2, 3, 2],
                  [3, 2],
                  [2, 2],
                ][i]
              }
            />
          </KanbanColumn>
        ))}
      </Board>
      <Empty className="pointer-events-none absolute inset-x-0 bottom-6">
        <EmptyHeader>
          <EmptyTitle>No orders yet</EmptyTitle>
          <EmptyDescription>The first one lands under “Waiting”.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="pointer-events-auto">
          <Button size="sm">Add an order</Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
```

### Larger cards that open

Enter or a click opens the card, the menu in its corner stays a menu of its own.

```tsx
"use client"

import * as React from "react"
import { MoreHorizontalIcon, PencilEdit02Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "ordinalui/dropdown-menu"
import { Icon } from "ordinalui/icon"
import {
  Board,
  KanbanCard,
  KanbanCardFields,
  KanbanCardFooter,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnHeader,
} from "ordinalui/kanban"
import { money, orders, stages } from "ordinalui/samples/data"
import { CustomerPill, StageMark } from "ordinalui/samples/order-pills"

export function KanbanOpenExample() {
  const [opened, setOpened] = React.useState<string>()
  return (
    <div className="h-80 overflow-hidden rounded-3xl border bg-background py-4">
      <Board>
        {(["waiting", "progress"] as const).map((stage) => {
          const own = orders.filter((order) => order.stage === stage).slice(0, 2)
          return (
            <KanbanColumn key={stage} aria-label={stages[stage].label}>
              <KanbanColumnHeader icon={<StageMark stage={stage} />} name={stages[stage].label} count={own.length} />
              <KanbanColumnContent>
                {own.map((order) => (
                  <KanbanCard key={order.id} size="md" aria-label={order.title} onOpen={() => setOpened(order.id)}>
                    <KanbanCardTitle
                      lines={1}
                      actions={
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={<Button variant="muted" size="icon-xs" aria-label={`More for ${order.title}`} />}
                          >
                            <Icon icon={MoreHorizontalIcon} />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Icon icon={PencilEdit02Icon} /> Rename
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      }
                    >
                      {order.title}
                    </KanbanCardTitle>
                    <KanbanCardFields>
                      <CustomerPill order={order} />
                    </KanbanCardFields>
                    <KanbanCardFooter>{opened === order.id ? "Opened" : money(order.total)}</KanbanCardFooter>
                  </KanbanCard>
                ))}
              </KanbanColumnContent>
            </KanbanColumn>
          )
        })}
      </Board>
    </div>
  )
}
```
