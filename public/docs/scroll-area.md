# Scroll area

A part of the page that scrolls by itself and shows that there is more.

```tsx
import { ScrollArea, ScrollBar } from "ordinalui/scroll-area"
```

## Do

- Use it for a list inside a page. The page itself scrolls without it.

## Accessibility

- People can scroll it with the arrow keys once it has the focus.

## Parts

- `ScrollArea`: `hint="fade"` dissolves the edge that still has content behind it, `hint="edge"` draws a thin line there. `buttons` adds arrows that scroll while you hold them. `hideScrollbar` is for rows of tabs and cards. Takes everything `Base UI ScrollArea.Root` takes.
- `ScrollBar`: The thin bar. ScrollArea brings it along; take it only for an area you put together yourself. Takes everything `Base UI ScrollArea.Scrollbar` takes.

### ScrollArea

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `viewportClassName` | `string` |  | Classes for the part that scrolls, such as its height or inner margin. |
| `orientation` | `"vertical" \| "horizontal" \| "both"` | `"vertical"` |  |
| `hint` | `"fade" \| "edge"` |  |  |
| `hideScrollbar` | `boolean` | `false` |  |
| `buttons` | `boolean` | `false` |  |
| `labels` | `Partial<{ up, down, left, right }>` |  | The names of the arrows. |

### ScrollBar

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"vertical"` | Whether the scrollbar controls vertical or horizontal scroll. |

## Samples

### Scrolls inside a page

The ends fade, so it is clear that there is more.

```tsx
import { ScrollArea } from "ordinalui/scroll-area"
import { orders } from "ordinalui/samples/data"

export function ScrollAreaFadeExample() {
  return (
    <ScrollArea hint="fade" className="h-40 w-full max-w-72 rounded-xl border">
      <ul className="flex flex-col gap-2 p-4 text-sm">
        {orders.map((order) => (
          <li key={order.id} className="truncate">
            {order.title}
          </li>
        ))}
      </ul>
    </ScrollArea>
  )
}
```
