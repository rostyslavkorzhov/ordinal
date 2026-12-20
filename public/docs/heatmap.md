# Heatmap

One square per day, darker where more happened.

```tsx
import { Heatmap, HeatmapLegend } from "ordinalui/heatmap"
```

## Do

- Use it for a pattern over weeks and months.

## Avoid

- Exact values. Nobody reads a number from a shade.

## Accessibility

- It is one picture. Put the finding into `label`.

## Parts

- `Heatmap`: Squares that fill a grid column by column. `rows` is 7 for days of the week. Takes everything `<div>` takes.
- `HeatmapLegend`

### Heatmap

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `cells` (required) | `HeatmapCell[]` |  |  |
| `rows` | `number` | `7` |  |
| `color` | `Hue` | `"blue"` | One of the 18 hues. |
| `label` (required) | `string` |  | What the map shows, for screen readers. |

### HeatmapLegend

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `color` | `Hue` | `"blue"` | One of the 18 hues. |
| `less` | `string` | `"Less"` |  |
| `more` | `string` | `"More"` |  |

## Types

### HeatmapCell

| Field | Type |  |
| --- | --- | --- |
| `level` (required) | `0 \| 1 \| 2 \| 3 \| 4` | 0 to 4. 0 means nothing happened. |
| `label` (required) | `string` | Read out and shown on hover, for example "12 March: 4 visits". |

## Samples

### Activity over weeks

One square per day, darker when more happened.

```tsx
"use client"

import * as React from "react"
import { Heatmap, HeatmapLegend, type HeatmapCell } from "ordinalui/heatmap"

export function HeatmapYearExample() {
  const cells = React.useMemo<HeatmapCell[]>(
    () =>
      Array.from({ length: 26 * 7 }, (_, i) => {
        const date = new Date(2026, 2, 30 + i)
        const count = date.getDay() === 0 ? 0 : (i * 13 + (i % 5) * 7) % 9
        return {
          level: Math.min(4, Math.ceil(count / 2)) as HeatmapCell["level"],
          label: `${date.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}: ${count} orders`,
        }
      }),
    []
  )
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <Heatmap cells={cells} label="Orders per day, April to September 2026" />
      <HeatmapLegend className="self-end" />
    </div>
  )
}
```
