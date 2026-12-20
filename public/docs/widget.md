# Widget

One live fact on a card of 320 pixels.

```tsx
import {
  Widget,
  WidgetPlate,
  WidgetHeader,
  WidgetBody,
  WidgetFooter,
  WidgetBleed,
  WidgetRow,
  WidgetGlyph,
} from "ordinalui/widget"
```

## Do

- One fact per card, with the time it belongs to.

## Avoid

- More than one action in the footer.

## Parts

- `Widget`: A 320px card that shows one live fact: header, body, footer, 20px apart. `wide` takes 560px. Takes everything `Card` takes.
- `WidgetPlate`: An 8px plate around a widget, for pages and presentations. Takes everything `<div>` takes.
- `WidgetHeader`: `icon` sits on a 24px tile, or bare with `bareIcon`. Takes everything `<div>` takes.
- `WidgetBody`: Takes everything `<div>` takes.
- `WidgetFooter`: Takes everything `<div>` takes.
- `WidgetBleed`: Reaches the card's edges, for maps, pictures and charts. `bottom` also closes the gap below. Takes everything `<div>` takes.
- `WidgetRow`: An icon in a 24px slot with a label and a value beside it. Takes everything `<div>` takes.
- `WidgetGlyph`: The bare 24px slot of a row, for content that is not a label and a value. Takes everything `<span>` takes.

### Widget

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `width` | `"default" \| "wide"` | `"default"` | 320 or 560px. |

### WidgetHeader

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `bareIcon` | `boolean` | `false` |  |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `action` | `React.ReactNode` |  |  |

### WidgetBleed

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `bottom` | `boolean` | `false` |  |

### WidgetRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `label` | `React.ReactNode` |  |  |
| `action` | `React.ReactNode` |  |  |

### WidgetGlyph

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `boxed` | `boolean` | `false` | Puts it on a tile. |

## Samples

### One fact, live

320px wide, for a dashboard, a website or a lock screen: what it is, the fact, and one thing to do.

```tsx
import * as React from "react"
import { Calendar03Icon, Package01Icon, UserIcon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback, AvatarGroup } from "ordinalui/avatar"
import { Badge } from "ordinalui/badge"
import { Button } from "ordinalui/button"
import { ChartTicks } from "ordinalui/chart-ticks"
import { Icon } from "ordinalui/icon"
import { SegmentedMeter } from "ordinalui/meter"
import { Widget, WidgetBody, WidgetFooter, WidgetHeader, WidgetRow } from "ordinalui/widget"
import { people, type Person } from "ordinalui/samples/data"

const [ines, tomasz] = people

function Wall({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-start gap-6">{children}</div>
}

function Face({
  person,
  alone,
  size = "xs",
}: {
  person: Person
  alone?: boolean
  size?: "xs" | "sm" | "default" | "lg"
}) {
  return (
    <Avatar size={size} color={person.color} aria-label={alone ? person.name : undefined}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  )
}

export function WidgetSetExample() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Package01Icon} />}
          title="Chain, 11 speed"
          description="Shelf B12"
          action={<Badge variant="warning">Low</Badge>}
        />
        <WidgetBody>
          <div className="text-2xl font-medium">
            3 <span className="ms-1 text-sm font-normal text-muted-foreground">left</span>
          </div>
          <ChartTicks value={3} max={20} color="red" scale={[0, 10, 20]} label="3 of 20" />
        </WidgetBody>
        <WidgetFooter>
          <span>9 orders need one</span>
          <Button variant="outline" size="xs" className="text-foreground">
            Order 12
          </Button>
        </WidgetFooter>
      </Widget>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Wrench01Icon} />}
          title="Full service"
          description="WO-1042"
          action="Thursday"
        />
        <WidgetBody>
          <WidgetRow icon={<Icon icon={UserIcon} />} label="Mechanic">
            Tomasz Reid
          </WidgetRow>
          <WidgetRow icon={<Icon icon={Calendar03Icon} />} label="Ready">
            Friday 18 September, 16:00
          </WidgetRow>
          <SegmentedMeter
            legend={false}
            label="Progress"
            total={24}
            parts={[
              { label: "Done", value: 14, color: "emerald" },
              { label: "Waiting for parts", value: 2, color: "gray" },
            ]}
          />
        </WidgetBody>
        <WidgetFooter>
          <span>14 of 24 points</span>
          <AvatarGroup>
            <Face person={tomasz} alone />
            <Face person={ines} alone />
          </AvatarGroup>
        </WidgetFooter>
      </Widget>
    </Wall>
  )
}
```

### On a plate

8px of card around the widget, for a website or a presentation. `wide` takes 560px.

```tsx
import { BicycleIcon } from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { ChartTicks } from "ordinalui/chart-ticks"
import { Icon } from "ordinalui/icon"
import { Figure } from "ordinalui/meter"
import { Widget, WidgetBody, WidgetHeader, WidgetPlate } from "ordinalui/widget"

export function WidgetPlateExample() {
  return (
    <div className="w-fit max-w-full rounded-4xl bg-muted p-6">
      <WidgetPlate>
        <Widget width="wide">
          <WidgetHeader
            icon={<Icon icon={BicycleIcon} />}
            title="Both shops this week"
            action={<Badge variant="success">On time</Badge>}
          />
          <WidgetBody>
            <Figure value="86%" delta="+4" description="of all repairs were ready on the promised day" />
            <ChartTicks value={86} color="blue" label="86%" />
          </WidgetBody>
        </Widget>
      </WidgetPlate>
    </div>
  )
}
```
