# Tick chart

A share drawn as a row of thin lines.

```tsx
import { ChartTicks } from "ordinalui/chart-ticks"
```

## Do

- Use it for one share on a card, such as 62 of 80 hours.

## Avoid

- Comparing several shares. Bars on one scale are easier to compare.

## Accessibility

- Say in `label` what is measured.

## Parts

- `ChartTicks`: A share drawn as a row of bars: the first ones are filled, the rest stay grey. Takes everything `<div>` takes.

### ChartTicks

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | How much of `max` is filled. With `data`, how many bars are: the rest is a forecast. |
| `max` | `number` | `100` |  |
| `ticks` | `number` | `40` | How many bars. |
| `data` | `number[]` |  | A height per bar. Without it all bars are equally high. |
| `scale` | `React.ReactNode[]` | `data ? [] : [0, 50, 100]` | Numbers above the bars. Pass an empty list to leave them out. |
| `color` | `Hue` |  | Without a colour the bars are grey. |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"lg"` | 24, 32, 40 and 48px high. |
| `animate` | `boolean \| "idle"` | `false` | Bars light up one after the other. `idle` lets a light pass over them from time to time. |
| `label` (required) | `string` |  | What the bars show, for screen readers. |

## Samples

### A share as ticks

Lighter than a bar, and it reads at small sizes.

```tsx
import { ChartTicks } from "ordinalui/chart-ticks"

export function ChartTicksShareExample() {
  return (
    <div className="grid max-w-sm gap-6">
      <ChartTicks value={62} label="62 of 100 slots taken" />
      <ChartTicks value={18} max={40} color="red" scale={[0, 20, 40]} label="18 of 40 in stock" />
    </div>
  )
}
```
