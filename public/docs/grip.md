# Grip

The short bar that shows where something can be dragged, and the edge of a panel that uses it.

```tsx
import { Grip, ResizeGrip } from "ordinalui/grip"
```

## Do

- Store the size in `onValueCommit`, not on every move.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `↑` `↓` | Moves the edge by 16 pixels. |
| `Home` `End` | Smallest and largest size. |

## Accessibility

- `ResizeGrip` is a separator with a value. It needs an `aria-label`.

## Parts

- `Grip`: The short bar that says: this can be dragged. Only a mark; the element around it listens. Takes everything `<span>` takes.
- `ResizeGrip`: The edge of a panel. Drag it, use the arrow keys, or Home and End. Give it an `aria-label`. Takes everything `<div>` takes.

### Grip

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"2xs" \| "xs" \| "sm" \| "default"` | `"default"` | 16, 20, 24 and 32px long. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` |  |
| `intent` | `"resize" \| "move"` | `"resize"` | `move` is for something that can be carried elsewhere. |
| `reveal` | `"hover" \| "always"` | `"always"` | `hover` waits 150ms, so it does not flash when the pointer only crosses the edge. |

### ResizeGrip

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | The size of the panel in pixels. |
| `onValueChange` (required) | `(value: number) => void` |  |  |
| `onValueCommit` | `(value: number) => void` |  | Called once when the pointer lets go, and after every key. The moment to store the size. |
| `min` | `number` | `0` |  |
| `max` | `number` | `Infinity` |  |
| `step` | `number` | `16` | How far an arrow key moves the edge. |
| `resetTo` | `number` |  | A double click brings the panel back to this size. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | `vertical` is an edge between left and right, `horizontal` one between top and bottom. |
| `inverted` | `boolean` | `false` | Set it when the panel lies after the edge, for example on the end side of the page. |
| `disabled` | `boolean` | `false` |  |
| `tooltip` | `React.ReactNode` |  | Says what can be done here: "Drag to resize, double click to reset". |
| `size` | `"2xs" \| "xs" \| "sm" \| "default"` | `"default"` | 16, 20, 24 and 32px long. |
| `reveal` | `"hover" \| "always"` | `"hover"` | `hover` waits 150ms, so it does not flash when the pointer only crosses the edge. |

## Samples

### The edge of a panel

The grip shows near the edge. Drag it, use the arrow keys, or double-click to go back.

```tsx
"use client"

import * as React from "react"
import { ResizeGrip } from "ordinalui/grip"

export function GripEdgeExample() {
  const [width, setWidth] = React.useState(220)
  return (
    <div className="flex h-48 max-w-2xl overflow-hidden rounded-xl border">
      <div className="relative shrink-0 border-e border-border p-4 text-sm" style={{ width }}>
        List
        <ResizeGrip
          aria-label="Width of the list"
          tooltip="Drag to resize"
          value={width}
          min={140}
          max={360}
          resetTo={220}
          onValueChange={setWidth}
          className="absolute inset-y-0 -end-1"
        />
      </div>
      <div className="min-w-0 flex-1 p-4 text-sm text-muted-foreground tabular-nums">{width}px</div>
    </div>
  )
}
```

### Sizes

16, 20, 24 and 32px long, always 4px thick. `move` is for a thing that changes its place.

```tsx
import { Grip } from "ordinalui/grip"

export function GripSizesExample() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      {(["2xs", "xs", "sm", "default"] as const).map((size) => (
        <Grip key={size} size={size} />
      ))}
      {(["2xs", "xs", "sm", "default"] as const).map((size) => (
        <Grip key={size} size={size} orientation="horizontal" intent="move" />
      ))}
    </div>
  )
}
```
