# Range

A measured value and the range it should be in.

```tsx
import { RangeScale } from "ordinalui/range-scale"
```

## Do

- Always show the range the value should be in.

## Accessibility

- It is one picture that says the value and the range.

## Parts

- `RangeScale`: A measured value on a ruler, with the band it has to stay in. The badge turns red outside of it. Takes everything `<figure>` takes.

### RangeScale

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  |  |
| `min` | `number` | `0` |  |
| `max` (required) | `number` |  |  |
| `low` (required) | `number` |  | The band that is allowed. |
| `high` (required) | `number` |  | The end of the band that is allowed. |
| `ticks` | `number` | `41` | How many lines the scale has. |
| `valueLabel` (required) | `string` |  | The word above the value. |
| `bandLabel` (required) | `string` |  | The word under the band. |
| `format` | `(value: number) => string` | `String` |  |
| `color` | `Hue` | `"blue"` | One of the 18 hues. |

## Samples

### Inside and outside

The band is where the value should be; the mark is where it is.

```tsx
"use client"

import * as React from "react"
import { Task01Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Badge } from "ordinalui/badge"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Figure } from "ordinalui/meter"
import { RangeScale } from "ordinalui/range-scale"
import { Widget, WidgetBody, WidgetFooter, WidgetHeader } from "ordinalui/widget"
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

export function RangeScaleTestExample() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Task01Icon} />}
          title="Brake test"
          description="WO-1040"
          action={<Badge variant="success">Passed</Badge>}
        />
        <WidgetBody>
          <Figure value="5.8 m/s²" description="Average of three stops" />
          <RangeScale
            value={5.8}
            min={3}
            max={8}
            low={5}
            high={7}
            valueLabel="Measured"
            bandLabel="Should be"
            format={(value) => value.toFixed(1)}
          />
        </WidgetBody>
        <WidgetFooter>
          <span className="flex items-center gap-1.5">
            <Face person={tomasz} /> Tomasz Reid
          </span>
          <span>17 September, 14:20</span>
        </WidgetFooter>
      </Widget>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Task01Icon} />}
          title="Spoke tension"
          description="WO-1039"
          action={<Badge variant="destructive">Too low</Badge>}
        />
        <WidgetBody>
          <Figure value="82 kgf" description="Left side, rear wheel" />
          <RangeScale value={82} min={60} max={140} low={100} high={120} valueLabel="Measured" bandLabel="Should be" />
        </WidgetBody>
        <WidgetFooter>
          <span className="flex items-center gap-1.5">
            <Face person={ines} /> Ines Moreau
          </span>
          <Button variant="outline" size="xs" className="text-foreground">
            Measure again
          </Button>
        </WidgetFooter>
      </Widget>
    </Wall>
  )
}
```
