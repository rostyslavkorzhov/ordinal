# Separator

A thin line between things.

```tsx
import { Separator } from "ordinalui/separator"
```

## Do

- Try space first. A line is for things that would run into each other.

## Avoid

- Lines between rows. Their distance keeps them apart, and the one under the pointer gets a ground.

## Parts

- `Separator`: A thin line. `inset` is the short 16px divider used inside toolbars. Takes everything `Base UI Separator` takes.

### Separator

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `orientation` | `Orientation` | `"horizontal"` | The orientation of the separator. |
| `inset` | `boolean` | `false` | Keeps room at the start, so that it lines up with items that have an icon. |

## Samples

### A thin line

Inset it inside cards so it does not touch the edge.

```tsx
import { Separator } from "ordinalui/separator"

export function SeparatorDirectionsExample() {
  return (
    <div className="flex max-w-sm flex-col gap-3 text-sm">
      <span>Parts</span>
      <Separator />
      <div className="flex h-5 items-center gap-3">
        <span>Ordered</span>
        <Separator orientation="vertical" />
        <span>In stock</span>
      </div>
    </div>
  )
}
```
