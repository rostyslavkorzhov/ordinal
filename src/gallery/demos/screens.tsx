import * as React from "react"
import {
  Add01Icon,
  AiMagicIcon,
  Alert02Icon,
  Archive02Icon,
  Calendar03Icon,
  Cancel01Icon,
  CheckListIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Coins01Icon,
  Copy01Icon,
  Database01Icon,
  Delete02Icon,
  Download04Icon,
  File01Icon,
  FilterHorizontalIcon,
  GitBranchIcon,
  Invoice01Icon,
  Link01Icon,
  Mail01Icon,
  MoreHorizontalIcon,
  Package01Icon,
  PencilEdit02Icon,
  Settings01Icon,
  TextIcon,
  UserIcon,
  UserMultiple02Icon,
  ViewOffSlashIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { ActionBar, ActionBarFold, ActionBarSelection, ActionBarSeparator } from "@/components/ui/action-bar"
import { Activity, ActivityActor, ActivityItem } from "@/components/ui/activity"
import { AppShell, AppShellAside, AppShellCorner } from "@/components/ui/app-shell"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Block, BlockHandle, BlockTitle } from "@/components/ui/block"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  CardKpi,
  CardKpiBreakdown,
  CardKpiGroup,
  CardKpiHeader,
  CardKpiLabel,
  CardKpiValue,
} from "@/components/ui/card-kpi"
import { ChainOfThought, ChainOfThoughtStep, Response } from "@/components/ui/chain-of-thought"
import { ChartArea, ChartBars } from "@/components/ui/charts"
import { Checkbox } from "@/components/ui/checkbox"
import { Chip, ChipLabel } from "@/components/ui/chip"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { DocumentProperties, DocumentSheet, DocumentStage, DocumentViewer } from "@/components/ui/document"
import { Dot } from "@/components/ui/dot"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Inspector, InspectorIdentityHeader, InspectorRow, InspectorSection } from "@/components/ui/inspector"
import {
  Board,
  type CardTarget,
  KanbanCard,
  KanbanCardFields,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnEmpty,
  KanbanColumnHeader,
} from "@/components/ui/kanban"
import { Message, MessageContent, MessageGroup } from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { NumberField } from "@/components/ui/number-field"
import { Page, PageBody, PageHeader, PageHeaderTitle, PageSaveStatus, PageShare, PageTitle } from "@/components/ui/page"
import {
  Popover,
  PopoverContent,
  PopoverGroup,
  PopoverItem,
  PopoverLabel,
  PopoverSeparator,
  PopoverTrigger,
} from "@/components/ui/popover"
import { PromptInput } from "@/components/ui/prompt-input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Segment, SegmentItem } from "@/components/ui/segment"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsGroup, SettingsPage, SettingsRow, SettingsSection } from "@/components/ui/settings"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsBar, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ViewToolbar, ViewToolbarActions, ViewToolbarLeading } from "@/components/ui/view-toolbar"
import { WorkflowCanvas, WorkflowEdge, WorkflowHandle, WorkflowNode } from "@/components/ui/workflow"
import { day, money, orders, people, stages, type Order, type Person, type Stage } from "@/components/samples/data"
import { useIsMobile } from "@/hooks/use-mobile"
import { Hills } from "@/components/samples/hills"
import { CustomerPill, DuePill, PersonPill, StageMark, StagePill } from "@/components/samples/order-pills"

const [ines, tomasz, amara, , priya] = people

function Frame({ children, className = "h-160" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`${className} flex w-full flex-col overflow-hidden rounded-3xl border bg-background`}>
      {children}
    </div>
  )
}

function Path({ items, children }: { items: string[]; children?: React.ReactNode }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <Breadcrumb>
        <BreadcrumbList>
          {items.map((item, index) => (
            <React.Fragment key={item}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {index === items.length - 1 ? (
                  <BreadcrumbPage>{item}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href="#Screens">{item}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      {children}
    </div>
  )
}

function Face({ person, alone, size = "xs" }: { person: Person; alone?: boolean; size?: "xs" | "sm" }) {
  return (
    <Avatar size={size} color={person.color} aria-label={alone ? person.name : undefined}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  )
}

/** Form builder. People write the form where others will fill it in. Settings open beside a question. */
export function Screens_FormBuilder() {
  const [selected, setSelected] = React.useState<string | null>("brake")
  const [required, setRequired] = React.useState<Record<string, boolean>>({ bike: true })
  const [hidden, setHidden] = React.useState<string[]>([])
  const questions: [string, string, React.ReactNode][] = [
    [
      "bike",
      "Which bike is it?",
      <Input key="a" variant="subtle" aria-label="Which bike is it?" placeholder="Make, colour or frame number" />,
    ],
    [
      "brake",
      "How do the brakes feel?",
      <RadioGroup key="b" aria-label="How do the brakes feel?">
        {["Firm", "Soft", "I have not tried them"].map((answer) => (
          <label key={answer} className="flex w-fit items-center gap-2 text-sm">
            <RadioGroupItem value={answer} /> {answer}
          </label>
        ))}
      </RadioGroup>,
    ],
    [
      "note",
      "Anything else we should know?",
      <Textarea key="c" variant="subtle" aria-label="Anything else?" rows={2} placeholder="Your answer" />,
    ],
  ]
  return (
    <Frame>
      <Page>
        <PageHeader
          actions={
            <>
              <PageSaveStatus status="saved" className="max-sm:hidden" />
              <Button variant="secondary" size="sm">
                Share
              </Button>
              <Button size="sm">Publish</Button>
            </>
          }
        >
          <Path items={["Forms", "Before the repair"]}>
            <Badge>Draft</Badge>
          </Path>
        </PageHeader>
        <PageBody className="block p-0">
          <div className="mx-auto w-full max-w-160 px-12 pt-4 pb-10">
            <div className="mb-6 aspect-3/1 overflow-hidden rounded-xl">
              <Hills seed={8} />
            </div>
            <h2 className="text-2xl font-semibold">Before the repair</h2>
            <p className="mt-2 text-muted-foreground">Four questions, two minutes. We call if something is unclear.</p>
            {questions
              .filter(([id]) => !hidden.includes(id))
              .map(([id, title, field]) => (
                <Block key={id} className="mt-5" selected={selected === id} onClick={() => setSelected(id)}>
                  <BlockHandle>
                    <Popover onOpenChange={(open) => open && setSelected(id)}>
                      <PopoverTrigger
                        render={<Button variant="muted" size="icon-xs" aria-label={`Settings of “${title}”`} />}
                      >
                        <Icon icon={Settings01Icon} />
                      </PopoverTrigger>
                      <PopoverContent align="start" side="inline-start" variant="flush" className="w-64 p-1">
                        <PopoverLabel>Settings</PopoverLabel>
                        <PopoverGroup>
                          <label className="flex h-7 items-center justify-between rounded-md px-2 text-sm">
                            Required
                            <Switch
                              size="sm"
                              checked={!!required[id]}
                              onCheckedChange={(on) => setRequired({ ...required, [id]: on })}
                            />
                          </label>
                        </PopoverGroup>
                        <PopoverSeparator />
                        <PopoverLabel>Actions</PopoverLabel>
                        <PopoverGroup>
                          <PopoverItem>
                            <Icon icon={Copy01Icon} /> Duplicate
                          </PopoverItem>
                          <PopoverItem onClick={() => setHidden([...hidden, id])}>
                            <Icon icon={ViewOffSlashIcon} /> Hide
                          </PopoverItem>
                          <PopoverItem>
                            <Icon icon={GitBranchIcon} /> Show only if…
                          </PopoverItem>
                        </PopoverGroup>
                      </PopoverContent>
                    </Popover>
                  </BlockHandle>
                  <div className="flex flex-col gap-2 py-1">
                    <BlockTitle required={required[id]}>{title}</BlockTitle>
                    {field}
                  </div>
                </Block>
              ))}
            <Button className="mt-8">Send</Button>
          </div>
        </PageBody>
      </Page>
    </Frame>
  )
}

/** Board with fields. Every value on a card can be changed there. Cards move by drag, with the keyboard or the menu. */
export function Screens_Board() {
  const [cards, setCards] = React.useState(orders.slice(0, 6))
  const change = (id: string, part: Partial<Order>) =>
    setCards((cards) => cards.map((card) => (card.id === id ? { ...card, ...part } : card)))
  const move = (id: string, { column, before }: CardTarget) =>
    setCards((cards) => {
      const card = { ...cards.find((card) => card.id === id)!, stage: column as Stage }
      const rest = cards.filter((card) => card.id !== id)
      const at = before ? rest.findIndex((card) => card.id === before) : rest.length
      return rest.toSpliced(at, 0, card)
    })
  return (
    <Frame className="h-128">
      <PageHeader
        actions={
          <Button size="sm" variant="outline">
            <Icon icon={Add01Icon} /> New order
          </Button>
        }
      >
        <Path items={["Orders", "Board"]} />
      </PageHeader>
      <Board className="min-h-0 flex-1 pb-4" onMove={move}>
        {(Object.keys(stages) as Stage[]).map((stage) => {
          const own = cards.filter((card) => card.stage === stage)
          return (
            <KanbanColumn key={stage} value={stage} aria-label={stages[stage].label}>
              <KanbanColumnHeader
                icon={<StageMark stage={stage} />}
                name={stages[stage].label}
                count={own.length}
                actions={
                  <Button variant="ghost" size="icon-sm" aria-label={`New in ${stages[stage].label}`}>
                    <Icon icon={Add01Icon} />
                  </Button>
                }
              />
              <KanbanColumnContent>
                {own.length === 0 && <KanbanColumnEmpty>No orders</KanbanColumnEmpty>}
                {own.map((card) => (
                  <KanbanCard key={card.id} value={card.id} aria-label={card.title}>
                    <KanbanCardHeader reference={card.id}>
                      <PersonPill compact order={card} onChange={(patch) => change(card.id, patch)} />
                    </KanbanCardHeader>
                    <KanbanCardTitle>{card.title}</KanbanCardTitle>
                    <KanbanCardFields>
                      <StagePill order={card} onChange={(patch) => change(card.id, patch)} />
                      <CustomerPill order={card} onChange={(patch) => change(card.id, patch)} />
                      <DuePill order={card} onChange={(patch) => change(card.id, patch)} />
                    </KanbanCardFields>
                    <KanbanCardFooter className="tabular-nums">{money(card.total)}</KanbanCardFooter>
                  </KanbanCard>
                ))}
              </KanbanColumnContent>
            </KanbanColumn>
          )
        })}
      </Board>
    </Frame>
  )
}

const months = [
  { month: "Apr", issued: 10.9, received: 8.4 },
  { month: "May", issued: 13.7, received: 11.2 },
  { month: "Jun", issued: 16.1, received: 12.9 },
  { month: "Jul", issued: 15.2, received: 14.8 },
  { month: "Aug", issued: 17.6, received: 13.1 },
  { month: "Sep", issued: 18.9, received: 15.4 },
]
const thousand = (value: number) => (value ? `€${value}k` : "€0")

/** Report. Two figures that belong together, what they are made of, and the records behind them. */
export function Screens_Report() {
  const [period, setPeriod] = React.useState("half")
  const columns = React.useMemo<DataTableColumn<Order>[]>(
    () => [
      {
        id: "customer",
        header: "Customer",
        width: 220,
        cell: (order) => <span className="truncate font-medium text-foreground">{order.customer}</span>,
      },
      { id: "order", header: "Order", width: 240, cell: (order) => <span className="truncate">{order.title}</span> },
      { id: "due", header: "Due", width: 100, cell: (order) => day(order.due) },
      { id: "total", header: "Open", width: 120, align: "end", cell: (order) => money(order.total) },
    ],
    []
  )
  return (
    <Frame className="h-200">
      <Page>
        <PageHeader
          actions={
            <>
              <PageShare url="https://example.com/reports/september" />
              <Button variant="muted" size="icon-sm" aria-label="Download">
                <Icon icon={Download04Icon} />
              </Button>
            </>
          }
        >
          <Path items={["Reports", "Invoices"]} />
        </PageHeader>
        <PageBody className="gap-6">
          <PageTitle
            actions={
              <Segment
                size="xs"
                value={period}
                onValueChange={(value) => setPeriod(value as string)}
                aria-label="Period"
              >
                <SegmentItem value="month">Month</SegmentItem>
                <SegmentItem value="half">6 months</SegmentItem>
              </Segment>
            }
          >
            Invoices, April to September
          </PageTitle>
          <div className="grid gap-4 lg:grid-cols-2">
            <CardKpi>
              <CardKpiHeader icon={<Icon icon={Invoice01Icon} />} title="Issued" />
              <CardKpiGroup>
                <CardKpiLabel>212 invoices</CardKpiLabel>
                <CardKpiValue>€92,400</CardKpiValue>
              </CardKpiGroup>
              <CardKpiBreakdown
                parts={[
                  { label: "Paid", value: 75800, color: "emerald", display: "€75,800" },
                  { label: "Open", value: 12900, color: "gray", display: "€12,900" },
                  { label: "Late", value: 3700, color: "red", display: "€3,700" },
                ]}
              />
            </CardKpi>
            <CardKpi>
              <CardKpiHeader icon={<Icon icon={Coins01Icon} />} title="Received" />
              <CardKpiGroup>
                <CardKpiLabel>96 invoices</CardKpiLabel>
                <CardKpiValue>€41,200</CardKpiValue>
              </CardKpiGroup>
              <CardKpiBreakdown
                parts={[
                  { label: "Paid", value: 33100, color: "emerald", display: "€33,100" },
                  { label: "Open", value: 8100, color: "gray", display: "€8,100" },
                ]}
              />
            </CardKpi>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <ChartBars
              data={period === "half" ? months : months.slice(-1)}
              x="month"
              series={[
                { key: "issued", label: "Issued", color: "blue" },
                { key: "received", label: "Received", color: "orange" },
              ]}
              format={thousand}
              label="Invoices issued and received per month, in thousand euros"
            />
            <ChartArea
              data={months}
              x="month"
              series={[{ key: "issued", label: "Issued", color: "blue" }]}
              format={thousand}
              label="Invoices issued per month, in thousand euros"
            />
          </div>
          <DataTable label="Open invoices" columns={columns} rows={orders.slice(0, 4)} rowId={(order) => order.id} />
        </PageBody>
      </Page>
    </Frame>
  )
}

const rights = ["See", "Create", "Change", "Delete", "Export"] as const
const areas = ["Orders", "Customers", "Parts", "Invoices", "Reports"] as const

/** Access rights. Areas down, rights across. A selection changes several areas at once. */
export function Screens_Access() {
  const [granted, setGranted] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      areas.flatMap((area, row) =>
        rights.map((right, column) => [`${area}/${right}`, column === 0 || column < 4 - row])
      )
    )
  )
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["Parts", "Invoices"]))
  const columns = React.useMemo<DataTableColumn<(typeof areas)[number]>[]>(
    () => [
      {
        id: "area",
        header: "Area",
        width: 220,
        pinned: true,
        cell: (area) => <span className="font-medium text-foreground">{area}</span>,
      },
      ...rights.map((right) => ({
        id: right,
        header: right,
        width: 110,
        cell: (area: (typeof areas)[number]) => (
          <Checkbox
            checked={!!granted[`${area}/${right}`]}
            onCheckedChange={(on) => setGranted((granted) => ({ ...granted, [`${area}/${right}`]: on }))}
            aria-label={`${right}, ${area}`}
          />
        ),
      })),
    ],
    [granted]
  )
  const give = (on: boolean) =>
    setGranted((granted) => ({
      ...granted,
      ...Object.fromEntries(
        [...selected].flatMap((area) => rights.map((right) => [`${area}/${right}`, on || right === "See"]))
      ),
    }))
  return (
    <Frame className="h-112">
      <Page>
        <PageHeader actions={<Button size="sm">Save</Button>}>
          <Path items={["Settings", "Roles", "Mechanic"]}>
            <Badge>4 people</Badge>
          </Path>
        </PageHeader>
        <PageBody layout="bounded" className="gap-3">
          <ViewToolbar>
            <ViewToolbarLeading>
              <Tabs defaultValue="rights">
                <TabsList>
                  <TabsTrigger value="rights">Rights</TabsTrigger>
                  <TabsTrigger value="people">People</TabsTrigger>
                  <TabsTrigger value="log">Log</TabsTrigger>
                </TabsList>
              </Tabs>
            </ViewToolbarLeading>
            <ViewToolbarActions>
              <Button variant="muted" size="icon-sm" aria-label="Filter">
                <Icon icon={FilterHorizontalIcon} />
              </Button>
            </ViewToolbarActions>
          </ViewToolbar>
          <DataTable
            label="Rights of the role Mechanic"
            columns={columns}
            rows={[...areas]}
            rowId={(area) => area}
            selected={selected}
            onSelectedChange={setSelected}
          />
        </PageBody>
        <AppShellCorner>
          <ActionBar open={selected.size > 0} label="Selected areas" onEscape={() => setSelected(new Set())}>
            <ActionBarSelection count={selected.size} onClear={() => setSelected(new Set())} />
            <ActionBarSeparator />
            <ActionBarFold
              actions={[
                { label: "Allow all", onSelect: () => give(true) },
                { label: "Only see", onSelect: () => give(false) },
              ]}
            />
          </ActionBar>
        </AppShellCorner>
      </Page>
    </Frame>
  )
}

type FieldRow = { id: string; name: string; kind: string; icon: typeof TextIcon; note: string; locked?: boolean }
const fields: FieldRow[] = [
  { id: "number", name: "Number", kind: "Text", icon: TextIcon, note: "Given by the system", locked: true },
  { id: "title", name: "Title", kind: "Text", icon: TextIcon, note: "Shown everywhere" },
  { id: "customer", name: "Customer", kind: "Link", icon: Link01Icon, note: "One customer" },
  { id: "stage", name: "Stage", kind: "Choice", icon: CheckListIcon, note: "Four options" },
  { id: "due", name: "Due", kind: "Date", icon: Calendar03Icon, note: "Without a time" },
  { id: "total", name: "Total", kind: "Money", icon: Coins01Icon, note: "Adds up the parts and hours" },
]

/** Data model. What a record is made of. Fields of the system are there but cannot be changed. */
export function Screens_DataModel() {
  const [rows, setRows] = React.useState(fields)
  const columns = React.useMemo<DataTableColumn<FieldRow>[]>(
    () => [
      {
        id: "name",
        header: "Field",
        width: 240,
        cell: (field) => (
          <span className="flex icons-16 min-w-0 items-center gap-2 font-medium text-foreground">
            <Icon icon={field.icon} className="text-muted-foreground" />
            <span className="truncate">{field.name}</span>
          </span>
        ),
      },
      {
        id: "kind",
        header: "Kind",
        width: 140,
        cell: (field) => field.kind,
      },
      {
        id: "note",
        header: "Note",
        width: 260,
        cell: (field) => <span className="truncate text-muted-foreground">{field.note}</span>,
      },
    ],
    []
  )
  return (
    <Frame className="h-144">
      <Page>
        <PageHeader
          actions={
            <Button size="sm" variant="outline">
              <Icon icon={Add01Icon} /> New field
            </Button>
          }
        >
          <Path items={["Data model", "Order"]} />
        </PageHeader>
        <PageBody layout="bounded">
          <div className="flex items-center gap-3 px-2 pt-2">
            <span className="hue-indigo flex icons-20 size-10 items-center justify-center rounded-lg bg-hue-soft text-hue-soft-foreground">
              <Icon icon={Wrench01Icon} />
            </span>
            <PageTitle size="small" description="A piece of work on one bike" className="flex-1">
              Order
            </PageTitle>
          </div>
          <Tabs defaultValue="fields" className="min-h-0 gap-3">
            <TabsBar
              actions={
                <Button variant="muted" size="icon-sm" aria-label="More">
                  <Icon icon={MoreHorizontalIcon} />
                </Button>
              }
            >
              <TabsList>
                <TabsTrigger value="fields">
                  <Icon icon={Database01Icon} /> Fields
                </TabsTrigger>
                <TabsTrigger value="links">
                  <Icon icon={Link01Icon} /> Links
                </TabsTrigger>
              </TabsList>
            </TabsBar>
            <TabsContent value="fields" className="min-h-0">
              <DataTable
                label="Fields of an order"
                columns={columns}
                rows={rows}
                rowId={(field) => field.id}
                onMove={(id, { before }) => {
                  const row = rows.find((field) => field.id === id)!
                  const rest = rows.filter((field) => field.id !== id)
                  const at = before === null ? rest.length : rest.findIndex((field) => field.id === before)
                  setRows([...rest.slice(0, at), row, ...rest.slice(at)])
                }}
                menu={(field) => (
                  <>
                    <DropdownMenuItem disabled={field.locked}>
                      <Icon icon={PencilEdit02Icon} /> Rename
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      variant="destructive"
                      disabled={field.locked}
                      onClick={() => setRows(rows.filter((row) => row !== field))}
                    >
                      <Icon icon={Delete02Icon} /> Delete
                    </DropdownMenuItem>
                  </>
                )}
              />
            </TabsContent>
            <TabsContent value="links" className="text-sm text-muted-foreground">
              An order belongs to one customer and uses any number of parts.
            </TabsContent>
          </Tabs>
        </PageBody>
      </Page>
    </Frame>
  )
}

/** Invoice editor. The sheet has the layout it prints with. Steppers and sliders at the side change it at once. */
export function Screens_Invoice() {
  const [size, setSize] = React.useState(14)
  const [margin, setMargin] = React.useState(48)
  const [tax, setTax] = React.useState(true)
  const lines = [
    ["Full service", 1, 248],
    ["Chain, 11 speed", 1, 42],
    ["Brake pads", 2, 18],
  ] as const
  const net = lines.reduce((sum, [, count, price]) => sum + count * price, 0)
  return (
    <Frame className="h-176">
      <PageHeader
        actions={
          <>
            <PageSaveStatus status="saved" className="max-sm:hidden" />
            <Button size="sm">Send</Button>
          </>
        }
      >
        <Path items={["Invoices", "2026-212"]}>
          <Badge>Draft</Badge>
        </Path>
      </PageHeader>
      <DocumentViewer className="min-h-0 flex-1">
        <DocumentStage>
          <DocumentSheet ratio={210 / 297} className="@container">
            {/* On a narrow sheet the text gets smaller with it, as on a picture of the page. */}
            <div
              className="flex h-full flex-col gap-[1.7em]"
              style={{ padding: `min(${margin}px, 10%)`, fontSize: `min(${size}px, ${size * 0.24}cqi)` }}
            >
              <div className="flex justify-between gap-4">
                <div>
                  <div className="text-[1.6em] font-semibold">Invoice</div>
                  <div className="text-muted-foreground">2026-212</div>
                </div>
                <div className="text-end text-muted-foreground">
                  Fernhill Cycles
                  <br />
                  Harbour Street 14
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">For</div>
                Halden Couriers
              </div>
              {/* The rows reach out on both sides, so that the words in them stay in line with the rest of the page. */}
              <table className="-mx-[0.75em] w-[calc(100%+1.5em)] border-separate border-spacing-x-0 border-spacing-y-px tabular-nums [&_:is(td,th)]:px-[0.75em]">
                <thead className="text-muted-foreground [&_th]:pb-[0.35em] [&_th]:font-normal">
                  <tr>
                    <th scope="col" className="text-start">
                      Work and parts
                    </th>
                    <th scope="col" className="text-end">
                      Count
                    </th>
                    <th scope="col" className="text-end">
                      Price
                    </th>
                  </tr>
                </thead>
                <tbody className="[&_td]:bg-row [&_td]:py-[0.5em] [&_td:first-child]:rounded-s-lg [&_td:last-child]:rounded-e-lg">
                  {lines.map(([name, count, price]) => (
                    <tr key={name}>
                      <td>{name}</td>
                      <td className="text-end">{count}</td>
                      <td className="text-end">{money(price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <dl className="ms-auto grid w-1/2 grid-cols-2 gap-y-1 tabular-nums [&_dd]:text-end">
                <dt className="text-muted-foreground">Net</dt>
                <dd>{money(net)}</dd>
                {tax && (
                  <>
                    <dt className="text-muted-foreground">Tax, 19%</dt>
                    <dd>{money(net * 0.19)}</dd>
                  </>
                )}
                <dt className="font-medium">To pay</dt>
                <dd className="font-medium">{money(tax ? net * 1.19 : net)}</dd>
              </dl>
            </div>
          </DocumentSheet>
        </DocumentStage>
        <DocumentProperties className="w-72 max-md:hidden">
          <Inspector>
            <InspectorIdentityHeader icon={<Icon icon={Invoice01Icon} />} title="Layout" />
            <InspectorSection title="Text">
              <InspectorRow label="Size" htmlFor="invoice-size">
                <NumberField
                  id="invoice-size"
                  variant="base"
                  controls="stacked"
                  value={size}
                  onValueChange={(value) => setSize(value ?? 14)}
                  min={10}
                  max={20}
                />
              </InspectorRow>
              <InspectorRow label="Font">
                <Select defaultValue="inter" items={{ inter: "Inter", mono: "Geist Mono" }}>
                  <SelectTrigger variant="base" aria-label="Font">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="inter">Inter</SelectItem>
                    <SelectItem value="mono">Geist Mono</SelectItem>
                  </SelectContent>
                </Select>
              </InspectorRow>
            </InspectorSection>
            <InspectorSection title="Page">
              <InspectorRow label="Margin">
                <Slider
                  aria-label="Margin"
                  value={[margin]}
                  onValueChange={(value) => setMargin(Array.isArray(value) ? value[0] : (value as number))}
                  min={24}
                  max={80}
                />
              </InspectorRow>
              <InspectorRow label="Tax" htmlFor="invoice-tax">
                <Switch id="invoice-tax" size="sm" checked={tax} onCheckedChange={setTax} />
              </InspectorRow>
            </InspectorSection>
          </Inspector>
        </DocumentProperties>
      </DocumentViewer>
    </Frame>
  )
}

/** Automation. The rule in words at the side and as steps on the canvas. Both show the same thing. */
export function Screens_Automation() {
  const [on, setOn] = React.useState(true)
  return (
    <Frame className="h-144">
      <PageHeader
        actions={
          <>
            <Badge variant={on ? "success" : "default"}>{on ? "On" : "Off"}</Badge>
            <Switch size="sm" checked={on} onCheckedChange={setOn} aria-label="Rule is on" className="mx-2" />
          </>
        }
      >
        <Path items={["Automations", "Remind after a week"]} />
      </PageHeader>
      <div className="grid min-h-0 flex-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-h-0 overflow-y-auto border-border md:border-e">
          <SettingsPage title="Remind after a week" description="Runs every morning at eight.">
            <SettingsSection title="When">
              <SettingsGroup>
                <SettingsRow title="An invoice is open for" htmlFor="rule-days">
                  <NumberField id="rule-days" size="sm" defaultValue={7} min={1} />
                </SettingsRow>
                <SettingsRow title="Also on weekends">
                  <Switch aria-label="Also on weekends" />
                </SettingsRow>
              </SettingsGroup>
            </SettingsSection>
            <SettingsSection title="Then">
              <SettingsGroup>
                <SettingsRow title="Send a message" description="In the language of the customer">
                  <Switch defaultChecked aria-label="Send a message" />
                </SettingsRow>
                <SettingsRow title="Tell the front desk" description="After the second reminder">
                  <Switch defaultChecked aria-label="Tell the front desk" />
                </SettingsRow>
              </SettingsGroup>
            </SettingsSection>
          </SettingsPage>
        </div>
        <WorkflowCanvas className="h-full max-md:hidden">
          <WorkflowNode icon={<Icon icon={Clock01Icon} />} color="amber" title="Every morning" description="At 08:00">
            <WorkflowHandle />
          </WorkflowNode>
          <WorkflowEdge />
          <WorkflowNode
            icon={<Icon icon={Invoice01Icon} />}
            color="violet"
            title="Find open invoices"
            kind="Invoices"
            description="Open for more than 7 days"
            selected
          >
            <WorkflowHandle side="top" />
            <WorkflowHandle />
          </WorkflowNode>
          <WorkflowEdge label="For each" />
          <WorkflowNode
            icon={<Icon icon={Mail01Icon} />}
            color="emerald"
            title="Send a message"
            description="Friendly, with the invoice"
          >
            <WorkflowHandle side="top" />
          </WorkflowNode>
        </WorkflowCanvas>
      </div>
    </Frame>
  )
}

/** Record with the assistant. The page stays open while people ask about it. The edge between them moves. */
export function Screens_Assistant() {
  const isMobile = useIsMobile()
  const [open, setOpen] = React.useState(!isMobile)
  const [text, setText] = React.useState("")
  const order = orders[0]
  return (
    <AppShell shortcut={null} sidebar={null} className="h-160 rounded-3xl border">
      <Page>
        <PageHeader
          actions={
            <Button
              variant={open ? "secondary" : "muted"}
              size="sm"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
            >
              <Icon icon={AiMagicIcon} /> Ask
            </Button>
          }
        >
          <Path items={["Orders", order.id]} />
        </PageHeader>
        <PageBody>
          <PageTitle description={`${order.customer}, due ${day(order.due)}`}>{order.title}</PageTitle>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-x-6 gap-y-2 text-sm">
            {(
              [
                [UserMultiple02Icon, "Customer", order.customer],
                [UserIcon, "Mechanic", order.person.name],
                [Clock01Icon, "Planned", `${order.hours} hours`],
                [Coins01Icon, "Total", money(order.total)],
              ] as const
            ).map(([icon, label, value]) => (
              <div key={label} className="flex icons-16 items-center gap-2">
                <Icon icon={icon} className="text-muted-foreground" />
                <span className="w-24 text-muted-foreground">{label}</span>
                <span className="truncate font-medium">{value}</span>
              </div>
            ))}
          </div>
          <Activity className="mt-4">
            <ActivityItem
              glyph={<Face person={priya} />}
              time="Yesterday"
              sentence={
                <>
                  <ActivityActor>Priya</ActivityActor> took the bike in
                </>
              }
            />
            <ActivityItem
              glyph={<Face person={tomasz} />}
              time="09:40"
              sentence={
                <>
                  <ActivityActor>Tomasz</ActivityActor> wrote
                </>
              }
            >
              Chain and cassette are worn. Pads are fine for another season.
            </ActivityItem>
          </Activity>
        </PageBody>
      </Page>
      <AppShellAside
        resizable
        open={open}
        onOpenChange={setOpen}
        defaultWidth={380}
        pageMinWidth={280}
        aria-label="Assistant"
      >
        <Page>
          <PageHeader
            actions={
              <Button variant="muted" size="icon-sm" aria-label="Close the assistant" onClick={() => setOpen(false)}>
                <Icon icon={Cancel01Icon} />
              </Button>
            }
          >
            <PageHeaderTitle>Assistant</PageHeaderTitle>
          </PageHeader>
          <div className="flex min-h-0 flex-1 flex-col gap-4 p-4">
            <MessageGroup className="min-h-0 flex-1 overflow-y-auto">
              <Message align="end">
                <MessageContent>
                  <Bubble variant="muted">
                    <BubbleContent>Can this be ready on Friday?</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
              <Message>
                <MessageContent>
                  <ChainOfThought title="Checked the parts and the calendar">
                    <ChainOfThoughtStep title="Looked up the cassette" detail="2 in stock" />
                    <ChainOfThoughtStep title="Added up the hours until Friday" detail="5 free" />
                  </ChainOfThought>
                  <Response>
                    <p>
                      <strong>Yes.</strong> The parts are in stock and Tomasz has five hours free before Friday at noon.
                    </p>
                  </Response>
                </MessageContent>
              </Message>
            </MessageGroup>
            <PromptInput
              variant="panel"
              value={text}
              onValueChange={setText}
              onSubmit={() => setText("")}
              placeholder="Ask about this order…"
            />
          </div>
        </Page>
      </AppShellAside>
    </AppShell>
  )
}

/** Inbox. A list, the message that is open, and what it is about. */
export function Screens_Inbox() {
  const mails = [
    {
      id: "1",
      from: amara,
      subject: "Battery is fine after all",
      text: "The cable was loose. I charged it twice to be sure.",
      time: "10:12",
      new: true,
    },
    {
      id: "2",
      from: ines,
      subject: "Plan for Monday",
      text: "Mill Lane opens at nine, so we need one more person there.",
      time: "09:30",
      new: true,
    },
    {
      id: "3",
      from: priya,
      subject: "The school agreed",
      text: "They want all 14 bikes back before the holidays.",
      time: "Yesterday",
      new: false,
    },
  ]
  const [open, setOpen] = React.useState("1")
  const mail = mails.find((one) => one.id === open) ?? mails[0]
  return (
    <Frame className="h-128">
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] md:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="flex min-h-0 flex-col border-border md:border-e">
          <PageHeader
            actions={
              <Button variant="muted" size="icon-sm" aria-label="Filter">
                <Icon icon={FilterHorizontalIcon} />
              </Button>
            }
          >
            <PageHeaderTitle>Inbox</PageHeaderTitle>
          </PageHeader>
          <ul className="flex flex-col gap-px overflow-y-auto p-2">
            {mails.map((one) => (
              <li key={one.id}>
                <button
                  type="button"
                  aria-current={one.id === open || undefined}
                  onClick={() => setOpen(one.id)}
                  className="flex w-full flex-col gap-0.5 rounded-lg bg-row px-3 py-2 text-start text-sm outline-none hover:bg-row-hover focus-visible:focus-glow aria-[current]:bg-row-current"
                >
                  <span className="flex items-center gap-1.5">
                    {one.new && <Dot color="blue" />}
                    <span className="min-w-0 flex-1 truncate font-medium">{one.from.name}</span>
                    <span className="text-xs text-muted-foreground">{one.time}</span>
                  </span>
                  <span className="truncate">{one.subject}</span>
                  <span className="truncate text-xs text-muted-foreground">{one.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex min-h-0 flex-col">
          <PageHeader
            actions={
              <>
                <Button variant="muted" size="icon-sm" aria-label="Put away">
                  <Icon icon={Archive02Icon} />
                </Button>
                <Button variant="muted" size="icon-sm" aria-label="Delete">
                  <Icon icon={Delete02Icon} />
                </Button>
              </>
            }
          >
            <PageHeaderTitle>{mail.subject}</PageHeaderTitle>
          </PageHeader>
          <PageBody>
            <div className="flex items-center gap-2 text-sm">
              <Face person={mail.from} size="sm" />
              <span className="font-medium">{mail.from.name}</span>
              <span className="text-muted-foreground">{mail.from.role}</span>
              <span className="ms-auto text-xs text-muted-foreground">{mail.time}</span>
            </div>
            <p className="text-sm leading-6">{mail.text}</p>
            <div className="flex flex-wrap gap-2">
              <Chip>
                <Icon data-icon="inline-start" icon={Package01Icon} />
                <ChipLabel>WO-1038</ChipLabel>
              </Chip>
              <Chip>
                <Icon data-icon="inline-start" icon={File01Icon} />
                <ChipLabel>Measurement.pdf</ChipLabel>
              </Chip>
            </div>
            <div className="mt-auto flex gap-2">
              <Button size="sm">Answer</Button>
              <Button size="sm" variant="outline">
                <Icon icon={CheckmarkCircle02Icon} /> Done
              </Button>
              <Button size="sm" variant="ghost">
                <Icon icon={Alert02Icon} /> Not for me
              </Button>
            </div>
          </PageBody>
        </div>
      </div>
    </Frame>
  )
}
