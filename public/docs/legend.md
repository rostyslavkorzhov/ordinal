# Legend

Which colour stands for what, next to a chart or under it.

```tsx
import { Legend, LegendItem } from "ordinalui/legend"
```

## Do

- Keep the order of the chart.

## Avoid

- A legend for a single series. The title names it already.

## Parts

- `Legend`: What the colours of a chart mean. `row` wraps under a chart, `list` puts a value at the end of every line. Takes everything `<ul>` takes.
- `LegendItem`: One entry. Pass several colours for a mark that stands for a group. Takes everything `<li>` takes.

### Legend

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `layout` | `"row" \| "list"` | `"row"` | `list` puts every entry on its own line, with its value. |

### LegendItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `color` | `Hue \| Hue[]` |  | One of the 18 hues. |
| `mark` | `"dot" \| "square" \| "line" \| "bar"` | `"dot"` | The shape the series has in the chart. |
| `soft` | `boolean` | `false` | Pale, for what is only expected. Without a colour it is the grey of room that is left. |
| `value` | `React.ReactNode` |  |  |

## Samples

### Four marks

Dots for people and places, squares for areas, lines for lines, bars for ticks.

```tsx
import { Legend, LegendItem } from "ordinalui/legend"

export function LegendMarksExample() {
  return (
    <div className="flex flex-col gap-6">
      <Legend>
        <LegendItem color="blue">Harbour Street</LegendItem>
        <LegendItem color="orange">Mill Lane</LegendItem>
        <LegendItem color="gray">Closed</LegendItem>
      </Legend>
      <Legend>
        <LegendItem mark="line" color="blue">
          This year
        </LegendItem>
        <LegendItem mark="line" color="gray">
          Last year
        </LegendItem>
        <LegendItem mark="square" color="teal" soft>
          Planned
        </LegendItem>
        <LegendItem mark="bar" color="emerald">
          Days open
        </LegendItem>
      </Legend>
      <Legend layout="list" className="w-64">
        <LegendItem mark="square" color="blue" value="62%">
          Repairs
        </LegendItem>
        <LegendItem mark="square" color="orange" value="27%">
          Parts
        </LegendItem>
        <LegendItem mark="square" color="teal" value="11%">
          Rentals
        </LegendItem>
      </Legend>
    </div>
  )
}
```
