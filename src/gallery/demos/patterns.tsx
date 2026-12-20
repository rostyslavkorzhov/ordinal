import * as React from "react"
import {
  Add01Icon,
  ArrowRight01Icon,
  Calendar03Icon,
  Delete02Icon,
  Download04Icon,
  FilterHorizontalIcon,
  Mail01Icon,
  MoreHorizontalIcon,
  Package01Icon,
  PencilEdit02Icon,
  Route01Icon,
  Search01Icon,
  SlidersHorizontalIcon,
  Tick02Icon,
  UserIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import {
  ActionBar,
  ActionBarFold,
  ActionBarGroup,
  ActionBarLayer,
  ActionBarSelection,
  ActionBarSeparator,
} from "@/components/ui/action-bar"
import { Activity, ActivityActor, ActivityItem } from "@/components/ui/activity"
import { AppShell, AppShellAside, AppShellCorner } from "@/components/ui/app-shell"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DataList, DataListRow } from "@/components/ui/data-list"
import {
  DocumentPageList,
  DocumentPageThumb,
  DocumentProperties,
  DocumentRail,
  DocumentSheet,
  DocumentStage,
  DocumentViewer,
} from "@/components/ui/document"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { DataTable, type DataTableSort } from "@/components/ui/data-table"
import { Dot } from "@/components/ui/dot"
import { Gantt, type GanttTask } from "@/components/ui/gantt"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Inspector, InspectorRow, InspectorSection } from "@/components/ui/inspector"
import {
  Board,
  type CardTarget,
  KanbanCard,
  KanbanCardFields,
  KanbanCardHeader,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnEmpty,
  KanbanColumnHeader,
} from "@/components/ui/kanban"
import { Page, PageBody, PageColumns, PageHeader, PageHeaderTitle, PageTitle } from "@/components/ui/page"
import { NumberField } from "@/components/ui/number-field"
import { SettingsGroup, SettingsPage, SettingsRow, SettingsSection, SettingsToolbar } from "@/components/ui/settings"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Timeline, TimelineItem } from "@/components/ui/timeline"
import { TruncatedText } from "@/components/ui/tooltip"
import { ViewToolbar, ViewToolbarActions, ViewToolbarLeading } from "@/components/ui/view-toolbar"
import { WorkflowCanvas, WorkflowEdge, WorkflowHandle, WorkflowNode } from "@/components/ui/workflow"
import { money, orders, people, stages, type Order, type Stage } from "@/components/samples/data"
import { useIsMobile } from "@/hooks/use-mobile"
import { orderColumns, useOrders } from "@/components/samples/order-columns"
import { CustomerPill, DuePill, PersonPill, StageMark, StagePill } from "@/components/samples/order-pills"
import { OrderRecord } from "@/components/samples/order-record"
import { WorkshopSidebar } from "@/components/samples/workshop-sidebar"
import { cn } from "@/lib/utils"

/** The frame of a window in the samples below. */
const frame = "transform-gpu rounded-3xl border"

/** What stands at the end of a page header: quiet tools, then the one thing people do here. */
const tools = (
  <>
    <Button variant="muted" size="sm" className="max-lg:hidden">
      <Icon data-icon="inline-start" icon={FilterHorizontalIcon} />
      Filter
    </Button>
    <Button variant="muted" size="sm" className="max-lg:hidden">
      <Icon data-icon="inline-start" icon={SlidersHorizontalIcon} />
      Display
    </Button>
    <Button size="sm">
      <Icon data-icon="inline-start" icon={Add01Icon} />
      New order
    </Button>
  </>
)

/** The views of the page. Soft buttons, never a line under the words. */
const views = (
  <Tabs defaultValue="all">
    <TabsList>
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="mine">Mine</TabsTrigger>
      <TabsTrigger value="late">Late</TabsTrigger>
    </TabsList>
  </Tabs>
)

/**
 * A list and the record beside it, under one header. Drag the edge of the record: the sidebar folds first, then the record
 * lies over the list. `Esc` closes it and the focus goes back to the row.
 */
export function AppShell_Aside() {
  const isMobile = useIsMobile()
  const [rows, change] = useOrders()
  const [open, setOpen] = React.useState(!isMobile)
  const [current, setCurrent] = React.useState("WO-1042")
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["WO-1041"]))
  const [folded, setFolded] = React.useState<Set<string>>(new Set())
  return (
    <AppShell
      shortcut={null}
      className={cn(frame, "h-165")}
      sidebar={<WorkshopSidebar collapsible="icon" className="h-full" />}
    >
      <Page>
        <PageHeader actions={tools}>
          <PageHeaderTitle>Orders</PageHeaderTitle>
          {views}
        </PageHeader>
        <PageColumns>
          <Page>
            <PageBody layout="list" className="@container">
              <DataList
                label="Orders"
                level={2}
                rowHeight={36}
                rowId={(order) => order.id}
                collapsed={folded}
                onCollapsedChange={setFolded}
                groups={(["progress", "review", "waiting", "done"] as const).map((stage) => ({
                  id: stage,
                  label: stages[stage].label,
                  icon: <StageMark stage={stage} />,
                  actions: (
                    <Button variant="muted" size="icon-xs" aria-label={`New order, ${stages[stage].label}`}>
                      <Icon icon={Add01Icon} />
                    </Button>
                  ),
                  rows: rows.filter((order) => order.stage === stage),
                }))}
                renderRow={(order) => {
                  const pill = { order, onChange: (patch: Partial<Order>) => change(order.id, patch) }
                  return (
                    <DataListRow
                      density="compact"
                      current={open && order.id === current}
                      selected={selected.has(order.id)}
                      onOpen={() => {
                        setCurrent(order.id)
                        setOpen(true)
                      }}
                      media={
                        <>
                          <Checkbox
                            size="sm"
                            aria-label={`Select ${order.title}`}
                            checked={selected.has(order.id)}
                            onCheckedChange={(on) =>
                              setSelected(
                                (ids) => new Set(on ? [...ids, order.id] : [...ids].filter((id) => id !== order.id))
                              )
                            }
                          />
                          <span className="w-15.5 shrink-0 small-print whitespace-nowrap @max-md:hidden">
                            {order.id}
                          </span>
                        </>
                      }
                      title={order.title}
                    >
                      <span className="w-32 @max-2xl:hidden">
                        <CustomerPill {...pill} />
                      </span>
                      <span className="w-26">
                        <DuePill {...pill} />
                      </span>
                      <span className="w-8.5 text-end text-xs text-strong-foreground @max-md:hidden">
                        {money(order.total)}
                      </span>
                      <PersonPill {...pill} compact />
                    </DataListRow>
                  )
                }}
              />
            </PageBody>
            <ActionBarLayer>
              <ActionBar open={selected.size > 0} label="Selected orders" onEscape={() => setSelected(new Set())}>
                <ActionBarSelection count={selected.size} onClear={() => setSelected(new Set())} />
                <ActionBarSeparator />
                <ActionBarFold
                  actions={[
                    { label: "Assign", shortcut: "A" },
                    { label: "Move", shortcut: "M" },
                    { label: "Delete", shortcut: "⌫" },
                  ]}
                />
              </ActionBar>
            </ActionBarLayer>
          </Page>
          <AppShellAside
            resizable
            open={open}
            onOpenChange={setOpen}
            defaultWidth={296}
            minWidth={264}
            pageMinWidth={400}
            aria-label={current}
          >
            <OrderRecord
              key={current}
              order={rows.find((order) => order.id === current)!}
              onChange={(patch) => change(current, patch)}
              onClose={() => setOpen(false)}
            />
          </AppShellAside>
        </PageColumns>
      </Page>
    </AppShell>
  )
}

/** A table that fills the panel. The page stays still, the table scrolls, and the header of its columns stays in view. */
export function AppShell_Records() {
  const [rows, change] = useOrders()
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["WO-1041", "WO-1038"]))
  const [sort, setSort] = React.useState<DataTableSort>(null)
  const columns = React.useMemo(() => orderColumns(change), [change])
  return (
    <AppShell
      shortcut={null}
      className={cn(frame, "h-144")}
      sidebar={<WorkshopSidebar collapsible="none" className="max-md:hidden" />}
    >
      <Page>
        <PageHeader actions={tools}>
          <PageHeaderTitle>Orders</PageHeaderTitle>
          {views}
        </PageHeader>
        <PageBody layout="bounded">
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
        </PageBody>
        <AppShellCorner>
          <ActionBar open={selected.size > 0} label="Selected orders" onEscape={() => setSelected(new Set())}>
            <ActionBarSelection count={selected.size} onClear={() => setSelected(new Set())} />
            <ActionBarSeparator />
            <ActionBarGroup>
              <Button variant="ghost" size="icon" aria-label="Move the date">
                <Icon icon={Calendar03Icon} />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Download">
                <Icon icon={Download04Icon} />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Delete">
                <Icon icon={Delete02Icon} />
              </Button>
            </ActionBarGroup>
          </ActionBar>
        </AppShellCorner>
      </Page>
    </AppShell>
  )
}

/** Without a panel. For screens that people mostly read: a large title, its views below it, and more air at the sides. */
export function AppShell_Page() {
  const [rows, change] = useOrders(7)
  return (
    <AppShell
      layout="page"
      shortcut={null}
      className={cn(frame, "h-120")}
      sidebar={<WorkshopSidebar collapsible="none" className="max-md:hidden" />}
    >
      <Page>
        <PageHeader>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#AppShell">Workshop</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Orders</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </PageHeader>
        <PageBody className="gap-3 pt-1">
          <PageTitle>Orders</PageTitle>
          <ViewToolbar>
            <ViewToolbarLeading>{views}</ViewToolbarLeading>
            <ViewToolbarActions>{tools}</ViewToolbarActions>
          </ViewToolbar>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead width="fill">Order</TableHead>
                <TableHead fold="xl">Customer</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead fold="sm">Due</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((order) => {
                const pill = { order, onChange: (patch: Partial<Order>) => change(order.id, patch) }
                return (
                  <TableRow key={order.id}>
                    <TableCell width="fill">
                      <TruncatedText>{order.title}</TruncatedText>
                    </TableCell>
                    <TableCell fold="xl">
                      <CustomerPill {...pill} />
                    </TableCell>
                    <TableCell>
                      <StagePill {...pill} />
                    </TableCell>
                    <TableCell fold="sm">
                      <DuePill {...pill} />
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </PageBody>
      </Page>
    </AppShell>
  )
}

/**
 * Columns. Cards say just enough to choose the next one, and what can be changed is a pill. Drag a card, or press space on
 * it and use the arrow keys.
 */
export function Kanban_Board() {
  const [list, setList] = React.useState(orders)
  const change = (id: string, patch: Partial<Order>) =>
    setList((list) => list.map((order) => (order.id === id ? { ...order, ...patch } : order)))
  const move = (id: string, { column, before }: CardTarget) =>
    setList((list) => {
      const card = { ...list.find((order) => order.id === id)!, stage: column as Stage }
      const rest = list.filter((order) => order.id !== id)
      const at = before ? rest.findIndex((order) => order.id === before) : rest.length
      return rest.toSpliced(at, 0, card)
    })
  return (
    <div className="h-128 overflow-hidden rounded-3xl border bg-background py-4">
      <Board onMove={move}>
        {(Object.keys(stages) as Stage[]).map((stage) => {
          const cards = list.filter((order) => order.stage === stage)
          return (
            <KanbanColumn key={stage} value={stage} aria-label={stages[stage].label}>
              <KanbanColumnHeader
                icon={<StageMark stage={stage} />}
                name={stages[stage].label}
                count={cards.length}
                actions={
                  <>
                    <Button variant="ghost" size="icon-sm" aria-label="More">
                      <Icon icon={MoreHorizontalIcon} />
                    </Button>
                    <Button variant="ghost" size="icon-sm" aria-label={`New in ${stages[stage].label}`}>
                      <Icon icon={Add01Icon} />
                    </Button>
                  </>
                }
              />
              <KanbanColumnContent>
                {cards.length === 0 && <KanbanColumnEmpty>Drop it here</KanbanColumnEmpty>}
                {cards.map((order) => (
                  <KanbanCard key={order.id} value={order.id} aria-label={order.title}>
                    <KanbanCardHeader reference={order.id}>
                      <PersonPill compact order={order} onChange={(patch) => change(order.id, patch)} />
                    </KanbanCardHeader>
                    <KanbanCardTitle>{order.title}</KanbanCardTitle>
                    <KanbanCardFields>
                      <CustomerPill order={order} onChange={(patch) => change(order.id, patch)} />
                      <DuePill order={order} onChange={(patch) => change(order.id, patch)} />
                    </KanbanCardFields>
                  </KanbanCard>
                ))}
              </KanbanColumnContent>
            </KanbanColumn>
          )
        })}
      </Board>
    </div>
  )
}

const september = (date: number) => new Date(2026, 8, date)
const schedule: GanttTask[] = [
  {
    id: "1",
    title: "Halden Couriers",
    detail: "8 services",
    start: september(14),
    end: september(16),
    icon: <Icon icon={Wrench01Icon} />,
    color: "teal",
  },
  {
    id: "2",
    title: "New drivetrain",
    detail: "Ben Castell",
    start: september(15),
    end: september(17),
    icon: <Icon icon={Wrench01Icon} />,
    color: "violet",
  },
  {
    id: "3",
    title: "School visit",
    detail: "Riverside, 30 bikes",
    start: september(17),
    end: september(21),
    icon: <Icon icon={UserIcon} />,
    color: "amber",
  },
  {
    id: "4",
    title: "Stock count",
    detail: "Both shops",
    start: september(18),
    end: september(19),
    icon: <Icon icon={Package01Icon} />,
    tentative: true,
  },
]

/** Days across, work down. Drag a bar or stretch its ends. Closed days are shaded, a dashed bar is not confirmed yet. */
export function Gantt_Week() {
  const [tasks, setTasks] = React.useState(schedule)
  const [selected, setSelected] = React.useState<string | null>("2")
  return (
    <div className="h-72 overflow-hidden rounded-3xl border">
      <Gantt
        tasks={tasks}
        onChange={(id, span) => setTasks(tasks.map((task) => (task.id === id ? { ...task, ...span } : task)))}
        from={september(14)}
        to={september(27)}
        marker={{ date: september(17), label: "Today" }}
        selectedId={selected}
        onSelect={setSelected}
        locale="en-GB"
      />
    </div>
  )
}

/** Zoom and add. Pinch, or hold ⌘ and scroll: the day under the pointer stays in place. The last row starts new work. */
export function Gantt_Zoom() {
  const [dayWidth, setDayWidth] = React.useState(32)
  const [tasks, setTasks] = React.useState(schedule)
  return (
    <div className="flex flex-col gap-3">
      <Slider
        label="Width of a day"
        showValue
        min={14}
        max={140}
        value={dayWidth}
        onValueChange={(width) => setDayWidth(width as number)}
        valueText={(width) => `${width} px`}
        className="max-w-60"
      />
      <div className="h-80 overflow-hidden rounded-3xl border">
        <Gantt
          tasks={tasks}
          onChange={(id, span) => setTasks(tasks.map((task) => (task.id === id ? { ...task, ...span } : task)))}
          onCreate={(start) =>
            setTasks([
              ...tasks,
              { id: String(tasks.length + 1), title: "New", start, end: start, icon: <Icon icon={Add01Icon} /> },
            ])
          }
          dayWidth={dayWidth}
          onDayWidthChange={setDayWidth}
          from={september(7)}
          to={new Date(2026, 9, 18)}
          locale="en-GB"
        />
      </div>
    </div>
  )
}

const steps = [
  { title: "Checked in", text: "Photos taken, battery at 60%", icon: Tick02Icon, state: "done" },
  { title: "At the bench", text: "Drivetrain cleaned, pads replaced", icon: Wrench01Icon, state: "current" },
  { title: "Test ride", text: "10 minutes around the block", icon: Route01Icon, state: "upcoming" },
  { title: "Pickup", text: "Customer gets a message", icon: undefined, state: "upcoming" },
] as const

/** Steps of a day. The current one is large. The line changes sides when there is room for it. */
export function Timeline_Steps() {
  return (
    <div className="grid gap-12 md:grid-cols-2">
      {[false, true].map((alternate) => (
        <Timeline key={String(alternate)} alternate={alternate} className="max-w-72">
          {steps.map((step) => (
            <TimelineItem
              key={step.title}
              state={step.state}
              title={step.title}
              description={step.text}
              icon={step.icon && <Icon icon={step.icon} />}
              meta={step.state === "current" && <Badge>1 h 20 left</Badge>}
            />
          ))}
        </Timeline>
      ))}
    </div>
  )
}

/** What happened to a record, with the comments in between. One line ties the entries together. */
export function Activity_Feed() {
  const avatar = (index: number) => (
    <Avatar size="xs" color={people[index].color}>
      <AvatarFallback>{people[index].initials}</AvatarFallback>
    </Avatar>
  )
  return (
    <Activity className="max-w-md">
      <ActivityItem
        glyph={avatar(4)}
        time="3 h ago"
        sentence={
          <>
            <ActivityActor>Priya</ActivityActor> created the order
          </>
        }
      />
      <ActivityItem
        glyph={avatar(1)}
        time="2 h ago"
        sentence={
          <>
            <ActivityActor>Tomasz</ActivityActor> commented
          </>
        }
      >
        Rear rim is worn. I would replace it now instead of truing it again.
      </ActivityItem>
      <ActivityItem
        glyph={<Icon icon={PencilEdit02Icon} />}
        time="just now"
        sentence={
          <>
            <ActivityActor>Ines</ActivityActor> moved it to <ActivityActor>Test ride</ActivityActor>
          </>
        }
      />
    </Activity>
  )
}

/** Steps that run by themselves. Put the nodes into React Flow when people need to move them. */
export function Workflow_Nodes() {
  const [selected, setSelected] = React.useState("stock")
  return (
    <WorkflowCanvas className="rounded-3xl border">
      <WorkflowNode
        icon={<Icon icon={Mail01Icon} />}
        color="violet"
        title="Order booked"
        description="From the website or the front desk"
      >
        <WorkflowHandle />
      </WorkflowNode>
      <WorkflowEdge />
      <WorkflowNode
        icon={<Icon icon={Search01Icon} />}
        color="emerald"
        title="Check the stock"
        kind="Parts"
        description="Every part on the order"
        selected={selected === "stock"}
        onClick={() => setSelected("stock")}
      >
        <WorkflowHandle side="top" />
        <WorkflowHandle />
      </WorkflowNode>
      <WorkflowEdge label="Something is missing" />
      <WorkflowNode
        icon={<Icon icon={Package01Icon} />}
        color="rose"
        title="Order the parts"
        description="Ask Jonas first above €200"
        selected={selected === "order"}
        onClick={() => setSelected("order")}
      >
        <WorkflowHandle side="top" />
      </WorkflowNode>
    </WorkflowCanvas>
  )
}

/** Pages, the sheet and its properties. The sheet scales with the room that is left. With the class `light` it stays white on a dark page. */
export function Document_Viewer() {
  const [page, setPage] = React.useState(1)
  const [printed, setPrinted] = React.useState(false)
  const lines = (
    <div className="flex size-full flex-col gap-[4%] p-[12%]">
      {[40, 90, 80, 85, 60].map((width, i) => (
        <span key={i} className="h-[2%] rounded-full bg-strong-border" style={{ width: `${width}%` }} />
      ))}
    </div>
  )
  return (
    <div className="flex h-128 overflow-hidden rounded-3xl border">
      <DocumentViewer>
        <DocumentRail className="w-40 max-md:hidden">
          <DocumentPageList>
            {[1, 2, 3].map((number) => (
              <DocumentPageThumb key={number} number={number} current={number === page} onClick={() => setPage(number)}>
                {lines}
              </DocumentPageThumb>
            ))}
          </DocumentPageList>
        </DocumentRail>
        <DocumentStage>
          <DocumentSheet ratio={210 / 297} className={printed ? "light" : undefined}>
            <div className="flex h-full flex-col gap-6 p-10 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-xl font-semibold">{page === 1 ? "Offer" : `Offer, page ${page}`}</span>
                <span className="text-muted-foreground">O-2026-118</span>
              </div>
              <p className="max-w-sm text-muted-foreground">
                Eight cargo bikes, serviced twice a year at your depot. Parts are billed as used.
              </p>
              <dl className="mt-auto flex justify-between border-t pt-3">
                <dt className="text-muted-foreground">Per year</dt>
                <dd className="font-medium">€3,968</dd>
              </dl>
            </div>
          </DocumentSheet>
        </DocumentStage>
        <DocumentProperties className="w-64 max-lg:hidden">
          <Inspector>
            <InspectorSection title="Page">
              <InspectorRow label="Size">A4</InspectorRow>
              <InspectorRow label="Margin" htmlFor="doc-margin">
                <NumberField id="doc-margin" controls="none" defaultValue={20} />
              </InspectorRow>
              <InspectorRow label="As printed" htmlFor="doc-printed">
                <Switch id="doc-printed" checked={printed} onCheckedChange={setPrinted} />
              </InspectorRow>
            </InspectorSection>
          </Inspector>
        </DocumentProperties>
      </DocumentViewer>
    </div>
  )
}

/** A 672px column. Groups of rows, one control each. */
export function Settings_Page() {
  return (
    <div className="overflow-hidden rounded-3xl border bg-background">
      <SettingsPage title="Booking" description="What customers see when they book online.">
        <SettingsSection title="Slots">
          <SettingsGroup>
            <SettingsRow title="Book online" description="Customers choose a day themselves">
              <Switch defaultChecked aria-label="Book online" />
            </SettingsRow>
            <SettingsRow title="Slots per day" htmlFor="set-slots">
              <NumberField id="set-slots" size="sm" defaultValue={12} min={0} />
            </SettingsRow>
          </SettingsGroup>
        </SettingsSection>
        <SettingsSection title="People">
          <SettingsToolbar>
            <Tabs defaultValue="active">
              <TabsList>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="invited">Invited</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="flex gap-2">
              <Input size="sm" placeholder="Search" aria-label="Search people" className="w-40" />
              <Button size="icon-sm" aria-label="Invite">
                <Icon icon={Add01Icon} />
              </Button>
            </div>
          </SettingsToolbar>
          <SettingsGroup>
            {people.slice(0, 3).map((person) => (
              <SettingsRow
                key={person.id}
                title={
                  <span className="flex items-center gap-2">
                    <Avatar size="sm" color={person.color}>
                      <AvatarFallback>{person.initials}</AvatarFallback>
                    </Avatar>
                    {person.name}
                  </span>
                }
              >
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Dot color="emerald" /> {person.role}
                </span>
                <Icon flip icon={ArrowRight01Icon} className="text-muted-foreground" />
              </SettingsRow>
            ))}
          </SettingsGroup>
        </SettingsSection>
      </SettingsPage>
    </div>
  )
}
