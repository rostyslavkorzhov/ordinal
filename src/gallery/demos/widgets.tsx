import * as React from "react"
import {
  AlertCircleIcon,
  BicycleIcon,
  Calendar03Icon,
  Clock01Icon,
  Coins01Icon,
  Key01Icon,
  Mail01Icon,
  Package01Icon,
  PackageReceive01Icon,
  PencilEdit02Icon,
  PlayIcon,
  Search01Icon,
  Shield01Icon,
  SignatureIcon,
  Task01Icon,
  Tick02Icon,
  TruckDeliveryIcon,
  UserIcon,
  WarehouseIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { CompareColumns, FillColumn, FillColumns } from "@/components/ui/bar-columns"
import { Button } from "@/components/ui/button"
import { Capacity, CapacityList } from "@/components/ui/capacity"
import { ChartTicks } from "@/components/ui/chart-ticks"
import { Checklist, ChecklistSection, ChecklistTile } from "@/components/ui/checklist"
import { Handover, HandoverParty } from "@/components/ui/handover"
import { Icon } from "@/components/ui/icon"
import { Legend, LegendItem } from "@/components/ui/legend"
import { Level } from "@/components/ui/level"
import { Figure, SegmentedMeter } from "@/components/ui/meter"
import { RangeScale } from "@/components/ui/range-scale"
import { Relay, RelayStop } from "@/components/ui/relay"
import { Run, RunStep, type RunState } from "@/components/ui/run"
import { DaySchedule, RangeSchedule } from "@/components/ui/schedule"
import { Signature, SignaturePad } from "@/components/ui/signature"
import { StageRing } from "@/components/ui/stage-ring"
import { Statement, StatementRow, StatementTotal } from "@/components/ui/statement"
import { StatusRoll } from "@/components/ui/status-roll"
import { TimeTrack } from "@/components/ui/time-track"
import {
  Widget,
  WidgetBody,
  WidgetFooter,
  WidgetGlyph,
  WidgetHeader,
  WidgetPlate,
  WidgetRow,
} from "@/components/ui/widget"
import { people, type Person } from "@/components/samples/data"

const [ines, tomasz, amara, jonas, priya] = people

function Wall({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-start gap-6">{children}</div>
}

function Face({
  person,
  alone,
  size = "xs",
}: {
  person: Person
  alone?: boolean
  size?: "xs" | "sm" | "default" | "lg"
}) {
  return (
    <Avatar size={size} color={person.color} aria-label={alone ? person.name : undefined}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  )
}

/** One fact, live. 320px wide, for a dashboard, a website or a lock screen: what it is, the fact, and one thing to do. */
export function Widget_Set() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Package01Icon} />}
          title="Chain, 11 speed"
          description="Shelf B12"
          action={<Badge variant="warning">Low</Badge>}
        />
        <WidgetBody>
          <div className="text-2xl font-medium">
            3 <span className="ms-1 text-sm font-normal text-muted-foreground">left</span>
          </div>
          <ChartTicks value={3} max={20} color="red" scale={[0, 10, 20]} label="3 of 20" />
        </WidgetBody>
        <WidgetFooter>
          <span>9 orders need one</span>
          <Button variant="outline" size="xs" className="text-foreground">
            Order 12
          </Button>
        </WidgetFooter>
      </Widget>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Wrench01Icon} />}
          title="Full service"
          description="WO-1042"
          action="Thursday"
        />
        <WidgetBody>
          <WidgetRow icon={<Icon icon={UserIcon} />} label="Mechanic">
            Tomasz Reid
          </WidgetRow>
          <WidgetRow icon={<Icon icon={Calendar03Icon} />} label="Ready">
            Friday 18 September, 16:00
          </WidgetRow>
          <SegmentedMeter
            legend={false}
            label="Progress"
            total={24}
            parts={[
              { label: "Done", value: 14, color: "emerald" },
              { label: "Waiting for parts", value: 2, color: "gray" },
            ]}
          />
        </WidgetBody>
        <WidgetFooter>
          <span>14 of 24 points</span>
          <AvatarGroup>
            <Face person={tomasz} alone />
            <Face person={ines} alone />
          </AvatarGroup>
        </WidgetFooter>
      </Widget>
    </Wall>
  )
}

/** On a plate. 8px of card around the widget, for a website or a presentation. `wide` takes 560px. */
export function Widget_Plate() {
  return (
    <div className="w-fit max-w-full rounded-4xl bg-muted p-6">
      <WidgetPlate>
        <Widget width="wide">
          <WidgetHeader
            icon={<Icon icon={BicycleIcon} />}
            title="Both shops this week"
            action={<Badge variant="success">On time</Badge>}
          />
          <WidgetBody>
            <Figure value="86%" delta="+4" description="of all repairs were ready on the promised day" />
            <ChartTicks value={86} color="blue" label="86%" />
          </WidgetBody>
        </Widget>
      </WidgetPlate>
    </div>
  )
}

/** Shelves. The room that is left is grey, and what goes over a limit is red. */
export function Capacity_Shelves() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader icon={<Icon icon={WarehouseIcon} />} title="Storage" description="Harbour Street" />
        <WidgetBody>
          <CapacityList>
            <Capacity name="Aisle A" note="184 of 200 places" value={184} limit={200} />
            <Capacity name="Aisle B" note="96 of 200 places" value={96} limit={200} />
            <Capacity name="Wall hooks" note="31 of 80 places" value={31} limit={80} />
          </CapacityList>
          <Legend>
            <LegendItem color="blue" mark="square">
              Taken
            </LegendItem>
            <LegendItem mark="square" soft>
              Free
            </LegendItem>
          </Legend>
        </WidgetBody>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Clock01Icon} />} title="Hours this week" action="Week 38" />
        <WidgetBody>
          <CapacityList>
            <Capacity
              name="Tomasz Reid"
              note="46 of 40 h"
              limit={40}
              max={48}
              parts={[
                { label: "Repairs", value: 34, color: "blue" },
                { label: "Assembly", value: 12, color: "teal" },
              ]}
            />
            <Capacity
              name="Amara Okafor"
              note="31 of 40 h"
              limit={40}
              max={48}
              parts={[
                { label: "Repairs", value: 24, color: "blue" },
                { label: "Assembly", value: 7, color: "teal" },
              ]}
            />
          </CapacityList>
          <Legend>
            <LegendItem color="blue" mark="square">
              Repairs
            </LegendItem>
            <LegendItem color="teal" mark="square">
              Assembly
            </LegendItem>
            <LegendItem color="red" mark="square">
              Too much
            </LegendItem>
          </Legend>
        </WidgetBody>
      </Widget>
    </Wall>
  )
}

/** Columns that fill up. For up to five places with the same parts. */
export function BarColumns_Fill() {
  return (
    <Widget>
      <WidgetHeader icon={<Icon icon={Package01Icon} />} title="Tyres" description="By size" />
      <WidgetBody>
        <FillColumns>
          <FillColumn
            name="28″"
            note="64 free"
            total={160}
            parts={[
              { label: "Sold", value: 60, color: "blue" },
              { label: "Reserved", value: 36, color: "orange" },
            ]}
          />
          <FillColumn
            name="26″"
            note="58 free"
            total={100}
            parts={[
              { label: "Sold", value: 28, color: "blue" },
              { label: "Reserved", value: 14, color: "orange" },
            ]}
          />
          <FillColumn
            name="20″"
            note="6 free"
            total={60}
            parts={[
              { label: "Sold", value: 41, color: "blue" },
              { label: "Reserved", value: 13, color: "orange" },
            ]}
          />
        </FillColumns>
        <Legend layout="list" className="mt-1">
          <LegendItem color="blue" mark="square" value="129">
            Sold
          </LegendItem>
          <LegendItem color="orange" mark="square" value="63">
            Reserved
          </LegendItem>
        </Legend>
      </WidgetBody>
    </Widget>
  )
}

/** Side by side. Two to four amounts on the same scale. */
export function BarColumns_Compare() {
  return (
    <Widget>
      <WidgetHeader icon={<Icon icon={Coins01Icon} />} title="School contract" description="Riverside School" />
      <WidgetBody>
        <Figure label="Still to invoice" value="€1,860" />
        <CompareColumns
          label="Agreed €6,200, done €4,900, invoiced €3,040"
          parts={[
            { label: "Agreed", value: 6200, color: "blue" },
            { label: "Done", value: 4900, color: "orange" },
            { label: "Invoiced", value: 3040, color: "teal" },
          ]}
        />
        <Legend layout="list" className="text-sm">
          <LegendItem color="blue" mark="square" value="€6,200">
            Agreed
          </LegendItem>
          <LegendItem color="orange" mark="square" value="€4,900">
            Done
          </LegendItem>
          <LegendItem color="teal" mark="square" value="€3,040">
            Invoiced
          </LegendItem>
        </Legend>
      </WidgetBody>
    </Widget>
  )
}

/** Inside and outside. The band is where the value should be; the mark is where it is. */
export function RangeScale_Test() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Task01Icon} />}
          title="Brake test"
          description="WO-1040"
          action={<Badge variant="success">Passed</Badge>}
        />
        <WidgetBody>
          <Figure value="5.8 m/s²" description="Average of three stops" />
          <RangeScale
            value={5.8}
            min={3}
            max={8}
            low={5}
            high={7}
            valueLabel="Measured"
            bandLabel="Should be"
            format={(value) => value.toFixed(1)}
          />
        </WidgetBody>
        <WidgetFooter>
          <span className="flex items-center gap-1.5">
            <Face person={tomasz} /> Tomasz Reid
          </span>
          <span>17 September, 14:20</span>
        </WidgetFooter>
      </Widget>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Task01Icon} />}
          title="Spoke tension"
          description="WO-1039"
          action={<Badge variant="destructive">Too low</Badge>}
        />
        <WidgetBody>
          <Figure value="82 kgf" description="Left side, rear wheel" />
          <RangeScale value={82} min={60} max={140} low={100} high={120} valueLabel="Measured" bandLabel="Should be" />
        </WidgetBody>
        <WidgetFooter>
          <span className="flex items-center gap-1.5">
            <Face person={ines} /> Ines Moreau
          </span>
          <Button variant="outline" size="xs" className="text-foreground">
            Measure again
          </Button>
        </WidgetFooter>
      </Widget>
    </Wall>
  )
}

/** Done, open, blocked. Tiles can be buttons that open the check. */
export function Checklist_Inspection() {
  const [done, setDone] = React.useState(["frame", "fork", "wheels"])
  const tile = (id: string, title: string, note?: string) => (
    <ChecklistTile
      title={title}
      note={note}
      state={done.includes(id) ? "done" : "open"}
      onClick={() => setDone(done.includes(id) ? done.filter((one) => one !== id) : [...done, id])}
    />
  )
  return (
    <Widget>
      <WidgetHeader icon={<Icon icon={Task01Icon} />} title="Inspection" description="Cargo bike, Halden Couriers" />
      <Checklist label="Before the test ride" value={done.length} total={6}>
        <ChecklistSection title="Frame" count={`${done.filter((id) => ["frame", "fork"].includes(id)).length}/2`}>
          {tile("frame", "Frame", "No cracks")}
          {tile("fork", "Fork")}
        </ChecklistSection>
        <ChecklistSection title="Moving parts" count="1 blocked">
          {tile("wheels", "Wheels")}
          {tile("chain", "Chain")}
          {tile("bearings", "Bearings")}
          <ChecklistTile title="Brakes" note="Waits for pads" state="blocked" />
        </ChecklistSection>
      </Checklist>
    </Widget>
  )
}

/** From one to the other. Read from left to right, with the thing itself above. */
export function Handover_Bike() {
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={PackageReceive01Icon} />}
        title="Handed over"
        action={<Badge variant="success">Confirmed</Badge>}
      />
      <WidgetBody className="gap-4">
        <div className="flex items-center gap-2">
          <WidgetGlyph>
            <Icon icon={BicycleIcon} />
          </WidgetGlyph>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">City bike, dark green</div>
            <div className="truncate text-xs text-muted-foreground">WO-1041, with two keys</div>
          </div>
        </div>
        <Handover>
          <HandoverParty avatar={<Face person={priya} size="default" />} role="Front desk" name="Priya Nair" />
          <HandoverParty avatar={<Face person={amara} size="default" />} role="Mechanic" name="Amara Okafor" />
        </Handover>
      </WidgetBody>
      <WidgetFooter>
        <span>17 September 2026</span>
        <span>09:42</span>
      </WidgetFooter>
    </Widget>
  )
}

/** How far along. The label never leaves the track, not even at either end. */
export function TimeTrack_Access() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Key01Icon} />}
          title="Key to the yard"
          action={<Badge variant="warning">Ends soon</Badge>}
        />
        <WidgetBody>
          <div className="flex items-center gap-2 text-sm">
            <Face person={jonas} /> Jonas Lind
          </div>
          <TimeTrack value={78} label="9 days left" start="1 September" end="30 September" color="amber" />
        </WidgetBody>
        <WidgetFooter>
          <span>Opens gate and container</span>
          <Button variant="outline" size="xs" className="text-foreground">
            Extend
          </Button>
        </WidgetFooter>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Shield01Icon} />} title="Warranty" description="Frame 8841-K" />
        <TimeTrack value={22} label="Today" start="March 2026" end="March 2031" note="5 years" />
      </Widget>
    </Wall>
  )
}

/** A day. One lane per person or place, with a line for now. */
export function Schedule_Day() {
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={Calendar03Icon} />}
        title="Today"
        description="Harbour Street"
        action="Thursday"
      />
      <DaySchedule
        label="Thursday, Harbour Street"
        from={8}
        to={18}
        now={13.25}
        lanes={[
          {
            name: "Tomasz",
            blocks: [
              { label: "Full service", start: 8.5, end: 12, color: "teal" },
              { label: "Brakes", start: 13, end: 14.5, color: "violet" },
              { label: "Drivetrain", start: 15, end: 17.5, color: "violet" },
            ],
          },
          {
            name: "Amara",
            blocks: [
              { label: "Child seat", start: 9, end: 10 },
              { label: "Bottom bracket", start: 10.5, end: 13, color: "violet" },
              { label: "Test rides", start: 14, end: 16, color: "amber" },
            ],
          },
        ]}
      />
    </Widget>
  )
}

/** Weeks and months. For a few spans that overlap. */
export function Schedule_Range() {
  const date = (text: string) => new Date(`${text}T00:00`)
  return (
    <Widget width="wide">
      <WidgetHeader icon={<Icon icon={Calendar03Icon} />} title="New shop on Mill Lane" action="On plan" />
      <RangeSchedule
        locale="en-GB"
        label="Plan for the new shop, September to December"
        from={date("2026-09-01")}
        to={date("2026-12-01")}
        today={date("2026-09-17")}
        ranges={[
          { label: "Lease and permits", start: date("2026-09-01"), end: date("2026-09-24"), color: "blue" },
          { label: "Building work", start: date("2026-09-21"), end: date("2026-10-30"), color: "orange" },
          { label: "Tools and stock", start: date("2026-10-19"), end: date("2026-11-13"), color: "teal" },
          { label: "Opening week", start: date("2026-11-16"), end: date("2026-11-22"), color: "violet" },
        ]}
      />
    </Widget>
  )
}

/** Stop by stop. The dotted line shows the way the job takes. */
export function Relay_Courier() {
  const done = (person: Person) => (
    <Avatar color={person.color}>
      <AvatarFallback>{person.initials}</AvatarFallback>
      <AvatarBadge>
        <Icon icon={Tick02Icon} />
      </AvatarBadge>
    </Avatar>
  )
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={TruckDeliveryIcon} />}
        title="Pick-up at the school"
        action={<Badge>14 bikes</Badge>}
      />
      <Relay>
        <RelayStop avatar={done(priya)} name="Priya Nair" detail="Booked the van" aside={<Badge>08:10</Badge>} />
        <RelayStop
          avatar={done(jonas)}
          name="Jonas Lind"
          detail="Loads at Riverside School"
          aside={<Badge>25 min</Badge>}
        />
        <RelayStop avatar={<Face person={tomasz} size="default" />} name="Tomasz Reid" detail="Checks them in" />
      </Relay>
    </Widget>
  )
}

const steps = [
  { title: "Read the delivery note", body: "12 lines, all legible", icon: Search01Icon },
  { title: "Match it with the order", body: "PO-311, one line is short by two", icon: Package01Icon },
  { title: "Tell the front desk", body: "Message to Priya Nair", icon: Mail01Icon },
]

/** Plays once. Each step turns from its icon to a spinner to a check. */
export function Run_Automation() {
  const [at, setAt] = React.useState(-1)
  React.useEffect(() => {
    if (at < 0 || at >= steps.length) return
    const timer = setTimeout(() => setAt(at + 1), 1400)
    return () => clearTimeout(timer)
  }, [at])
  const state = (index: number): RunState => (index < at ? "done" : index === at ? "running" : "waiting")
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={PackageReceive01Icon} />}
        title="New delivery"
        action={
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-live="polite">
            <StageRing value={at + 0.5} max={steps.length} color={at < 0 ? "gray" : "emerald"} />
            {at < 0 ? "Waiting" : at < steps.length ? "Running" : "Completed"}
          </span>
        }
      />
      <Run>
        {steps.map((step, index) => (
          <RunStep key={step.title} icon={<Icon icon={step.icon} />} title={step.title} state={state(index)}>
            {step.body}
          </RunStep>
        ))}
      </Run>
      <WidgetFooter>
        <span>Starts by itself when mail arrives</span>
        <Button
          variant="outline"
          size="xs"
          className="text-foreground"
          disabled={at >= 0 && at < steps.length}
          onClick={() => setAt(0)}
        >
          <Icon icon={PlayIcon} /> Run
        </Button>
      </WidgetFooter>
    </Widget>
  )
}

/** When something fails. The step says what happened and what people can do. */
export function Run_Failed() {
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={Mail01Icon} />}
        title="Send the reminders"
        action={<Badge variant="destructive">Stopped</Badge>}
      />
      <Run>
        <RunStep icon={<Icon icon={Search01Icon} />} title="Find open invoices" time="0.4 s" state="done">
          7 invoices, €1,204
        </RunStep>
        <RunStep icon={<Icon icon={Mail01Icon} />} title="Send 7 messages" time="2 s" state="failed">
          <span className="text-destructive">2 addresses do not exist.</span> The other five were sent.
        </RunStep>
        <RunStep icon={<Icon icon={PencilEdit02Icon} />} title="Write it into the record" />
      </Run>
    </Widget>
  )
}

const readings = [
  { time: "09:40", good: true, text: "Compressor at 8 bar. Nothing to do." },
  { time: "09:20", good: false, text: "Pressure fell to 5 bar for two minutes. The valve on line 2 was open." },
  { time: "09:00", good: true, text: "Started. All four lines reached 8 bar within a minute." },
]

/** The latest on top. It rests while the pointer or the focus is on it and stands still with reduced motion. */
export function StatusRoll_Readings() {
  return (
    <Widget className="overflow-hidden">
      <WidgetHeader icon={<Icon icon={Wrench01Icon} />} title="Compressor" description="Read every 20 minutes" />
      <StatusRoll label="Last readings of the compressor">
        {readings.map((reading) => (
          <div key={reading.time} className="rounded-xl bg-band p-3">
            <div className="flex items-center">
              <Badge variant={reading.good ? "success" : "warning"}>
                <Icon icon={reading.good ? Tick02Icon : AlertCircleIcon} />
                {reading.good ? "Normal" : "Look at it"}
              </Badge>
              <span className="ms-auto text-xs text-subtle-foreground">{reading.time}</span>
            </div>
            <p className="mt-2 text-sm text-pretty">{reading.text}</p>
          </div>
        ))}
      </StatusRoll>
    </Widget>
  )
}

const signed =
  "M8 34C14 10 24 8 22 22S10 44 16 42 34 20 38 18 34 36 40 34 50 18 54 18 50 36 56 34 64 22 68 22 66 34 72 32 82 8 88 8 78 40 84 38 98 22 102 24 100 34 106 32 118 26 152 20"

/** Given and missing. The line draws itself once when it arrives. */
export function Signature_Given() {
  const [path, setPath] = React.useState<string>()
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={SignatureIcon} />}
        title="School contract"
        action={<Badge variant={path ? "success" : "warning"}>{path ? "Signed" : "Open"}</Badge>}
      />
      <WidgetBody>
        <div className="text-2xl font-medium">€6,200</div>
        <Signature name="Mara Ellison" path={path} />
      </WidgetBody>
      <WidgetFooter>
        <span>Riverside School, 1 October 2026</span>
        <Button
          variant="outline"
          size="xs"
          className="text-foreground"
          onClick={() => setPath(path ? undefined : signed)}
        >
          {path ? "Undo" : "Sign"}
        </Button>
      </WidgetFooter>
    </Widget>
  )
}

/** Sign with a finger, a pen or the mouse. Always offer to type the name as well. */
export function Signature_Pad() {
  const [path, setPath] = React.useState("")
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <SignaturePad value={path} onChange={setPath} />
      <p className="text-xs text-muted-foreground">You can also type your name at the front desk.</p>
    </div>
  )
}

/** Lines and a total. Tones mark what is open or late. */
export function Statement_Lines() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Coins01Icon} />}
          title="Halden Couriers"
          action={<Badge variant="warning">Open</Badge>}
        />
        <Statement>
          <StatementRow label="Full service" detail="WO-1042" value="€248" />
          <StatementRow label="Battery diagnosis" detail="WO-1038" value="€140" />
          <StatementRow label="Deposit" detail="Paid on 2 September" value="−€100" tone="muted" />
          <StatementTotal label="To pay" value="€288" />
        </Statement>
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="xs">
            Send a reminder
          </Button>
          <Button variant="outline" size="xs">
            Mark as paid
          </Button>
        </div>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Clock01Icon} />} title="Hours" action="Week 38" />
        <Statement>
          <StatementRow icon={<Icon icon={Wrench01Icon} />} label="Repairs" value="24 h" valueDetail="planned 22 h" />
          <StatementRow icon={<Icon icon={BicycleIcon} />} label="Assembly" value="9 h" valueDetail="planned 12 h" />
          <StatementRow label="Over time" value="+2 h" tone="warning" />
          <StatementTotal label="Total" value="35 h" />
        </Statement>
      </Widget>
    </Wall>
  )
}

const levels = [
  ["Wait for the original part", "Low risk", 1, "success"],
  ["Use a part from another brand", "Some risk", 2, "warning"],
  ["Ride it as it is", "High risk", 3, "destructive"],
  ["Effort", "Medium", 2, "default"],
] as const

/** Three steps. The word is always there; the bars only make it quicker to find. */
export function Level_Tones() {
  return (
    <dl className="grid w-full max-w-xs grid-cols-[1fr_auto] gap-x-6 gap-y-3 text-sm">
      {levels.map(([name, word, value, tone]) => (
        <React.Fragment key={name}>
          <dt>{name}</dt>
          <dd className="flex items-center gap-1.5 text-muted-foreground">
            <Level value={value} tone={tone} />
            {word}
          </dd>
        </React.Fragment>
      ))}
    </dl>
  )
}

/** Four marks. Dots for people and places, squares for areas, lines for lines, bars for ticks. */
export function Legend_Marks() {
  return (
    <div className="flex flex-col gap-6">
      <Legend>
        <LegendItem color="blue">Harbour Street</LegendItem>
        <LegendItem color="orange">Mill Lane</LegendItem>
        <LegendItem color="gray">Closed</LegendItem>
      </Legend>
      <Legend>
        <LegendItem mark="line" color="blue">
          This year
        </LegendItem>
        <LegendItem mark="line" color="gray">
          Last year
        </LegendItem>
        <LegendItem mark="square" color="teal" soft>
          Planned
        </LegendItem>
        <LegendItem mark="bar" color="emerald">
          Days open
        </LegendItem>
      </Legend>
      <Legend layout="list" className="w-64">
        <LegendItem mark="square" color="blue" value="62%">
          Repairs
        </LegendItem>
        <LegendItem mark="square" color="orange" value="27%">
          Parts
        </LegendItem>
        <LegendItem mark="square" color="teal" value="11%">
          Rentals
        </LegendItem>
      </Legend>
    </div>
  )
}
