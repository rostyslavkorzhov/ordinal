# Capacity

How full places, people or shelves are, and where a limit is passed.

```tsx
import { CapacityList, Capacity } from "ordinalui/capacity"
```

## Do

- Set `limit` where a bar can run over, and say by how much in the text on the right.

## Accessibility

- Every bar has its numbers as text next to it.

## Parts

- `CapacityList`: How full several things are, one 16px bar each. What goes over the limit turns red. Takes everything `<ul>` takes.
- `Capacity`: Takes everything `<li>` takes.

### Capacity

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `name` (required) | `React.ReactNode` |  |  |
| `note` (required) | `string` |  | The numbers as people say them, such as "34 of 40 h". |
| `value` | `number` |  |  |
| `limit` (required) | `number` |  | The normal amount. What lies beyond it is drawn as too much. |
| `max` | `number` |  | The end of the bar. Leaves room after the limit for what is too much. |
| `color` | `Hue` | `"blue"` | One of the 18 hues. |
| `parts` | `CapacityPart[]` |  | Instead of one value: what takes up the room. |

## Types

### CapacityPart

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `string` |  |
| `value` (required) | `number` |  |
| `color` (required) | `Hue` |  |

## Samples

### Shelves

The room that is left is grey, and what goes over a limit is red.

```tsx
import * as React from "react"
import { Clock01Icon, WarehouseIcon } from "@hugeicons/core-free-icons"
import { Capacity, CapacityList } from "ordinalui/capacity"
import { Icon } from "ordinalui/icon"
import { Legend, LegendItem } from "ordinalui/legend"
import { Widget, WidgetBody, WidgetHeader } from "ordinalui/widget"

function Wall({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-start gap-6">{children}</div>
}

export function CapacityShelvesExample() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader icon={<Icon icon={WarehouseIcon} />} title="Storage" description="Harbour Street" />
        <WidgetBody>
          <CapacityList>
            <Capacity name="Aisle A" note="184 of 200 places" value={184} limit={200} />
            <Capacity name="Aisle B" note="96 of 200 places" value={96} limit={200} />
            <Capacity name="Wall hooks" note="31 of 80 places" value={31} limit={80} />
          </CapacityList>
          <Legend>
            <LegendItem color="blue" mark="square">
              Taken
            </LegendItem>
            <LegendItem mark="square" soft>
              Free
            </LegendItem>
          </Legend>
        </WidgetBody>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Clock01Icon} />} title="Hours this week" action="Week 38" />
        <WidgetBody>
          <CapacityList>
            <Capacity
              name="Tomasz Reid"
              note="46 of 40 h"
              limit={40}
              max={48}
              parts={[
                { label: "Repairs", value: 34, color: "blue" },
                { label: "Assembly", value: 12, color: "teal" },
              ]}
            />
            <Capacity
              name="Amara Okafor"
              note="31 of 40 h"
              limit={40}
              max={48}
              parts={[
                { label: "Repairs", value: 24, color: "blue" },
                { label: "Assembly", value: 7, color: "teal" },
              ]}
            />
          </CapacityList>
          <Legend>
            <LegendItem color="blue" mark="square">
              Repairs
            </LegendItem>
            <LegendItem color="teal" mark="square">
              Assembly
            </LegendItem>
            <LegendItem color="red" mark="square">
              Too much
            </LegendItem>
          </Legend>
        </WidgetBody>
      </Widget>
    </Wall>
  )
}
```
