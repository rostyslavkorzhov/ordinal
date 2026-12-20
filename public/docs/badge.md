# Badge

A short label for a state or a kind. Read only.

```tsx
import { Badge } from "ordinalui/badge"
```

## Do

- Use one word, two at most: "Draft", "Due today".
- Use it for what cannot be changed here. Its corners say so: a value people can change is round.

## Avoid

- A value people can open, change or remove. That is a `chip`.
- Colour without meaning. Most badges are grey. `solid` is for the one that must not be missed.

## Parts

- `Badge`: States what something is: its corners say that nobody can change it here. A value that can be changed is a Chip. Takes everything `<span>` takes.

### Badge

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "strong" \| "solid" \| "destructive" \| "success" \| "warning" \| "outline" \| "ghost" \| "link"` | `"default"` | `default`: A soft ground, in grey or in a `color`. `strong`: One step darker, for a label on a grey ground. `solid`: The full colour with white words. For the one label on a page that people must not miss. |
| `size` | `"default" \| "sm"` | `"default"` | 20px, or 16px next to small text. |
| `color` | `Hue` |  | One of the 18 hues. |

## Samples

### Variants

Grey says what something is. Colour says how it is doing.

```tsx
import { Clock01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { Icon } from "ordinalui/icon"

export function BadgeVariantsExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="solid">New</Badge>
      <Badge>Draft</Badge>
      <Badge variant="outline">Internal</Badge>
      <Badge variant="success">Ready</Badge>
      <Badge variant="warning">Due today</Badge>
      <Badge variant="destructive">Overdue</Badge>
      <Badge>
        <Icon data-icon="inline-start" icon={Clock01Icon} />2 h left
      </Badge>
    </div>
  )
}
```

### Hues

All 18, tuned for both themes. Pick them by what a value means and keep the mapping.

```tsx
import { Badge } from "ordinalui/badge"
import { hues } from "ordinalui/lib/tokens"

export function BadgeHuesExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {hues.map((hue) => (
        <Badge key={hue} color={hue}>
          {hue}
        </Badge>
      ))}
    </div>
  )
}
```
