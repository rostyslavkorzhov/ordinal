# List

Two-line rows with a mark, for the inside of a card.

```tsx
import { List, ListItem } from "ordinalui/list"
```

## Do

- Use it inside a card for a few things with a number at the end.

## Avoid

- Rows with several actions. That is `item`.

## Parts

- `List`: Rows with a 36px mark, two lines of text and something at the end. Takes everything `<ul>` takes.
- `ListItem`: Takes everything `<li>` takes.

### ListItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `mark` | `React.ReactNode` |  |  |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |

## Samples

### Two lines and a mark

For people, places and parts inside a card.

```tsx
import { Package01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { List, ListItem } from "ordinalui/list"

export function ListBasicExample() {
  return (
    <List className="max-w-sm">
      <ListItem mark={<Icon icon={Package01Icon} />} title="Chain, 11 speed" description="Shelf B12">
        3 left
      </ListItem>
      <ListItem mark={<Icon icon={Package01Icon} />} title="Brake pads, organic" description="Shelf A4">
        28 left
      </ListItem>
    </List>
  )
}
```
