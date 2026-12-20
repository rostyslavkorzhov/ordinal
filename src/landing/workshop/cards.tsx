"use client"

import * as React from "react"
import { Tick02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Card, CardActions, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { DataList, DataListRow } from "@/components/ui/data-list"
import { Icon } from "@/components/ui/icon"
import { Figure, SegmentedMeter } from "@/components/ui/meter"
import { DaySchedule, type DayBlock } from "@/components/ui/schedule"
import { Segment, SegmentItem } from "@/components/ui/segment"
import { due, money, type Order } from "@/components/samples/data"
import { DuePill, PersonPill, StageMark, StagePill } from "@/components/samples/order-pills"
import { cn } from "@/lib/utils"

import { sales, salesSoFar, tones, type Card as AnswerCard, type Move, type Tone } from "./answers"
import { CustomerFace } from "./customer-face"
import { benches, dayOf, first, freeFor, hourOf, iso, moment, now, type Job } from "./data"
import { useShop, type Turn } from "./shop"

type Props<Kind extends AnswerCard["kind"]> = { turn: Turn; card: Extract<AnswerCard, { kind: Kind }> }

/** What lies under an answer. A decision made here changes the orders, the calendar and the inbox. */
export function TurnCard({ turn }: { turn: Turn }) {
  const { card } = turn.answer
  if (!card || turn.settled === "no") return null
  return (
    <div className="animate-in duration-medium ease-smooth-out fade-in slide-in-from-bottom-1 motion-reduce:animate-none">
      {card.kind === "handover" && <HandOver turn={turn} card={card} />}
      {card.kind === "plan" && <Plan turn={turn} card={card} />}
      {card.kind === "day" && <Day turn={turn} card={card} />}
      {card.kind === "letter" && <Write turn={turn} card={card} />}
      {card.kind === "orders" && <Orders ids={card.ids} />}
      {card.kind === "month" && <Month />}
    </div>
  )
}

/** The last line of a card: first what can be decided, then what was. */
function Decision({
  turn,
  yes,
  done,
  disabled,
  other,
  after,
}: {
  turn: Turn
  yes: [label: string, run: () => void]
  done: string
  disabled?: boolean
  /** A quiet button next to the main one. */
  other: [label: string, run: () => void]
  /** Where the result can be seen. */
  after: [label: string, run: () => void]
}) {
  const { patchTurn } = useShop()
  if (!turn.settled)
    return (
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={other[1]}>
          {other[0]}
        </Button>
        <Button size="sm" disabled={disabled} onClick={yes[1]}>
          {yes[0]}
        </Button>
      </CardFooter>
    )
  return (
    <CardFooter className="ends gap-2">
      <span role="status" className="hstack icons-16 gap-1.5 font-medium">
        <Icon icon={Tick02Icon} className="text-success-foreground" /> {done}
      </span>
      <span className="hstack gap-2">
        {turn.undo && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              turn.undo!()
              patchTurn(turn.id, { settled: undefined, undo: undefined })
            }}
          >
            Undo
          </Button>
        )}
        <Button variant="outline" size="sm" onClick={after[1]}>
          {after[0]}
        </Button>
      </span>
    </CardFooter>
  )
}

/** Who takes which order. Every line can be left out or given to somebody else before anything happens. */
function HandOver({ turn, card }: Props<"handover">) {
  const { jobs, job, handOver, patchCard, patchTurn, setOpen, go } = useShop()
  const chosen = card.moves.filter((move) => !move.skip)
  const patch = (id: string, part: Partial<Move>) =>
    patchCard(turn, { ...card, moves: card.moves.map((move) => (move.id === id ? { ...move, ...part } : move)) })
  return (
    <Card size="sm" className="[--card-gap:--spacing(1.5)]">
      <CardContent className="px-1.5">
        <DataList
          label="Who takes over"
          rowHeight={36}
          rowId={(move) => move.id}
          rows={card.moves.filter((move) => job(move.id) && !(turn.settled && move.skip))}
          renderRow={({ id, to, planned, skip }) => {
            const order = job(id)!
            return (
              <DataListRow
                density="compact"
                onOpen={() => setOpen(id)}
                media={
                  <>
                    {!turn.settled && (
                      <Checkbox
                        size="sm"
                        aria-label={`Hand over ${order.title}`}
                        checked={!skip}
                        onCheckedChange={(on) => patch(id, { skip: !on })}
                      />
                    )}
                    <StageMark stage={order.stage} />
                  </>
                }
                title={order.title}
              >
                <span className="small-print whitespace-nowrap max-sm:hidden">
                  {planned ? moment(planned) : "Test ride"}
                </span>
                <PersonPill
                  order={{ ...order, person: to }}
                  onChange={({ person }) => {
                    if (turn.settled) return handOver([{ id, to: person!, planned }])
                    const others = jobs.filter((one) => one.id !== id)
                    patch(id, { to: person, planned: planned && freeFor(others, person!, order.hours) })
                  }}
                />
              </DataListRow>
            )
          }}
        />
      </CardContent>
      <Decision
        turn={turn}
        disabled={chosen.length === 0}
        other={["Not now", () => patchTurn(turn.id, { settled: "no" })]}
        yes={[`Hand over ${chosen.length}`, () => patchTurn(turn.id, { settled: "yes", undo: handOver(chosen) })]}
        done="Handed over"
        after={["Show in the calendar", () => go("calendar")]}
      />
    </Card>
  )
}

/** What is planned on a day, with a lane for every bench. */
const lanesOf = (jobs: Job[], date: Date) =>
  benches.map((person) => ({
    id: person.id,
    name: first(person.name),
    blocks: jobs
      .filter((job) => job.person.id === person.id && job.planned?.start.getDate() === date.getDate())
      .map(({ title, planned }): DayBlock => ({
        label: title,
        start: hourOf(planned!.start),
        end: hourOf(planned!.end),
      })),
  }))
const hourNow = (date: Date) => (date.getDate() === now.getDate() ? hourOf(now) : undefined)

/** A day of all benches, with the free hours in blue. */
function Plan({ turn, card }: Props<"plan">) {
  const { jobs, job, handOver, patchCard, patchTurn, go } = useShop()
  const order = job(card.id)
  if (!order) return null
  const { start, end } = card.planned
  const others = jobs.filter(({ id }) => id !== order.id)
  const own: DayBlock = { label: order.title, start: hourOf(start), end: hourOf(end), color: "blue" }
  const lanes = lanesOf(others, start)
    .map((lane) => (lane.id === order.person.id ? { ...lane, blocks: [...lane.blocks, own] } : lane))
    .filter(({ blocks }) => blocks.length > 0)
  return (
    <Card size="md">
      <CardHeader>
        <CardTitle>{moment(card.planned)}</CardTitle>
        <CardActions>
          <span className="small-print">
            {order.title}, {order.hours} h
          </span>
        </CardActions>
      </CardHeader>
      <CardContent>
        <DaySchedule
          label={`The benches, ${moment(card.planned)}`}
          from={8}
          to={18}
          now={hourNow(start)}
          lanes={lanes}
        />
      </CardContent>
      <Decision
        turn={turn}
        other={[
          "Another time",
          () => patchCard(turn, { ...card, planned: freeFor(others, order.person, order.hours, end) }),
        ]}
        yes={["Plan it", () => patchTurn(turn.id, { settled: "yes", undo: handOver([{ ...card, to: order.person }]) })]}
        done="Planned"
        after={["Show in the calendar", () => go("calendar", { order: order.id })]}
      />
    </Card>
  )
}

/** Who does what on a day, and a new order for whoever has the most time. */
function Day({ card }: Props<"day">) {
  const { jobs, go, setDraft } = useShop()
  const { date, person, planned } = card
  return (
    <Card size="md">
      <CardHeader>
        <CardTitle>{dayOf(date)}</CardTitle>
      </CardHeader>
      <CardContent>
        <DaySchedule
          label={`The benches, ${dayOf(date)}`}
          from={8}
          to={18}
          now={hourNow(date)}
          lanes={lanesOf(jobs, date)}
        />
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => go("calendar")} className="max-sm:hidden">
          Show in the calendar
        </Button>
        <Button variant="outline" size="sm" onClick={() => setDraft({ person, planned, due: iso(planned.start) })}>
          New order for {first(person.name)}
        </Button>
      </CardFooter>
    </Card>
  )
}

/** A letter in three tones. It can be changed like any other text, and leaves with the button. */
function Write({ turn, card }: Props<"letter">) {
  const { patchCard, patchTurn, send, go, write, talkOf } = useShop()
  const { customer, tone, texts } = card
  return (
    <Card size="md">
      <CardHeader>
        <CardTitle>
          <CustomerFace talk={talkOf(customer)} size="xs" aria-hidden /> {customer}
        </CardTitle>
        {!turn.settled && (
          <CardActions>
            <Segment
              size="xs"
              aria-label="Tone"
              value={tone}
              onValueChange={(next) => patchCard(turn, { ...card, tone: next as Tone })}
            >
              {tones.map((name) => (
                <SegmentItem key={name} value={name}>
                  {name}
                </SegmentItem>
              ))}
            </Segment>
          </CardActions>
        )}
      </CardHeader>
      <CardContent>
        {turn.settled ? (
          <p className="whitespace-pre-line text-muted-foreground">{texts[tone]}</p>
        ) : (
          <textarea
            aria-label={`Letter to ${customer}`}
            value={texts[tone]}
            onChange={(event) => patchCard(turn, { ...card, texts: { ...texts, [tone]: event.target.value } })}
            className="block field-sizing-content w-full resize-none bare-field text-sm/relaxed"
          />
        )}
      </CardContent>
      <Decision
        turn={turn}
        disabled={!texts[tone].trim()}
        other={["Open in the inbox", () => write(customer, texts[tone])]}
        yes={[
          "Send",
          () => {
            send(customer, texts[tone].trim())
            patchTurn(turn.id, { settled: "yes" })
          },
        ]}
        done="Sent"
        after={["Open the conversation", () => go("inbox", { customer })]}
      />
    </Card>
  )
}

/** The same rows as in the list. They can be changed right here. */
function Orders({ ids }: { ids: string[] }) {
  const { jobs, change, setOpen, open } = useShop()
  return (
    <Card size="sm" className="[--card-gap:--spacing(1.5)]">
      <CardContent className="px-1.5">
        <DataList
          label="Orders"
          rowHeight={36}
          rowId={({ id }) => id}
          rows={jobs.filter(({ id }) => ids.includes(id)).sort((a, b) => a.due.localeCompare(b.due))}
          renderRow={(job) => {
            const pill = { order: job, onChange: (patch: Partial<Order>) => change([job.id], patch) }
            return (
              <DataListRow
                density="compact"
                current={job.id === open}
                onOpen={() => setOpen(job.id)}
                title={job.title}
                media={<StagePill {...pill} compact />}
              >
                {due(job).late ? <DuePill {...pill} /> : <span className="small-print">{due(job).text}</span>}
                <PersonPill {...pill} compact />
              </DataListRow>
            )
          }}
        />
      </CardContent>
    </Card>
  )
}

const top = Math.max(...sales)
const nameOfDay = (date: number) =>
  date === 17 ? "Today" : `${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][date % 7]}, ${date} September`

/** Sales by day. The number above them belongs to the day under the pointer, or to all of them. */
function Month() {
  const [day, setDay] = React.useState<number>()
  return (
    <Card size="md">
      <CardContent className="vstack gap-5">
        <Figure
          label={day ? nameOfDay(day) : "September so far"}
          value={money(day ? sales[day - 1] : salesSoFar)}
          delta={day ? undefined : "12% more than in August"}
        />
        <div>
          <div
            role="img"
            aria-label={`Sales by day. The best one was ${nameOfDay(sales.indexOf(top) + 1)}, with ${money(top)}.`}
            className="flex h-20"
            onPointerLeave={() => setDay(undefined)}
          >
            {sales.map((value, at) => (
              <span key={at} className="flex flex-1 items-end px-0.5" onPointerEnter={() => setDay(at + 1)}>
                <span
                  className={cn(
                    "w-full rounded-sm transition-colors duration-quick",
                    value === 0
                      ? "bg-border"
                      : day === at + 1 || (!day && at === 16)
                        ? "bg-interactive-solid"
                        : "bg-interactive-solid/30"
                  )}
                  style={{ height: value ? `${(value / top) * 100}%` : 2 }}
                />
              </span>
            ))}
          </div>
          <div className="ends pt-1.5 text-xs text-muted-foreground">
            <span>1 September</span>
            <span>Today</span>
          </div>
        </div>
        <SegmentedMeter
          label="Where it comes from"
          parts={[
            { label: "Repairs", value: 3480, color: "teal", display: money(3480) },
            { label: "Parts", value: 1990, color: "amber", display: money(1990) },
            { label: "Rental", value: 950, color: "violet", display: money(950) },
          ]}
        />
      </CardContent>
    </Card>
  )
}
