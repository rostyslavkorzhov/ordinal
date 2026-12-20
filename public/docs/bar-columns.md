# Columns

Columns that fill up, and two columns side by side, for a handful of amounts.

```tsx
import { FillColumns, FillColumn, CompareColumns } from "ordinalui/bar-columns"
```

## Do

- Use it for two to four amounts on a card.

## Avoid

- More than that, or anything over time. That is one of the `charts`.

## Accessibility

- It is one picture for screen readers. Say in `label` what is compared.

## Parts

- `FillColumns`: Up to four tall tanks that fill from the bottom: shelves, vans, tables. Takes everything `<ul>` takes.
- `FillColumn`: Takes everything `<li>` takes.
- `CompareColumns`: Two to four amounts next to each other, drawn to the same scale: quoted, ordered, invoiced. Takes everything `<div>` takes.

### FillColumn

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `name` (required) | `React.ReactNode` |  |  |
| `note` | `React.ReactNode` |  |  |
| `parts` (required) | `ColumnPart[]` |  |  |
| `total` (required) | `number` |  | The value of a full column. |

### CompareColumns

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `parts` (required) | `ColumnPart[]` |  |  |
| `label` (required) | `string` |  | What is compared, for screen readers. |

## Types

### ColumnPart

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `string` |  |
| `value` (required) | `number` |  |
| `color` (required) | `Hue` |  |

## Samples

### Columns that fill up

For up to five places with the same parts.

```tsx
import { Package01Icon } from "@hugeicons/core-free-icons"
import { FillColumn, FillColumns } from "ordinalui/bar-columns"
import { Icon } from "ordinalui/icon"
import { Legend, LegendItem } from "ordinalui/legend"
import { Widget, WidgetBody, WidgetHeader } from "ordinalui/widget"

export function BarColumnsFillExample() {
  return (
    <Widget>
      <WidgetHeader icon={<Icon icon={Package01Icon} />} title="Tyres" description="By size" />
      <WidgetBody>
        <FillColumns>
          <FillColumn
            name="28″"
            note="64 free"
            total={160}
            parts={[
              { label: "Sold", value: 60, color: "blue" },
              { label: "Reserved", value: 36, color: "orange" },
            ]}
          />
          <FillColumn
            name="26″"
            note="58 free"
            total={100}
            parts={[
              { label: "Sold", value: 28, color: "blue" },
              { label: "Reserved", value: 14, color: "orange" },
            ]}
          />
          <FillColumn
            name="20″"
            note="6 free"
            total={60}
            parts={[
              { label: "Sold", value: 41, color: "blue" },
              { label: "Reserved", value: 13, color: "orange" },
            ]}
          />
        </FillColumns>
        <Legend layout="list" className="mt-1">
          <LegendItem color="blue" mark="square" value="129">
            Sold
          </LegendItem>
          <LegendItem color="orange" mark="square" value="63">
            Reserved
          </LegendItem>
        </Legend>
      </WidgetBody>
    </Widget>
  )
}
```

### Side by side

Two to four amounts on the same scale.

```tsx
import { Coins01Icon } from "@hugeicons/core-free-icons"
import { CompareColumns } from "ordinalui/bar-columns"
import { Icon } from "ordinalui/icon"
import { Legend, LegendItem } from "ordinalui/legend"
import { Figure } from "ordinalui/meter"
import { Widget, WidgetBody, WidgetHeader } from "ordinalui/widget"

export function BarColumnsCompareExample() {
  return (
    <Widget>
      <WidgetHeader icon={<Icon icon={Coins01Icon} />} title="School contract" description="Riverside School" />
      <WidgetBody>
        <Figure label="Still to invoice" value="€1,860" />
        <CompareColumns
          label="Agreed €6,200, done €4,900, invoiced €3,040"
          parts={[
            { label: "Agreed", value: 6200, color: "blue" },
            { label: "Done", value: 4900, color: "orange" },
            { label: "Invoiced", value: 3040, color: "teal" },
          ]}
        />
        <Legend layout="list" className="text-sm">
          <LegendItem color="blue" mark="square" value="€6,200">
            Agreed
          </LegendItem>
          <LegendItem color="orange" mark="square" value="€4,900">
            Done
          </LegendItem>
          <LegendItem color="teal" mark="square" value="€3,040">
            Invoiced
          </LegendItem>
        </Legend>
      </WidgetBody>
    </Widget>
  )
}
```
