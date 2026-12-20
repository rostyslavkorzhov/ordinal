# Item

A row with media, text and actions.

```tsx
import {
  ItemGroup,
  ItemSeparator,
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  ItemHeader,
  ItemFooter,
} from "ordinalui/item"
```

## Do

- Use it for a handful of things that each have an action.

## Avoid

- Many records. That is a `data-list` or a `data-table`.

## Accessibility

- Inside `ItemGroup`, with `role="list"`, each one is counted.

## Parts

- `ItemGroup`: A list, and the items in it say so. With another `role` it is only a column with the right distances. Takes everything `<div>` takes.
- `ItemSeparator`: A line between two groups of items. Single items need none, they have their own ground or their own distance. Takes everything `Separator` takes.
- `Item`: One row: media, text, actions. Pass `render` to make all of it a link or a button. Takes everything `<div>` takes.
- `ItemMedia`: What stands in front, in the middle of the height. If the description has two lines, it stays with the first. Takes everything `<div>` takes.
- `ItemContent`: The text, one line below the other. It takes the room that is left, a second one only what it needs. Takes everything `<div>` takes.
- `ItemTitle`: Takes everything `<div>` takes.
- `ItemDescription`: Two lines at most. Takes everything `<p>` takes.
- `ItemActions`: Takes everything `<div>` takes.
- `ItemHeader`: Takes everything `<div>` takes.
- `ItemFooter`: Takes everything `<div>` takes.

### ItemGroup

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `role` | `AriaRole` | `"list"` |  |

### Item

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "muted"` | `"default"` | `muted` is a row like in a table, `outline` a card of its own. |
| `size` | `"default" \| "sm" \| "xs"` | `"default"` | `xs` is for popups. |

### ItemMedia

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "icon" \| "image"` | `"default"` | `default`: An avatar, a checkbox or anything else with a size of its own. `icon`: An icon on a grey tile. `image`: A picture that fills its square. |

## Samples

### Cards and rows

An outlined item stands alone. Muted ones are rows, 1px apart like in a table.

```tsx
"use client"

import * as React from "react"
import { ArrowRight01Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "ordinalui/item"

export function ItemVariantsExample() {
  const [open, setOpen] = React.useState("Price list 2026")
  return (
    <div className="flex max-w-md flex-col gap-4">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <Icon icon={Wrench01Icon} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Service checklist</ItemTitle>
          <ItemDescription>24 points, changed in June</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Open
          </Button>
        </ItemActions>
      </Item>
      <ItemGroup>
        {["Price list 2026", "Opening hours", "Rental contract"].map((name) => (
          <Item
            key={name}
            variant="muted"
            size="sm"
            render={<button type="button" aria-current={name === open || undefined} onClick={() => setOpen(name)} />}
          >
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
            </ItemContent>
            <ItemActions>
              <Icon flip icon={ArrowRight01Icon} className="size-4 text-muted-foreground" />
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}
```

### With a state on its own

One line, an icon and a short badge, for lists without columns.

```tsx
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Badge } from "ordinalui/badge"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "ordinalui/item"
import { people } from "ordinalui/samples/data"

const [, , , jonas] = people

export function ItemStatusExample() {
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
```

### With a header and a footer

Both run across the whole width, above and below the usual row.

```tsx
import { File01Icon, Invoice01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "ordinalui/item"
import { Text } from "ordinalui/typography"

export function ItemFrameExample() {
  return (
    <ItemGroup className="max-w-md">
      <Item variant="outline">
        <ItemHeader>
          <Text size="xs" tone="muted">
            Riverside School
          </Text>
          <Badge variant="success">Signed</Badge>
        </ItemHeader>
        <ItemMedia variant="icon">
          <Icon icon={File01Icon} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Contract for 14 school bikes</ItemTitle>
          <ItemDescription>Yearly check, parts at the list price</ItemDescription>
        </ItemContent>
        <ItemFooter>
          <Text size="xs" tone="muted">
            Ends on 30 November
          </Text>
          <Button variant="link" size="xs">
            Open
          </Button>
        </ItemFooter>
      </Item>
      <ItemSeparator />
      <Item size="sm">
        <ItemMedia variant="icon">
          <Icon icon={Invoice01Icon} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Invoice 2026-118</ItemTitle>
        </ItemContent>
      </Item>
    </ItemGroup>
  )
}
```
