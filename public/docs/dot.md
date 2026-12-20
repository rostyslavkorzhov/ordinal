# Dot

A coloured point in front of a status.

```tsx
import { Dot } from "ordinalui/dot"
```

## Do

- Put the word next to it: "Ready".
- Keep `ping` and `pulse` for what happens right now.

## Avoid

- A dot as the only sign of a state.

## Parts

- `Dot`: A 6px status mark in an 8px box, so it lines up with text. `empty` is a ring for "not yet", `ping` and `pulse` are for something live. Pair it with words: colour alone says nothing to some readers. Takes everything `<svg>` takes.

### Dot

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `tone` | `"neutral" \| "interactive" \| "success" \| "warning" \| "destructive"` | `"neutral"` | What the colour says. Use `color` for categories. |
| `color` | `Hue` |  | One of the 18 hues. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `"default"` | 4, 6, 8 and 10px. |
| `variant` | `"solid" \| "empty" \| "ping" \| "pulse"` | `"solid"` |  |

## Samples

### Status dots

Always next to a word, never alone: colour is not a label.

```tsx
import { Dot } from "ordinalui/dot"

export function DotStatusExample() {
  return (
    <div className="flex items-center gap-4 text-sm">
      <span className="flex items-center gap-1.5">
        <Dot color="emerald" /> On time
      </span>
      <span className="flex items-center gap-1.5">
        <Dot color="amber" /> At risk
      </span>
      <span className="flex items-center gap-1.5">
        <Dot color="red" /> Late
      </span>
    </div>
  )
}
```
