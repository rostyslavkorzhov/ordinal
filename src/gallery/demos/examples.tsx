import * as React from "react"
import {
  AiMagicIcon,
  Alert02Icon,
  Award01Icon,
  BicycleIcon,
  Building03Icon,
  Calendar03Icon,
  CheckListIcon,
  Clock01Icon,
  Coins01Icon,
  File01Icon,
  Folder01Icon,
  InboxDownloadIcon,
  InformationCircleIcon,
  Invoice01Icon,
  Location01Icon,
  Mail01Icon,
  MoreHorizontalIcon,
  Notification01Icon,
  Package01Icon,
  RepeatIcon,
  Route01Icon,
  Search01Icon,
  Shield01Icon,
  SparklesIcon,
  Tag01Icon,
  Task01Icon,
  Tick02Icon,
  UserIcon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { Alert, AlertDescription, AlertIcon, AlertTitle } from "@/components/ui/alert"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardIcon,
  CardPeek,
  CardTitle,
} from "@/components/ui/card"
import { ChainOfThought, ChainOfThoughtStep } from "@/components/ui/chain-of-thought"
import { ChartTicks } from "@/components/ui/chart-ticks"
import { Checkbox } from "@/components/ui/checkbox"
import { Chip, ChipLabel } from "@/components/ui/chip"
import { Field, FieldLabel } from "@/components/ui/field"
import { FileIcon } from "@/components/ui/file-preview"
import { Heatmap } from "@/components/ui/heatmap"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Legend, LegendItem } from "@/components/ui/legend"
import { Level } from "@/components/ui/level"
import { Mention } from "@/components/ui/mention"
import { Message, MessageContent, MessageGroup } from "@/components/ui/message"
import { Figure, SegmentedMeter } from "@/components/ui/meter"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { PromptFrame, PromptInput } from "@/components/ui/prompt-input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Segment, SegmentItem } from "@/components/ui/segment"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Timeline, TimelineItem } from "@/components/ui/timeline"
import {
  Widget,
  WidgetBleed,
  WidgetBody,
  WidgetFooter,
  WidgetGlyph,
  WidgetHeader,
  WidgetRow,
} from "@/components/ui/widget"
import { people, type Person } from "@/components/samples/data"

const [ines, tomasz, amara, jonas, priya] = people

function Wall({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-start gap-6">{children}</div>
}

function Face({ person, size = "xs" }: { person: Person; size?: "xs" | "sm" | "default" | "lg" }) {
  return (
    <Avatar size={size} color={person.color}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  )
}

/** Tasks and time. What to do next, what is coming up and how long is left. */
export function WidgetExamples_Tasks() {
  const [done, setDone] = React.useState(false)
  const [remind, setRemind] = React.useState(true)
  const [repeat, setRepeat] = React.useState("week")
  return (
    <Wall>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Task01Icon} />}
          title="Call the school back"
          action={<Badge variant={done ? "success" : "warning"}>{done ? "Done" : "Due today"}</Badge>}
        />
        <WidgetBody className="gap-4">
          <WidgetRow icon={<Icon icon={UserIcon} />} label="For">
            Priya Nair
          </WidgetRow>
          <WidgetRow icon={<Icon icon={Building03Icon} />} label="About">
            Riverside School, 14 bikes
          </WidgetRow>
          <Field orientation="horizontal" className="gap-2">
            <WidgetGlyph>
              <Checkbox id="task-done" checked={done} onCheckedChange={setDone} />
            </WidgetGlyph>
            <FieldLabel htmlFor="task-done" className="font-normal">
              Mark as done
            </FieldLabel>
          </Field>
        </WidgetBody>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Clock01Icon} />} title="Storage contract" action="Mill Lane" />
        <WidgetBody>
          <Figure value="12 days" description="Until the notice period starts" />
          <Progress value={80} size="lg" className="gap-2">
            <ProgressLabel className="text-sm font-medium">48 days</ProgressLabel>
            <span className="ms-auto text-sm text-muted-foreground">of 60 days</span>
          </Progress>
        </WidgetBody>
        <WidgetFooter className="justify-start text-sm">
          <Face person={ines} /> Ines Moreau decides
        </WidgetFooter>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Notification01Icon} />} title="Reminder" />
        <Alert variant="info">
          <AlertIcon>
            <Icon icon={InformationCircleIcon} />
          </AlertIcon>
          <AlertTitle>Frames need an inspection</AlertTitle>
          <AlertDescription>Every cargo bike, after 2,000 km.</AlertDescription>
        </Alert>
        <WidgetBody>
          <div className="flex items-center gap-2 text-xs">
            <WidgetGlyph>
              <Icon icon={RepeatIcon} />
            </WidgetGlyph>
            <span className="flex-1">Remind me</span>
            <Select
              value={repeat}
              onValueChange={(value) => value && setRepeat(value)}
              items={{ week: "Every week", month: "Every month" }}
            >
              <SelectTrigger size="sm" variant="ghost" aria-label="How often">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Every week</SelectItem>
                <SelectItem value="month">Every month</SelectItem>
              </SelectContent>
            </Select>
            <Switch size="sm" checked={remind} onCheckedChange={setRemind} aria-label="Remind me" />
          </div>
        </WidgetBody>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Clock01Icon} />} title="Time on this order" action={<Badge>Running</Badge>} />
        <WidgetBody>
          <Figure value="2 h 40" delta="+25 min" description="since the last stop" />
          <dl className="flex flex-col gap-3 text-sm">
            {(
              [
                ["Brakes", "Tomasz Reid", "1 h 10"],
                ["Wheels", "Amara Okafor", "1 h 05"],
                ["Test ride", "Amara Okafor", "25 min"],
              ] as const
            ).map(([what, who, time]) => (
              <div key={what} className="flex items-start justify-between gap-3">
                <dt className="min-w-0">
                  <span className="block truncate">{what}</span>
                  <span className="block truncate text-xs text-muted-foreground">{who}</span>
                </dt>
                <dd className="font-medium tabular-nums">{time}</dd>
              </div>
            ))}
          </dl>
        </WidgetBody>
      </Widget>
    </Wall>
  )
}

/** Money and numbers. A figure first, then the parts it is made of. */
export function WidgetExamples_Money() {
  const funnel = [
    ["Asked for a price", 148, 100],
    ["Got one", 112, 76],
    ["Booked", 64, 43],
    ["Came back", 27, 18],
  ] as const
  const best = [
    ["Tomasz Reid", 41, "€9,840"],
    ["Amara Okafor", 36, "€8,110"],
    ["Ines Moreau", 22, "€5,420"],
  ] as const
  return (
    <Wall>
      <Widget>
        <WidgetHeader icon={<Icon icon={Coins01Icon} />} title="New shop" description="Mill Lane" />
        <WidgetBody>
          <Figure
            value="€36,500"
            description="spent or promised"
            delta={
              <Badge className="self-center">
                <span className="text-muted-foreground">of</span> €48,000
              </Badge>
            }
          />
          <SegmentedMeter
            total={48000}
            parts={[
              { label: "Building work", value: 21000, color: "blue", display: "€21,000" },
              { label: "Tools", value: 9500, color: "orange", display: "€9,500" },
              { label: "Sign and front", value: 6000, color: "teal", display: "€6,000" },
            ]}
          />
        </WidgetBody>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={UserMultiple02Icon} />} title="From question to order" action="30 days" />
        <ul className="flex flex-col gap-3">
          {funnel.map(([step, count, share]) => (
            <li key={step}>
              <Progress value={share} size="lg" className="gap-1.5">
                <ProgressLabel className="flex-1 truncate text-sm font-normal">{step}</ProgressLabel>
                <span className="text-sm font-medium tabular-nums">{count}</span>
                <ProgressValue className="w-11 text-end text-sm" />
              </Progress>
            </li>
          ))}
        </ul>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Award01Icon} />} title="This month" action="September" />
        <WidgetBleed className="px-2">
          <Table density="compact">
            <TableCaption className="sr-only">Orders and billed work per mechanic in September</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Mechanic</TableHead>
                <TableHead numeric>Orders</TableHead>
                <TableHead numeric>Billed</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {best.map(([name, orders, billed]) => (
                <TableRow key={name}>
                  <TableCell width="fill">{name}</TableCell>
                  <TableCell numeric muted>
                    {orders}
                  </TableCell>
                  <TableCell numeric>{billed}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </WidgetBleed>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Coins01Icon} />} title="Cash" description="Both shops" />
        <WidgetBody>
          <Figure label="In six weeks" value="€21,300" delta="+€4,100" />
          <ChartTicks
            size="xl"
            value={24}
            color="blue"
            data={Array.from({ length: 40 }, (_, i) => 12 + i * 0.35 + ((i * 7) % 5) - (i > 22 ? 3 : 0))}
            label="Balance from €17,200 today to €21,300 on 30 October"
          />
          <Legend>
            <LegendItem color="blue" mark="square">
              Booked
            </LegendItem>
            <LegendItem color="blue" mark="square" soft>
              Expected
            </LegendItem>
          </Legend>
        </WidgetBody>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={CheckListIcon} />} title="Planned and done" action="Hours" />
        <div className="flex flex-col gap-3">
          {(
            [
              ["Harbour Street", "On plan", "success", 82, 78],
              ["Mill Lane", "Behind", "warning", 64, 41],
            ] as const
          ).map(([shop, word, tone, planned, actual]) => (
            <div key={shop}>
              <div className="flex items-center justify-between gap-2 text-sm font-medium">
                {shop}
                <Badge variant={tone}>{word}</Badge>
              </div>
              {(
                [
                  ["Planned", planned, "hue-gray"],
                  ["Done", actual, "hue-blue"],
                ] as const
              ).map(([label, value, hue]) => (
                <div key={label} className="flex items-center gap-2 py-1 text-xs">
                  <Progress value={value} size="lg" tone="hue" className={hue} aria-label={`${shop}, ${label}`} />
                  <span className="w-12 text-end text-muted-foreground tabular-nums">{value} h</span>
                </div>
              ))}
            </div>
          ))}
          <Legend>
            <LegendItem color="gray" mark="square">
              Planned
            </LegendItem>
            <LegendItem color="blue" mark="square">
              Done
            </LegendItem>
          </Legend>
        </div>
      </Widget>
    </Wall>
  )
}

/** People and customers. Who it is, who is here and what happened lately. */
export function WidgetExamples_People() {
  const days = React.useMemo(
    () =>
      Array.from({ length: 18 * 7 }, (_, i) => ({
        level: ([0, 1, 1, 2, 3, 2, 4, 1, 0, 2][(i * 7) % 10] ?? 0) as 0 | 1 | 2 | 3 | 4,
        label: `Day ${i + 1}`,
      })),
    []
  )
  return (
    <Wall>
      <Widget className="gap-0 p-0">
        <div className="flex items-center gap-2.5 border-b p-4">
          <span className="flex icons-20 size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Icon icon={Building03Icon} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex h-5 items-center gap-1.5 text-sm font-medium">
              <span className="truncate">Halden Couriers</span>
            </div>
            <div className="h-4 truncate text-xs text-muted-foreground">Customer since 2019</div>
          </div>
          <Button variant="muted" size="icon-sm" aria-label="More">
            <Icon icon={MoreHorizontalIcon} />
          </Button>
        </div>
        <dl className="flex flex-col gap-2 p-4 text-xs">
          {(
            [
              [Location01Icon, "Place", "Harbour Street 14"],
              [BicycleIcon, "Bikes", "32, nine of them cargo"],
              [UserIcon, "Contact", "Jon Halden"],
              [Coins01Icon, "This year", "€18,240"],
            ] as const
          ).map(([icon, label, value]) => (
            <div key={label} className="flex h-6 items-center gap-2">
              <dt className="flex icons-14 w-24 items-center gap-1.5 text-muted-foreground">
                <Icon icon={icon} /> {label}
              </dt>
              <dd className="min-w-0 truncate font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={UserMultiple02Icon} />} title="Who is in" action="Thursday, 10:24" />
        <ul className="grid grid-cols-5 gap-4 py-2">
          {people.map((person, index) => (
            <li
              key={person.id}
              className="flex flex-col items-center gap-1.5 text-center text-2xs text-muted-foreground"
            >
              <Avatar size="lg" color={person.color}>
                <AvatarFallback>{person.initials}</AvatarFallback>
                <AvatarBadge color={index === 3 ? "gray" : index === 4 ? "amber" : "emerald"} />
              </Avatar>
              <span className="w-full truncate">{person.name.split(" ")[0]}</span>
              <span className="sr-only">{index === 3 ? "away" : index === 4 ? "on a call" : "here"}</span>
            </li>
          ))}
        </ul>
        <WidgetFooter>
          <Legend>
            <LegendItem color="emerald">Here</LegendItem>
            <LegendItem color="amber">On a call</LegendItem>
            <LegendItem color="gray">Away</LegendItem>
          </Legend>
        </WidgetFooter>
      </Widget>
      <Widget width="wide">
        <WidgetHeader
          icon={<Icon icon={Wrench01Icon} />}
          title="Activity"
          action={
            <Button variant="muted" size="icon-sm" aria-label="More">
              <Icon icon={MoreHorizontalIcon} />
            </Button>
          }
        />
        <WidgetBody>
          <dl className="grid grid-cols-2 gap-2 rounded-lg bg-muted/60 p-3 sm:grid-cols-4">
            {(
              [
                ["Orders", "212"],
                ["Best day", "14"],
                ["In a row", "23 days"],
                ["On time", "91%"],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="text-lg font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <Heatmap cells={days} label="Orders per day in the last 18 weeks" />
        </WidgetBody>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Route01Icon} />} title="Round trip" action="18 km" />
        <Timeline>
          <TimelineItem state="done" title="Harbour Street" description="Left at 08:15 with the van" />
          <TimelineItem state="current" title="Riverside School" description="14 bikes, about 25 minutes" />
          <TimelineItem title="Mill Lane" description="Planned for 10:30" />
        </Timeline>
      </Widget>
    </Wall>
  )
}

/** Files and messages. Lists stay short: five lines, then a way to see all of them. */
export function WidgetExamples_Files() {
  const [query, setQuery] = React.useState("")
  const files = [
    ["Frame certificate.pdf", "Added by Jonas Lind", "Signed", "emerald"],
    ["School contract.docx", "Changed an hour ago", "Draft", "gray"],
    ["Price list 2027.xlsx", "Waits for Ines Moreau", "In review", "amber"],
  ] as const
  const shown = files.filter(([name]) => name.toLowerCase().includes(query.toLowerCase()))
  return (
    <Wall>
      <Widget>
        <WidgetHeader icon={<Icon icon={Folder01Icon} />} title="Documents" action="24 files" />
        <div className="relative">
          <Icon
            icon={Search01Icon}
            className="pointer-events-none absolute start-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            size="sm"
            className="ps-8"
            placeholder="Find a file"
            aria-label="Find a file"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <ul className="flex flex-col gap-3">
          {shown.map(([name, note, word, color]) => (
            <li key={name} className="flex items-center gap-2">
              <WidgetGlyph>
                <FileIcon name={name} />
              </WidgetGlyph>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">{name}</div>
                <div className="truncate text-xs text-muted-foreground">{note}</div>
              </div>
              <Badge color={color}>{word}</Badge>
            </li>
          ))}
          {shown.length === 0 && <li className="text-sm text-muted-foreground">No file has that name.</li>}
        </ul>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Mail01Icon} />} title="Your bikes are ready" action="09:12" />
        <div className="flex flex-col gap-2">
          {(
            [
              ["From", priya],
              ["To", ines],
            ] as const
          ).map(([label, person]) => (
            <div key={label} className="flex items-center gap-2 text-xs">
              <span className="w-8 text-muted-foreground">{label}</span>
              <Chip size="sm">
                <Avatar data-icon="inline-start" size="xs" color={person.color}>
                  <AvatarFallback>{person.initials}</AvatarFallback>
                </Avatar>
                <ChipLabel>{person.name}</ChipLabel>
              </Chip>
            </div>
          ))}
        </div>
        <p className="text-xs leading-5 text-pretty">
          All 14 bikes passed the test ride. <Mention variant="interactive">Tomasz</Mention> can bring them back on{" "}
          <Mention>Friday at 10</Mention> if someone opens the gate.
        </p>
        <AttachmentGroup>
          <Attachment size="sm">
            <AttachmentMedia>
              <Icon icon={File01Icon} />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>Checklist.pdf</AttachmentTitle>
              <AttachmentDescription>240 KB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </AttachmentGroup>
      </Widget>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={InboxDownloadIcon} />}
          title="Incoming invoices"
          action={<Badge>3 of 5 read</Badge>}
        />
        <WidgetBleed bottom>
          <ScrollArea className="h-48">
            <ItemGroup className="px-2 pb-2">
              {(
                [
                  ["Nordwheel", "Tyres, 60 pieces", "€1,140", true],
                  ["Brakeworks", "Pads and cables", "€312", true],
                  ["City of Halden", "Waste, third quarter", "€96", true],
                  ["Ketten & Co", "Chains, 12 pieces", "€264", false],
                  ["Lumen", "Lights for the school", "€418", false],
                ] as const
              ).map(([from, what, sum, read]) => (
                <Item key={from} variant="muted" size="xs">
                  <ItemContent>
                    <ItemTitle>{from}</ItemTitle>
                    <ItemDescription>{what}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <span className="text-sm tabular-nums">{sum}</span>
                    <Badge variant={read ? "success" : "default"}>{read ? "Read" : "Waits"}</Badge>
                  </ItemActions>
                </Item>
              ))}
            </ItemGroup>
          </ScrollArea>
        </WidgetBleed>
      </Widget>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Wrench01Icon} />}
          title="Work sheet"
          action={<Badge variant="success">Closed</Badge>}
        />
        <p className="text-sm font-medium text-pretty">Full service with new pads, ridden for 6 km.</p>
        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
          {["Brakes set and bled", "Wheels trued to 0.3 mm", "Bolts checked with the wrench"].map((line) => (
            <li key={line} className="flex items-center gap-2">
              <Icon icon={Tick02Icon} className="size-4 text-success-foreground" /> {line}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 border-t pt-4 text-sm">
          {["Photo of the frame number", "Signature of the customer"].map((line) => (
            <div key={line} className="flex items-center justify-between gap-2">
              {line}
              <Badge variant="success">Attached</Badge>
            </div>
          ))}
        </div>
      </Widget>
    </Wall>
  )
}

/** Stock and prices. What changed is struck through or coloured, never both. */
export function WidgetExamples_Stock() {
  const [taken, setTaken] = React.useState<string[]>(["pads"])
  return (
    <Wall>
      <Widget>
        <WidgetHeader icon={<Icon icon={InboxDownloadIcon} />} title="Delivery" description="Order PO-311" />
        <ul className="flex flex-col gap-4">
          {(
            [
              ["Chains, 11 speed", "2 missing", "10 of 12", true],
              ["Brake pads", "Complete", "40 of 40", false],
              ["Inner tubes, 28″", "Complete", "60 of 60", false],
            ] as const
          ).map(([name, note, count, short]) => (
            <li key={name} className="flex items-start">
              <WidgetGlyph className="me-2">
                <Icon icon={Package01Icon} />
              </WidgetGlyph>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm leading-6">{name}</div>
                <div className="truncate text-xs leading-4 text-muted-foreground">{note}</div>
              </div>
              <span
                className={
                  short ? "text-sm leading-6 text-warning-foreground" : "text-sm leading-6 text-muted-foreground"
                }
              >
                {count}
              </span>
            </li>
          ))}
        </ul>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Tag01Icon} />} title="New prices" action="From 1 October" />
        <ItemGroup className="-mx-2 w-auto">
          {(
            [
              ["Full service", "Workshop", "€240", "€248"],
              ["Puncture", "Workshop", "€18", "€19"],
              ["Cargo bike, one day", "Rental", "€45", "€42"],
            ] as const
          ).map(([name, kind, before, after]) => (
            <Item key={name} variant="muted" size="xs">
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription>{kind}</ItemDescription>
              </ItemContent>
              <ItemActions className="tabular-nums">
                <del className="text-muted-foreground">{before}</del>
                <ins className="font-medium no-underline">{after}</ins>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={CheckListIcon} />} title="Take with you" action={`${taken.length} of 3`} />
        <ul className="-mx-2.5 flex flex-col gap-1">
          {(
            [
              ["pads", "Brake pads, two pairs", "Shelf A3"],
              ["chain", "Chain, 11 speed", "Shelf B12"],
              ["pump", "The small pump", "Van"],
            ] as const
          ).map(([id, name, where]) => (
            <li key={id}>
              <label className="group/take flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm hover:bg-muted/60">
                <Checkbox
                  checked={taken.includes(id)}
                  onCheckedChange={(on) => setTaken(on ? [...taken, id] : taken.filter((one) => one !== id))}
                />
                <span className="min-w-0 flex-1 truncate group-has-data-checked/take:text-muted-foreground group-has-data-checked/take:line-through">
                  {name}
                </span>
                <span className="text-xs text-muted-foreground">{where}</span>
              </label>
            </li>
          ))}
        </ul>
      </Widget>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Shield01Icon} />}
          title="Job on site"
          action={<Badge variant="warning">Risk</Badge>}
        />
        <div className="flex flex-col gap-5">
          <Alert variant="warning">
            <AlertIcon>
              <Icon icon={Alert02Icon} />
            </AlertIcon>
            <AlertTitle>Batteries in the yard</AlertTitle>
            <AlertDescription className="text-sm leading-5">
              Two of them are damaged. Wear gloves and keep 2 m away from the gas store.
            </AlertDescription>
          </Alert>
          <WidgetBody>
            <WidgetRow icon={<Icon icon={Location01Icon} />} label="Where">
              Halden Couriers, back gate
            </WidgetRow>
            <WidgetRow icon={<Icon icon={Calendar03Icon} />} label="When">
              Friday 18 September, 07:30
            </WidgetRow>
          </WidgetBody>
        </div>
      </Widget>
    </Wall>
  )
}

/** The assistant. It shows what it did, asks before it acts and says where things come from. */
export function WidgetExamples_Assistant() {
  const [choice, setChoice] = React.useState("split")
  const [scope, setScope] = React.useState("today")
  const [text, setText] = React.useState("")
  return (
    <Wall>
      <Card size="sm" className="w-95 max-w-full">
        <CardHeader>
          <CardIcon>
            <Icon icon={AiMagicIcon} />
          </CardIcon>
          <CardTitle className="leading-6">Two jobs need the same stand</CardTitle>
          <CardDescription className="text-sm">
            The cargo bike of <Mention>Halden Couriers</Mention> and the frame check are both planned for Friday at 9.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={choice} onValueChange={(value) => setChoice(value as string)} className="-mx-1.5 gap-0.5">
            <div className="px-1.5 pb-1.5 text-sm font-medium text-subtle-foreground">What should happen?</div>
            {(
              [
                ["split", "Move the frame check to 14:00", 1, "Low"],
                ["swap", "Give it to Amara on Monday", 2, "Medium"],
                ["ask", "Ask the customer for another day", 3, "High"],
              ] as const
            ).map(([id, label, level, word]) => (
              <label
                key={id}
                className="flex min-h-6 cursor-pointer items-center gap-3 rounded-md px-1.5 py-0.5 hover:bg-muted/60"
              >
                <RadioGroupItem value={id} />
                <span className="min-w-0 flex-1 truncate text-sm">{label}</span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Level value={level} /> {word}
                </span>
              </label>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="justify-between border-t py-2 text-xs text-muted-foreground">
          <span>How much changes</span>
          <Button variant="outline" size="sm" className="text-foreground">
            Do this
          </Button>
        </CardFooter>
      </Card>
      <Widget>
        <WidgetHeader bareIcon icon={<Icon icon={SparklesIcon} />} title="Ask about the contract" />
        <MessageGroup className="gap-4">
          <Message align="end">
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>Until when can we cancel?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageContent>
              <Bubble variant="ghost">
                <BubbleContent>
                  Until <strong className="font-medium">30 November</strong>, in writing. After that it runs for another
                  year.
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
        <dl className="flex flex-col gap-3 text-xs">
          <div className="flex items-center gap-2">
            <dt className="text-muted-foreground">From</dt>
            <dd className="flex items-center gap-1.5 font-medium">
              <FileIcon name="contract.pdf" className="size-3.5" /> School contract, page 4
            </dd>
          </div>
        </dl>
      </Widget>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Alert02Icon} />}
          title="Worth a look"
          action={
            <Segment value={scope} onValueChange={(value) => setScope(value as string)} size="xs" aria-label="Period">
              <SegmentItem value="today">Today</SegmentItem>
              <SegmentItem value="week">Week</SegmentItem>
            </Segment>
          }
        />
        <div className="flex flex-col gap-4">
          <div>
            <h4 className="text-sm font-medium">Seven chains too few</h4>
            <p className="mb-2 text-sm leading-relaxed text-pretty text-muted-foreground">
              Nine orders need one until Friday and three are on the shelf.
            </p>
            <div className="flex gap-1">
              <Button size="xs">Order 12</Button>
              <Button size="xs" variant="ghost">
                Later
              </Button>
            </div>
          </div>
          {scope === "week" && (
            <div>
              <h4 className="text-sm font-medium">Monday has no one at the desk</h4>
              <p className="mb-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                Priya is away and nobody took over yet.
              </p>
              <Button size="xs">Ask Jonas</Button>
            </div>
          )}
        </div>
      </Widget>
      <div className="w-full max-w-md">
        <PromptFrame header="What should we look at first?">
          <PromptInput
            variant="card"
            value={text}
            onValueChange={setText}
            onSubmit={() => setText("")}
            placeholder="Ask anything…"
          />
        </PromptFrame>
      </div>
      <CardPeek className="mt-6 w-full max-w-md">
        <Card className="gap-4 px-5 py-5">
          <ChainOfThought title="Read three messages and the calendar" defaultOpen>
            <ChainOfThoughtStep title="Read the messages of Riverside School" detail="3 messages" />
            <ChainOfThoughtStep title="Looked for a free stand" detail="Friday, 10:00" />
          </ChainOfThought>
          <div className="flex flex-col gap-3 rounded-2xl border p-3">
            <div className="flex items-center gap-2">
              <span className="flex icons-14 size-6 items-center justify-center rounded-sm bg-muted text-muted-foreground">
                <Icon icon={Invoice01Icon} />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium">Offer for 14 bikes</span>
              <span className="text-sm tabular-nums">€1,740</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Face person={tomasz} /> Tomasz Reid and <Face person={amara} /> Amara Okafor
            </div>
            <div className="text-xs text-warning-foreground">The school asks for an answer by Friday</div>
            <div className="flex justify-end gap-2">
              <Button size="sm" variant="ghost">
                Review
              </Button>
              <Button size="sm" variant="outline">
                Write it
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Face person={jonas} /> Jonas asked for this 2 minutes ago
          </div>
        </Card>
      </CardPeek>
    </Wall>
  )
}
