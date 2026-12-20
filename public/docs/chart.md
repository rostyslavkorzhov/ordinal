# Chart

Bars, lines and areas on Recharts, with this system's axes, legend and tooltip.

```tsx
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "ordinalui/chart"
```

## Do

- Try the `charts` first. Use these parts for a chart they do not cover.
- Give every series a label in `config`. The tooltip and the legend read it there.
- Take the colours `chart-1` to `chart-5` in this order, and `chart-neutral` for what the series is compared with.

## Parts

- `ChartContainer`: The box around a chart of Recharts. It takes the width of its place and is 16 to 9, until a class says otherwise. Parts without a colour of their own get one from the theme. Takes everything `<div>` takes.
- `ChartTooltipContent`: The numbers under the pointer. With a single series the title moves next to the bar.
- `ChartLegend`: Lists the series in the order they are drawn. Takes everything `Legend` takes.
- `ChartLegendContent`

### ChartContainer

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `config` (required) | `ChartConfig` |  | The label and the colour of every series. Colours become `var(--color-<key>)`. |
| `initialSize` | `{ width: number; height: number }` | `{ width: 320, height: 200 }` | The size before the first measurement, so that a chart is there on the first frame. |

### ChartTooltipContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `active` | `boolean` |  | Recharts fills in `active`, `label` and `payload`. |
| `label` | `React.ReactNode` |  |  |
| `payload` | `readonly Entry[]` | `[]` |  |
| `indicator` | `"dot" \| "line" \| "dashed" \| "none"` | `"dot"` | The mark in front of every value. `dot`: A small square. `line`: A bar as high as the line, or as both lines when there is a title. `dashed`: For a forecast or a target. |
| `title` | `false \| ((label: React.ReactNode, lines: readonly Entry[]) => React.ReactNode)` | `(text) => text` | Writes the title. It gets the place on the axis and the lines. `false` leaves the title out. |
| `format` | `(value: number, entry: Entry) => string` | `(value) => value.toLocaleString("en")` | How a number is written. |
| `nameKey` | `string` |  | The field that holds the key of the series, when the data has one. |

### ChartLegendContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `payload` | `readonly Entry[]` | `[]` | Recharts fills in `payload` and `verticalAlign`. |
| `verticalAlign` | `"top" \| "middle" \| "bottom"` | `"bottom"` |  |
| `nameKey` | `string` |  | The field that holds the key of the series, when the data has one. |

## Types

`ChartConfig` is `Record< string, { /** The name in the tooltip and the legend. */ label?: React.ReactNode /** Any CSS colour. The chart finds it as `var(--color-<key>)`. Tokens change with the theme by themselves. */ color?: string /** Stands in front of the name instead of the colour. */ icon?: React.ComponentType } >`.

### Entry

| Field | Type |  |
| --- | --- | --- |
| `dataKey` | `unknown` |  |
| `name` | `unknown` |  |
| `value` | `unknown` |  |
| `color` | `string` |  |
| `type` | `string` |  |
| `payload` | `unknown` |  |

## Samples

### Stacked

`chart-1` to `chart-5` are the colours of every chart, in their fixed order. Give each kind the same one everywhere.

```tsx
"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "ordinalui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "ordinalui/chart"

const months = [
  { month: "Apr", work: 7.2, parts: 3.1, rental: 0.6 },
  { month: "May", work: 8.4, parts: 4.2, rental: 1.1 },
  { month: "Jun", work: 9.6, parts: 4.8, rental: 1.7 },
  { month: "Jul", work: 9.1, parts: 4.1, rental: 2.2 },
  { month: "Aug", work: 8.8, parts: 4.6, rental: 1.9 },
  { month: "Sep", work: 9.8, parts: 5.1, rental: 1.5 },
]

const stacked = {
  work: { label: "Work", color: "var(--chart-1)" },
  parts: { label: "Parts", color: "var(--chart-2)" },
  rental: { label: "Rental", color: "var(--chart-3)" },
} satisfies ChartConfig

export function ChartStackedExample() {
  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Billed per month</CardTitle>
        <CardDescription>Thousand euros, April to September 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={stacked} className="aspect-auto h-56 w-full">
          <BarChart data={months} margin={{ top: 8 }} maxBarSize={31}>
            <CartesianGrid vertical={false} strokeDasharray="2 4" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis width={40} tickLine={false} axisLine={false} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <ChartLegend align="left" content={<ChartLegendContent className="justify-start" />} />
            <Bar dataKey="work" stackId="a" fill="var(--color-work)" stroke="var(--ground)" strokeWidth={2} />
            <Bar dataKey="parts" stackId="a" fill="var(--color-parts)" stroke="var(--ground)" strokeWidth={2} />
            <Bar
              dataKey="rental"
              stackId="a"
              fill="var(--color-rental)"
              stroke="var(--ground)"
              strokeWidth={2}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
```

### Compared

Colour the line that matters and leave the other one grey.

```tsx
"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "ordinalui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "ordinalui/chart"

const months = [
  { month: "Apr", work: 7.2, parts: 3.1, rental: 0.6 },
  { month: "May", work: 8.4, parts: 4.2, rental: 1.1 },
  { month: "Jun", work: 9.6, parts: 4.8, rental: 1.7 },
  { month: "Jul", work: 9.1, parts: 4.1, rental: 2.2 },
  { month: "Aug", work: 8.8, parts: 4.6, rental: 1.9 },
  { month: "Sep", work: 9.8, parts: 5.1, rental: 1.5 },
]

const compared = {
  booked: { label: "Booked", color: "var(--chart-1)" },
  walkIn: { label: "Walked in", color: "var(--chart-neutral)" },
} satisfies ChartConfig

export function ChartLinesExample() {
  const data = [42, 51, 60, 58, 63, 71].map((booked, i) => ({
    month: months[i].month,
    booked,
    walkIn: [38, 36, 41, 39, 33, 30][i],
  }))
  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>How orders come in</CardTitle>
        <CardDescription>Orders per month</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={compared} className="aspect-auto h-56 w-full">
          <LineChart data={data} margin={{ top: 8, right: 8 }}>
            <CartesianGrid vertical={false} strokeDasharray="2 4" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis width={40} tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
            <ChartLegend align="left" content={<ChartLegendContent className="justify-start" />} />
            <Line dataKey="booked" stroke="var(--color-booked)" strokeWidth={2} dot={false} />
            <Line dataKey="walkIn" stroke="var(--color-walkIn)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
```

### Trend

One value over time inside a small card. No axis, the tooltip has the numbers.

```tsx
"use client"

import { Area, AreaChart, XAxis } from "recharts"
import { CardKpi, CardKpiHeader, CardKpiValue } from "ordinalui/card-kpi"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "ordinalui/chart"

export function ChartTrendExample() {
  const config = { open: { label: "Orders", color: "var(--chart-1)" } } satisfies ChartConfig
  const data = [12, 14, 11, 17, 19, 16, 21, 24, 22, 26].map((open, i) => ({ week: `Week ${29 + i}`, open }))
  return (
    <CardKpi className="w-full max-w-72">
      <CardKpiHeader title="Open orders" />
      <CardKpiValue>26</CardKpiValue>
      <ChartContainer config={config} className="-mb-(--card-gap) aspect-auto h-20 w-full">
        <AreaChart data={data} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <XAxis dataKey="week" hide />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <Area dataKey="open" stroke="var(--color-open)" strokeWidth={2} fill="var(--color-open)" fillOpacity={0.12} />
        </AreaChart>
      </ChartContainer>
    </CardKpi>
  )
}
```
