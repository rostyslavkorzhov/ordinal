import type * as React from "react"
import {
  Add01Icon,
  ArrowRight02Icon,
  Calendar03Icon,
  Cancel01Icon,
  PackageIcon,
  Tick02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { due, money, orders, people, stages, steps, type Order } from "@/components/samples/data"
import { Face, StageMark } from "@/components/samples/order-pills"
import { ActionBarSeparator } from "@/components/ui/action-bar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { ChainOfThoughtStep } from "@/components/ui/chain-of-thought"
import { Checkbox } from "@/components/ui/checkbox"
import { Chip } from "@/components/ui/chip"
import { DataListRow } from "@/components/ui/data-list"
import { EventItem, type CalendarEvent } from "@/components/ui/event-calendar"
import { Icon, type IconSvgElement } from "@/components/ui/icon"
import {
  KanbanCard,
  KanbanCardFields,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnHeader,
} from "@/components/ui/kanban"
import { Kbd } from "@/components/ui/kbd"
import { SegmentedMeter } from "@/components/ui/meter"
import { cn } from "@/lib/utils"

/* What the film shows: the invented workshop again, built from live components. Nothing in here can be used. */

const StageChip = ({ order }: { order: Order }) => (
  <Chip color={stages[order.stage].color}>
    <StageMark stage={order.stage} />
    {stages[order.stage].label}
  </Chip>
)
const DueChip = ({ order }: { order: Order }) => {
  const { text, late } = due(order)
  return <Chip color={late ? "red" : undefined}>{text}</Chip>
}
const inStage = (stage: Order["stage"]) => orders.filter((order) => order.stage === stage)

const Ground = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div className={cn("film-layer bg-background", className)} {...props} />
)

export type Point = [x: number, y: number]

/** So many pixels of the picture. */
const px = (value: number) => `calc(${value} * var(--px))`

/** When something happens: so many seconds after the scene has begun. */
const after = (seconds: number, more?: Record<string, string | number>) =>
  ({ "--after": seconds, ...more }) as React.CSSProperties

/** Something that floats above the ground at this place. It really is closer to the camera. */
const Raised = ({
  className,
  at: [left, top],
  phone: [nearLeft, nearTop] = [left, top],
  height,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  at: Point
  /** On a phone there is less to see, so it can have another place there. */
  phone?: Point
  height: number
}) => (
  <div
    className={cn("film-layer film-raised", className)}
    style={
      {
        "--left": left,
        "--top": top,
        "--near-left": nearLeft,
        "--near-top": nearTop,
        "--height": height,
        ...style,
      } as React.CSSProperties
    }
    {...props}
  />
)

/** The arrow of a mouse. */
const Pointer = ({ className, ...props }: React.ComponentProps<"svg">) => (
  <svg viewBox="0 0 16 16" className={cn("size-5 fill-foreground stroke-background", className)} {...props}>
    <path d="M3 2v11l3-2.8 1.9 4.2 2.1-1-1.9-4.1H12z" strokeLinejoin="round" />
  </svg>
)

/** When something sets off to its new place, and when it is put down there. */
const [leaves, lands] = [0.7, 2.7]

/**
 * Something that somebody carries to its place and puts down there. It is laid out in that place from the beginning, by the
 * same rules as what is around it, so it lands there to the pixel in every browser. `from` is how far away it is at first.
 * Everything around it has to be `film-open`.
 */
const Carried = ({
  className,
  style,
  from: [x, y],
  children,
}: Pick<React.ComponentProps<"div">, "className" | "style" | "children"> & { from: Point }) => (
  <div className={cn("film-land absolute", className)} style={{ ...after(lands, { "--height": 80 }), ...style }}>
    <div className="film-carry relative size-full rounded-inherit" style={after(leaves, { "--dx": x, "--dy": y })}>
      <span className="film-out absolute inset-0 rounded-inherit shadow-floating" style={after(lands)} />
      {children}
      {/* On a phone the far end of it is out of the picture. */}
      <Pointer className="absolute end-28 bottom-6 sm:end-10" />
    </div>
  </div>
)

/** One line of the list. */
const Line = ({
  order,
  ticked = false,
  ...props
}: Pick<React.ComponentProps<"div">, "className" | "style"> & { order: Order; ticked?: boolean }) => (
  <DataListRow
    density="compact"
    selected={ticked}
    title={order.title}
    media={
      <>
        <Checkbox size="sm" checked={ticked} readOnly />
        <span className="w-18 small-print whitespace-nowrap">{order.id}</span>
      </>
    }
    {...props}
  >
    <span className="flex w-32">
      <Chip>{order.customer}</Chip>
    </span>
    <span className="flex w-26">
      <DueChip order={order} />
    </span>
    <span className="w-10 text-end text-xs text-strong-foreground">{money(order.total)}</span>
    <Face person={order.person} />
  </DataListRow>
)

/** When the two orders are ticked. */
const ticks = [0.8, 1.9]

/** Orders in a list. Two of them are ticked, and a bar says what can be done with them. */
export const Orders = () => (
  <>
    <Ground className="w-210">
      <div className="hstack h-12 gap-1 border-b px-4">
        <span className="me-3 text-sm font-semibold">Orders</span>
        <Button variant="secondary" size="sm">
          All
        </Button>
        <Button variant="muted" size="sm">
          Mine
        </Button>
        <Button variant="muted" size="sm">
          Late
        </Button>
        <Button size="sm" className="ms-auto">
          <Icon data-icon="inline-start" icon={Add01Icon} />
          New order
        </Button>
      </div>
      <div className="px-2">
        {(["progress", "review", "waiting", "done"] as const).map((stage) => (
          <div key={stage}>
            <div className="hstack h-11 gap-2 ps-3 pt-1 text-sm font-medium">
              <StageMark stage={stage} />
              {stages[stage].label}
              <span className="font-normal text-muted-foreground">{inStage(stage).length}</span>
            </div>
            <div className="rows">
              {inStage(stage).map((order, index) => (
                <div key={order.id} className="grid grid-cols-1 *:[grid-area:1/1]">
                  <Line order={order} />
                  {/* The same line once more, ticked. Its blue ground covers the plain one. */}
                  {stage === "review" && (
                    <Line ticked order={order} className="film-in" style={after(ticks[index], { "--quick": 20 })} />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Ground>
    {/* It floats right under the two lines, where the next stage begins. So it covers nothing. */}
    <Raised at={[400, 348]} phone={[166, 348]} height={70}>
      <div
        className="film-in hstack gap-0.5 rounded-2xl ground-popover p-1 text-sm whitespace-nowrap shadow-raised ring-1 ring-popover-border"
        style={after(ticks[0] + 0.2)}
      >
        <span className="hstack gap-1.5 px-2 font-medium">
          <span className="h-lh overflow-clip tabular-nums">
            <span className="film-roll block" style={after(ticks[1], { "--to": 1 })}>
              <span className="block">1</span>
              <span className="block">2</span>
            </span>
          </span>
          <span className="text-muted-foreground">selected</span>
        </span>
        <Button variant="ghost" size="icon">
          <Icon icon={Cancel01Icon} />
        </Button>
        <ActionBarSeparator />
        <Button variant="ghost">
          Assign <Kbd>A</Kbd>
        </Button>
        <Button variant="ghost">
          Move <Kbd>M</Kbd>
        </Button>
      </div>
    </Raised>
  </>
)

/** An assistant at work. A question, what it looks up, and a decision that somebody makes. */
export const Assistant = () => {
  const [, tomasz, amara] = people
  const found: [IconSvgElement, string, string][] = [
    [Wrench01Icon, "Looked at the bench of Tomasz", "3 orders"],
    [Calendar03Icon, "Checked who has time tomorrow", "2 of 4"],
    [PackageIcon, "Made sure the parts are here", "all of them"],
  ]
  return (
    <>
      <Ground className="w-200 py-27 ps-40">
        <ol className="vstack gap-1.5">
          {found.map(([icon, title, detail], index) => (
            <ChainOfThoughtStep
              key={title}
              className="film-in"
              style={after(0.8 + index * 0.4)}
              icon={<Icon icon={icon} />}
              title={title}
              detail={detail}
            />
          ))}
        </ol>
      </Ground>
      <Raised at={[392, 52]} phone={[186, 52]} height={40}>
        <Bubble className="film-in max-w-none" style={after(0.25)}>
          <BubbleContent className="whitespace-nowrap">Tomasz is ill. Who can take over?</BubbleContent>
        </Bubble>
      </Raised>
      <Raised at={[322, 244]} phone={[150, 244]} height={100}>
        <div
          className="film-in w-82 rounded-3xl ground-popover p-4 text-sm shadow-floating ring-1 ring-popover-border"
          style={after(2.1)}
        >
          <p className="font-medium">Hand two orders to Amara?</p>
          <ul className="mt-2.5 vstack gap-2">
            {orders
              .filter(({ id }) => id === "WO-1042" || id === "WO-1036")
              .map(({ id, title }) => (
                <li key={id} className="hstack h-5 gap-1.5">
                  <span className="take-rest truncate text-muted-foreground">{title}</span>
                  <Face person={tomasz} />
                  <Icon icon={ArrowRight02Icon} className="size-3.5 text-subtle-foreground" />
                  <Face person={amara} />
                </li>
              ))}
          </ul>
          <div className="mt-4 hstack gap-2">
            <Button className="w-32">Hand them over</Button>
            <Button variant="outline">Not now</Button>
          </div>
        </div>
      </Raised>
      {/* What happens to the button lies above the card and not in it: so the card stays one sharp picture. */}
      <Raised at={[338, 354]} phone={[166, 354]} height={100}>
        <Button className="film-in w-32" style={after(4, { "--quick": 20 })}>
          <Icon data-icon="inline-start" icon={Tick02Icon} />
          Done
        </Button>
      </Raised>
      <Raised at={[434, 372]} phone={[262, 372]} height={101}>
        <Pointer className="film-point" style={after(2.9)} />
      </Raised>
    </>
  )
}

/** Digits that roll to their place, like those of an old counter. */
const Rolling = ({ children, from }: { children: string; from: number }) => (
  <span className="inline-flex overflow-clip tabular-nums">
    {[...children].map((letter, index) =>
      /\d/.test(letter) ? (
        <span key={index} className="h-lh">
          <span className="film-roll block" style={after(from + index * 0.07, { "--to": letter })}>
            {Array.from({ length: 10 }, (_, digit) => (
              <span key={digit} className="block">
                {digit}
              </span>
            ))}
          </span>
        </span>
      ) : (
        <span key={index}>{letter}</span>
      )
    )}
  </span>
)

const Tile = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div className={cn("rounded-3xl border bg-card p-5 text-sm whitespace-nowrap shadow-raised", className)} {...props} />
)

/** Sales in each month, as a share of the height. The last three are still to come. */
const sold = [34, 43, 39, 54, 49, 66, 60, 75, 96, 70, 62, 66]
/** How many visitors came: five days in a row, week after week. */
const visits = "0121342013243102132432120342123400231243021243311002431"

/** A page of figures, taken apart. Every card floats at a height of its own. */
export const Figures = () => (
  <>
    <Ground className="h-160 w-260" />
    <Raised at={[230, 84]} phone={[60, 84]} height={10}>
      <Tile className="w-108">
        <p className="text-muted-foreground">Sales this year</p>
        <p className="mt-1 hstack items-baseline gap-2">
          <span className="text-4xl font-medium tracking-tight">
            <Rolling from={0.3}>€48,260</Rolling>
          </span>
          <span className="film-in text-sm font-medium text-success-foreground" style={after(1.25)}>
            +18%
          </span>
        </p>
        <div className="mt-5 flex h-36 items-end gap-2">
          {sold.map((height, month) => (
            <span
              key={month}
              className={cn(
                "film-rise grow rounded-md",
                month === 8 ? "bg-interactive-solid" : month < 8 ? "bg-interactive-solid/30" : "bg-muted"
              )}
              style={after(0.3 + month * 0.08, { height: `${height}%` })}
            />
          ))}
        </div>
      </Tile>
    </Raised>
    {/* It stands over the bar of September. They are at different heights, so it drifts by a few pixels around its middle. */}
    <Raised at={[503, 179]} phone={[333, 179]} height={110}>
      <div
        className="film-in rounded-2xl ground-popover px-3.5 py-2.5 text-sm whitespace-nowrap shadow-floating ring-1 ring-popover-border"
        style={after(1.5)}
      >
        <p className="text-muted-foreground">September</p>
        <p className="hstack gap-2 font-medium">
          <span className="size-2 rounded-full bg-interactive-solid" /> €6,420
        </p>
      </div>
    </Raised>
    <Raised at={[112, 206]} phone={[-58, 250]} height={80}>
      <Tile className="relative size-38 p-0">
        <svg
          viewBox="0 0 36 36"
          className="absolute inset-4 -rotate-90 fill-none"
          strokeWidth="3.4"
          strokeLinecap="round"
        >
          <circle cx="18" cy="18" r="15.9" className="stroke-muted" />
          <circle
            cx="18"
            cy="18"
            r="15.9"
            pathLength="100"
            strokeDasharray="82 200"
            className="film-trace hue-emerald stroke-hue-solid"
            style={after(0.85)}
          />
        </svg>
        <span className="absolute inset-0 vstack items-center justify-center">
          <span className="text-2xl font-medium">82%</span>
          <span className="text-xs text-muted-foreground">on time</span>
        </span>
      </Tile>
    </Raised>
    <Raised at={[684, 36]} phone={[514, 36]} height={40}>
      <Tile>
        <p className="font-medium">Visitors</p>
        <div className="hue-orange mt-3 flex gap-1">
          {Array.from({ length: 11 }, (_, week) => (
            <span key={week} className="film-in vstack gap-1" style={after(0.6 + week * 0.06)}>
              {[...visits.slice(week * 5, week * 5 + 5)].map((level, day) => (
                <span
                  key={day}
                  className="size-4 rounded-xs"
                  style={{ background: `color-mix(in oklab, var(--hue-solid) ${+level * 25}%, var(--muted))` }}
                />
              ))}
            </span>
          ))}
        </div>
      </Tile>
    </Raised>
    <Raised at={[616, 262]} phone={[446, 262]} height={70}>
      <Tile className="w-64">
        <p className="mb-3 font-medium">Where it comes from</p>
        <SegmentedMeter
          parts={[
            { label: "Repairs", value: 54, color: "blue", display: "54%" },
            { label: "Parts", value: 28, color: "violet", display: "28%" },
            { label: "Courses", value: 18, color: "amber", display: "18%" },
          ]}
        />
      </Tile>
    </Raised>
  </>
)

const Card = ({ order, ...props }: Pick<React.ComponentProps<"div">, "className" | "style"> & { order: Order }) => (
  <KanbanCard {...props}>
    <KanbanCardHeader reference={order.id}>
      <Face person={order.person} />
    </KanbanCardHeader>
    <KanbanCardTitle>{order.title}</KanbanCardTitle>
    {/* The date has a line of its own. On the one before it there is only just room for it, or only just not. */}
    <KanbanCardFields>
      <span className="flex w-full gap-1">
        <StageChip order={order} />
        <Chip>{order.customer}</Chip>
      </span>
      <DueChip order={order} />
    </KanbanCardFields>
    <KanbanCardFooter>{money(order.total)}</KanbanCardFooter>
  </KanbanCard>
)

/** The second order that waits for its test ride. On the board it is still on its way there. */
const [, moved] = inStage("review")
const carried: Order = { ...moved, stage: "progress" }

/** While the card is over the next column, the board says where it will land, like every board. */
const Target = ({ className }: { className: string }) => (
  <span className="film-out absolute inset-0" style={after(lands)}>
    <span className={cn("film-in absolute", className)} style={after(1.4)} />
  </span>
)

/** A board, and a card that somebody carries to the next column. */
export const Board = () => {
  const landed = after(lands + 0.4, { "--quick": 20 })
  return (
    <Ground className="film-open flex gap-3 p-4">
      {steps.map((stage) => {
        const cards = inStage(stage).filter((order) => order !== moved)
        const next = stage === moved.stage
        const header = { icon: <StageMark stage={stage} />, name: stages[stage].label }
        return (
          // The card that comes to the next column floats over all the others.
          <div key={stage} className={cn("relative self-start", next && "film-open z-1")}>
            <KanbanColumn className="relative isolate">
              <KanbanColumnHeader {...header} count={cards.length} />
              <KanbanColumnContent>
                {cards.map((order) => (
                  <Card key={order.id} order={order} />
                ))}
                {/* It has room for one more from the beginning: the same card, which nobody can see. */}
                {next && (
                  <div className="relative">
                    <Card order={moved} className="invisible" />
                    <Target className="inset-x-0 -top-1.25 h-0.5 rounded-full bg-interactive" />
                  </div>
                )}
              </KanbanColumnContent>
              {next && (
                <>
                  <Target className="inset-0 rounded-3xl ring-2 ring-interactive/40 ring-inset" />
                  {/* Then it has one more. */}
                  <KanbanColumnHeader
                    {...header}
                    count={cards.length + 1}
                    className="film-in absolute inset-x-0 bg-subtle"
                    style={landed}
                  />
                </>
              )}
            </KanbanColumn>
            {next && (
              <Carried className="inset-x-2 bottom-2 rounded-xl" from={[-240, -117]}>
                <Card order={carried} className="border-popover-border" />
                {/* The same card once more, in its new stage. It covers the one that has been carried. */}
                <Card order={moved} className="film-in absolute inset-0" style={landed} />
              </Carried>
            )}
          </div>
        )
      })}
    </Ground>
  )
}

const hour = (day: number, time: number) => new Date(2026, 8, 14 + day, Math.floor(time), (time % 1) * 60)
const appointment = (
  title: string,
  day: number,
  from: number,
  to: number,
  color: CalendarEvent["color"],
  person: number
): CalendarEvent => ({
  id: title,
  title,
  start: hour(day, from),
  end: hour(day, to),
  color,
  person: people[person],
})
const week = [
  appointment("Plan the week", 0, 9, 9.75, "gray", 0),
  appointment("Repair course", 0, 11, 13.5, "violet", 2),
  appointment("Brake bleed", 1, 8.5, 10, "teal", 1),
  appointment("Build two wheels", 1, 10.5, 12.5, "teal", 2),
  appointment("Fleet bikes", 2, 10, 13, "teal", 1),
  appointment("Pick-up at the school", 3, 8, 9.5, "amber", 4),
  appointment("Call Halden Couriers", 3, 13, 13.75, "violet", 0),
  appointment("Deliver the cargo bike", 4, 9.5, 11, "amber", 4),
  appointment("Test rides", 4, 12, 14, "emerald", 2),
]
const postponed = appointment("Full service", 3, 10, 12.25, "teal", 1)
const [dayWidth, hourHeight] = [168, 72]

/** Where an appointment lies. The week begins on the 14th, and a day at 08:00. */
const place = ({ start, end }: CalendarEvent): React.CSSProperties => {
  const [from, to] = [start, end].map((date) => date.getHours() + date.getMinutes() / 60)
  return {
    left: px((start.getDate() - 14) * dayWidth),
    top: px((from - 8) * hourHeight),
    width: px(dayWidth),
    height: px((to - from) * hourHeight),
  }
}

/** A week, and an appointment that somebody moves to the next day. Wednesday had two at once, and Thursday has room. */
export const Week = () => (
  <Ground className="film-open w-228 p-4 ps-16">
    <div className="grid grid-cols-5 text-center text-sm text-muted-foreground">
      {["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18"].map((day) => (
        <span key={day} className="h-10">
          {day}
        </span>
      ))}
    </div>
    <div
      className="film-open relative"
      style={{
        height: px(7 * hourHeight),
        backgroundImage:
          "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(to right, var(--border) 1px, transparent 1px)",
        backgroundSize: `100% ${px(hourHeight)}, ${px(dayWidth)} 100%`,
      }}
    >
      <div className="isolate">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="absolute -start-13 -translate-y-1/2 small-print" style={{ top: px(i * hourHeight) }}>
            {String(8 + i).padStart(2, "0")}:00
          </span>
        ))}
        {week.map((event) => (
          <div key={event.id} className="absolute p-0.75" style={place(event)}>
            <EventItem event={event} appearance="block" locale="en-GB" />
          </div>
        ))}
      </div>
      <Carried className="rounded-sm p-0.75" style={place(postponed)} from={[-dayWidth, 0]}>
        <EventItem event={postponed} appearance="block" locale="en-GB" />
      </Carried>
    </div>
  </Ground>
)
