# Meter

Parts of a whole in one bar, with a legend that lists every value.

```tsx
import { Figure, SegmentedMeter } from "ordinalui/meter"
```

## Do

- Use it for parts of one whole, two to five of them.

## Avoid

- A process that moves on. That is `progress`.

## Accessibility

- The legend lists every part with its amount.

## Parts

- `Figure`: One number that matters: a name above it, its change beside it, one line of explanation below. Takes everything `<div>` takes.
- `SegmentedMeter`: Parts of a whole on one 12px bar, with the numbers listed below. Pass `total` to leave the rest empty. Takes everything `<figure>` takes.

### Figure

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` |  |  |
| `value` (required) | `React.ReactNode` |  |  |
| `delta` | `React.ReactNode` |  | Text is grey. Pass a `CardKpiDelta` or a badge when the change is good or bad news. |
| `description` | `React.ReactNode` |  |  |

### SegmentedMeter

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `parts` (required) | `MeterPart[]` |  | The parts in order, each with a name, an amount and a colour. |
| `total` | `number` |  |  |
| `legend` | `boolean` | `true` | The names and amounts under the bar. |
| `label` | `string` |  | What the bar shows, for screen readers. |

## Types

### MeterPart

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `string` |  |
| `value` (required) | `number` |  |
| `color` (required) | `Hue` |  |
| `display` | `string` | What to print instead of the raw number. |

## Samples

### Parts of a whole

The numbers are always listed, so nobody has to judge lengths.

```tsx
import { Badge } from "ordinalui/badge"
import { Figure, SegmentedMeter } from "ordinalui/meter"

export function MeterPartsExample() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Figure value="31.5 h" description="Planned this week" delta={<Badge>of 40 h</Badge>} />
      <SegmentedMeter
        label="Planned hours"
        total={40}
        parts={[
          { label: "Repairs", value: 18, color: "blue", display: "18 h" },
          { label: "Services", value: 10.5, color: "orange", display: "10.5 h" },
          { label: "Fittings", value: 3, color: "teal", display: "3 h" },
        ]}
      />
    </div>
  )
}
```

### One number and its parts

The bar shows the proportion, the list below gives the numbers.

```tsx
import { Figure, SegmentedMeter } from "ordinalui/meter"

export function MeterFigureExample() {
  return (
    <div className="grid max-w-2xl gap-8 sm:grid-cols-2">
      <Figure
        label="Bench hours this week"
        value="62 of 80"
        delta="+6 since Monday"
        description="Both shops together"
      />
      <SegmentedMeter
        label="Bench hours this week"
        total={80}
        parts={[
          { label: "Repairs", value: 41, color: "blue", display: "41 h" },
          { label: "New bikes", value: 14, color: "orange", display: "14 h" },
          { label: "Waiting for parts", value: 7, color: "gray", display: "7 h" },
        ]}
      />
    </div>
  )
}
```
