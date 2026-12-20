import * as React from "react"
import {
  Add01Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUpDownIcon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  FilterHorizontalIcon,
  Package01Icon,
  Search01Icon,
  Store01Icon,
  UserIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import { AnimatedNumber } from "@/components/ui/animated-number"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CardKpi,
  CardKpiBreakdown,
  CardKpiDelta,
  CardKpiGroup,
  CardKpiHeader,
  CardKpiIcon,
  CardKpiLabel,
  CardKpiQualifiers,
  CardKpiToggle,
  CardKpiValue,
} from "@/components/ui/card-kpi"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { ChartTicks } from "@/components/ui/chart-ticks"
import { Chip, ChipLabel, ChipOpenLink, ChipTile } from "@/components/ui/chip"
import { DataTable, type DataTableColumn, type DataTableSort } from "@/components/ui/data-table"
import { Dot } from "@/components/ui/dot"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Filter,
  FilterClear,
  FilterField,
  FilterItem,
  FilterOperator,
  FilterRemove,
  FilterValue,
} from "@/components/ui/filter"
import { Heatmap, HeatmapLegend, type HeatmapCell } from "@/components/ui/heatmap"
import { Icon } from "@/components/ui/icon"
import {
  Inspector,
  InspectorIdentityHeader,
  InspectorReadOnly,
  InspectorRow,
  InspectorSection,
} from "@/components/ui/inspector"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { List, ListItem } from "@/components/ui/list"
import { Figure, SegmentedMeter } from "@/components/ui/meter"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Segment, SegmentItem } from "@/components/ui/segment"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ViewToolbar, ViewToolbarActions, ViewToolbarLeading, ViewToolbarSeparator } from "@/components/ui/view-toolbar"
import { money, orders, people, stages, type Order } from "@/components/samples/data"
import { orderColumns, useOrders } from "@/components/samples/order-columns"
import { DuePill, PersonPill, StageMark, StagePill } from "@/components/samples/order-pills"

/** Records. Try the arrow keys, Space, Shift, Enter. Headers sort, the title can be edited, and a pill opens its list. */
export function DataTable_Records() {
  const [rows, change] = useOrders()
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["WO-1041"]))
  const [sort, setSort] = React.useState<DataTableSort>(null)
  const columns = React.useMemo(() => orderColumns(change), [change])
  return (
    <DataTable
      label="Orders"
      columns={columns}
      rows={rows}
      rowId={(order) => order.id}
      selected={selected}
      onSelectedChange={setSelected}
      sort={sort}
      onSortChange={setSort}
    />
  )
}

/** Groups. Each one folds and carries its own subtotal. */
export function DataTable_Groups() {
  const [all, change] = useOrders()
  const [collapsed, setCollapsed] = React.useState<Set<string>>(new Set())
  const columns = React.useMemo(() => orderColumns(change).filter((column) => column.id !== "stage"), [change])
  const groups = React.useMemo(
    () =>
      (["waiting", "progress", "review"] as const).map((stage) => {
        const rows = all.filter((order) => order.stage === stage)
        return {
          id: stage,
          label: (
            <span className="inline-flex items-center gap-2">
              <StageMark stage={stage} /> {stages[stage].label}
            </span>
          ),
          rows,
          aside: money(rows.reduce((sum, order) => sum + order.total, 0)),
        }
      }),
    [all]
  )
  return (
    <DataTable
      label="Orders by stage"
      columns={columns}
      groups={groups}
      rowId={(order) => order.id}
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
    />
  )
}

/** Long lists, in a frame. Ten thousand rows; only the ones on screen exist. */
export function DataTable_Long() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const rows = React.useMemo(
    () =>
      Array.from({ length: 10000 }, (_, i) => ({
        id: String(i),
        part: `Part ${String(i + 1).padStart(5, "0")}`,
        shelf: `${"ABCDEF"[i % 6]}${(i % 24) + 1}`,
        stock: (i * 7) % 96,
      })),
    []
  )
  const columns = React.useMemo<DataTableColumn<(typeof rows)[number]>[]>(
    () => [
      {
        id: "part",
        header: "Part",
        width: 240,
        cell: (row) => <span className="font-medium text-foreground">{row.part}</span>,
      },
      { id: "shelf", header: "Shelf", width: 160, cell: (row) => row.shelf },
      { id: "stock", header: "In stock", width: 120, align: "end", cell: (row) => row.stock },
    ],
    []
  )
  return (
    <DataTable
      variant="outline"
      className="max-h-72"
      label="Parts"
      columns={columns}
      rows={rows}
      rowId={(row) => row.id}
      selected={selected}
      onSelectedChange={setSelected}
    />
  )
}

/** Plain. For settings and short lists, without selection or editing. */
export function Table_Plain() {
  return (
    <Table className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Person</TableHead>
          <TableHead width="status">Role</TableHead>
          <TableHead width="amount" numeric>
            Orders
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map((person) => (
          <TableRow key={person.id}>
            <TableCell width="fill">{person.name}</TableCell>
            <TableCell muted>{person.role}</TableCell>
            <TableCell numeric>{orders.filter((order) => order.person === person).length}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** On top of a list. Views on the left; search, filter, sort and the main action on the right. */
export function ViewToolbar_List() {
  return (
    <ViewToolbar>
      <ViewToolbarLeading>
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All orders</TabsTrigger>
            <TabsTrigger value="mine">Mine</TabsTrigger>
            <TabsTrigger value="late">Late</TabsTrigger>
          </TabsList>
        </Tabs>
      </ViewToolbarLeading>
      <ViewToolbarActions>
        <Button variant="muted" size="icon-sm" aria-label="Search">
          <Icon icon={Search01Icon} />
        </Button>
        <Button variant="muted" size="icon-sm" aria-label="Filter">
          <Icon icon={FilterHorizontalIcon} />
        </Button>
        <Button variant="muted" size="icon-sm" aria-label="Sort">
          <Icon icon={ArrowUpDownIcon} />
        </Button>
        <ViewToolbarSeparator />
        <ButtonGroup>
          <Button variant="outline" size="xs">
            New
          </Button>
          <Button variant="outline" size="icon-xs" aria-label="More ways to create">
            <Icon icon={ArrowDown01Icon} />
          </Button>
        </ButtonGroup>
      </ViewToolbarActions>
    </ViewToolbar>
  )
}

const filterFields = {
  stage: { label: "Stage", icon: CheckmarkCircle02Icon, options: Object.values(stages) },
  person: { label: "Mechanic", icon: UserIcon, options: people.map(({ name }) => ({ label: name, color: undefined })) },
  customer: {
    label: "Customer",
    icon: Store01Icon,
    options: [...new Set(orders.map((order) => order.customer))].map((label) => ({ label, color: undefined })),
  },
}
type Condition = { field: keyof typeof filterFields; operator: string; value?: string }

/** Conditions. One pill for each, cut into the field, the comparison, the value and a cross. The comparison and the value open lists. */
export function Filter_Conditions() {
  const [conditions, setConditions] = React.useState<Condition[]>([
    { field: "stage", operator: "is", value: "In progress" },
    { field: "person", operator: "is not", value: "Jonas Lind" },
  ])
  const unused = (["stage", "person", "customer"] as const).filter(
    (key) => !conditions.some(({ field }) => field === key)
  )
  const change = (field: Condition["field"], next: Partial<Condition>) =>
    setConditions((all) => all.map((condition) => (condition.field === field ? { ...condition, ...next } : condition)))
  return (
    <Filter>
      {conditions.map(({ field, operator, value }) => {
        const { label, icon, options } = filterFields[field]
        const color = options.find((option) => option.label === value)?.color
        return (
          <FilterItem key={field}>
            <FilterField>
              <Icon icon={icon} /> {label}
            </FilterField>
            <FilterOperator
              options={["is", "is not"]}
              value={operator}
              onValueChange={(operator) => change(field, { operator })}
            />
            <DropdownMenu>
              <DropdownMenuTrigger render={<FilterValue placeholder={!value} />}>
                {color && <Dot color={color} />}
                {value ?? "Choose"}
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuRadioGroup value={value} onValueChange={(value) => change(field, { value })}>
                  {options.map((option) => (
                    <DropdownMenuRadioItem key={option.label} value={option.label} closeOnClick>
                      {option.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <FilterRemove
              onClick={() => setConditions((all) => all.filter((condition) => condition.field !== field))}
            />
          </FilterItem>
        )
      })}
      {unused.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="muted" size="sm" />}>
            <Icon icon={Add01Icon} /> Filter
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {unused.map((field) => (
              <DropdownMenuItem key={field} onClick={() => setConditions((all) => [...all, { field, operator: "is" }])}>
                <Icon icon={filterFields[field].icon} /> {filterFields[field].label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {conditions.length > 0 && <FilterClear onClick={() => setConditions([])} />}
    </Filter>
  )
}

/** States. The amber dot marks a change nobody has saved, dashes a filter that is off, grey one you can't change. */
export function Filter_States() {
  return (
    <Filter>
      <FilterItem modified>
        <FilterField>
          <Icon icon={UserIcon} />
          Mechanic
        </FilterField>
        <FilterOperator options={["is"]} value="is" />
        <FilterValue placeholder>Anyone</FilterValue>
        <FilterRemove />
      </FilterItem>
      <FilterItem inactive>
        <FilterField>
          <Icon icon={Store01Icon} />
          Shop
        </FilterField>
        <FilterOperator options={["is"]} value="is" />
        <FilterValue>Harbour</FilterValue>
        <FilterRemove />
      </FilterItem>
      <FilterItem locked>
        <FilterField>
          <Icon icon={Calendar03Icon} />
          Year
        </FilterField>
        <FilterOperator options={["is"]} value="is" />
        <FilterValue>2026</FilterValue>
      </FilterItem>
    </Filter>
  )
}

/** Two lines and a mark. For people, places and parts inside a card. */
export function List_Basic() {
  return (
    <List className="max-w-sm">
      <ListItem mark={<Icon icon={Package01Icon} />} title="Chain, 11 speed" description="Shelf B12">
        3 left
      </ListItem>
      <ListItem mark={<Icon icon={Package01Icon} />} title="Brake pads, organic" description="Shelf A4">
        28 left
      </ListItem>
    </List>
  )
}

/** Cards and rows. An outlined item stands alone. Muted ones are rows, 1px apart like in a table. */
export function Item_Variants() {
  const [open, setOpen] = React.useState("Price list 2026")
  return (
    <div className="flex max-w-md flex-col gap-4">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <Icon icon={Wrench01Icon} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Service checklist</ItemTitle>
          <ItemDescription>24 points, changed in June</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Open
          </Button>
        </ItemActions>
      </Item>
      <ItemGroup>
        {["Price list 2026", "Opening hours", "Rental contract"].map((name) => (
          <Item
            key={name}
            variant="muted"
            size="sm"
            render={<button type="button" aria-current={name === open || undefined} onClick={() => setOpen(name)} />}
          >
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
            </ItemContent>
            <ItemActions>
              <Icon flip icon={ArrowRight01Icon} className="size-4 text-muted-foreground" />
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}

/** Facts of one record. What can be changed is a pill. What cannot is plain text, and lines up with the words in the pills. */
export function Inspector_Record() {
  const [order, setOrder] = React.useState(orders[0])
  const change = (patch: Partial<Order>) => setOrder({ ...order, ...patch })
  return (
    <div className="w-80 max-w-full overflow-hidden rounded-xl border">
      <Inspector density="record">
        <InspectorIdentityHeader icon={<Icon icon={Wrench01Icon} />} title={order.id} />
        <InspectorSection title="Order">
          <InspectorRow label="Stage">
            <StagePill order={order} onChange={change} />
          </InspectorRow>
          <InspectorRow label="Customer">
            <Chip>
              <ChipTile color="violet">H</ChipTile>
              <ChipLabel>{order.customer}</ChipLabel>
              <ChipOpenLink href="#Inspector" aria-label={`Open ${order.customer}`} />
            </Chip>
          </InspectorRow>
          <InspectorRow label="Mechanic">
            <PersonPill order={order} onChange={change} />
          </InspectorRow>
        </InspectorSection>
        <InspectorSection title="Time" collapsible>
          <InspectorRow label="Due">
            <DuePill order={order} onChange={change} />
          </InspectorRow>
          <InspectorRow label="Estimate">
            <InspectorReadOnly>{order.hours} hours</InspectorReadOnly>
          </InspectorRow>
          <InspectorRow label="Priority">
            <Segment variant="field" defaultValue="normal" aria-label="Priority">
              <SegmentItem value="low">Low</SegmentItem>
              <SegmentItem value="normal">Normal</SegmentItem>
              <SegmentItem value="high">High</SegmentItem>
            </Segment>
          </InspectorRow>
        </InspectorSection>
      </Inspector>
    </div>
  )
}

/** A number that matters. What it counts, how it moved and what it is made of. */
export function CardKpi_Value() {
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

/** Only a number. `flat` moves the title and the number together, `grouped` leaves room for a chart. */
export function CardKpi_Spacing() {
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

/** With an icon. It has a colour of its own or follows the `tone` of the card. `hint` explains it, and the change says what it is compared with. */
export function CardKpi_Icons() {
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

/** With a share. The ticks below show how much of the whole that is. */
export function CardKpi_Share() {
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

/** As a filter. Each card is a toggle for the list below it. */
export function CardKpi_Filter() {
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

/** Parts of a whole. The numbers are always listed, so nobody has to judge lengths. */
export function Meter_Parts() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Figure value="31.5 h" description="Planned this week" delta={<Badge>of 40 h</Badge>} />
      <SegmentedMeter
        label="Planned hours"
        total={40}
        parts={[
          { label: "Repairs", value: 18, color: "blue", display: "18 h" },
          { label: "Services", value: 10.5, color: "orange", display: "10.5 h" },
          { label: "Fittings", value: 3, color: "teal", display: "3 h" },
        ]}
      />
    </div>
  )
}

/** How far along. With a label and the number, because a bar alone says little. */
export function Progress_Labelled() {
  return (
    <div className="grid max-w-sm gap-5">
      <Progress value={60}>
        <ProgressLabel>Checklist</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={88} tone="warning">
        <ProgressLabel>Bench time used</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  )
}

/** A share as ticks. Lighter than a bar, and it reads at small sizes. */
export function ChartTicks_Share() {
  return (
    <div className="grid max-w-sm gap-6">
      <ChartTicks value={62} label="62 of 100 slots taken" />
      <ChartTicks value={18} max={40} color="red" scale={[0, 20, 40]} label="18 of 40 in stock" />
    </div>
  )
}

/** Activity over weeks. One square per day, darker when more happened. */
export function Heatmap_Year() {
  const cells = React.useMemo<HeatmapCell[]>(
    () =>
      Array.from({ length: 26 * 7 }, (_, i) => {
        const date = new Date(2026, 2, 30 + i)
        const count = date.getDay() === 0 ? 0 : (i * 13 + (i % 5) * 7) % 9
        return {
          level: Math.min(4, Math.ceil(count / 2)) as HeatmapCell["level"],
          label: `${date.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}: ${count} orders`,
        }
      }),
    []
  )
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <Heatmap cells={cells} label="Orders per day, April to September 2026" />
      <HeatmapLegend className="self-end" />
    </div>
  )
}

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

/** Stacked. `chart-1` to `chart-5` are the colours of every chart, in their fixed order. Give each kind the same one everywhere. */
export function Chart_Stacked() {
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

const compared = {
  booked: { label: "Booked", color: "var(--chart-1)" },
  walkIn: { label: "Walked in", color: "var(--chart-neutral)" },
} satisfies ChartConfig

/** Compared. Colour the line that matters and leave the other one grey. */
export function Chart_Lines() {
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

/** Trend. One value over time inside a small card. No axis, the tooltip has the numbers. */
export function Chart_Trend() {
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

/** Counts to the new value. For a total that changes while you watch. */
export function AnimatedNumber_Total() {
  const [value, setValue] = React.useState(248)
  return (
    <div className="flex items-center gap-4">
      <AnimatedNumber value={value} format={money} className="w-24 text-2xl font-medium" />
      <Button variant="outline" size="sm" onClick={() => setValue((v) => v + 36)}>
        Add brake pads
      </Button>
    </div>
  )
}
