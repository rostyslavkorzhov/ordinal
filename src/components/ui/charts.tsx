"use client"

import * as React from "react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Rectangle,
  ReferenceLine,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
  ZAxis,
  type BarShapeProps,
} from "recharts"

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { chartColors, type ChartColor, type Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

export interface ChartSeries {
  key: string
  label: string
  color: ChartColor
}
type Row = Record<string, string | number>

interface PlotProps extends Omit<React.ComponentProps<"figure">, "children"> {
  /** One object for every point on the horizontal axis. */
  data: Row[]
  /** The field on the horizontal axis. */
  x: string
  /** Its name in the table for screen readers, when the field is called something else. */
  xLabel?: string
  /** One entry for every line: the field, its name and its colour. */
  series: ChartSeries[]
  /** What the chart shows, in one sentence. Screen readers get it together with a table of the numbers. */
  label: string
  /** How the numbers are written on the axis and in the tooltip. */
  format?: (value: number) => string
}

const margin = { top: 12, right: 20, left: 4, bottom: 0 }
const quiet = { axisLine: false, tickLine: false } as const
const grid = <CartesianGrid vertical={false} strokeDasharray="3 3" />
const configOf = (series: ChartSeries[]) =>
  Object.fromEntries(series.map(({ key, label, color }) => [key, { label, color: chartColors[color] }]))

/** The numbers in words: the names of the columns, then one line each with its own name first. */
interface Table {
  head?: string[]
  rows: string[][]
}

const tableOf = (
  { data, x, xLabel = x, format = String }: Pick<PlotProps, "data" | "x" | "xLabel" | "format">,
  series: ChartSeries[]
): Table => ({
  head: [xLabel, ...series.map((one) => one.label)],
  rows: data.map((row) => [
    String(row[x]),
    ...series.map(({ key }) => (typeof row[key] === "number" ? format(row[key]) : (row[key] ?? ""))),
  ]),
})

/** The frame every chart shares: 208px high, named, with its numbers in a table nobody sees but everybody can read. */
function Plot({
  className,
  label,
  series,
  table,
  plotClassName,
  middle,
  children,
  ...props
}: Omit<React.ComponentProps<"figure">, "children"> & {
  label: string
  series: ChartSeries[]
  table: Table
  plotClassName?: string
  /** Words in the hole of a ring. */
  middle?: React.ReactNode
  children: React.ReactElement
}) {
  return (
    <figure data-slot="plot" className={cn("relative w-full min-w-0", className)} {...props}>
      <ChartContainer config={configOf(series)} aria-hidden className={cn("aspect-auto h-52 w-full", plotClassName)}>
        {children}
      </ChartContainer>
      {middle && (
        <div className="pointer-events-none absolute inset-0 vstack items-center justify-center text-center">
          {middle}
        </div>
      )}
      {/* The box hides it. A table on its own would keep its width and make the page scroll sideways. */}
      <div className="sr-only">
        <table>
          <caption>{label}</caption>
          {table.head && (
            <thead>
              <tr>
                {table.head.map((name, index) => (
                  <th key={index} scope="col">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {table.rows.map(([name, ...cells], index) => (
              <tr key={index}>
                <th scope="row">{name}</th>
                {cells.map((cell, at) => (
                  <td key={at}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

const axes = (x: string, format?: (value: number) => string) => [
  <XAxis key="x" dataKey={x} tickMargin={8} minTickGap={16} {...quiet} />,
  <YAxis key="y" width="auto" tickMargin={4} tickFormatter={format} {...quiet} />,
]

/** Change over time. Up to three lines, 2px, without dots. */
function ChartLine({ data, x, xLabel, format, ...props }: PlotProps) {
  return (
    <Plot data-slot="chart-line" table={tableOf({ data, x, xLabel, format }, props.series)} {...props}>
      <LineChart data={data} margin={margin} accessibilityLayer={false}>
        {grid}
        {axes(x, format)}
        <ChartTooltip content={<ChartTooltipContent indicator="line" format={format} />} />
        {props.series.map(({ key }) => (
          <Line key={key} dataKey={key} type="monotone" stroke={`var(--color-${key})`} strokeWidth={2} dot={false} />
        ))}
      </LineChart>
    </Plot>
  )
}

/** Amounts side by side. `stacked` puts them on top of each other when they add up to something. */
function ChartBars({
  data,
  x,
  xLabel,
  format,
  stacked = false,
  ...props
}: PlotProps & {
  stacked?: boolean
}) {
  return (
    <Plot data-slot="chart-bars" table={tableOf({ data, x, xLabel, format }, props.series)} {...props}>
      <BarChart data={data} margin={{ ...margin, right: 16 }} maxBarSize={32} accessibilityLayer={false}>
        {grid}
        {axes(x, format)}
        <ChartTooltip cursor={false} content={<ChartTooltipContent format={format} />} />
        {props.series.map(({ key }, index) => (
          <Bar
            key={key}
            dataKey={key}
            stackId={stacked ? "all" : undefined}
            fill={`var(--color-${key})`}
            radius={!stacked || index === props.series.length - 1 ? [4, 4, 0, 0] : 0}
            // A gap of 2px between the parts, as in a donut.
            stroke={stacked ? "var(--ground)" : undefined}
            strokeWidth={2}
          />
        ))}
      </BarChart>
    </Plot>
  )
}

/** Amounts over time that add up. The fill is faint, so the lines carry the picture. */
function ChartArea({
  data,
  x,
  xLabel,
  format,
  stacked = true,
  ...props
}: PlotProps & {
  /** Turn it off for amounts that do not add up. */
  stacked?: boolean
}) {
  return (
    <Plot data-slot="chart-area" table={tableOf({ data, x, xLabel, format }, props.series)} {...props}>
      <AreaChart data={data} margin={margin} accessibilityLayer={false}>
        {grid}
        {axes(x, format)}
        <ChartTooltip content={<ChartTooltipContent indicator="line" format={format} />} />
        {props.series.map(({ key }) => (
          <Area
            key={key}
            dataKey={key}
            type="monotone"
            stackId={stacked ? "all" : undefined}
            stroke={`var(--color-${key})`}
            strokeWidth={2}
            fill={`var(--color-${key})`}
            fillOpacity={0.08}
          />
        ))}
      </AreaChart>
    </Plot>
  )
}

export interface ChartSlice {
  label: string
  value: number
  color: ChartColor
}
type SliceProps = Omit<React.ComponentProps<"figure">, "children"> & {
  slices: ChartSlice[]
  /** What the chart shows, in one sentence. */
  label: string
  format?: (value: number) => string
}

/** Parts of a whole, at most five. Put the total in the middle with `center`. */
function ChartDonut({ slices, center, format = String, ...props }: SliceProps & { center?: React.ReactNode }) {
  const series = slices.map((slice, index) => ({ key: `s${index}`, label: slice.label, color: slice.color }))
  const data = slices.map((slice, index) => ({ name: `s${index}`, share: slice.value, fill: `var(--color-s${index})` }))
  return (
    <Plot
      data-slot="chart-donut"
      series={series}
      table={{ rows: slices.map((slice) => [slice.label, format(slice.value)]) }}
      middle={center}
      {...props}
    >
      <PieChart accessibilityLayer={false}>
        <ChartTooltip content={<ChartTooltipContent title={false} nameKey="name" format={format} />} />
        <Pie
          rootTabIndex={-1}
          data={data}
          dataKey="share"
          nameKey="name"
          innerRadius="70%"
          outerRadius="100%"
          stroke="var(--ground)"
          strokeWidth={2}
          startAngle={90}
          endAngle={-270}
        />
      </PieChart>
    </Plot>
  )
}

/** The same few measures for one to three things, such as suppliers. */
function ChartRadar({ data, x, xLabel, format, max, ...props }: PlotProps & { max?: number }) {
  return (
    <Plot
      data-slot="chart-radar"
      plotClassName="translate-y-2"
      table={tableOf({ data, x, xLabel, format }, props.series)}
      {...props}
    >
      <RadarChart data={data} accessibilityLayer={false}>
        <PolarGrid strokeDasharray="3 3" />
        <PolarAngleAxis dataKey={x} tickSize={14} {...quiet} />
        <PolarRadiusAxis
          angle={90}
          tickCount={3}
          domain={[0, max ?? "auto"]}
          tick={{ dx: 6, dy: 4, fontSize: 10 }}
          tickFormatter={format}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent format={format} />} />
        {props.series.map(({ key }) => (
          <Radar
            key={key}
            dataKey={key}
            stroke={`var(--color-${key})`}
            strokeWidth={2}
            fill={`var(--color-${key})`}
            fillOpacity={0.1}
          />
        ))}
      </RadarChart>
    </Plot>
  )
}

/** One share as a ring, with the number in the middle. */
function ChartRadial({
  value,
  max = 100,
  color = "blue",
  display = `${Math.round((100 * value) / max)}%`,
  note,
  ...props
}: Omit<React.ComponentProps<"figure">, "children" | "color"> & {
  value: number
  max?: number
  color?: ChartColor
  /** The text in the middle. */
  display?: string
  /** A few words under it. */
  note?: string
  /** What the chart shows, in one sentence. */
  label: string
}) {
  return (
    <Plot
      data-slot="chart-radial"
      series={[{ key: "share", label: props.label, color }]}
      table={{ rows: [[note ?? props.label, display]] }}
      // For the eyes. The table has both already.
      middle={
        <>
          <span aria-hidden className="text-2xl font-medium">
            {display}
          </span>
          {note && (
            <span aria-hidden className="text-xs text-muted-foreground">
              {note}
            </span>
          )}
        </>
      }
      {...props}
    >
      <RadialBarChart
        data={[{ share: value }]}
        startAngle={90}
        endAngle={-270}
        innerRadius="76%"
        outerRadius="100%"
        accessibilityLayer={false}
      >
        <PolarAngleAxis type="number" domain={[0, max]} tick={false} {...quiet} />
        <RadialBar dataKey="share" background cornerRadius={8} fill="var(--color-share)" />
      </RadialBarChart>
    </Plot>
  )
}

export interface ChartPointGroup {
  key: string
  label: string
  color: ChartColor
  points: { x: number; y: number; label?: string }[]
}

/** Two measures of many things. Shows where they gather and which one stands apart. */
function ChartScatter({
  groups,
  xLabel,
  yLabel,
  groupLabel = "Group",
  xFormat = String,
  yFormat = String,
  ...props
}: Omit<React.ComponentProps<"figure">, "children"> & {
  groups: ChartPointGroup[]
  /** What the chart shows, in one sentence. */
  label: string
  xLabel: string
  yLabel: string
  /** What stands above the names of the groups in the table for screen readers. */
  groupLabel?: string
  xFormat?: (value: number) => string
  yFormat?: (value: number) => string
}) {
  const named = groups.map((group) => ({
    ...group,
    points: group.points.map((point) => ({ ...point, name: point.label ?? group.label })),
  }))
  const series: ChartSeries[] = [
    { key: "x", label: xLabel, color: "gray" },
    { key: "y", label: yLabel, color: "gray" },
    ...groups.map(({ key, label, color }) => ({ key, label, color })),
  ]
  return (
    <Plot
      data-slot="chart-scatter"
      series={series}
      table={{
        head: [groupLabel, xLabel, yLabel],
        rows: named.flatMap(({ points }) => points.map(({ name, x, y }) => [name, xFormat(x), yFormat(y)])),
      }}
      {...props}
    >
      <ScatterChart margin={margin} accessibilityLayer={false}>
        {grid}
        <XAxis
          dataKey="x"
          type="number"
          name={xLabel}
          tickMargin={8}
          tickFormatter={xFormat}
          domain={["auto", "auto"]}
          {...quiet}
        />
        <YAxis dataKey="y" type="number" name={yLabel} width="auto" tickMargin={4} tickFormatter={yFormat} {...quiet} />
        <ZAxis range={[20, 20]} />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              nameKey="dataKey"
              title={(_, [line]) => (line?.payload as { name?: string })?.name}
              format={(value, { dataKey }) => (dataKey === "x" ? xFormat(value) : yFormat(value))}
            />
          }
        />
        {named.map((group) => (
          <Scatter
            key={group.key}
            name={group.label}
            data={group.points}
            fill={`var(--color-${group.key})`}
            stroke="var(--ground)"
            strokeWidth={1}
            isAnimationActive={false}
          />
        ))}
      </ScatterChart>
    </Plot>
  )
}

export interface MapTile {
  id: string
  name: string
  column: number
  row: number
}

// One tile per country, roughly where it lies. It needs no map data and small countries stay visible.
const europe: MapTile[] = [
  ["IS", "Iceland", 1, 1],
  ["NO", "Norway", 5, 1],
  ["SE", "Sweden", 6, 1],
  ["FI", "Finland", 7, 1],
  ["EE", "Estonia", 7, 2],
  ["IE", "Ireland", 1, 3],
  ["GB", "United Kingdom", 2, 3],
  ["DK", "Denmark", 5, 2],
  ["LV", "Latvia", 7, 3],
  ["NL", "Netherlands", 4, 3],
  ["DE", "Germany", 5, 3],
  ["PL", "Poland", 6, 3],
  ["LT", "Lithuania", 8, 3],
  ["BE", "Belgium", 3, 4],
  ["LU", "Luxembourg", 4, 4],
  ["CZ", "Czechia", 5, 4],
  ["SK", "Slovakia", 6, 4],
  ["UA", "Ukraine", 7, 4],
  ["FR", "France", 3, 5],
  ["CH", "Switzerland", 4, 5],
  ["AT", "Austria", 5, 5],
  ["HU", "Hungary", 6, 5],
  ["RO", "Romania", 7, 5],
  ["PT", "Portugal", 1, 6],
  ["ES", "Spain", 2, 6],
  ["IT", "Italy", 4, 6],
  ["SI", "Slovenia", 5, 6],
  ["HR", "Croatia", 6, 6],
  ["BG", "Bulgaria", 7, 6],
  ["MT", "Malta", 4, 7],
  ["GR", "Greece", 7, 7],
  ["CY", "Cyprus", 8, 7],
].map(([id, name, column, row]) => ({ id, name, column, row }) as MapTile)

/** A number per country. The darker the tile, the higher the number; countries without one stay grey. */
function ChartMap({
  className,
  values,
  tiles = europe,
  color = "blue",
  label,
  format = String,
  noData = "No data",
  ...props
}: Omit<React.ComponentProps<"figure">, "children" | "color"> & {
  /** A number for every tile, by the `id` of the tile. */
  values: Record<string, number>
  /** The map: a name and a place in the grid for every tile. */
  tiles?: MapTile[]
  color?: Hue
  label: string
  format?: (value: number) => string
  /** What the tooltip says about a tile without a number. */
  noData?: string
}) {
  const highest = Math.max(...Object.values(values), 0) || 1
  return (
    <figure
      data-slot="chart-map"
      aria-label={label}
      className={cn(`hue-${color}`, "flex w-full justify-center", className)}
      {...props}
    >
      <ul
        dir="ltr"
        className="grid w-full max-w-72 gap-1"
        style={{ gridTemplateColumns: `repeat(${Math.max(...tiles.map((tile) => tile.column))}, minmax(0, 1fr))` }}
      >
        {tiles.map((tile) => {
          const value = values[tile.id]
          const share = value === undefined ? 0 : value / highest
          const text = `${tile.name}: ${value === undefined ? noData : format(value)}`
          return (
            <li key={tile.id} style={{ gridColumn: tile.column, gridRow: tile.row }}>
              <Tooltip>
                <TooltipTrigger
                  aria-label={`${tile.id}, ${text}`}
                  className={cn(
                    "centered aspect-square w-full cursor-default rounded-sm bg-muted text-2xs font-medium text-muted-foreground focus-glow",
                    share > 0 && "text-foreground"
                  )}
                  style={
                    share > 0
                      ? {
                          backgroundColor: `color-mix(in oklab, var(--hue-solid) ${Math.round(18 + share * 82)}%, var(--card))`,
                        }
                      : undefined
                  }
                >
                  {tile.id}
                </TooltipTrigger>
                <TooltipContent>{text}</TooltipContent>
              </Tooltip>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}

export interface BalancePeriod {
  label: string
  income: number
  expense: number
  /** What is in the account at the end of the period. */
  balance: number
  /** `expected` is agreed but not paid yet, `forecast` is only a guess. */
  state?: "actual" | "expected" | "forecast"
}

/** Money in and out per period, with the balance as a line. What has not happened yet is pale or striped. */
function ChartBalance({
  periods,
  label,
  format = String,
  names,
  ...props
}: Omit<React.ComponentProps<"figure">, "children"> & {
  periods: BalancePeriod[]
  label: string
  format?: (value: number) => string
  /** The words for money in, money out and the balance, and for the periods in the table for screen readers. */
  names?: Partial<Record<"income" | "expense" | "balance" | "period", string>>
}) {
  const words = { income: "In", expense: "Out", balance: "Balance", period: "Period", ...names }
  const id = React.useId().replace(/:/g, "")
  const firstOpen = periods.findIndex((period) => (period.state ?? "actual") !== "actual")
  const data = periods.map((period, index) => ({
    ...period,
    expense: -period.expense,
    past: firstOpen < 0 || index < firstOpen ? period.balance : undefined,
    // The dashed part starts on the last known point, so the line does not break.
    future: firstOpen >= 0 && index >= firstOpen - 1 ? period.balance : undefined,
  }))
  const draw = (key: "income" | "expense", { payload, ...bar }: BarShapeProps) => {
    const state = (payload as BalancePeriod).state ?? "actual"
    return (
      <Rectangle
        {...bar}
        radius={3}
        fill={state === "forecast" ? `url(#${id}-${key})` : `var(--color-${key})`}
        fillOpacity={state === "expected" ? 0.35 : 1}
      />
    )
  }
  const series: ChartSeries[] = [
    { key: "income", label: words.income, color: "blue" },
    { key: "expense", label: words.expense, color: "orange" },
    { key: "balance", label: words.balance, color: "gray" },
  ]
  return (
    <Plot
      data-slot="chart-balance"
      series={series}
      label={label}
      table={{
        head: [words.period, words.income, words.expense, words.balance],
        rows: periods.map(({ label: name, income, expense, balance }) => [
          name,
          ...[income, expense, balance].map((value) => format(value)),
        ]),
      }}
      {...props}
    >
      <ComposedChart data={data} margin={margin} stackOffset="sign" barCategoryGap="28%" accessibilityLayer={false}>
        <defs>
          {(["income", "expense"] as const).map((key) => (
            <pattern
              key={key}
              id={`${id}-${key}`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="6" height="6" fill={`var(--color-${key})`} fillOpacity="0.12" />
              <line x1="0" y1="0" x2="0" y2="6" stroke={`var(--color-${key})`} strokeWidth="2.5" />
            </pattern>
          ))}
          <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-balance)" stopOpacity="0.11" />
            <stop offset="1" stopColor="var(--color-balance)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {grid}
        {axes("label", format)}
        <ReferenceLine y={0} stroke="var(--border)" />
        <ChartTooltip
          cursor={false}
          content={({ active, payload }) => {
            const period = payload?.[0]?.payload as (typeof data)[number] | undefined
            if (!active || !period) return null
            return (
              <div className="grid min-w-36 gap-1.5 rounded-lg bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-floating ring-1 ring-popover-border">
                <span className="font-medium">{period.label}</span>
                {series.map(({ key, label: name }) => (
                  <span key={key} className="hstack gap-2">
                    <span className="size-2.5 rounded-[2px]" style={{ backgroundColor: `var(--color-${key})` }} />
                    <span className="flex-1 text-muted-foreground">{name}</span>
                    <span className="font-medium tabular-nums">
                      {format(Math.abs(period[key as "income" | "expense" | "balance"]))}
                    </span>
                  </span>
                ))}
              </div>
            )
          }}
        />
        <Area
          dataKey="past"
          type="monotone"
          stroke="none"
          fill={`url(#${id}-fade)`}
          activeDot={false}
          legendType="none"
        />
        <Bar dataKey="income" stackId="all" fill="var(--color-income)" shape={(bar) => draw("income", bar)} />
        <Bar dataKey="expense" stackId="all" fill="var(--color-expense)" shape={(bar) => draw("expense", bar)} />
        <Line dataKey="past" type="monotone" stroke="var(--color-balance)" strokeWidth={2} dot={false} />
        <Line
          dataKey="future"
          type="monotone"
          stroke="var(--color-balance)"
          strokeWidth={2}
          strokeDasharray="4 4"
          dot={false}
        />
      </ComposedChart>
    </Plot>
  )
}

export { ChartArea, ChartBalance, ChartBars, ChartDonut, ChartLine, ChartMap, ChartRadar, ChartRadial, ChartScatter }
