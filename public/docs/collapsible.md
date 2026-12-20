# Collapsible

One part of a page that opens and closes.

```tsx
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "ordinalui/collapsible"
```

## Do

- Say in the title what is inside: "3 earlier orders".

## Avoid

- Several in a row. That is an `accordion`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Space` `Enter` | Turns it on or off. |

## Parts

- `Collapsible`: Takes everything `Base UI Collapsible.Root` takes.
- `CollapsibleTrigger`: Takes everything `Base UI Collapsible.Trigger` takes.
- `CollapsibleContent`: Opens over 250ms and closes over 150ms, while the content fades in from a 2px blur. Takes everything `Base UI Collapsible.Panel` takes.

## Samples

### One thing that opens

The content fades and sharpens as it arrives.

```tsx
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "ordinalui/collapsible"
import { Icon } from "ordinalui/icon"
import { orders } from "ordinalui/samples/data"

export function CollapsibleBasicExample() {
  return (
    <Collapsible className="max-w-md text-sm">
      <CollapsibleTrigger className="group flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
        <Icon
          icon={ArrowRight01Icon}
          className="size-4 transition-transform duration-fast group-data-panel-open:rotate-90 rtl:rotate-180"
        />
        3 earlier orders
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="flex flex-col gap-1 ps-5.5 pt-2">
          {orders.slice(3, 6).map((order) => (
            <li key={order.id}>{order.title}</li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}
```
