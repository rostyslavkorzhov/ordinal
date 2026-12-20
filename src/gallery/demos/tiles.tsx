import * as React from "react"
import {
  AiMagicIcon,
  BlindsIcon,
  Call02Icon,
  Cancel01Icon,
  Coffee01Icon,
  CoffeeBeansIcon,
  DeliveryTruck01Icon,
  FileEditIcon,
  FilterIcon,
  Fire03Icon,
  HammerIcon,
  HappyIcon,
  Home01Icon,
  InboxDownloadIcon,
  LampFloorIcon,
  Legal01Icon,
  Link01Icon,
  Location01Icon,
  Mail01Icon,
  Message01Icon,
  MinusSignIcon,
  MusicNote01Icon,
  NeutralIcon,
  PaintRollerIcon,
  PartyIcon,
  PlayIcon,
  PlusSignIcon,
  RefreshIcon,
  Sad01Icon,
  Sad02Icon,
  SmartPhone01Icon,
  SmileIcon,
  Tick02Icon,
  UserAdd01Icon,
  Video01Icon,
} from "@hugeicons/core-free-icons"

import {
  ActionBar,
  ActionBarButton,
  ActionBarGroup,
  ActionBarLayer,
  ActionBarSelection,
} from "@/components/ui/action-bar"
import { AnimatedNumber } from "@/components/ui/animated-number"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardActions,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPeek,
  CardTitle,
} from "@/components/ui/card"
import { CardKpiDelta } from "@/components/ui/card-kpi"
import { ChainOfThought, ChainOfThoughtFinish, ChainOfThoughtStep } from "@/components/ui/chain-of-thought"
import { ChartLine, ChartMap } from "@/components/ui/charts"
import { ChartTicks } from "@/components/ui/chart-ticks"
import { Checkbox } from "@/components/ui/checkbox"
import { ChoiceCard } from "@/components/ui/choice-card"
import { CopyButton } from "@/components/ui/copyable"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { Dot } from "@/components/ui/dot"
import { DropArea } from "@/components/ui/drop-area"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { EventCalendar, type CalendarEvent } from "@/components/ui/event-calendar"
import { FileIcon } from "@/components/ui/file-preview"
import { Gantt, type GanttTask } from "@/components/ui/gantt"
import { Heatmap, HeatmapLegend, type HeatmapCell } from "@/components/ui/heatmap"
import { Icon, type IconSvgElement } from "@/components/ui/icon"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import {
  Board,
  KanbanCard,
  KanbanCardFields,
  KanbanCardFooter,
  KanbanCardMedia,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnEmpty,
  KanbanColumnHeader,
  type CardTarget,
} from "@/components/ui/kanban"
import { Figure, SegmentedMeter } from "@/components/ui/meter"
import { NumberField } from "@/components/ui/number-field"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { QrCode } from "@/components/ui/qr-code"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { DaySchedule } from "@/components/ui/schedule"
import { Segment, SegmentItem } from "@/components/ui/segment"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SignaturePad } from "@/components/ui/signature"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { StageRing } from "@/components/ui/stage-ring"
import { Statement, StatementRow, StatementTotal } from "@/components/ui/statement"
import { Suggestion, Suggestions } from "@/components/ui/suggestion"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { WorkflowCanvas, WorkflowEdge, WorkflowHandle, WorkflowNode } from "@/components/ui/workflow"
import { Hills } from "@/components/samples/hills"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

/* Small pieces from many kinds of work. Everybody in them is invented, and everything in them can be used. */

const euro = (value: number) => `€${Math.round(value).toLocaleString("en")}`

function Face({ name, ...props }: { name: string } & React.ComponentProps<typeof Avatar>) {
  return (
    <Avatar {...props}>
      <AvatarFallback>{name.replace(/(\w)\w*\s*/g, "$1").slice(0, 2)}</AvatarFallback>
    </Avatar>
  )
}

const sales = {
  Week: {
    total: 8420,
    change: 6,
    than: "more than last week",
    points: [
      { at: "Mon", now: 860, before: 910 },
      { at: "Tue", now: 940, before: 880 },
      { at: "Wed", now: 1010, before: 1020 },
      { at: "Thu", now: 1180, before: 1040 },
      { at: "Fri", now: 1490, before: 1310 },
      { at: "Sat", now: 1820, before: 1690 },
      { at: "Sun", now: 1120, before: 1090 },
    ],
  },
  Month: {
    total: 36180,
    change: 12,
    than: "more than in August",
    points: [
      { at: "1", now: 980, before: 1010 },
      { at: "5", now: 1240, before: 1120 },
      { at: "9", now: 1160, before: 1180 },
      { at: "13", now: 1420, before: 1150 },
      { at: "17", now: 1380, before: 1240 },
      { at: "21", now: 1610, before: 1290 },
      { at: "25", now: 1570, before: 1360 },
      { at: "29", now: 1790, before: 1410 },
    ],
  },
  Year: {
    total: 402600,
    change: 9,
    than: "more than last year",
    points: [
      { at: "Jan", now: 28400, before: 27900 },
      { at: "Mar", now: 31200, before: 30100 },
      { at: "May", now: 34800, before: 31700 },
      { at: "Jul", now: 33900, before: 33200 },
      { at: "Sep", now: 36200, before: 32300 },
      { at: "Nov", now: 39400, before: 35100 },
    ],
  },
}
type Period = keyof typeof sales

/** Sales of a bakery. The period changes the number, the comparison and the chart at once. */
export function Examples_Sales() {
  const [period, setPeriod] = React.useState<Period>("Month")
  const { total, change, than, points } = sales[period]
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales</CardTitle>
        <CardActions>
          <Segment size="sm" aria-label="Period" value={period} onValueChange={(next) => setPeriod(next as Period)}>
            {Object.keys(sales).map((name) => (
              <SegmentItem key={name} value={name}>
                {name}
              </SegmentItem>
            ))}
          </Segment>
        </CardActions>
      </CardHeader>
      <CardContent className="flex grow flex-col justify-between gap-4">
        <Figure
          value={<AnimatedNumber className="tabular-nums" value={total} format={euro} />}
          delta={<CardKpiDelta value={change} direction="up" />}
          description={than}
        />
        <ChartLine
          className="**:data-[slot=chart]:h-52"
          data={points}
          x="at"
          series={[
            { key: "before", label: "Before", color: "gray-400" },
            { key: "now", label: "Now", color: "blue" },
          ]}
          format={(value) => (value < 10000 ? euro(value) : `€${Math.round(value / 1000)}k`)}
          label={`Sales per ${period.toLowerCase()}, compared with before`}
        />
      </CardContent>
    </Card>
  )
}

/** The days from Monday 28 September to Friday 9 October, counted from 0. */
const absences: { name: string; days: number[]; color: Hue }[] = [
  { name: "Leo", days: [3, 4, 5], color: "amber" },
  { name: "Mina", days: [7, 8], color: "violet" },
  { name: "Samir", days: [], color: "teal" },
  { name: "Ida", days: [9], color: "emerald" },
]

/** Time off. Who else is away stands right under the request, so nobody has to look it up. */
export function Examples_TimeOff() {
  const [answer, setAnswer] = React.useState<"Approved" | "Declined">()
  const week = (first: number) => [0, 1, 2, 3, 4].map((day) => first + day)
  const line = (cell: (day: number) => string) =>
    [0, 5].map((first) => (
      <span key={first} className="grid grid-cols-5 gap-1">
        {week(first).map((day) => (
          <span key={day} className={cn("h-6 rounded-sm transition-colors duration-fast", cell(day))} />
        ))}
      </span>
    ))
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Face name="Nadia Roth" size="lg" color="rose" className="me-1" />
          <span className="min-w-0">
            Nadia Roth
            <span className="block text-sm font-normal text-muted-foreground">Five days off from 28 September</span>
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex grow flex-col">
        <div
          role="img"
          aria-label="Nadia asks for 28 September to 2 October. Leo is away from 1 to 5 October, Mina on 7 and 8 October, Ida on 9 October."
          className="grid grid-cols-[3rem_1fr_1fr] items-center gap-x-2 gap-y-1 text-xs"
        >
          <span />
          {["28 Sept – 2 Oct", "5 – 9 Oct"].map((dates) => (
            <span key={dates} className="pb-1 text-2xs text-muted-foreground">
              {dates}
            </span>
          ))}
          <span className="font-medium">Nadia</span>
          {line((day) =>
            day > 4 || answer === "Declined"
              ? "bg-muted"
              : answer
                ? "bg-interactive-solid"
                : "border border-dashed border-interactive-solid bg-interactive-soft"
          )}
          {absences.map(({ name, days, color }) => (
            <React.Fragment key={name}>
              <span className="text-muted-foreground">{name}</span>
              {line((day) => (days.includes(day) ? `hue-${color} bg-hue-solid/40` : "bg-muted"))}
            </React.Fragment>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {answer === "Declined"
            ? "One of five is away on Thursday and Friday."
            : "Two of five are away on Thursday and Friday."}
        </p>
        <Progress className="mt-auto gap-2 pt-5" value={answer === "Approved" ? 9 : 14} max={26}>
          <ProgressLabel className="font-normal text-muted-foreground">Days left this year</ProgressLabel>
          <ProgressValue>{() => (answer === "Approved" ? "9 of 26" : "14 of 26")}</ProgressValue>
        </Progress>
      </CardContent>
      <CardFooter className="justify-end">
        {answer ? (
          <>
            <span role="status" className="me-auto flex items-center gap-1.5 text-sm">
              <Icon
                icon={answer === "Approved" ? Tick02Icon : Cancel01Icon}
                className={cn("size-4", answer === "Approved" ? "text-success-foreground" : "text-muted-foreground")}
              />
              {answer}. Nadia knows.
            </span>
            <Button variant="muted" onClick={() => setAnswer(undefined)}>
              Undo
            </Button>
          </>
        ) : (
          <>
            <Button variant="outline" onClick={() => setAnswer("Declined")}>
              Decline
            </Button>
            <Button onClick={() => setAnswer("Approved")}>Approve</Button>
          </>
        )}
      </CardFooter>
    </Card>
  )
}

const today = new Date(2026, 8, 17)
const hours = ["08:30", "09:15", "10:30", "11:15", "13:00", "14:30", "15:15", "16:00"]
/** Which hours are still free. A real list comes from the calendar of the practice. */
const freeOn = (day: Date) => hours.filter((_, index) => (day.getDate() * 5 + index * 3) % 7 > 1).slice(0, 6)

/** A visit to a practice. The month, the hours that are free on that day, and one button that says what it books. */
export function Examples_Booking() {
  const [day, setDay] = React.useState(new Date(2026, 8, 24))
  const [hour, setHour] = React.useState("10:30")
  const [booked, setBooked] = React.useState(false)
  const free = freeOn(day)
  const at = free.includes(hour) ? hour : free[0]
  const date = day.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })
  return (
    <Card>
      <CardHeader>
        <CardTitle>Book a visit</CardTitle>
        <CardDescription>Physiotherapy with Elena Sandberg, 40 minutes</CardDescription>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-4">
        <Calendar
          mode="single"
          required
          className="w-full p-0 [--cell:--spacing(8)] **:data-day:aspect-auto **:data-day:h-8 [&_td]:aspect-auto"
          today={today}
          defaultMonth={day}
          selected={day}
          onSelect={setDay}
          disabled={booked || [{ before: today }, { dayOfWeek: [0, 6] }]}
        />
        <ToggleGroup
          variant="outline"
          spacing={1.5}
          aria-label="Time"
          className="mt-auto grid grid-cols-3"
          disabled={booked}
          value={[at]}
          onValueChange={([next]) => next && setHour(next as string)}
        >
          {free.map((time) => (
            <ToggleGroupItem key={time} value={time}>
              {time}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </CardContent>
      <CardFooter>
        {booked ? (
          <>
            <span role="status" className="flex min-w-0 grow items-center gap-1.5 text-sm">
              <Icon icon={Tick02Icon} className="size-4 text-success-foreground" />
              {date}, {at}
            </span>
            <Button variant="muted" onClick={() => setBooked(false)}>
              Change
            </Button>
          </>
        ) : (
          <Button className="grow" onClick={() => setBooked(true)}>
            Book {date}, {at}
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

/** An assistant that closes the month. It does the dull part, shows what it looked at and stops where it needs a person. */
export function Examples_Books() {
  const [phase, setPhase] = React.useState<"asks" | "writes" | "done">("asks")
  React.useEffect(() => {
    if (phase !== "writes") return
    const timer = setTimeout(() => setPhase("done"), 1800)
    return () => clearTimeout(timer)
  }, [phase])
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Icon icon={AiMagicIcon} className="text-muted-foreground" />
          Close September
        </CardTitle>
        <CardActions>
          <Badge variant={phase === "asks" ? "warning" : phase === "done" ? "success" : "default"}>
            {phase === "asks" ? "Waits for you" : phase === "done" ? "Closed" : "Working"}
          </Badge>
        </CardActions>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-3">
        <ChainOfThought defaultOpen title="Checked 214 payments" working={phase === "writes"}>
          <ChainOfThoughtStep title="Read the bank statement" detail="214 lines" />
          <ChainOfThoughtStep title="Matched the invoices" detail="212 fit" />
          <ChainOfThoughtStep title="Looked through the mail" detail="2 found" />
          {phase !== "asks" && (
            <ChainOfThoughtStep status={phase === "writes" ? "active" : "done"} title="Writing to Nordlicht Print" />
          )}
          {phase === "done" && <ChainOfThoughtFinish>The books are closed</ChainOfThoughtFinish>}
        </ChainOfThought>
        {phase === "asks" ? (
          <div className="mt-auto flex flex-col gap-3 rounded-2xl border p-3">
            <div>
              <p className="text-sm font-medium">Nordlicht Print was paid twice</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                €480 on 3 September, and €480 again two minutes later. It looks like a mistake.
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => setPhase("writes")}>
                Ask for it back
              </Button>
              <Button size="sm" variant="outline" onClick={() => setPhase("done")}>
                It is right
              </Button>
            </div>
          </div>
        ) : (
          <Button
            size="sm"
            variant="muted"
            className="-ms-1 mt-auto self-start"
            disabled={phase === "writes"}
            onClick={() => setPhase("asks")}
          >
            <Icon data-icon="inline-start" icon={RefreshIcon} />
            Once more
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

const megabytes = (bytes: number) => `${Math.max(0.1, bytes / 1e6).toFixed(1)} MB`

/** Files for a flat that is for sale. One is there, one is on its way and one can be tried again. Nothing leaves the page. */
export function Examples_Uploads() {
  const [files, setFiles] = React.useState([
    { name: "Floor plan.pdf", size: "2.4 MB", sent: 100, broken: false },
    { name: "Living room.jpg", size: "8.1 MB", sent: 46, broken: false },
    { name: "Walk through the flat.mov", size: "640 MB", sent: 18, broken: true },
  ])
  const busy = files.some((file) => file.sent < 100 && !file.broken)
  React.useEffect(() => {
    if (!busy) return
    const timer = setInterval(
      () =>
        setFiles((files) =>
          files.map((file) => (file.broken ? file : { ...file, sent: Math.min(100, file.sent + 4) }))
        ),
      400
    )
    return () => clearInterval(timer)
  }, [busy])
  return (
    <Card>
      <CardHeader>
        <CardTitle>Papers and pictures</CardTitle>
        <CardDescription>Harbour Street 14, third floor</CardDescription>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-2">
        {files.map(({ name, size, sent, broken }) => (
          <Attachment key={name} className="w-full" state={broken ? "error" : sent < 100 ? "uploading" : "done"}>
            <AttachmentMedia>
              <FileIcon name={name} />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{name}</AttachmentTitle>
              <AttachmentDescription>
                {broken ? "The connection broke off" : sent < 100 ? `${sent}% of ${size}` : size}
              </AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              {broken ? (
                <AttachmentAction
                  aria-label={`Try ${name} again`}
                  onClick={() =>
                    setFiles(files.map((file) => (file.name === name ? { ...file, broken: false } : file)))
                  }
                >
                  <Icon icon={RefreshIcon} />
                </AttachmentAction>
              ) : (
                <AttachmentAction
                  aria-label={`Remove ${name}`}
                  onClick={() => setFiles(files.filter((file) => file.name !== name))}
                >
                  <Icon icon={Cancel01Icon} />
                </AttachmentAction>
              )}
            </AttachmentActions>
          </Attachment>
        ))}
        <DropArea
          className="mt-1 grow py-5"
          onFiles={(picked) =>
            setFiles([
              ...files,
              ...picked
                .filter(({ name }) => !files.some((file) => file.name === name))
                .map(({ name, size }) => ({ name, size: megabytes(size), sent: 0, broken: false })),
            ])
          }
        >
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon icon={InboxDownloadIcon} />
            </EmptyMedia>
            <EmptyTitle>Drop files here</EmptyTitle>
            <EmptyDescription>or click to choose them</EmptyDescription>
          </EmptyHeader>
        </DropArea>
      </CardContent>
    </Card>
  )
}

/** A few streets with a park and the river. The way that is left is pale. */
function StreetMap({ children }: { children: React.ReactNode }) {
  const streets = "M0 148H368M0 96H368M0 52H368M44 0V184M108 0V184M204 0V184M268 0V184M328 0V184M0 12L150 184"
  return (
    <div className="relative h-44 overflow-hidden border-b bg-muted">
      <svg aria-hidden viewBox="0 0 368 176" preserveAspectRatio="xMidYMid slice" className="size-full fill-none">
        <path className="hue-emerald fill-hue-soft" d="M113 101H199V143H113Z" />
        <path className="hue-sky stroke-hue-soft" strokeWidth="26" d="M-10 30C60 8 120 34 190 18S320 -6 380 20" />
        <path className="stroke-background" strokeWidth="7" d={streets} />
        <g className="stroke-interactive-solid" strokeWidth="5" strokeLinecap="round">
          <path opacity="0.3" d="M204 86V62Q204 52 214 52H296" />
          <path d="M14 148H98Q108 148 108 138V106Q108 96 118 96H194Q204 96 204 88" />
        </g>
      </svg>
      {children}
    </div>
  )
}

/** A parcel on its way. Where it is, when it comes and what happens if nobody is at home. */
export function Examples_Delivery() {
  const [plan, setPlan] = React.useState("Ring next door")
  return (
    <Card className="pt-0">
      <StreetMap>
        <span className="absolute start-[55.4%] top-1/2 centered size-8 -translate-1/2 rounded-full border-2 border-background bg-interactive-solid text-interactive-solid-foreground shadow-raised">
          <Icon icon={DeliveryTruck01Icon} className="size-4" />
        </span>
        <span className="absolute start-[82.6%] top-[29.5%] centered size-7 -translate-1/2 rounded-full border-2 border-background bg-foreground text-background shadow-raised">
          <Icon icon={Home01Icon} className="size-3.5" />
        </span>
      </StreetMap>
      <CardHeader>
        <CardTitle>Here between 14:20 and 14:40</CardTitle>
        <CardDescription>Three stops before you</CardDescription>
      </CardHeader>
      <CardContent className="flex grow flex-col justify-end gap-3">
        <div className="flex items-center gap-2.5">
          <Face name="Samir Aydin" color="teal" />
          <div className="min-w-0 grow text-sm">
            <p className="font-medium">Samir Aydin</p>
            <p className="text-xs text-muted-foreground">Brings your parcel</p>
          </div>
          <Button variant="outline" size="icon" aria-label="Write to Samir">
            <Icon icon={Message01Icon} />
          </Button>
          <Button variant="outline" size="icon" aria-label="Call Samir">
            <Icon icon={Call02Icon} />
          </Button>
        </div>
        <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
          If nobody is at home
          <Select value={plan} onValueChange={(next) => setPlan(next as string)}>
            <SelectTrigger variant="pill" aria-label="If nobody is at home">
              <SelectValue />
            </SelectTrigger>
            <SelectContent width="content" align="end">
              {["Ring next door", "Leave it at the door", "Come back tomorrow"].map((way) => (
                <SelectItem key={way} value={way}>
                  {way}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}

/** Storage that runs full. The offer to make room changes the number, the bar and itself. */
export function Examples_Storage() {
  const [cleared, setCleared] = React.useState(false)
  const gigabytes = (value: number) => `${value.toFixed(1)} GB`
  const used = cleared ? 67.9 : 92.4
  return (
    <Card>
      <CardHeader>
        <CardTitle>Storage</CardTitle>
        <CardActions>
          <Badge variant={cleared ? "default" : "warning"}>{cleared ? "32 GB free" : "Nearly full"}</Badge>
        </CardActions>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-4">
        <Figure
          value={<AnimatedNumber className="tabular-nums" value={used} format={gigabytes} />}
          description="of 100 GB are in use"
        />
        <SegmentedMeter
          label="What takes up the space"
          total={100}
          parts={[
            { label: "Photos", value: 38.2, display: "38.2 GB", color: "blue" },
            { label: "Documents", value: 21, display: "21.0 GB", color: "violet" },
            { label: "Mail", value: 8.7, display: "8.7 GB", color: "amber" },
            { label: "Old backups", value: cleared ? 0 : 24.5, display: "24.5 GB", color: "gray" },
          ]}
        />
      </CardContent>
      <CardFooter className="justify-between text-sm text-muted-foreground">
        {cleared ? "They are in the bin" : "Not opened in two years"}
        <Button size="sm" variant="outline" onClick={() => setCleared(!cleared)}>
          {cleared ? "Put back" : "Clear"}
        </Button>
      </CardFooter>
    </Card>
  )
}

const plans = [
  { id: "solo", name: "Solo", text: "One person, three projects", price: 6 },
  { id: "team", name: "Team", text: "Everybody works on the same things", price: 12 },
  { id: "company", name: "Company", text: "One sign-in and a log of every change", price: 24 },
]

/** A choice of plans. The year, the plan and the number of people all lead to one sum. */
export function Examples_Plans() {
  const [yearly, setYearly] = React.useState("Yearly")
  const [plan, setPlan] = React.useState("team")
  const [seats, setSeats] = React.useState(8)
  const price = (full: number) => (yearly === "Yearly" ? (full * 10) / 12 : full)
  const exact = (value: number) => `€${value.toFixed(value % 1 ? 2 : 0)}`
  const people = plan === "solo" ? 1 : seats
  return (
    <Card>
      <CardHeader>
        <CardTitle>Choose a plan</CardTitle>
        <CardActions>
          <Segment size="sm" aria-label="Paid" value={yearly} onValueChange={(next) => setYearly(next as string)}>
            <SegmentItem value="Monthly">Monthly</SegmentItem>
            <SegmentItem value="Yearly">Yearly</SegmentItem>
          </Segment>
        </CardActions>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-2">
        <RadioGroup value={plan} onValueChange={(next) => setPlan(next as string)} aria-label="Plan" className="gap-2">
          {plans.map(({ id, name, text, price: full }) => (
            <ChoiceCard
              key={id}
              control={<RadioGroupItem value={id} />}
              title={
                <span className="flex justify-between gap-2">
                  {name}
                  <AnimatedNumber className="pe-1 tabular-nums" value={price(full)} format={exact} />
                </span>
              }
              description={text}
            />
          ))}
        </RadioGroup>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-sm">
          People
          <NumberField
            size="sm"
            aria-label="People"
            min={1}
            max={40}
            disabled={plan === "solo"}
            value={people}
            onValueChange={(next) => setSeats(next ?? 1)}
          />
        </div>
      </CardContent>
      <CardFooter className="justify-between">
        <span className="text-sm text-muted-foreground">
          <span className="text-base font-semibold text-foreground">
            <AnimatedNumber
              className="tabular-nums"
              value={Math.round(price(plans.find(({ id }) => id === plan)!.price) * people)}
              format={euro}
            />
          </span>{" "}
          a month
        </span>
        <Button>Continue</Button>
      </CardFooter>
    </Card>
  )
}

const agenda = [
  { text: "Checkout on a small phone", minutes: 15 },
  { text: "The new set of icons", minutes: 10 },
  { text: "What goes out on Friday", minutes: 15 },
  { text: "Who tests on Monday", minutes: 5 },
]

/** The next meeting. Who comes, what it is about, and the way in. */
export function Examples_Meeting() {
  const [done, setDone] = React.useState<string[]>([])
  const [late, setLate] = React.useState(false)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Design review</CardTitle>
        <CardDescription>Today, 14:00 to 14:45</CardDescription>
        <CardActions>
          <Badge>
            <Dot tone="interactive" variant="pulse" />
            In 12 min
          </Badge>
        </CardActions>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-3">
        {agenda.map(({ text, minutes }) => (
          <label key={text} className="flex cursor-pointer items-center gap-2.5 text-sm">
            <Checkbox
              checked={done.includes(text)}
              onCheckedChange={(checked) => setDone(checked ? [...done, text] : done.filter((one) => one !== text))}
            />
            <span className={cn("grow", done.includes(text) && "text-muted-foreground line-through")}>{text}</span>
            <span className="text-xs text-muted-foreground tabular-nums">{minutes} min</span>
          </label>
        ))}
        <AvatarGroup className="mt-auto pt-1" aria-label="Five people come">
          <Face size="sm" name="Ada Lindqvist" color="teal" />
          <Face size="sm" name="Ben Osei" color="amber" />
          <Face size="sm" name="Chiara Rossi" color="rose" />
          <Face size="sm" name="Dilan Kaya" color="violet" />
          <Face size="sm" name="Emil Novak" color="emerald" />
        </AvatarGroup>
      </CardContent>
      <CardFooter>
        <Button className="grow">
          <Icon data-icon="inline-start" icon={Video01Icon} />
          Join
        </Button>
        <Toggle variant="outline" className="grow" pressed={late} onPressedChange={setLate}>
          {late ? "They know you are late" : "I am late"}
        </Toggle>
      </CardFooter>
    </Card>
  )
}

const tap = [
  { mine: false, text: "Hello, the kitchen tap drips again. Since Sunday it is worse." },
  { mine: true, text: "Sorry to hear that. A plumber could come tomorrow between 9 and 11." },
  { mine: false, text: "That would be great. Do I have to be at home?" },
]

/** A conversation between a landlady and a tenant. Send a line, or take one of the two answers, and one comes back. */
export function Examples_Conversation() {
  const [messages, setMessages] = React.useState(tap)
  const [text, setText] = React.useState("")
  const [writes, setWrites] = React.useState(false)
  const thread = React.useRef<HTMLDivElement>(null)
  const send = (line: string) => {
    if (!line.trim()) return
    setMessages([...messages, { mine: true, text: line.trim() }])
    setText("")
    setWrites(true)
  }
  React.useEffect(() => {
    if (!writes) return
    const timer = setTimeout(() => {
      setMessages((messages) => [...messages, { mine: false, text: "Perfect, thank you. Until tomorrow!" }])
      setWrites(false)
    }, 1600)
    return () => clearTimeout(timer)
  }, [writes])
  React.useEffect(() => {
    thread.current!.scrollTop = thread.current!.scrollHeight
  }, [messages, writes])
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>
          <Avatar color="amber" className="me-0.5">
            <AvatarFallback>JO</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <span className="min-w-0 text-sm">
            Jonas Okoro
            <span className="block text-xs font-normal text-muted-foreground">
              {writes ? "is writing…" : "Flat 12, Mill Lane"}
            </span>
          </span>
        </CardTitle>
      </CardHeader>
      <div
        ref={thread}
        role="log"
        aria-label="Messages"
        tabIndex={0}
        className={cn(
          "flex grow flex-col gap-2 overflow-y-auto px-4 focus-line [&>:first-child]:mt-auto",
          messages.length === tap.length ? "h-54" : "h-63"
        )}
      >
        {messages.map(({ mine, text }, index) => (
          <Bubble key={index} variant={mine ? "default" : "muted"} align={mine ? "end" : "start"}>
            <BubbleContent>{text}</BubbleContent>
          </Bubble>
        ))}
        {writes && (
          <Bubble variant="muted">
            <BubbleContent aria-hidden className="flex gap-1 py-3.5">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="size-1.5 animate-pulse rounded-full bg-muted-foreground"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </BubbleContent>
          </Bubble>
        )}
      </div>
      <CardContent className="flex flex-col gap-2">
        {messages.length === tap.length && (
          <Suggestions>
            {["No, I have a key", "Only to let them in"].map((answer) => (
              <Suggestion key={answer} onClick={() => send(answer)}>
                {answer}
              </Suggestion>
            ))}
          </Suggestions>
        )}
        <form
          onSubmit={(event) => {
            event.preventDefault()
            send(text)
          }}
        >
          <InputGroup size="lg">
            <InputGroupInput
              aria-label="Message"
              placeholder="Write to Jonas…"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton type="submit" variant="default" disabled={!text.trim()}>
                Send
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </form>
      </CardContent>
    </Card>
  )
}

const bills = [
  {
    from: "Nordlicht Print",
    due: "Due on Friday",
    rows: [
      ["2,000 flyers", 640],
      ["Paper", 212],
      ["Delivery", 18],
    ],
  },
  {
    from: "Halden Energy",
    due: "Due in 12 days",
    rows: [
      ["Power, August", 388],
      ["Base fee", 14],
      ["Solar credit", -61],
    ],
  },
  {
    from: "Oak and Ash",
    due: "Due today",
    rows: [
      ["Eight chairs", 1120],
      ["Round table", 460],
      ["Discount", -158],
    ],
  },
] as const
const sumOf = (bill: (typeof bills)[number]) => bill.rows.reduce((sum, [, amount]) => sum + amount, 0)

/** Bills that wait for a yes. A small stack: each answer brings up the next one. */
export function Examples_Bills() {
  const [at, setAt] = React.useState(0)
  const [paid, setPaid] = React.useState(0)
  const bill = bills[at]
  const answer = (sum: number) => {
    setPaid(paid + sum)
    setAt(at + 1)
  }
  if (!bill)
    return (
      <Card className="min-h-76">
        <Empty className="grow">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon icon={Tick02Icon} />
            </EmptyMedia>
            <EmptyTitle>Nothing waits for you</EmptyTitle>
            <EmptyDescription>You said yes to {euro(paid)}.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setAt(0)
                setPaid(0)
              }}
            >
              Start again
            </Button>
          </EmptyContent>
        </Empty>
      </Card>
    )
  const card = (
    <Card key={bill.from} className="min-h-76 animate-in duration-medium ease-smooth-out slide-in-from-top-2">
      <CardHeader>
        <CardTitle>{bill.from}</CardTitle>
        <CardDescription>{bill.due}</CardDescription>
        <CardActions>
          <span className="text-sm font-normal text-muted-foreground tabular-nums">
            {at + 1} of {bills.length}
          </span>
        </CardActions>
      </CardHeader>
      <CardContent className="grow">
        <Statement>
          {bill.rows.map(([label, amount]) => (
            <StatementRow
              key={label}
              label={label}
              tone={amount < 0 ? "success" : "muted"}
              value={amount < 0 ? `−${euro(-amount)}` : euro(amount)}
            />
          ))}
          <StatementTotal label="To pay" value={euro(sumOf(bill))} />
        </Statement>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="grow" onClick={() => answer(0)}>
          Ask about it
        </Button>
        <Button className="grow" onClick={() => answer(sumOf(bill))}>
          Approve
        </Button>
      </CardFooter>
    </Card>
  )
  return at < bills.length - 1 ? <CardPeek className="mt-6 grid">{card}</CardPeek> : card
}

const goods = [
  { name: "House espresso", text: "Whole beans, 1 kg", price: 26, icon: CoffeeBeansIcon, color: "orange" as const },
  { name: "Two cups", text: "Stoneware, 180 ml", price: 16, icon: Coffee01Icon, color: "teal" as const },
  { name: "Paper filters", text: "100 pieces", price: 5, icon: FilterIcon, color: "violet" as const },
]

/** A basket. Every change runs through to the sum, and to how much is missing for free delivery. */
export function Examples_Basket() {
  const [counts, setCounts] = React.useState([1, 1, 1])
  const sum = goods.reduce((sum, { price }, index) => sum + price * counts[index], 0)
  const missing = Math.max(0, 60 - sum)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your basket</CardTitle>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-3">
        {goods.map(({ name, text, price, icon, color }, index) => (
          <div key={name} className="flex items-center gap-2.5 text-sm">
            <span className={cn(`hue-${color}`, "centered size-10 shrink-0 rounded-xl bg-hue-soft text-hue-icon")}>
              <Icon icon={icon} className="size-5" />
            </span>
            <span className="min-w-0 grow">
              <span className="block truncate font-medium">{name}</span>
              <span className="block truncate text-xs text-muted-foreground">
                {text}, {euro(price)}
              </span>
            </span>
            <NumberField
              size="sm"
              aria-label={`How many: ${name}`}
              min={0}
              max={9}
              value={counts[index]}
              onValueChange={(next) => setCounts(counts.with(index, next ?? 0))}
            />
          </div>
        ))}
        <div className="mt-auto flex flex-col gap-2 pt-2">
          <p className="text-sm text-muted-foreground">
            {missing ? `${euro(missing)} more and delivery is free` : "Delivery is free"}
          </p>
          <Progress
            aria-label="On the way to free delivery"
            value={Math.min(100, (sum / 60) * 100)}
            tone={missing ? "default" : "success"}
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button className="grow" disabled={!sum}>
          Pay
          <AnimatedNumber className="tabular-nums" value={sum + (missing && sum ? 6 : 0)} format={euro} />
        </Button>
      </CardFooter>
    </Card>
  )
}

/** Thirty days each. What went wrong is noted under the number of the day. */
const services: { name: string; share: string; trouble: Record<number, { color: Hue; text: string }> }[] = [
  { name: "Website", share: "100%", trouble: {} },
  {
    name: "Checkout",
    share: "99.93%",
    trouble: { 11: { color: "amber", text: "slow for 22 min" }, 24: { color: "red", text: "down for 6 min" } },
  },
  { name: "Mail", share: "99.97%", trouble: { 17: { color: "amber", text: "late by an hour" } } },
]
const dayOf = (index: number) =>
  new Date(2026, 7, 19 + index).toLocaleDateString("en-GB", { day: "numeric", month: "short" })

/** The state of a few services. Rest the pointer on a day to read what happened. */
export function Examples_Status() {
  const [seen, setSeen] = React.useState<{ name: string; day: number }>()
  const [told, setTold] = React.useState(false)
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Dot tone="success" variant="pulse" />
          Everything runs
        </CardTitle>
        <CardActions>
          <span className="text-sm font-normal text-muted-foreground">30 days</span>
        </CardActions>
      </CardHeader>
      <CardContent className="flex grow flex-col justify-between gap-4" onPointerLeave={() => setSeen(undefined)}>
        {services.map(({ name, share, trouble }) => (
          <div key={name} className="flex flex-col gap-1.5">
            <div className="flex justify-between gap-2 text-sm">
              <span className="font-medium">{name}</span>
              <span className="text-muted-foreground tabular-nums">
                {seen?.name === name ? `${dayOf(seen.day)}: ${trouble[seen.day]?.text ?? "all day"}` : share}
              </span>
            </div>
            <div role="img" aria-label={`${name}: ${share} in the last 30 days`} className="flex h-7">
              {Array.from({ length: 30 }, (_, day) => (
                <span
                  key={day}
                  onPointerEnter={() => setSeen({ name, day })}
                  className={cn(
                    `hue-${trouble[day]?.color ?? "emerald"}`,
                    "grow px-px transition-opacity duration-quick hover:opacity-60"
                  )}
                >
                  <span className="block h-full rounded-[2px] bg-hue-solid" />
                </span>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter className="justify-between text-sm text-muted-foreground">
        {told ? "You get a mail when something breaks" : "Last trouble on 12 September"}
        <Button size="sm" variant="outline" onClick={() => setTold(!told)}>
          {told ? "Stop" : "Tell me"}
        </Button>
      </CardFooter>
    </Card>
  )
}

/** A ticket. The picture sets the mood, the code opens the gate, and each seat has its own. */
export function Examples_Ticket() {
  const [seat, setSeat] = React.useState("7")
  return (
    <Card className="gap-0 pt-0">
      <div className="relative h-44 shrink-0 overflow-hidden">
        <Hills mood="dusk" seed={4} />
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/60 to-transparent to-70% p-4 text-white">
          <p className="text-lg font-semibold">Open air at the lake</p>
          <p className="text-sm opacity-90">Saturday 19 September, 20:30</p>
        </div>
      </div>
      <div className="relative flex grow items-center gap-4 border-t border-dashed p-4">
        <span aria-hidden className="absolute -start-2.5 -top-2.5 size-5 rounded-full border bg-background" />
        <span aria-hidden className="absolute -end-2.5 -top-2.5 size-5 rounded-full border bg-background" />
        <dl className="grid grow grid-cols-2 gap-x-4 gap-y-3 text-sm [&_dt]:text-xs [&_dt]:text-muted-foreground">
          <div>
            <dt>Gate</dt>
            <dd className="font-medium">B, west</dd>
          </div>
          <div>
            <dt>Row</dt>
            <dd className="font-medium">12</dd>
          </div>
          <div className="col-span-2">
            <dt className="mb-1">Seat</dt>
            <dd>
              <Segment size="sm" aria-label="Seat" value={seat} onValueChange={(next) => setSeat(next as string)}>
                <SegmentItem value="7">7</SegmentItem>
                <SegmentItem value="8">8</SegmentItem>
                <SegmentItem value="9">9</SegmentItem>
              </Segment>
            </dd>
          </div>
        </dl>
        <QrCode
          value={`https://example.com/lake/b-12-${seat}`}
          size={104}
          label={`Ticket for gate B, row 12, seat ${seat}`}
        />
      </div>
    </Card>
  )
}

const steps = [
  { id: "new", label: "New", color: "gray", at: 0 },
  { id: "talk", label: "First talk", color: "amber", at: 1 },
  { id: "trial", label: "Trial day", color: "violet", at: 2 },
  { id: "offer", label: "Offer", color: "emerald", at: 3 },
] as const
const stepOf = (id: string) => steps.find((step) => step.id === id)!

/** People who want the job. Move somebody on, and the bar above counts again. */
export function Examples_Hiring() {
  const [people, setPeople] = React.useState([
    { name: "Yuki Tanaka", text: "Baked in Lyon for six years", step: "trial", color: "rose" as const },
    { name: "Omar Haddad", text: "Can start in October", step: "offer", color: "teal" as const },
    { name: "Lena Vogt", text: "Wants four days a week", step: "talk", color: "amber" as const },
    { name: "Pedro Alves", text: "Wrote this morning", step: "new", color: "violet" as const },
  ])
  return (
    <Card>
      <CardHeader>
        <CardTitle>Baker, early shift</CardTitle>
        <CardActions>
          <AvatarGroup aria-label="Four people">
            {people.map(({ name, color }) => (
              <Face key={name} size="xs" name={name} color={color} />
            ))}
          </AvatarGroup>
        </CardActions>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-2">
        <SegmentedMeter
          legend={false}
          label="How far they are"
          parts={steps.map(({ id, label, color }) => ({
            label,
            color,
            value: people.filter(({ step }) => step === id).length,
          }))}
        />
        <ItemGroup className="-mx-3 w-auto grow content-evenly">
          {people.map(({ name, text, step, color }) => (
            <Item key={name} className="flex-nowrap py-2">
              <ItemMedia>
                <Face name={name} color={color} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription className="truncate">{text}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Select
                  value={step}
                  onValueChange={(next) =>
                    setPeople(people.map((one) => (one.name === name ? { ...one, step: next as string } : one)))
                  }
                >
                  <SelectTrigger variant="pill" color={stepOf(step).color} aria-label={`Where ${name} is`}>
                    <SelectValue>
                      {(id: string) => (
                        <>
                          <StageRing value={stepOf(id).at} color={stepOf(id).color} /> {stepOf(id).label}
                        </>
                      )}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent width="content" align="end">
                    {steps.map(({ id, label, color, at }) => (
                      <SelectItem key={id} value={id}>
                        <StageRing value={at} color={color} /> {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  )
}

const moods: { name: string; icon: IconSvgElement; color: Hue }[] = [
  { name: "Bad", icon: Sad02Icon, color: "red" },
  { name: "Poor", icon: Sad01Icon, color: "orange" },
  { name: "Fine", icon: NeutralIcon, color: "amber" },
  { name: "Good", icon: SmileIcon, color: "lime" },
  { name: "Great", icon: HappyIcon, color: "emerald" },
]

/** One question to a guest. The face comes first, the reasons only after it. */
export function Examples_Feedback() {
  const [mood, setMood] = React.useState("Good")
  const [sent, setSent] = React.useState(false)
  if (sent)
    return (
      <Card className="min-h-78">
        <Empty className="grow">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon icon={HappyIcon} />
            </EmptyMedia>
            <EmptyTitle>Thank you</EmptyTitle>
            <EmptyDescription>The people at the front desk read it today.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" size="sm" onClick={() => setSent(false)}>
              Change it
            </Button>
          </EmptyContent>
        </Empty>
      </Card>
    )
  return (
    <Card className="min-h-78">
      <CardHeader>
        <CardTitle>How was your stay?</CardTitle>
        <CardDescription>Hotel Seeblick, two nights in September</CardDescription>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-4">
        <ToggleGroup
          fullWidth
          spacing={1}
          aria-label="Your stay"
          value={[mood]}
          onValueChange={([next]) => next && setMood(next as string)}
        >
          {moods.map(({ name, icon, color }) => (
            <ToggleGroupItem
              key={name}
              value={name}
              className={cn(
                `hue-${color}`,
                "h-14 flex-col gap-1 rounded-xl text-xs font-normal text-muted-foreground data-pressed:bg-hue-soft data-pressed:text-hue-soft-foreground"
              )}
            >
              <Icon icon={icon} className="size-6" />
              {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Textarea
          aria-label="More about it"
          className="min-h-16 grow"
          placeholder={mood === "Good" || mood === "Great" ? "What did you like?" : "What went wrong?"}
        />
      </CardContent>
      <CardFooter className="justify-between text-sm text-muted-foreground">
        Without your name
        <Button onClick={() => setSent(true)}>Send</Button>
      </CardFooter>
    </Card>
  )
}

/** The shifts of a Saturday. A gap says that it is one, and offers the person who could fill it. */
export function Examples_Shifts() {
  const [filled, setFilled] = React.useState(false)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Saturday</CardTitle>
        <CardActions>
          <Badge variant={filled ? "success" : "warning"}>{filled ? "Complete" : "One gap"}</Badge>
        </CardActions>
      </CardHeader>
      <CardContent className="grow">
        <DaySchedule
          label="Shifts on Saturday"
          from={8}
          to={24}
          every={4}
          lanes={[
            {
              name: "Kitchen",
              blocks: [
                { label: "Ada", start: 8, end: 15.5, color: "orange" },
                { label: "Ravi", start: 15, end: 23, color: "orange" },
              ],
            },
            {
              name: "Tables",
              blocks: [
                { label: "Ines", start: 10, end: 17, color: "teal" },
                { label: "Tom", start: 16.5, end: 24, color: "teal" },
              ],
            },
            {
              name: "Bar",
              blocks: [
                { label: "Noor", start: 12, end: 18, color: "violet" },
                ...(filled ? [{ label: "Leo", start: 18, end: 24, color: "violet" as const }] : []),
              ],
            },
            { name: "Door", blocks: [{ label: "Milan", start: 17, end: 24, color: "emerald" }] },
          ]}
        />
      </CardContent>
      <CardFooter className="justify-between text-sm text-muted-foreground">
        {filled ? "Leo has the bar from 18:00" : "Nobody at the bar from 18:00"}
        <Button size="sm" variant="outline" onClick={() => setFilled(!filled)}>
          {filled ? "Undo" : "Ask Leo"}
        </Button>
      </CardFooter>
    </Card>
  )
}

/** The code from a message. It checks itself once the last digit is in. Any six digits are right here. */
export function Examples_Code() {
  const [code, setCode] = React.useState("482")
  const [checked, setChecked] = React.useState(false)
  const [sent, setSent] = React.useState(false)
  const full = code.length === 6
  React.useEffect(() => {
    if (!full) return
    const timer = setTimeout(() => setChecked(true), 1000)
    return () => clearTimeout(timer)
  }, [full])
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Icon icon={SmartPhone01Icon} className="text-muted-foreground" />
          Is it you?
        </CardTitle>
        <CardDescription>We sent a code to the number that ends in 42.</CardDescription>
      </CardHeader>
      <CardContent className="flex grow flex-col justify-center gap-3">
        <InputOTP
          maxLength={6}
          aria-label="Code"
          containerClassName="justify-between gap-2"
          disabled={checked}
          value={code}
          onChange={setCode}
        >
          {[0, 3].map((first) => (
            <React.Fragment key={first}>
              {first > 0 && <InputOTPSeparator className="text-muted-foreground" />}
              <InputOTPGroup className="grow">
                {[0, 1, 2].map((index) => (
                  <InputOTPSlot key={index} index={first + index} className="h-11 w-auto grow text-lg" />
                ))}
              </InputOTPGroup>
            </React.Fragment>
          ))}
        </InputOTP>
        <div role="status" className="flex h-7 items-center gap-1.5 text-sm text-muted-foreground">
          {checked ? (
            <>
              <Icon icon={Tick02Icon} className="size-4 text-success-foreground" /> It is you. Welcome back.
            </>
          ) : full ? (
            <>
              <Spinner size="sm" label={undefined} /> Checking
            </>
          ) : code ? (
            "Type the last three digits"
          ) : (
            "Type any six digits"
          )}
        </div>
      </CardContent>
      <CardFooter className="justify-between text-sm text-muted-foreground">
        {checked ? "Try it once more" : sent ? "A new code is on its way" : "No message?"}
        <Button
          variant="outline"
          size="sm"
          disabled={sent && !checked}
          onClick={() => {
            setSent(!checked)
            setChecked(false)
            setCode("")
          }}
        >
          {checked ? "Start again" : "Send it again"}
        </Button>
      </CardFooter>
    </Card>
  )
}

/** How far somebody ran on each day since Monday 18 May. Today is Thursday 17 September. */
const running: HeatmapCell[] = Array.from({ length: 18 * 7 }, (_, index) => {
  const [week, weekday] = [Math.floor(index / 7), index % 7]
  const usual = [0, 2, 0, 3, 0, 4, 2][weekday] - ((week * 5 + weekday * 3) % 4 > 1 ? 1 : 0)
  const missed = index > 122 || (week < 9 && (week * 7 + weekday * 3) % 5 < 2)
  const level = (missed ? 0 : Math.max(0, usual)) as HeatmapCell["level"]
  const date = new Date(2026, 4, 18 + index).toLocaleDateString("en-GB", { day: "numeric", month: "long" })
  return { level, label: level ? `${date}: ${level * 4} km` : `${date}: a day off` }
})
const kilometres = (first: number) => running.slice(first).reduce((sum, { level }) => sum + level * 4, 0)

/** Four months of running. The squares show the rhythm, the figures above them the week. */
export function Examples_Running() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Icon icon={Fire03Icon} className="hue-orange text-hue-icon" />
          Nine weeks in a row
        </CardTitle>
      </CardHeader>
      <CardContent className="flex grow flex-col justify-between gap-4">
        <dl className="grid grid-cols-3 gap-2 text-sm [&_dd]:text-lg [&_dd]:font-medium [&_dt]:text-xs [&_dt]:text-muted-foreground">
          <div>
            <dt>This week</dt>
            <dd>{kilometres(17 * 7)} km</dd>
          </div>
          <div>
            <dt>September</dt>
            <dd>{kilometres(106)} km</dd>
          </div>
          <div>
            <dt>Longest</dt>
            <dd>16 km</dd>
          </div>
        </dl>
        <Heatmap color="orange" cells={running} label="Running from May to September, most of it on Saturdays" />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          May to September
          <HeatmapLegend color="orange" />
        </div>
      </CardContent>
    </Card>
  )
}

/** A room at home. The warmth, the lamp and three things that are on or off. */
export function Examples_Room() {
  const [warmth, setWarmth] = React.useState(21)
  const [light, setLight] = React.useState(60)
  const [on, setOn] = React.useState(["Lamp", "Blinds"])
  const lit = on.includes("Lamp")
  const things = [
    { name: "Lamp", icon: LampFloorIcon, state: lit ? `${light}%` : "Off" },
    { name: "Blinds", icon: BlindsIcon, state: on.includes("Blinds") ? "Down" : "Up" },
    { name: "Music", icon: MusicNote01Icon, state: on.includes("Music") ? "Playing" : "Off" },
  ]
  return (
    <Card>
      <CardHeader>
        <CardTitle>Living room</CardTitle>
        <CardDescription>20.4° now, warm enough by 19:00</CardDescription>
      </CardHeader>
      <CardContent className="flex grow flex-col justify-between gap-5">
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full"
            aria-label="Cooler"
            disabled={warmth <= 16}
            onClick={() => setWarmth(warmth - 0.5)}
          >
            <Icon icon={MinusSignIcon} />
          </Button>
          <AnimatedNumber
            className="text-4xl font-medium tabular-nums"
            duration={200}
            value={warmth}
            format={(value) => `${value.toFixed(1)}°`}
          />
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full"
            aria-label="Warmer"
            disabled={warmth >= 26}
            onClick={() => setWarmth(warmth + 0.5)}
          >
            <Icon icon={PlusSignIcon} />
          </Button>
        </div>
        <ChartTicks
          label={`${warmth} degrees, on a scale from 16 to 26`}
          color="orange"
          size="md"
          value={warmth - 16}
          max={10}
          scale={["16°", "21°", "26°"]}
        />
        <ToggleGroup
          multiple
          fullWidth
          spacing={2}
          variant="outline"
          aria-label="In this room"
          value={on}
          onValueChange={(next) => setOn(next as string[])}
        >
          {things.map(({ name, icon, state }) => (
            <ToggleGroupItem
              key={name}
              value={name}
              className="h-auto flex-col items-start gap-2 rounded-xl p-3 text-start data-pressed:border-transparent data-pressed:bg-interactive-soft"
            >
              <Icon icon={icon} className="size-5" />
              <span>
                <span className="block">{name}</span>
                <span className="block text-xs font-normal text-muted-foreground">{state}</span>
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Slider
          label="Lamp"
          showValue
          format={{ style: "unit", unit: "percent" }}
          min={5}
          step={5}
          disabled={!lit}
          value={light}
          onValueChange={(next) => setLight(next as number)}
        />
      </CardContent>
    </Card>
  )
}

const flow: { title: string; text: string; icon: IconSvgElement; color: Hue; time: string; next?: string }[] = [
  { title: "A mail comes in", text: "At the front desk", icon: Mail01Icon, color: "blue", time: "9:41", next: "" },
  {
    title: "Read what it is about",
    text: "A question, an order or trouble",
    icon: AiMagicIcon,
    color: "violet",
    time: "0.8 s",
    next: "if there is trouble",
  },
  { title: "Call who is on duty", text: "Until somebody picks up", icon: Call02Icon, color: "amber", time: "4 s" },
]

/** A small automation. Try it, and the steps run one after the other. */
export function Examples_OnCall() {
  const [at, setAt] = React.useState(-1)
  const runs = at >= 0 && at < flow.length
  React.useEffect(() => {
    if (!runs) return
    const timer = setTimeout(() => setAt(at + 1), 900)
    return () => clearTimeout(timer)
  }, [runs, at])
  return (
    <Card className="gap-0 pb-0">
      <CardHeader className="border-b">
        <CardTitle>Trouble by mail</CardTitle>
        <CardActions>
          <Button size="sm" variant="outline" disabled={runs} onClick={() => setAt(0)}>
            {runs ? (
              <Spinner data-icon="inline-start" size={null} />
            ) : (
              <Icon data-icon="inline-start" icon={PlayIcon} />
            )}
            {runs ? "Runs" : "Try it"}
          </Button>
        </CardActions>
      </CardHeader>
      <WorkflowCanvas className="grow justify-center px-4 py-6">
        {flow.map(({ title, text, icon, color, time, next }, index) => (
          <React.Fragment key={title}>
            <WorkflowNode
              icon={<Icon icon={icon} />}
              color={color}
              title={title}
              description={text}
              selected={at === index}
              kind={
                at > index && (
                  <span className="flex animate-in items-center gap-1 fade-in">
                    <Icon icon={Tick02Icon} className="size-3.5 text-success-foreground" />
                    {time}
                  </span>
                )
              }
            >
              {index > 0 && <WorkflowHandle side="top" />}
              {next !== undefined && <WorkflowHandle />}
            </WorkflowNode>
            {next !== undefined && <WorkflowEdge label={next} />}
          </React.Fragment>
        ))}
      </WorkflowCanvas>
    </Card>
  )
}

const rights = ["Can read", "Can write", "Decides"]

/** "ada.lovelace@example.com" is Ada Lovelace. */
const nameIn = (mail: string) =>
  mail
    .split("@")[0]
    .split(/[._-]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

/** People who may see something. Write an address to add somebody, or change what they may do. */
export function Examples_Sharing() {
  const [people, setPeople] = React.useState([
    { mail: "ada@example.com", name: "Ada Lindqvist", right: "Decides", color: "teal" as Hue },
    { mail: "ben@example.com", name: "Ben Osei", right: "Can write", color: "amber" as Hue },
    { mail: "chiara@example.com", name: "Chiara Rossi", right: "Can read", color: "rose" as Hue },
  ])
  const [mail, setMail] = React.useState("")
  const [open, setOpen] = React.useState(true)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Share the budget</CardTitle>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-3">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (!people.some((one) => one.mail === mail))
              setPeople([{ mail, name: nameIn(mail), right: "Can read", color: "violet" }, ...people])
            setMail("")
          }}
        >
          <InputGroup>
            <InputGroupAddon>
              <Icon icon={UserAdd01Icon} />
            </InputGroupAddon>
            <InputGroupInput
              type="email"
              required
              aria-label="Mail address"
              placeholder="Mail address"
              value={mail}
              onChange={(event) => setMail(event.target.value)}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton type="submit" variant="default" disabled={!mail}>
                Invite
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </form>
        <ul className="flex max-h-56 grow flex-col gap-3 overflow-y-auto">
          {people.map(({ mail, name, right, color }) => (
            <li key={mail} className="flex items-center gap-2.5 text-sm">
              <Face name={name} color={color} />
              <span className="min-w-0 grow">
                <span className="block truncate font-medium">{name}</span>
                <span className="block truncate text-xs text-muted-foreground">{mail}</span>
              </span>
              <Select
                value={right}
                onValueChange={(next) =>
                  setPeople(people.map((one) => (one.mail === mail ? { ...one, right: next as string } : one)))
                }
              >
                <SelectTrigger variant="pill" aria-label={`What ${name} may do`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent width="content" align="end">
                  {rights.map((one) => (
                    <SelectItem key={one} value={one}>
                      {one}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="text-sm">
        <Icon icon={Link01Icon} className="size-4 text-muted-foreground" />
        <label htmlFor="share-link" className="grow text-muted-foreground">
          {open ? "Everybody with the link can read" : "Only these people"}
        </label>
        <CopyButton value="https://example.com/budget-2027" label="Copy the link" size="icon-sm" disabled={!open} />
        <Switch id="share-link" checked={open} onCheckedChange={setOpen} />
      </CardFooter>
    </Card>
  )
}

const visits = {
  Guests: {
    DE: 184,
    NL: 142,
    DK: 96,
    SE: 61,
    AT: 48,
    BE: 44,
    FR: 137,
    PL: 29,
    CH: 82,
    NO: 18,
    GB: 121,
    IT: 77,
    ES: 35,
  },
  Nights: {
    DE: 310,
    NL: 420,
    DK: 150,
    SE: 190,
    AT: 60,
    BE: 52,
    FR: 160,
    PL: 88,
    CH: 96,
    NO: 74,
    GB: 388,
    IT: 91,
    ES: 120,
  },
}

/** Where guests come from. One tile for every country, the darker the more. */
export function Examples_Countries() {
  const [what, setWhat] = React.useState<keyof typeof visits>("Guests")
  return (
    <Card>
      <CardHeader>
        <CardTitle>By country</CardTitle>
        <CardActions>
          <Segment
            size="sm"
            aria-label="What is counted"
            value={what}
            onValueChange={(next) => setWhat(next as keyof typeof visits)}
          >
            <SegmentItem value="Guests">Guests</SegmentItem>
            <SegmentItem value="Nights">Nights</SegmentItem>
          </Segment>
        </CardActions>
      </CardHeader>
      <CardContent className="flex grow flex-col justify-center">
        <ChartMap
          color={what === "Guests" ? "blue" : "violet"}
          values={visits[what]}
          label={`${what} by country, January to September`}
          format={(value) => `${value} ${what.toLowerCase()}`}
        />
      </CardContent>
    </Card>
  )
}

/** A contract to sign. The few words that matter, and a place to write with a finger or the mouse. */
export function Examples_Contract() {
  const [way, setWay] = React.useState("Draw")
  const [path, setPath] = React.useState("")
  const [name, setName] = React.useState("")
  const [signed, setSigned] = React.useState(false)
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Icon icon={FileEditIcon} className="text-muted-foreground" />
          Rental agreement
        </CardTitle>
        <CardActions>
          <Badge variant={signed ? "success" : "warning"}>{signed ? "Signed" : "Open"}</Badge>
        </CardActions>
      </CardHeader>
      <CardContent className="flex grow flex-col gap-4">
        <p className="text-sm text-pretty text-muted-foreground">
          The flat on Mill Lane is let from <strong className="font-medium text-foreground">1 October 2026</strong> for{" "}
          <strong className="font-medium text-foreground">€1,240</strong> a month. Either side can end this with three
          months’ notice.
        </p>
        <div className="mt-auto flex flex-col gap-2">
          <Segment
            size="sm"
            fullWidth
            aria-label="How you sign"
            disabled={signed}
            value={way}
            onValueChange={(next) => setWay(next as string)}
          >
            <SegmentItem value="Draw">Draw</SegmentItem>
            <SegmentItem value="Type">Type</SegmentItem>
          </Segment>
          {way === "Draw" ? (
            <SignaturePad value={path} onChange={setPath} disabled={signed} />
          ) : (
            <Textarea
              aria-label="Your name"
              placeholder="Your name"
              disabled={signed}
              className="h-30 resize-none content-center text-center text-2xl italic"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          )}
        </div>
      </CardContent>
      <CardFooter>
        {signed ? (
          <>
            <span role="status" className="grow text-sm text-muted-foreground">
              A copy is in your mail
            </span>
            <Button variant="muted" onClick={() => setSigned(false)}>
              Undo
            </Button>
          </>
        ) : (
          <Button className="grow" disabled={way === "Draw" ? !path : !name.trim()} onClick={() => setSigned(true)}>
            Sign
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

const dayIn = (month: number, date: number) => new Date(2026, month - 1, date)
const job = (icon: IconSvgElement) => <Icon icon={icon} />
const opening: (GanttTask & { who: string; face: Hue })[] = [
  {
    id: "permit",
    title: "Lease and permits",
    start: dayIn(9, 8),
    end: dayIn(9, 15),
    icon: job(Legal01Icon),
    color: "gray",
    who: "Mina Costa",
    face: "violet",
  },
  {
    id: "walls",
    title: "Walls and floor",
    detail: "two rooms",
    start: dayIn(9, 14),
    end: dayIn(9, 24),
    icon: job(PaintRollerIcon),
    color: "orange",
    who: "Leo Brandt",
    face: "amber",
  },
  {
    id: "staff",
    title: "Find two baristas",
    start: dayIn(9, 16),
    end: dayIn(9, 28),
    icon: job(UserAdd01Icon),
    color: "violet",
    who: "Mina Costa",
    face: "violet",
  },
  {
    id: "bar",
    title: "Build the bar",
    start: dayIn(9, 23),
    end: dayIn(9, 30),
    icon: job(HammerIcon),
    color: "orange",
    who: "Leo Brandt",
    face: "amber",
  },
  {
    id: "machine",
    title: "Espresso machine",
    start: dayIn(9, 28),
    end: dayIn(10, 2),
    icon: job(DeliveryTruck01Icon),
    color: "teal",
    who: "Samir Aydin",
    face: "teal",
  },
  {
    id: "menu",
    title: "Taste the menu",
    start: dayIn(10, 1),
    end: dayIn(10, 7),
    icon: job(Coffee01Icon),
    color: "rose",
    tentative: true,
    who: "Nadia Roth",
    face: "rose",
  },
  {
    id: "open",
    title: "Opening",
    start: dayIn(10, 10),
    end: dayIn(10, 12),
    icon: job(PartyIcon),
    color: "emerald",
    who: "Nadia Roth",
    face: "rose",
  },
]
const short = (date: Date) => date.toLocaleDateString("en-GB", { day: "numeric", month: "long" })

/** The plan for a new café. Drag a bar or pull its ends, and the line below counts the days. */
export function Examples_ProjectPlan() {
  const [tasks, setTasks] = React.useState(opening)
  const [open, setOpen] = React.useState<string | null>("walls")
  const [scale, setScale] = React.useState("Weeks")
  const task = tasks.find(({ id }) => id === open) ?? tasks[0]
  const days = Math.round((task.end.getTime() - task.start.getTime()) / 864e5) + 1
  return (
    <Card className="gap-0 pb-0">
      <CardHeader className="border-b">
        <CardTitle>
          Café on Mill Lane
          <Badge variant="success">On plan</Badge>
        </CardTitle>
        <CardActions className="gap-3">
          <AvatarGroup className="max-sm:hidden" aria-label="Four people">
            <Face size="sm" name="Nadia Roth" color="rose" />
            <Face size="sm" name="Leo Brandt" color="amber" />
            <Face size="sm" name="Mina Costa" color="violet" />
            <Face size="sm" name="Samir Aydin" color="teal" />
          </AvatarGroup>
          <Segment size="sm" aria-label="Scale" value={scale} onValueChange={(next) => setScale(next as string)}>
            <SegmentItem value="Days">Days</SegmentItem>
            <SegmentItem value="Weeks">Weeks</SegmentItem>
          </Segment>
        </CardActions>
      </CardHeader>
      <div className="h-112">
        <Gantt
          label="Plan for the café on Mill Lane"
          locale="en-GB"
          tasks={tasks}
          from={dayIn(9, 7)}
          to={dayIn(10, 18)}
          dayWidth={scale === "Days" ? 92 : 30}
          marker={{ date: today, label: "Today" }}
          selectedId={open}
          onSelect={setOpen}
          onChange={(id, span) => setTasks(tasks.map((one) => (one.id === id ? { ...one, ...span } : one)))}
        />
      </div>
      <CardFooter className="flex-wrap gap-x-3 gap-y-1 text-sm">
        <Face size="xs" name={task.who} color={task.face} />
        <span className="font-medium">{task.title}</span>
        <span className="text-muted-foreground">
          {task.who}, {short(task.start)} to {short(task.end)}
        </span>
        <span className="ms-auto text-muted-foreground tabular-nums">{days === 1 ? "1 day" : `${days} days`}</span>
      </CardFooter>
    </Card>
  )
}

const hourOn = (date: number, hour: number, minute = 0) => new Date(2026, 8, date, hour, minute)
const teachers = {
  Nora: { name: "Nora Weiss", color: "violet" },
  Emil: { name: "Emil Novak", color: "teal" },
  Ruben: { name: "Ruben Silva", color: "amber" },
  Ida: { name: "Ida Holm", color: "rose" },
} satisfies Record<string, { name: string; color: Hue }>
const lessons: CalendarEvent[] = [
  {
    id: "1",
    title: "Piano",
    start: hourOn(14, 9),
    end: hourOn(14, 10),
    color: "violet",
    person: teachers.Nora,
    detail: "Room 1",
  },
  {
    id: "2",
    title: "Theory for adults",
    start: hourOn(14, 10, 30),
    end: hourOn(14, 12),
    color: "gray",
    detail: "Room 4",
  },
  {
    id: "3",
    title: "Violin",
    start: hourOn(14, 14),
    end: hourOn(14, 15),
    color: "teal",
    person: teachers.Emil,
    detail: "Room 2",
  },
  { id: "4", title: "Teachers meet", start: hourOn(15, 9), end: hourOn(15, 10), color: "gray" },
  {
    id: "5",
    title: "Guitar, beginners",
    start: hourOn(15, 11),
    end: hourOn(15, 12, 30),
    color: "amber",
    person: teachers.Ruben,
    detail: "Room 3",
  },
  {
    id: "6",
    title: "Children’s choir",
    start: hourOn(15, 14, 30),
    end: hourOn(15, 16),
    color: "rose",
    person: teachers.Ida,
    detail: "Great hall",
  },
  {
    id: "7",
    title: "Piano",
    start: hourOn(16, 9, 30),
    end: hourOn(16, 10, 30),
    color: "violet",
    person: teachers.Nora,
    detail: "Room 1",
  },
  {
    id: "8",
    title: "String quartet",
    start: hourOn(16, 13),
    end: hourOn(16, 15),
    color: "teal",
    person: teachers.Emil,
    detail: "Great hall",
  },
  {
    id: "9",
    title: "Piano",
    start: hourOn(17, 9),
    end: hourOn(17, 10),
    color: "violet",
    person: teachers.Nora,
    detail: "Room 1",
  },
  {
    id: "10",
    title: "Violin",
    start: hourOn(17, 10),
    end: hourOn(17, 11),
    color: "teal",
    person: teachers.Emil,
    detail: "Room 2",
  },
  {
    id: "11",
    title: "The band, first time",
    start: hourOn(17, 13, 30),
    end: hourOn(17, 15, 30),
    color: "amber",
    person: teachers.Ruben,
    detail: "Cellar",
  },
  {
    id: "12",
    title: "Choir",
    start: hourOn(17, 14),
    end: hourOn(17, 16),
    color: "rose",
    person: teachers.Ida,
    detail: "Great hall",
  },
  {
    id: "13",
    title: "Piano tuner",
    start: hourOn(18, 8, 30),
    end: hourOn(18, 10),
    locked: "From the calendar of the building",
  },
  {
    id: "14",
    title: "Drums",
    start: hourOn(18, 11),
    end: hourOn(18, 12),
    color: "amber",
    person: teachers.Ruben,
    detail: "Cellar",
  },
  {
    id: "15",
    title: "Open afternoon",
    start: hourOn(18, 13),
    end: hourOn(18, 16),
    color: "violet",
    person: teachers.Nora,
    detail: "All rooms",
  },
  {
    id: "16",
    title: "Try an instrument",
    start: hourOn(19, 10),
    end: hourOn(19, 12, 30),
    color: "rose",
    person: teachers.Ida,
    detail: "Great hall",
  },
  { id: "17", title: "Autumn concert week", start: hourOn(17, 0), end: hourOn(20, 0), allDay: true, color: "teal" },
]

/** The week of a music school. Move a lesson, draw over free hours to add one, or look at one teacher only. */
export function Examples_Timetable() {
  const [events, setEvents] = React.useState(lessons)
  const [open, setOpen] = React.useState<string | null>(null)
  const [who, setWho] = React.useState("Everybody")
  return (
    <EventCalendar
      className="h-152"
      locale="en-GB"
      defaultView="week"
      defaultDate={today}
      now={hourOn(17, 10, 24)}
      startHour={8}
      views={["month", "week", "day"]}
      events={who === "Everybody" ? events : events.filter(({ person }) => person?.name.startsWith(who))}
      selectedId={open}
      onSelect={({ id }) => setOpen(id)}
      onEventChange={({ id }, span) =>
        setEvents(events.map((event) => (event.id === id ? { ...event, ...span } : event)))
      }
      onCreate={({ start, end, allDay }) => {
        const id = String(events.length + 1)
        setEvents([...events, { id, title: "New lesson", color: "violet", start, end, allDay }])
        setOpen(id)
      }}
      tools={
        <Select value={who} onValueChange={(next) => setWho(next as string)}>
          <SelectTrigger size="sm" aria-label="Teacher">
            <SelectValue />
          </SelectTrigger>
          <SelectContent width="content" align="end">
            {["Everybody", ...Object.keys(teachers)].map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      }
    />
  )
}

const lanes = [
  { id: "idea", name: "Ideas", color: "gray", step: 0 },
  { id: "work", name: "In work", color: "amber", step: 1 },
  { id: "check", name: "With the editor", color: "violet", step: 2 },
  { id: "out", name: "Published", color: "emerald", step: 3 },
] as const
type Story = {
  id: string
  lane: string
  title: string
  place: string
  when: string
  who: string
  face: Hue
  picture: React.ComponentProps<typeof Hills>
}
const stories: Story[] = [
  {
    id: "huts",
    lane: "idea",
    title: "Huts you reach on foot",
    place: "Norway",
    when: "No date yet",
    who: "Yuki Tanaka",
    face: "rose",
    picture: { mood: "day", seed: 3 },
  },
  {
    id: "dark",
    lane: "idea",
    title: "Where the sky is still dark",
    place: "Scotland",
    when: "No date yet",
    who: "Omar Haddad",
    face: "teal",
    picture: { mood: "night", seed: 5 },
  },
  {
    id: "coast",
    lane: "work",
    title: "Three days on the coast road",
    place: "Portugal",
    when: "24 September",
    who: "Pedro Alves",
    face: "violet",
    picture: { mood: "dusk", seed: 2 },
  },
  {
    id: "train",
    lane: "work",
    title: "Slow trains in the valley",
    place: "Austria",
    when: "28 September",
    who: "Lena Vogt",
    face: "amber",
    picture: { mood: "day", seed: 7 },
  },
  {
    id: "harvest",
    lane: "check",
    title: "Helping with the harvest",
    place: "Georgia",
    when: "21 September",
    who: "Yuki Tanaka",
    face: "rose",
    picture: { mood: "day", seed: 1 },
  },
  {
    id: "lakes",
    lane: "out",
    title: "Swimming in October",
    place: "Slovenia",
    when: "12 September",
    who: "Omar Haddad",
    face: "teal",
    picture: { mood: "dusk", seed: 6 },
  },
  {
    id: "ferry",
    lane: "out",
    title: "The last ferry of the day",
    place: "Croatia",
    when: "8 September",
    who: "Lena Vogt",
    face: "amber",
    picture: { mood: "night", seed: 4 },
  },
]

/** The stories of a travel magazine. Cards with pictures that can be dragged from one column to the next. */
export function Examples_Stories() {
  const [list, setList] = React.useState(stories)
  const move = (id: string, { column, before }: CardTarget) => {
    const moved = { ...list.find((story) => story.id === id)!, lane: column }
    const rest = list.filter((story) => story.id !== id)
    const place = before ? rest.findIndex((story) => story.id === before) : rest.length
    setList([...rest.slice(0, place), moved, ...rest.slice(place)])
  }
  const add = (lane: string) => {
    const seed = list.length + 4
    const story = { title: "A new story", place: "Anywhere", when: "No date yet", who: "Ada Lindqvist" }
    setList([{ id: `new-${seed}`, lane, face: "emerald", picture: { mood: "day", seed }, ...story }, ...list])
  }
  return (
    <Card className="gap-0 pb-0">
      <CardHeader>
        <CardTitle>Autumn issue</CardTitle>
        <CardActions>
          <span className="text-sm font-normal text-muted-foreground">Goes to print on 30 September</span>
        </CardActions>
      </CardHeader>
      <div className="h-124 pb-4">
        <Board className="px-4 *:data-[slot=board-lanes]:min-w-full" onMove={move}>
          {lanes.map(({ id, name, color, step }) => {
            const cards = list.filter(({ lane }) => lane === id)
            return (
              <KanbanColumn key={id} value={id} aria-label={name} className="w-64 grow">
                <KanbanColumnHeader
                  icon={<StageRing value={step} color={color} />}
                  name={name}
                  count={cards.length}
                  actions={
                    <Button variant="ghost" size="icon-sm" aria-label={`New story in ${name}`} onClick={() => add(id)}>
                      <Icon icon={PlusSignIcon} />
                    </Button>
                  }
                />
                <KanbanColumnContent>
                  {cards.length === 0 && <KanbanColumnEmpty>Drop it here</KanbanColumnEmpty>}
                  {cards.map(({ id, title, place, when, who, face, picture }) => (
                    <KanbanCard key={id} value={id} aria-label={title}>
                      <KanbanCardMedia className="aspect-[5/2]">
                        <Hills {...picture} />
                      </KanbanCardMedia>
                      <KanbanCardTitle>{title}</KanbanCardTitle>
                      <KanbanCardFields>
                        <Badge>
                          <Icon data-icon="inline-start" icon={Location01Icon} />
                          {place}
                        </Badge>
                      </KanbanCardFields>
                      <KanbanCardFooter className="justify-between">
                        {when}
                        <Face size="xs" name={who} color={face} aria-label={who} />
                      </KanbanCardFooter>
                    </KanbanCard>
                  ))}
                </KanbanColumnContent>
              </KanbanColumn>
            )
          })}
        </Board>
      </div>
    </Card>
  )
}

type Expense = {
  id: string
  what: string
  who: string
  face: Hue
  kind: string
  date: string
  amount: number
  state: string
}
const spent: Expense[] = [
  {
    id: "1",
    what: "Train to Hamburg",
    who: "Ada Lindqvist",
    face: "teal",
    kind: "Travel",
    date: "16 Sept",
    amount: 89,
    state: "Open",
  },
  {
    id: "2",
    what: "Hotel, two nights",
    who: "Ada Lindqvist",
    face: "teal",
    kind: "Travel",
    date: "16 Sept",
    amount: 264,
    state: "Open",
  },
  {
    id: "3",
    what: "Lunch with the printers",
    who: "Ben Osei",
    face: "amber",
    kind: "Guests",
    date: "15 Sept",
    amount: 71,
    state: "Open",
  },
  {
    id: "4",
    what: "Two screens",
    who: "Dilan Kaya",
    face: "violet",
    kind: "Office",
    date: "14 Sept",
    amount: 618,
    state: "Asked",
  },
  {
    id: "5",
    what: "Course on type",
    who: "Chiara Rossi",
    face: "rose",
    kind: "Learning",
    date: "11 Sept",
    amount: 340,
    state: "Approved",
  },
  {
    id: "6",
    what: "Taxi at night",
    who: "Emil Novak",
    face: "emerald",
    kind: "Travel",
    date: "10 Sept",
    amount: 34,
    state: "Approved",
  },
]
const states: Record<string, React.ComponentProps<typeof Badge>["variant"]> = {
  Open: "default",
  Asked: "warning",
  Approved: "success",
}
const expenseColumns: DataTableColumn<Expense>[] = [
  {
    id: "what",
    header: "What for",
    width: 260,
    pinned: true,
    compare: (a, b) => a.what.localeCompare(b.what),
    cell: ({ what }) => <span className="truncate font-medium text-foreground">{what}</span>,
  },
  {
    id: "who",
    header: "Who",
    width: 200,
    compare: (a, b) => a.who.localeCompare(b.who),
    cell: ({ who, face }) => (
      <span className="flex min-w-0 items-center gap-2">
        <Face size="xs" name={who} color={face} />
        <span className="truncate">{who}</span>
      </span>
    ),
  },
  { id: "kind", header: "Kind", width: 140, compare: (a, b) => a.kind.localeCompare(b.kind), cell: ({ kind }) => kind },
  { id: "date", header: "Date", width: 120, cell: ({ date }) => date },
  {
    id: "state",
    header: "State",
    width: 140,
    compare: (a, b) => a.state.localeCompare(b.state),
    cell: ({ state }) => <Badge variant={states[state]}>{state}</Badge>,
  },
  {
    id: "amount",
    header: "Amount",
    width: 120,
    align: "end",
    compare: (a, b) => a.amount - b.amount,
    cell: ({ amount }) => euro(amount),
  },
]

/** What people paid for the company. Tick a few, and a bar offers what can be done with all of them. */
export function Examples_Expenses() {
  const [rows, setRows] = React.useState(spent)
  const [chosen, setChosen] = React.useState<ReadonlySet<string>>(new Set(["1", "2"]))
  const [sort, setSort] = React.useState<React.ComponentProps<typeof DataTable<Expense>>["sort"]>(null)
  const sum = rows.reduce((sum, { id, amount }) => sum + (chosen.has(id) ? amount : 0), 0)
  const answer = (state: string) => {
    setRows(rows.map((row) => (chosen.has(row.id) ? { ...row, state } : row)))
    setChosen(new Set())
  }
  return (
    <Card className="relative gap-3 pb-0">
      <CardHeader>
        <CardTitle>Expenses</CardTitle>
        <CardActions>
          <span className="text-sm font-normal text-muted-foreground tabular-nums">
            {euro(rows.reduce((sum, { state, amount }) => sum + (state === "Approved" ? 0 : amount), 0))} to decide
          </span>
        </CardActions>
      </CardHeader>
      <div className="h-84 px-2">
        <DataTable
          label="Expenses"
          rows={rows}
          rowId={({ id }) => id}
          columns={expenseColumns}
          selected={chosen}
          onSelectedChange={setChosen}
          sort={sort}
          onSortChange={setSort}
        />
      </div>
      <ActionBarLayer>
        <ActionBar label="What to do with them" open={chosen.size > 0} onEscape={() => setChosen(new Set())}>
          <ActionBarSelection count={chosen.size} onClear={() => setChosen(new Set())}>
            chosen, {euro(sum)}
          </ActionBarSelection>
          <ActionBarGroup>
            <ActionBarButton icon={<Icon icon={Message01Icon} />} onClick={() => answer("Asked")}>
              Ask
            </ActionBarButton>
            <ActionBarButton icon={<Icon icon={Tick02Icon} />} onClick={() => answer("Approved")}>
              Approve
            </ActionBarButton>
          </ActionBarGroup>
        </ActionBar>
      </ActionBarLayer>
    </Card>
  )
}
