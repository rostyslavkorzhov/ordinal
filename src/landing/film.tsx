import type * as React from "react"
import { Add01Icon, Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { due, money, orders, people, stages, steps, type Order } from "@/components/samples/data"
import { Face, StageMark } from "@/components/samples/order-pills"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Chip } from "@/components/ui/chip"
import { DataListRow } from "@/components/ui/data-list"
import { EventItem, type CalendarEvent } from "@/components/ui/event-calendar"
import { Icon } from "@/components/ui/icon"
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
import { cn } from "@/lib/utils"

import "./film.css"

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

type Point = [x: number, y: number]

/** Something that floats above the ground at this place. It really is closer to the camera. */
const Raised = ({
  className,
  at: [left, top],
  phone: [nearLeft, nearTop] = [left, top],
  height,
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
        transform: `translateZ(${height}px)`,
      } as React.CSSProperties
    }
    {...props}
  />
)

/** Orders in a list, two of them ticked, and the bar that says what can be done with them. */
const Orders = () => (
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
              {inStage(stage).map((order) => (
                <DataListRow
                  key={order.id}
                  density="compact"
                  selected={stage === "review"}
                  title={order.title}
                  media={
                    <>
                      <Checkbox size="sm" checked={stage === "review"} readOnly />
                      <span className="w-18 small-print whitespace-nowrap">{order.id}</span>
                    </>
                  }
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
              ))}
            </div>
          </div>
        ))}
      </div>
    </Ground>
    <Raised at={[400, 372]} phone={[136, 372]} height={70}>
      <div className="hstack gap-0.5 rounded-2xl ground-popover p-1 text-sm whitespace-nowrap shadow-raised ring-1 ring-popover-border">
        <span className="px-2.5">
          <b className="font-medium">2</b> <span className="text-muted-foreground">selected</span>
        </span>
        <Button variant="ghost" size="icon">
          <Icon icon={Cancel01Icon} />
        </Button>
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

/** One order. Its stage is a pill, and the pill is open. */
const Record = () => {
  const [order] = orders
  const facts: [string, React.ReactNode][] = [
    ["Stage", <StageChip order={order} />],
    ["Customer", <Chip>{order.customer}</Chip>],
    [
      "Mechanic",
      <Chip>
        <Face person={order.person} />
        {order.person.name}
      </Chip>,
    ],
    ["Due", <DueChip order={order} />],
  ]
  return (
    <>
      <Ground className="w-200 p-10">
        <p className="text-sm text-muted-foreground">{order.id}</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight">{order.title}</p>
        <dl className="mt-6 grid grid-cols-[7rem_1fr] text-sm *:hstack *:h-9">
          {facts.flatMap(([name, value]) => [
            <dt key={name} className="text-muted-foreground">
              {name}
            </dt>,
            <dd key={`${name}-value`}>{value}</dd>,
          ])}
        </dl>
      </Ground>
      <Raised at={[300, 128]} phone={[152, 160]} height={80}>
        <ul className="w-52 rounded-2xl ground-popover p-1 text-sm shadow-floating ring-1 ring-popover-border">
          {steps.map((stage) => (
            <li key={stage} className={cn("hstack h-8 gap-2 rounded-lg px-2", stage === "review" && "bg-accent")}>
              <StageMark stage={stage} />
              {stages[stage].label}
              {stage === "progress" && <Icon icon={Tick02Icon} className="ms-auto size-4 text-muted-foreground" />}
            </li>
          ))}
        </ul>
      </Raised>
    </>
  )
}

const Card = ({ order, className }: { order: Order; className?: string }) => (
  <KanbanCard className={className}>
    <KanbanCardHeader reference={order.id}>
      <Face person={order.person} />
    </KanbanCardHeader>
    <KanbanCardTitle>{order.title}</KanbanCardTitle>
    <KanbanCardFields>
      <StageChip order={order} />
      <Chip>{order.customer}</Chip>
      <DueChip order={order} />
    </KanbanCardFields>
    <KanbanCardFooter>{money(order.total)}</KanbanCardFooter>
  </KanbanCard>
)

/** A board, and a card on its way to the next column. */
const Board = () => (
  <>
    <Ground className="flex gap-3 p-4">
      {steps.map((stage) => (
        <KanbanColumn key={stage}>
          <KanbanColumnHeader
            icon={<StageMark stage={stage} />}
            name={stages[stage].label}
            count={inStage(stage).length}
          />
          <KanbanColumnContent>
            {inStage(stage).map((order) => (
              <Card key={order.id} order={order} />
            ))}
          </KanbanColumnContent>
        </KanbanColumn>
      ))}
    </Ground>
    <Raised at={[496, 150]} height={80} className="w-68">
      <Card order={orders[1]} className="-rotate-2 border-popover-border shadow-floating" />
    </Raised>
  </>
)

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
const week: [number, CalendarEvent][] = [
  [0, appointment("Plan the week", 0, 9, 9.75, "gray", 0)],
  [0, appointment("Repair course", 0, 11, 13.5, "violet", 2)],
  [1, appointment("Brake bleed", 1, 8.5, 10, "teal", 1)],
  [1, appointment("Build two wheels", 1, 10.5, 12.5, "teal", 2)],
  [2, appointment("Fleet bikes", 2, 10, 13, "teal", 1)],
  [3, appointment("Pick-up at the school", 3, 8, 9.5, "amber", 4)],
  [3, appointment("Call Halden Couriers", 3, 13, 13.75, "violet", 0)],
  [4, appointment("Deliver the cargo bike", 4, 9.5, 11, "amber", 4)],
  [4, appointment("Test rides", 4, 12, 14, "emerald", 2)],
]
const [dayWidth, hourHeight] = [168, 72]

/** A week, and an appointment that is being moved. */
const Week = () => (
  <>
    <Ground className="w-228 p-4 ps-16">
      <div className="grid grid-cols-5 text-center text-sm text-muted-foreground">
        {["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18"].map((day) => (
          <span key={day} className="h-10">
            {day}
          </span>
        ))}
      </div>
      <div
        className="relative"
        style={{
          height: 7 * hourHeight,
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(to right, var(--border) 1px, transparent 1px)",
          backgroundSize: `100% ${hourHeight}px, ${dayWidth}px 100%`,
        }}
      >
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="absolute -start-13 -translate-y-1/2 small-print" style={{ top: i * hourHeight }}>
            {String(8 + i).padStart(2, "0")}:00
          </span>
        ))}
        {week.map(([day, event]) => {
          const [from, to] = [event.start, event.end].map((date) => date.getHours() + date.getMinutes() / 60)
          return (
            <div
              key={event.id}
              className="absolute p-0.75"
              style={{
                left: day * dayWidth,
                top: (from - 8) * hourHeight,
                width: dayWidth,
                height: (to - from) * hourHeight,
              }}
            >
              <EventItem event={event} appearance="block" locale="en-GB" />
            </div>
          )
        })}
      </div>
    </Ground>
    <Raised at={[500, 196]} height={80}>
      <div className="h-39 w-40 rounded-md bg-background shadow-floating">
        <EventItem event={appointment("Full service", 2, 10, 12.25, "teal", 1)} appearance="block" locale="en-GB" />
      </div>
    </Raised>
  </>
)

/**
 * `look` is the point of the ground in the middle of the picture, and `phone` the one for a phone. `from` and `to` are the
 * two ends of the camera's way.
 */
const scenes: { Scene: () => React.ReactNode; look: Point; phone: Point; from: string; to: string }[] = [
  {
    Scene: Orders,
    look: [430, 300],
    phone: [270, 290],
    from: "translate3d(70px, 50px, -60px) rotateX(24deg) rotateY(-14deg) rotateZ(5deg)",
    to: "translate3d(-60px, 0px, -10px) rotateX(21deg) rotateY(-11deg) rotateZ(4deg)",
  },
  {
    Scene: Record,
    look: [330, 190],
    phone: [186, 190],
    from: "translate3d(-40px, 40px, 60px) rotateX(18deg) rotateY(18deg) rotateZ(-5deg)",
    to: "translate3d(40px, 0px, 120px) rotateX(15deg) rotateY(13deg) rotateZ(-4deg)",
  },
  {
    Scene: Board,
    look: [630, 230],
    phone: [655, 230],
    from: "translate3d(80px, 40px, -40px) rotateX(26deg) rotateY(-10deg) rotateZ(7deg)",
    to: "translate3d(-40px, 0px, 10px) rotateX(23deg) rotateY(-7deg) rotateZ(6deg)",
  },
  {
    Scene: Week,
    look: [560, 250],
    phone: [580, 250],
    from: "translate3d(-60px, 50px, -40px) rotateX(24deg) rotateY(14deg) rotateZ(-6deg)",
    to: "translate3d(50px, 0px, 10px) rotateX(21deg) rotateY(10deg) rotateZ(-5deg)",
  },
]

/** The invented workshop again, filmed by a camera that never quite stops. It is for the eye only. */
export function Film({ paused }: { paused: boolean }) {
  return (
    <div inert aria-hidden className="film" data-paused={paused || undefined}>
      {scenes.map(({ Scene, look: [x, y], phone: [nearX, nearY], from, to }, nr) => (
        <div
          key={nr}
          className="film-scene"
          style={
            {
              "--nr": nr,
              "--x": x,
              "--y": y,
              "--near-x": nearX,
              "--near-y": nearY,
              "--from": from,
              "--to": to,
            } as React.CSSProperties
          }
        >
          <Scene />
        </div>
      ))}
      {[
        ["2px", "46%", "84%"],
        ["9px", "72%", "116%"],
      ].map(([blur, sharp, soft]) => (
        <div
          key={blur}
          className="film-lens"
          style={{ "--blur": blur, "--sharp": sharp, "--soft": soft } as React.CSSProperties}
        />
      ))}
      <div className="film-dip" />
      <div className="film-ground" />
    </div>
  )
}
