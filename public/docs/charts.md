# Ready-made charts

Nine charts that take plain rows of data.

```tsx
import {
  ChartLine,
  ChartBars,
  ChartArea,
  ChartDonut,
  ChartRadar,
  ChartRadial,
  ChartScatter,
  ChartMap,
  ChartBalance,
} from "ordinalui/charts"
```

## Do

- Pick the form by the question. Change over time is a line, amounts are bars, parts of a whole are stacked bars or a donut.
- Say in `label` what the chart shows, with the finding: "Invoices grew every month."
- Leave one series blue. Several take their colours by themselves. Set `color` only for a stage or a result, which keeps the colour it has everywhere else.

## Avoid

- Two scales in one chart. Draw two charts.
- More than five colours. Put the rest into "Other".

## Accessibility

- Every chart carries a table with its numbers that only screen readers see.

## Parts

- `ChartLine`: Change over time. Up to three lines, 2px, without dots. Takes everything `<figure>` takes.
- `ChartBars`: Amounts side by side. `stacked` puts them on top of each other when they add up to something. Takes everything `<figure>` takes.
- `ChartArea`: Amounts over time that add up. The fill is faint, so the lines carry the picture. Takes everything `<figure>` takes.
- `ChartDonut`: Parts of a whole, at most five. Put the total in the middle with `center`. Takes everything `<figure>` takes.
- `ChartRadar`: The same few measures for one to three things, such as suppliers. Takes everything `<figure>` takes.
- `ChartRadial`: One share as a ring, with the number in the middle. Takes everything `<figure>` takes.
- `ChartScatter`: Two measures of many things. Shows where they gather and which one stands apart. Takes everything `<figure>` takes.
- `ChartMap`: A number per country. The darker the tile, the higher the number; countries without one stay grey. Takes everything `<figure>` takes.
- `ChartBalance`: Money in and out per period, with the balance as a line. What has not happened yet is pale or striped. Takes everything `<figure>` takes.

### ChartLine

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `data` (required) | `Row[]` |  | One object for every point on the horizontal axis. |
| `x` (required) | `string` |  | The field on the horizontal axis. |
| `xLabel` | `string` |  | Its name in the table for screen readers, when the field is called something else. |
| `series` (required) | `ChartSeries[]` |  | One entry for every line: the field, its name and its colour. |
| `label` (required) | `string` |  | What the chart shows, in one sentence. Screen readers get it together with a table of the numbers. |
| `format` | `(value: number) => string` |  | How the numbers are written on the axis and in the tooltip. |

### ChartBars

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `data` (required) | `Row[]` |  | One object for every point on the horizontal axis. |
| `x` (required) | `string` |  | The field on the horizontal axis. |
| `xLabel` | `string` |  | Its name in the table for screen readers, when the field is called something else. |
| `series` (required) | `ChartSeries[]` |  | One entry for every line: the field, its name and its colour. |
| `label` (required) | `string` |  | What the chart shows, in one sentence. Screen readers get it together with a table of the numbers. |
| `format` | `(value: number) => string` |  | How the numbers are written on the axis and in the tooltip. |
| `stacked` | `boolean` | `false` |  |

### ChartArea

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `data` (required) | `Row[]` |  | One object for every point on the horizontal axis. |
| `x` (required) | `string` |  | The field on the horizontal axis. |
| `xLabel` | `string` |  | Its name in the table for screen readers, when the field is called something else. |
| `series` (required) | `ChartSeries[]` |  | One entry for every line: the field, its name and its colour. |
| `label` (required) | `string` |  | What the chart shows, in one sentence. Screen readers get it together with a table of the numbers. |
| `format` | `(value: number) => string` |  | How the numbers are written on the axis and in the tooltip. |
| `stacked` | `boolean` | `true` | Turn it off for amounts that do not add up. |

### ChartDonut

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `slices` (required) | `ChartSlice[]` |  |  |
| `label` (required) | `string` |  | What the chart shows, in one sentence. |
| `format` | `(value: number) => string` | `String` |  |
| `center` | `React.ReactNode` |  |  |

### ChartRadar

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `data` (required) | `Row[]` |  | One object for every point on the horizontal axis. |
| `x` (required) | `string` |  | The field on the horizontal axis. |
| `xLabel` | `string` |  | Its name in the table for screen readers, when the field is called something else. |
| `series` (required) | `ChartSeries[]` |  | One entry for every line: the field, its name and its colour. |
| `label` (required) | `string` |  | What the chart shows, in one sentence. Screen readers get it together with a table of the numbers. |
| `format` | `(value: number) => string` |  | How the numbers are written on the axis and in the tooltip. |
| `max` | `number` |  |  |

### ChartRadial

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  |  |
| `max` | `number` | `100` |  |
| `color` | `ChartColor` | `"blue"` | One of the 18 hues. |
| `display` | `string` | ``${Math.round((100 * value) / max)}%`` | The text in the middle. |
| `note` | `string` |  | A few words under it. |
| `label` (required) | `string` |  | What the chart shows, in one sentence. |

### ChartScatter

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `groups` (required) | `ChartPointGroup[]` |  |  |
| `label` (required) | `string` |  | What the chart shows, in one sentence. |
| `xLabel` (required) | `string` |  |  |
| `yLabel` (required) | `string` |  |  |
| `groupLabel` | `string` | `"Group"` | What stands above the names of the groups in the table for screen readers. |
| `xFormat` | `(value: number) => string` | `String` |  |
| `yFormat` | `(value: number) => string` | `String` |  |

### ChartMap

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `values` (required) | `Record<string, number>` |  | A number for every tile, by the `id` of the tile. |
| `tiles` | `MapTile[]` | `europe` | The map: a name and a place in the grid for every tile. |
| `color` | `Hue` | `"blue"` | One of the 18 hues. |
| `label` (required) | `string` |  |  |
| `format` | `(value: number) => string` | `String` |  |
| `noData` | `string` | `"No data"` | What the tooltip says about a tile without a number. |

### ChartBalance

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `periods` (required) | `BalancePeriod[]` |  |  |
| `label` (required) | `string` |  |  |
| `format` | `(value: number) => string` | `String` |  |
| `names` | `Partial<Record<"income" \| "expense" \| "balance" \| "period", string>>` |  | The words for money in, money out and the balance, and for the periods in the table for screen readers. |

## Types

`Row` is `Record<string, string | number>`.

### ChartSeries

| Field | Type |  |
| --- | --- | --- |
| `key` (required) | `string` |  |
| `label` (required) | `string` |  |
| `color` (required) | `ChartColor` |  |

### BalancePeriod

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `string` |  |
| `income` (required) | `number` |  |
| `expense` (required) | `number` |  |
| `balance` (required) | `number` | What is in the account at the end of the period. |
| `state` | `"actual" \| "expected" \| "forecast"` | `expected` is agreed but not paid yet, `forecast` is only a guess. |

### ChartSlice

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `string` |  |
| `value` (required) | `number` |  |
| `color` (required) | `ChartColor` |  |

### MapTile

| Field | Type |  |
| --- | --- | --- |
| `id` (required) | `string` |  |
| `name` (required) | `string` |  |
| `column` (required) | `number` |  |
| `row` (required) | `number` |  |

### ChartPointGroup

| Field | Type |  |
| --- | --- | --- |
| `key` (required) | `string` |  |
| `label` (required) | `string` |  |
| `color` (required) | `ChartColor` |  |
| `points` (required) | `{ x: number; y: number; label?: string }[]` |  |

## Samples

### Lines

For change over time. Two or three lines at most, each with a name in the legend.

```tsx
"use client"

import { ChartLine } from "ordinalui/charts"

const thousands = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  notation: "compact",
  minimumFractionDigits: 0, // otherwise a server writes €8.0k where browsers write €8k
  maximumFractionDigits: 1,
})

const euro = (value: number) => thousands.format(value * 1000)

const months = [
  { month: "Apr", work: 7.2, parts: 3.1, rental: 0.6, last: 6.1 },
  { month: "May", work: 8.4, parts: 4.2, rental: 1.1, last: 7.4 },
  { month: "Jun", work: 9.6, parts: 4.8, rental: 1.7, last: 9.2 },
  { month: "Jul", work: 8.9, parts: 4.1, rental: 2.2, last: 9.5 },
  { month: "Aug", work: 10.3, parts: 4.9, rental: 2.4, last: 8.8 },
  { month: "Sep", work: 11.8, parts: 5.6, rental: 1.5, last: 9.9 },
]

export function ChartsLinesExample() {
  return (
    <ChartLine
      className="max-w-xl"
      data={months}
      x="month"
      series={[
        { key: "work", label: "This year", color: "blue" },
        { key: "last", label: "Last year", color: "gray-400" },
      ]}
      format={euro}
      label="Billed repairs per month, this year and last year, in thousand euros"
    />
  )
}
```

### Bars

Side by side to compare, stacked when the parts add up to a total.

```tsx
"use client"

import { ChartBars, type ChartSeries } from "ordinalui/charts"

const thousands = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  notation: "compact",
  minimumFractionDigits: 0, // otherwise a server writes €8.0k where browsers write €8k
  maximumFractionDigits: 1,
})

const euro = (value: number) => thousands.format(value * 1000)

const months = [
  { month: "Apr", work: 7.2, parts: 3.1, rental: 0.6, last: 6.1 },
  { month: "May", work: 8.4, parts: 4.2, rental: 1.1, last: 7.4 },
  { month: "Jun", work: 9.6, parts: 4.8, rental: 1.7, last: 9.2 },
  { month: "Jul", work: 8.9, parts: 4.1, rental: 2.2, last: 9.5 },
  { month: "Aug", work: 10.3, parts: 4.9, rental: 2.4, last: 8.8 },
  { month: "Sep", work: 11.8, parts: 5.6, rental: 1.5, last: 9.9 },
]

const parts: ChartSeries[] = [
  { key: "work", label: "Repairs", color: "blue" },
  { key: "parts", label: "Parts", color: "orange" },
  { key: "rental", label: "Rental", color: "teal" },
]

export function ChartsBarsExample() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <ChartBars
        data={months}
        x="month"
        series={parts.slice(0, 2)}
        format={euro}
        label="Repairs and parts per month, in thousand euros"
      />
      <ChartBars
        stacked
        data={months}
        x="month"
        series={parts}
        format={euro}
        label="Sales per month by kind, in thousand euros"
      />
    </div>
  )
}
```

### Areas

For amounts that add up over time. The fill is faint so that the lines carry the picture.

```tsx
"use client"

import { ChartArea, type ChartSeries } from "ordinalui/charts"

const thousands = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  notation: "compact",
  minimumFractionDigits: 0, // otherwise a server writes €8.0k where browsers write €8k
  maximumFractionDigits: 1,
})

const euro = (value: number) => thousands.format(value * 1000)

const months = [
  { month: "Apr", work: 7.2, parts: 3.1, rental: 0.6, last: 6.1 },
  { month: "May", work: 8.4, parts: 4.2, rental: 1.1, last: 7.4 },
  { month: "Jun", work: 9.6, parts: 4.8, rental: 1.7, last: 9.2 },
  { month: "Jul", work: 8.9, parts: 4.1, rental: 2.2, last: 9.5 },
  { month: "Aug", work: 10.3, parts: 4.9, rental: 2.4, last: 8.8 },
  { month: "Sep", work: 11.8, parts: 5.6, rental: 1.5, last: 9.9 },
]

const parts: ChartSeries[] = [
  { key: "work", label: "Repairs", color: "blue" },
  { key: "parts", label: "Parts", color: "orange" },
  { key: "rental", label: "Rental", color: "teal" },
]

export function ChartsAreasExample() {
  return (
    <ChartArea
      className="max-w-xl"
      data={months}
      x="month"
      series={parts}
      format={euro}
      label="Sales per month by kind, added up, in thousand euros"
    />
  )
}
```

### Shares

A ring for up to five parts of one whole, with the total in the middle.

```tsx
"use client"

import { ChartDonut, ChartRadial, type ChartSlice } from "ordinalui/charts"
import { Legend, LegendItem } from "ordinalui/legend"

const thousands = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  notation: "compact",
  minimumFractionDigits: 0, // otherwise a server writes €8.0k where browsers write €8k
  maximumFractionDigits: 1,
})

const euro = (value: number) => thousands.format(value * 1000)

const slices = [
  { label: "Repairs", value: 56.2, color: "blue" },
  { label: "Parts", value: 26.7, color: "orange" },
  { label: "Rental", value: 9.5, color: "teal" },
] satisfies ChartSlice[]

export function ChartsSharesExample() {
  return (
    <div className="flex flex-wrap items-start gap-10">
      <div className="flex w-full max-w-72 flex-col gap-4">
        <ChartDonut
          slices={slices}
          format={euro}
          label="Sales by kind since April"
          center={
            <>
              <span className="text-2xl font-medium">€92.4k</span>
              <span className="text-xs text-muted-foreground">since April</span>
            </>
          }
        />
        <Legend layout="list">
          {slices.map((slice) => (
            <LegendItem key={slice.label} mark="square" color={slice.color} value={euro(slice.value)}>
              {slice.label}
            </LegendItem>
          ))}
        </Legend>
      </div>
      <ChartRadial className="w-52" value={91} note="on time" label="Orders that were ready on the promised day" />
    </div>
  )
}
```

### Profile

A net with three to eight corners, for one or two things with the same qualities.

```tsx
import { ChartRadar } from "ordinalui/charts"

export function ChartsProfileExample() {
  return (
    <ChartRadar
      className="max-w-sm"
      data={[
        { quality: "Speed", harbour: 82, mill: 64 },
        { quality: "Quality", harbour: 91, mill: 88 },
        { quality: "Stock", harbour: 58, mill: 79 },
        { quality: "Advice", harbour: 86, mill: 72 },
        { quality: "Price", harbour: 66, mill: 74 },
      ]}
      x="quality"
      max={100}
      series={[
        { key: "harbour", label: "Harbour Street", color: "blue" },
        { key: "mill", label: "Mill Lane", color: "orange" },
      ]}
      label="Ratings of both shops out of 100"
    />
  )
}
```

### Points

One dot per order, to see whether two measures belong together.

```tsx
"use client"

import { ChartScatter, type ChartPointGroup } from "ordinalui/charts"

const jobs: ChartPointGroup[] = [
  {
    key: "city",
    label: "City bikes",
    color: "blue",
    points: [
      { x: 0.5, y: 38 },
      { x: 0.9, y: 62 },
      { x: 1.2, y: 74 },
      { x: 1.6, y: 118 },
      { x: 2.1, y: 132 },
      { x: 2.4, y: 171 },
    ],
  },
  {
    key: "cargo",
    label: "Cargo bikes",
    color: "orange",
    points: [
      { x: 1.1, y: 96 },
      { x: 1.9, y: 164 },
      { x: 2.6, y: 248 },
      { x: 3.2, y: 262 },
      { x: 3.6, y: 340 },
    ],
  },
]

export function ChartsPointsExample() {
  return (
    <ChartScatter
      className="max-w-xl"
      groups={jobs}
      label="Hours and price of eleven orders"
      xLabel="Hours"
      yLabel="Price"
      xFormat={(value) => `${value} h`}
      yFormat={(value) => `€${value}`}
    />
  )
}
```

### Map

One tile per country, so small ones are as easy to find as large ones.

```tsx
"use client"

import { ChartMap } from "ordinalui/charts"

export function ChartsMapExample() {
  return (
    <ChartMap
      label="Bikes sold per country in 2026"
      values={{ DE: 184, NL: 142, DK: 96, SE: 61, AT: 48, BE: 44, FR: 37, PL: 29, CH: 22, NO: 18, FI: 9, IT: 7 }}
      format={(value) => `${value} bikes`}
    />
  )
}
```

### Money in and out

Solid is booked, pale is expected and striped is a forecast. The line is the balance.

```tsx
"use client"

import { ChartBalance, type BalancePeriod } from "ordinalui/charts"

const thousands = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  notation: "compact",
  minimumFractionDigits: 0, // otherwise a server writes €8.0k where browsers write €8k
  maximumFractionDigits: 1,
})

const euro = (value: number) => thousands.format(value * 1000)

const cash: BalancePeriod[] = [
  { label: "W 35", income: 8.2, expense: 5.1, balance: 14.1 },
  { label: "W 36", income: 6.9, expense: 7.4, balance: 13.6 },
  { label: "W 37", income: 9.4, expense: 4.8, balance: 18.2 },
  { label: "W 38", income: 7.1, expense: 8.1, balance: 17.2 },
  { label: "W 39", income: 8.0, expense: 5.5, balance: 19.7, state: "expected" },
  { label: "W 40", income: 5.2, expense: 9.6, balance: 15.3, state: "expected" },
  { label: "W 41", income: 9.1, expense: 5.2, balance: 19.2, state: "forecast" },
  { label: "W 42", income: 8.3, expense: 6.2, balance: 21.3, state: "forecast" },
]

export function ChartsBalanceExample() {
  return (
    <ChartBalance
      className="max-w-2xl"
      periods={cash}
      format={euro}
      label="Money in, money out and the balance from week 35 to week 42, in thousand euros"
    />
  )
}
```

### In a widget

The figure comes first and the chart explains it.

```tsx
"use client"

import {
  ArrowDown01Icon,
  ChartLineData01Icon,
  Coins01Icon,
  MapsIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { Button } from "ordinalui/button"
import {
  ChartArea,
  ChartBalance,
  ChartDonut,
  ChartMap,
  type BalancePeriod,
  type ChartSeries,
  type ChartSlice,
} from "ordinalui/charts"
import { Icon } from "ordinalui/icon"
import { Legend, LegendItem } from "ordinalui/legend"
import { Figure } from "ordinalui/meter"
import { Widget, WidgetBody, WidgetHeader } from "ordinalui/widget"

const thousands = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  notation: "compact",
  minimumFractionDigits: 0, // otherwise a server writes €8.0k where browsers write €8k
  maximumFractionDigits: 1,
})

const euro = (value: number) => thousands.format(value * 1000)

const months = [
  { month: "Apr", work: 7.2, parts: 3.1, rental: 0.6, last: 6.1 },
  { month: "May", work: 8.4, parts: 4.2, rental: 1.1, last: 7.4 },
  { month: "Jun", work: 9.6, parts: 4.8, rental: 1.7, last: 9.2 },
  { month: "Jul", work: 8.9, parts: 4.1, rental: 2.2, last: 9.5 },
  { month: "Aug", work: 10.3, parts: 4.9, rental: 2.4, last: 8.8 },
  { month: "Sep", work: 11.8, parts: 5.6, rental: 1.5, last: 9.9 },
]

const parts: ChartSeries[] = [
  { key: "work", label: "Repairs", color: "blue" },
  { key: "parts", label: "Parts", color: "orange" },
  { key: "rental", label: "Rental", color: "teal" },
]

const slices = [
  { label: "Repairs", value: 56.2, color: "blue" },
  { label: "Parts", value: 26.7, color: "orange" },
  { label: "Rental", value: 9.5, color: "teal" },
] satisfies ChartSlice[]

const cash: BalancePeriod[] = [
  { label: "W 35", income: 8.2, expense: 5.1, balance: 14.1 },
  { label: "W 36", income: 6.9, expense: 7.4, balance: 13.6 },
  { label: "W 37", income: 9.4, expense: 4.8, balance: 18.2 },
  { label: "W 38", income: 7.1, expense: 8.1, balance: 17.2 },
  { label: "W 39", income: 8.0, expense: 5.5, balance: 19.7, state: "expected" },
  { label: "W 40", income: 5.2, expense: 9.6, balance: 15.3, state: "expected" },
  { label: "W 41", income: 9.1, expense: 5.2, balance: 19.2, state: "forecast" },
  { label: "W 42", income: 8.3, expense: 6.2, balance: 21.3, state: "forecast" },
]

export function ChartsCardsExample() {
  const scope = (label: string) => (
    <Button variant="muted" size="xs" className="-me-1.5">
      {label} <Icon icon={ArrowDown01Icon} data-icon="inline-end" />
    </Button>
  )
  return (
    <div className="flex flex-wrap items-start gap-6">
      <Widget width="wide">
        <WidgetHeader icon={<Icon icon={ChartLineData01Icon} />} title="Sales" action={scope("6 months")} />
        <WidgetBody>
          <Figure value="€92,400" delta="+12%" description="more than in the same months last year" />
          <ChartArea data={months} x="month" series={parts} format={euro} label="Sales per month by kind" />
        </WidgetBody>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Wrench01Icon} />} title="Work by kind" action={scope("September")} />
        <ChartDonut
          slices={slices}
          format={euro}
          label="Sales by kind"
          center={<span className="text-2xl font-medium">61%</span>}
        />
        <Legend className="justify-center">
          <LegendItem color="blue">Repairs</LegendItem>
          <LegendItem color="orange">Parts</LegendItem>
          <LegendItem color="teal">Rental</LegendItem>
        </Legend>
      </Widget>
      <Widget width="wide">
        <WidgetHeader icon={<Icon icon={Coins01Icon} />} title="Cash" action={<Badge>Eight weeks</Badge>} />
        <ChartBalance periods={cash} format={euro} label="Money in, money out and the balance" />
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={MapsIcon} />} title="Where they go" action="2026" />
        <ChartMap
          label="Bikes sold per country"
          values={{ DE: 184, NL: 142, DK: 96, SE: 61, AT: 48, BE: 44, FR: 37, PL: 29 }}
          format={(value) => `${value} bikes`}
        />
      </Widget>
    </div>
  )
}
```
