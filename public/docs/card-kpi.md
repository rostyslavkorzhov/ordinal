# KPI card

One number, how it moved and what it is made of.

```tsx
import {
  CardKpi,
  CardKpiToggle,
  CardKpiHeader,
  CardKpiIcon,
  CardKpiGroup,
  CardKpiValue,
  CardKpiLabel,
  CardKpiDelta,
  CardKpiQualifiers,
  CardKpiBreakdown,
} from "ordinalui/card-kpi"
```

## Do

- One number per card, with the time it belongs to in the description.
- Say what a change is compared with: "+12% since August".
- Choose the tone of a change by what is good. Fewer open invoices is `positive`.
- Colour a whole card with `tone` only when somebody has to act.

## Avoid

- More than four in a row.

## Accessibility

- `CardKpiToggle` says whether it is pressed. The card then filters the page.
- An icon with a `hint` is a button, so the explanation also opens with the keyboard.

## Parts

- `CardKpi`: One number, what it means and how it moved. `grouped` keeps 24px between the blocks, 20px in the smaller sizes, so title, number and chart read as three things. `flat` moves them together when there is only a number. Takes everything `Card` takes.
- `CardKpiToggle`: Makes the whole card a button that filters the page by its number. Give it an `aria-label`. Takes everything `<button>` takes.
- `CardKpiHeader`: Takes everything `<div>` takes.
- `CardKpiIcon`: The icon of a number on a 24px tile, in one colour or in the tone of the card. `hint` explains it in a tooltip. Takes everything `<span>` takes.
- `CardKpiGroup`: Keeps a value, its caption and its breakdown 4, 8 or 12px apart. Takes everything `<div>` takes.
- `CardKpiValue`: The number: 24px on a 32px line, with its change on the same baseline. A `CardKpiIcon` goes to the end. Takes everything `<div>` takes.
- `CardKpiLabel`: What the number counts, in 13px, above or below it. Takes everything `<div>` takes.
- `CardKpiDelta`: How the number changed: an arrow, the percentage with its sign, and what it is compared with. Up is good and down is bad, unless `tone` says otherwise. Takes everything `<span>` takes.
- `CardKpiQualifiers`: Chips or short notes under the number. Takes everything `<div>` takes.
- `CardKpiBreakdown`: A stacked bar with its legend. Parts are drawn in proportion, with a 2px gap. Takes everything `<div>` takes.

### CardKpi

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"lg"` | The inner margin, 10, 12 or 16px, and corners that belong to it. `xs` and `sm` are for boards and lists. |
| `spacing` | `"grouped" \| "flat"` | `"grouped"` |  |
| `tone` | `"default" \| "success" \| "warning" \| "destructive"` | `"default"` | Colours the icon and the label, for a number that needs attention or is as it should be. |

### CardKpiToggle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `pressed` | `boolean` | `false` | The card filters the page by its number. |

### CardKpiHeader

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `icon` | `React.ReactNode` |  | An icon, or a `CardKpiIcon` with a colour. |
| `iconPlacement` | `"end" \| "top"` | `"end"` | `end` puts it across from the title, `top` above it. |
| `actions` | `React.ReactNode` |  |  |

### CardKpiIcon

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `color` | `Hue` |  | One of the 18 hues. |
| `hint` | `string` |  | What people read when they rest the pointer on the icon. |

### CardKpiGroup

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `gap` | `"sm" \| "default" \| "lg"` | `"default"` |  |

### CardKpiDelta

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number \| string` |  | A number is a percentage and gets its sign from the direction. Text stays as it is. |
| `direction` | `"up" \| "down" \| "flat"` | `"flat"` |  |
| `tone` | `"positive" \| "negative" \| "neutral"` | `changes[direction].tone` |  |

### CardKpiBreakdown

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `parts` (required) | `KpiPart[]` |  |  |

## Types

### KpiPart

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `string` |  |
| `value` (required) | `number` |  |
| `color` (required) | `Hue` |  |
| `display` | `string` | What to print instead of the raw number. |

## Samples

### A number that matters

What it counts, how it moved and what it is made of.

```tsx
import {
  CardKpi,
  CardKpiBreakdown,
  CardKpiDelta,
  CardKpiGroup,
  CardKpiLabel,
  CardKpiValue,
} from "ordinalui/card-kpi"

export function CardKpiValueExample() {
  return (
    <CardKpi className="max-w-md">
      <CardKpiGroup>
        <CardKpiValue>
          €16,480
          <CardKpiDelta value={8} direction="up" />
        </CardKpiValue>
        <CardKpiLabel>Billed in September, compared with August</CardKpiLabel>
      </CardKpiGroup>
      <CardKpiBreakdown
        parts={[
          { label: "Work", value: 9840, color: "blue", display: "€9,840" },
          { label: "Parts", value: 5120, color: "orange", display: "€5,120" },
          { label: "Rental", value: 1520, color: "teal", display: "€1,520" },
        ]}
      />
    </CardKpi>
  )
}
```

### Only a number

`flat` moves the title and the number together, `grouped` leaves room for a chart.

```tsx
import {
  CardKpi,
  CardKpiGroup,
  CardKpiHeader,
  CardKpiLabel,
  CardKpiValue,
} from "ordinalui/card-kpi"

export function CardKpiSpacingExample() {
  return (
    <div className="grid max-w-2xl gap-3 sm:grid-cols-2">
      {(["flat", "grouped"] as const).map((spacing) => (
        <CardKpi key={spacing} size="sm" spacing={spacing}>
          <CardKpiHeader title="Open orders" />
          <CardKpiGroup>
            <CardKpiValue>38</CardKpiValue>
            <CardKpiLabel>Six more than last week</CardKpiLabel>
          </CardKpiGroup>
        </CardKpi>
      ))}
    </div>
  )
}
```

### With an icon

It has a colour of its own or follows the `tone` of the card. `hint` explains it, and the change says what it is compared with.

```tsx
import { Calendar03Icon, Clock01Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import {
  CardKpi,
  CardKpiDelta,
  CardKpiHeader,
  CardKpiIcon,
  CardKpiLabel,
  CardKpiValue,
} from "ordinalui/card-kpi"
import { Icon } from "ordinalui/icon"

export function CardKpiIconsExample() {
  return (
    <div className="grid w-full max-w-3xl gap-3 sm:grid-cols-3">
      <CardKpi size="sm" spacing="flat">
        <CardKpiHeader
          title="Finished repairs"
          icon={
            <CardKpiIcon color="violet">
              <Icon icon={Wrench01Icon} />
            </CardKpiIcon>
          }
        />
        <CardKpiValue>64</CardKpiValue>
        <CardKpiDelta value={12} direction="up">
          since August
        </CardKpiDelta>
      </CardKpi>
      <CardKpi size="sm" spacing="flat" tone="warning">
        <CardKpiHeader
          title="Waiting for parts"
          icon={
            <CardKpiIcon hint="More than five orders wait for a week or longer">
              <Icon icon={Clock01Icon} />
            </CardKpiIcon>
          }
        />
        <CardKpiValue>9</CardKpiValue>
        <CardKpiDelta value={3} direction="up" tone="negative">
          since August
        </CardKpiDelta>
      </CardKpi>
      <CardKpi size="sm" spacing="flat" tone="success">
        <CardKpiHeader
          title="Days until pick-up"
          iconPlacement="top"
          icon={
            <CardKpiIcon>
              <Icon icon={Calendar03Icon} />
            </CardKpiIcon>
          }
        />
        <CardKpiValue>2.4</CardKpiValue>
        <CardKpiLabel>Below the three days we promise</CardKpiLabel>
      </CardKpi>
    </div>
  )
}
```

### With a share

The ticks below show how much of the whole that is.

```tsx
import { Badge } from "ordinalui/badge"
import { CardContent } from "ordinalui/card"
import {
  CardKpi,
  CardKpiGroup,
  CardKpiLabel,
  CardKpiQualifiers,
  CardKpiValue,
} from "ordinalui/card-kpi"
import { ChartTicks } from "ordinalui/chart-ticks"

export function CardKpiShareExample() {
  return (
    <CardKpi className="max-w-xs">
      <CardKpiGroup>
        <CardKpiValue>18</CardKpiValue>
        <CardKpiLabel>Bench hours free until Friday</CardKpiLabel>
        <CardKpiQualifiers>
          <Badge variant="success">On plan</Badge>
          <Badge>3 mechanics</Badge>
        </CardKpiQualifiers>
      </CardKpiGroup>
      <CardKpiGroup gap="lg">
        <CardContent>
          <ChartTicks value={62} max={80} scale={[0, 40, 80]} color="blue" label="62 of 80 bench hours planned" />
        </CardContent>
        <CardKpiLabel>62 of 80 hours are planned</CardKpiLabel>
      </CardKpiGroup>
    </CardKpi>
  )
}
```

### As a filter

Each card is a toggle for the list below it.

```tsx
"use client"

import * as React from "react"
import {
  CardKpi,
  CardKpiGroup,
  CardKpiLabel,
  CardKpiToggle,
  CardKpiValue,
} from "ordinalui/card-kpi"

export function CardKpiFilterExample() {
  const [picked, setPicked] = React.useState<string | null>("waiting")
  return (
    <div className="grid max-w-xl grid-cols-3 gap-3">
      {[
        { id: "open", label: "Open", value: 26 },
        { id: "waiting", label: "Waiting for parts", value: 4 },
        { id: "ready", label: "Ready", value: 9 },
      ].map(({ id, label, value }) => (
        <CardKpi key={id} size="md" variant="outline">
          <CardKpiGroup gap="sm">
            <CardKpiLabel>{label}</CardKpiLabel>
            <CardKpiValue>{value}</CardKpiValue>
          </CardKpiGroup>
          <CardKpiToggle
            aria-label={`Only ${label.toLowerCase()}`}
            pressed={picked === id}
            onClick={() => setPicked(picked === id ? null : id)}
          />
        </CardKpi>
      ))}
    </div>
  )
}
```
