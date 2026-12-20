"use client"

import * as React from "react"
import { Legend, RechartsThemeProvider, ResponsiveContainer, Tooltip, type RechartsTheme } from "recharts"

import { cn } from "@/lib/utils"

/** What a chart knows about its series: the key is the field in the data. */
export type ChartConfig = Record<
  string,
  {
    /** The name in the tooltip and the legend. */
    label?: React.ReactNode
    /** Any CSS colour. The chart finds it as `var(--color-<key>)`. Tokens change with the theme by themselves. */
    color?: string
    /** Stands in front of the name instead of the colour. */
    icon?: React.ComponentType
  }
>

const SeriesContext = React.createContext<ChartConfig>({})

/** A line of the tooltip or the legend, the way Recharts hands it over. */
interface Entry {
  dataKey?: unknown
  name?: unknown
  value?: unknown
  color?: string
  type?: string
  payload?: unknown
}

/** A slice of a pie says in its own data which series it is, a line or a bar is called like its field. */
function useSeries(nameKey?: string) {
  const series = React.useContext(SeriesContext)
  return (entry: Entry) => {
    const own = nameKey === undefined ? undefined : (entry.payload as Record<string, unknown> | undefined)?.[nameKey]
    const keys = [own, nameKey && entry[nameKey as keyof Entry], entry.name, entry.dataKey].map(String)
    return series[keys.find((key) => key in series) ?? ""]
  }
}

/** The colours of everything a chart does not colour itself. Being tokens, they change with the theme. */
const theme: RechartsTheme = {
  graphicalItems: [1, 2, 3, 4, 5].map((place) => ({ stroke: `var(--chart-${place})`, fill: `var(--chart-${place})` })),
  typography: { color: "var(--muted-foreground)" },
  axis: { stroke: "var(--muted-foreground)" },
  grid: { stroke: "var(--border)" },
  reference: { stroke: "var(--border)", fill: "var(--muted)" },
  barBackground: { fill: "var(--muted)" },
}

const colorsOf = (config: ChartConfig) =>
  Object.fromEntries(Object.entries(config).map(([key, { color }]) => [`--color-${key}`, color])) as React.CSSProperties

/**
 * The box around a chart of Recharts. It takes the width of its place and is 16 to 9, until a class says otherwise.
 * Parts without a colour of their own get one from the theme.
 */
function ChartContainer({
  config,
  initialSize = { width: 320, height: 200 },
  className,
  style,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** The label and the colour of every series. Colours become `var(--color-<key>)`. */
  config: ChartConfig
  /** The size before the first measurement, so that a chart is there on the first frame. */
  initialSize?: { width: number; height: number }
  children: React.ComponentProps<typeof ResponsiveContainer>["children"]
}) {
  return (
    <SeriesContext value={config}>
      <div
        data-slot="chart"
        className={cn("flex aspect-video justify-center text-xs", className)}
        style={{ ...colorsOf(config), ...style }}
        {...props}
      >
        <RechartsThemeProvider value={theme}>
          <ResponsiveContainer initialDimension={initialSize}>{children}</ResponsiveContainer>
        </RechartsThemeProvider>
      </div>
    </SeriesContext>
  )
}

const ChartTooltip = Tooltip

const marks = {
  /** A small square. */
  dot: "my-auto size-2.5 bg-current",
  /** A bar as high as the line, or as both lines when there is a title. */
  line: "w-1 bg-current",
  /** For a forecast or a target. */
  dashed: "border-[1.5px] border-dashed border-current",
  none: "hidden",
}

/** The numbers under the pointer. With a single series the title moves next to the bar. */
function ChartTooltipContent({
  active,
  label,
  payload = [],
  indicator = "dot",
  title = (text) => text,
  format = (value) => value.toLocaleString("en"),
  nameKey,
  className,
}: {
  /** Recharts fills in `active`, `label` and `payload`. */
  active?: boolean
  label?: React.ReactNode
  payload?: readonly Entry[]
  /** The mark in front of every value. */
  indicator?: keyof typeof marks
  /** Writes the title. It gets the place on the axis and the lines. `false` leaves the title out. */
  title?: false | ((label: React.ReactNode, lines: readonly Entry[]) => React.ReactNode)
  /** How a number is written. */
  format?: (value: number, entry: Entry) => string
  /** The field that holds the key of the series, when the data has one. */
  nameKey?: string
  className?: string
}) {
  const seriesOf = useSeries(nameKey)
  const lines = payload.filter(({ type }) => type !== "none")
  if (!active || !lines.length) return null

  const words = title && title(label, lines)
  const heading = words != null && words !== false && words !== "" && <p className="font-medium">{words}</p>
  const single = lines.length === 1 && indicator !== "dot"

  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        "vstack min-w-32 gap-1.5 rounded-lg bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-floating ring-1 ring-popover-border",
        className
      )}
    >
      {!single && heading}
      {lines.map((entry, index) => {
        const { label: name = String(entry.name ?? ""), icon: Mark } = seriesOf(entry) ?? {}
        const fill = (entry.payload as { fill?: string } | undefined)?.fill ?? entry.color
        return (
          <div key={index} className="flex gap-2 leading-none">
            {Mark ? (
              <span className="my-auto text-muted-foreground *:size-2.5">
                <Mark />
              </span>
            ) : (
              <span className={cn("shrink-0 rounded-[2px]", marks[indicator])} style={{ color: fill }} />
            )}
            <span className="vstack gap-1.5">
              {single && heading}
              <span className="text-muted-foreground">{name}</span>
            </span>
            {entry.value != null && (
              <span className="ms-auto self-end ps-1 font-medium text-foreground tabular-nums">
                {typeof entry.value === "number" ? format(entry.value, entry) : String(entry.value)}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** Lists the series in the order they are drawn. */
function ChartLegend(props: React.ComponentProps<typeof Legend>) {
  return <Legend itemSorter={null} {...props} />
}

function ChartLegendContent({
  payload = [],
  verticalAlign = "bottom",
  nameKey,
  className,
}: {
  /** Recharts fills in `payload` and `verticalAlign`. */
  payload?: readonly Entry[]
  verticalAlign?: "top" | "middle" | "bottom"
  /** The field that holds the key of the series, when the data has one. */
  nameKey?: string
  className?: string
}) {
  const seriesOf = useSeries(nameKey)
  return (
    <ul
      data-slot="chart-legend"
      className={cn("centered gap-4", verticalAlign === "bottom" ? "pt-3" : "pb-3", className)}
    >
      {payload.map((entry, index) => {
        if (entry.type === "none") return null
        const { label, icon: Mark } = seriesOf(entry) ?? {}
        return (
          <li key={index} className="hstack gap-1.5">
            {Mark ? (
              <span className="text-muted-foreground *:size-3">
                <Mark />
              </span>
            ) : (
              <span className="size-2 rounded-[2px]" style={{ backgroundColor: entry.color }} />
            )}
            {label}
          </li>
        )
      })}
    </ul>
  )
}

export { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent }
