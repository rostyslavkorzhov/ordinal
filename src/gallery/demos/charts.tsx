import { ArrowDown01Icon, ChartLineData01Icon, Coins01Icon, MapsIcon, Wrench01Icon } from "@hugeicons/core-free-icons"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ChartArea,
  ChartBalance,
  ChartBars,
  ChartDonut,
  ChartLine,
  ChartMap,
  ChartRadar,
  ChartRadial,
  ChartScatter,
  type BalancePeriod,
  type ChartPointGroup,
  type ChartSeries,
  type ChartSlice,
} from "@/components/ui/charts"
import { Icon } from "@/components/ui/icon"
import { Legend, LegendItem } from "@/components/ui/legend"
import { Figure } from "@/components/ui/meter"
import { Widget, WidgetBody, WidgetHeader } from "@/components/ui/widget"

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

/** Lines. For change over time. Two or three lines at most, each with a name in the legend. */
export function Charts_Lines() {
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

/** Bars. Side by side to compare, stacked when the parts add up to a total. */
export function Charts_Bars() {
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

/** Areas. For amounts that add up over time. The fill is faint so that the lines carry the picture. */
export function Charts_Areas() {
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

const slices = [
  { label: "Repairs", value: 56.2, color: "blue" },
  { label: "Parts", value: 26.7, color: "orange" },
  { label: "Rental", value: 9.5, color: "teal" },
] satisfies ChartSlice[]

/** Shares. A ring for up to five parts of one whole, with the total in the middle. */
export function Charts_Shares() {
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

/** Profile. A net with three to eight corners, for one or two things with the same qualities. */
export function Charts_Profile() {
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

/** Points. One dot per order, to see whether two measures belong together. */
export function Charts_Points() {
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

/** Map. One tile per country, so small ones are as easy to find as large ones. */
export function Charts_Map() {
  return (
    <ChartMap
      label="Bikes sold per country in 2026"
      values={{ DE: 184, NL: 142, DK: 96, SE: 61, AT: 48, BE: 44, FR: 37, PL: 29, CH: 22, NO: 18, FI: 9, IT: 7 }}
      format={(value) => `${value} bikes`}
    />
  )
}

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

/** Money in and out. Solid is booked, pale is expected and striped is a forecast. The line is the balance. */
export function Charts_Balance() {
  return (
    <ChartBalance
      className="max-w-2xl"
      periods={cash}
      format={euro}
      label="Money in, money out and the balance from week 35 to week 42, in thousand euros"
    />
  )
}

/** In a widget. The figure comes first and the chart explains it. */
export function Charts_Cards() {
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
